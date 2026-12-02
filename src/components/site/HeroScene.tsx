import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type HeroSceneProps = {
  paused?: boolean;
  reduced?: boolean;
};

const DEFAULT_PRIMARY = "#8b0000";
const COLOR_OK = /^#|^rgba?\(|^hsla?\(/i;

export default function HeroScene({ paused = false, reduced = false }: HeroSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const reducedRef = useRef(reduced);
  const syncRef = useRef<(() => void) | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    syncRef.current?.();
  }, [paused]);

  useEffect(() => {
    reducedRef.current = reduced;
    syncRef.current?.();
  }, [reduced]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setFailed(true);
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    host.appendChild(canvas);

    renderer.setClearAlpha(0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 5);

    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 220, 32, 2, 3);
    geometry.computeBoundingSphere();
    // padding so the knot never touches the edges of the frame
    const frameRadius = (geometry.boundingSphere?.radius ?? 1.3) * 1.14;
    const material = new THREE.MeshStandardMaterial({
      color: DEFAULT_PRIMARY,
      roughness: 0.38,
      metalness: 0.14,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.set(0.45, -0.35, 0.12);
    scene.add(mesh);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xf8f5f0, 0.85);
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(2.5, 3, 4);
    const rim = new THREE.DirectionalLight(0xffd9c0, 0.75);
    rim.position.set(-3, -1.5, -2);
    scene.add(hemi, key, rim);

    // follow the active theme (--primary flips in dark mode)
    const applyThemeColor = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
      material.color.set(COLOR_OK.test(raw) ? raw : DEFAULT_PRIMARY);
    };
    applyThemeColor();

    const themeObserver = new MutationObserver(applyThemeColor);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const render = () => renderer.render(scene, camera);

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;

      // pull the camera back until the whole knot fits, whatever the box shape
      const halfV = (camera.fov * Math.PI) / 360;
      const halfH = Math.atan(Math.tan(halfV) * camera.aspect);
      camera.position.z = frameRadius / Math.sin(Math.min(halfV, halfH));

      camera.updateProjectionMatrix();
      render();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let rafId = 0;
    let running = false;
    let inView = true;
    let pageVisible = document.visibilityState !== "hidden";
    let elapsed = 0;
    let last = performance.now();

    const shouldAnimate = () => inView && pageVisible && !pausedRef.current && !reducedRef.current;

    const tick = (now: number) => {
      if (!shouldAnimate()) {
        running = false;
        return;
      }
      elapsed += Math.min(now - last, 64) / 1000;
      last = now;
      mesh.rotation.x = 0.45 + elapsed * 0.22;
      mesh.rotation.y = -0.35 + elapsed * 0.34;
      mesh.rotation.z = 0.12 + Math.sin(elapsed * 0.6) * 0.1;
      mesh.position.y = Math.sin(elapsed * 1.15) * 0.09;
      mesh.position.x = Math.cos(elapsed * 0.8) * 0.05;
      render();
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      running = false;
    };

    const start = () => {
      if (running || !shouldAnimate()) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const sync = () => {
      if (reducedRef.current) {
        // static, well-composed frame instead of an animation
        stop();
        mesh.rotation.set(0.45, -0.35, 0.12);
        mesh.position.set(0, 0, 0);
        render();
        return;
      }
      if (shouldAnimate()) start();
      else stop();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(host);

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState !== "hidden";
      if (pageVisible) last = performance.now();
      sync();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
    };
    const onContextRestored = () => sync();
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    syncRef.current = sync;
    sync();

    return () => {
      syncRef.current = null;
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      hemi.dispose();
      key.dispose();
      rim.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  if (failed) return null;

  return <div ref={hostRef} className="size-full" aria-hidden="true" />;
}
