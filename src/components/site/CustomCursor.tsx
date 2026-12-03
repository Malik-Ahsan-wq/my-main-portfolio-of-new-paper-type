import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";

/* ── Spring configs ── */
const DOT_SPRING   = { stiffness: 900, damping: 44, mass: 0.35 };
const RING_SPRING  = { stiffness: 155, damping: 20, mass: 0.95 };
const SCALE_SPRING = { stiffness: 380, damping: 30, mass: 0.5 };

/* ── Trail count — more dots = richer tail ── */
const TRAIL_COUNT = 12;

type Ripple = { id: number; x: number; y: number };

export function CustomCursor() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const dotX = useSpring(mouseX, DOT_SPRING);
  const dotY = useSpring(mouseY, DOT_SPRING);

  const ringX = useSpring(mouseX, RING_SPRING);
  const ringY = useSpring(mouseY, RING_SPRING);

  const ringScaleX = useSpring(1, SCALE_SPRING);
  const ringScaleY = useSpring(1, SCALE_SPRING);

  /* 12 trail springs — stiffness drops per index so tail stretches further */
  const trailX = Array.from({ length: TRAIL_COUNT }, (_, i) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useSpring(mouseX, {
      stiffness: Math.max(30, 160 - i * 11),
      damping:   18 + i * 1.5,
      mass:      0.5 + i * 0.12,
    })
  );
  const trailY = Array.from({ length: TRAIL_COUNT }, (_, i) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useSpring(mouseY, {
      stiffness: Math.max(30, 160 - i * 11),
      damping:   18 + i * 1.5,
      mass:      0.5 + i * 0.12,
    })
  );

  const [hovered,  setHovered]  = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hidden,   setHidden]   = useState(true);
  const [ripples,  setRipples]  = useState<Ripple[]>([]);
  const [label,    setLabel]    = useState<string | null>(null);

  const prevX    = useRef(-200);
  const prevY    = useRef(-200);
  const velRef   = useRef({ vx: 0, vy: 0 });
  const rafRef   = useRef<number>(0);
  const rippleId = useRef(0);

  const spawnRipple = useCallback((x: number, y: number) => {
    const id = ++rippleId.current;
    setRipples(r => [...r, { id, x, y }]);
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 800);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHidden(false);
    };

    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    const onDown = (e: MouseEvent) => {
      setClicking(true);
      const { vx, vy } = velRef.current;
      const speed = Math.sqrt(vx * vx + vy * vy);
      if (speed > 1) {
        const squish = Math.min(1 + speed * 0.013, 1.4);
        ringScaleX.set(squish);
        ringScaleY.set(1 / squish);
        setTimeout(() => { ringScaleX.set(1); ringScaleY.set(1); }, 200);
      }
      spawnRipple(e.clientX, e.clientY);
    };

    const onUp = () => setClicking(false);

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const hoverable = el.closest(
        "a, button, [role='button'], input, textarea, select, label, [data-cursor-hover]"
      ) as HTMLElement | null;
      setHovered(!!hoverable);
      setLabel(hoverable?.dataset["cursorLabel"] ?? null);
    };

    let last = performance.now();
    const velLoop = (now: number) => {
      const dt = Math.max((now - last) / 1000, 0.001);
      last = now;
      const cx = mouseX.get(), cy = mouseY.get();
      velRef.current = {
        vx: (cx - prevX.current) / dt,
        vy: (cy - prevY.current) / dt,
      };
      prevX.current = cx;
      prevY.current = cy;
      rafRef.current = requestAnimationFrame(velLoop);
    };
    rafRef.current = requestAnimationFrame(velLoop);

    window.addEventListener("mousemove",    onMove,  { passive: true });
    window.addEventListener("mouseover",    onOver,  { passive: true });
    window.addEventListener("mousedown",    onDown);
    window.addEventListener("mouseup",      onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove",    onMove);
      window.removeEventListener("mouseover",    onOver);
      window.removeEventListener("mousedown",    onDown);
      window.removeEventListener("mouseup",      onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const vis = !hidden;

  return (
    <>
      {/* ══ TRAIL DOTS — 12 dots, size 8→1, opacity 0.55→0.04 ══ */}
      {trailX.map((tx, i) => {
        const size    = Math.max(1.5, 8 - i * 0.55);
        const opacity = vis ? Math.max(0.04, 0.55 - i * 0.044) : 0;
        /* Alternate between primary red and gold for a richer tail */
        const isGold  = i % 3 === 2;
        return (
          <motion.div
            key={i}
            aria-hidden
            className="pointer-events-none fixed top-0 left-0 rounded-full"
            style={{
              x: tx,
              y: trailY[i] ?? mouseY,
              translateX: "-50%",
              translateY: "-50%",
              width:  size,
              height: size,
              opacity,
              backgroundColor: isGold ? "var(--gold)" : "var(--primary)",
              zIndex: 9988 + i,
            }}
          />
        );
      })}

      {/* ══ OUTER RING — bold 2.5px border, squishes on click ══ */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          scaleX: ringScaleX,
          scaleY: ringScaleY,
          zIndex: 9997,
        }}
        animate={{
          width:           hovered ? 56 : clicking ? 22 : 36,
          height:          hovered ? 56 : clicking ? 22 : 36,
          opacity:         vis ? 1 : 0,
          borderWidth:     hovered ? 3 : clicking ? 2.5 : 2.5,
          borderColor:     hovered
            ? "rgba(139,0,0,1)"
            : clicking
            ? "rgba(201,169,97,1)"
            : "rgba(139,0,0,0.75)",
          backgroundColor: hovered ? "rgba(139,0,0,0.09)" : "transparent",
          borderStyle:     "solid",
        }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* ══ DASHED ORBIT RING — bold 2px dashes, rotates on hover ══ */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 9996,
          borderStyle:  "dashed",
          borderColor:  "rgba(201,169,97,0.7)",
          borderWidth:  "2px",
        }}
        animate={{
          width:   hovered ? 76 : 36,
          height:  hovered ? 76 : 36,
          opacity: hovered && vis ? 1 : 0,
          rotate:  hovered ? 360 : 0,
        }}
        transition={{
          width:   { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          height:  { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2 },
          rotate:  { duration: 3.2, ease: "linear", repeat: Infinity },
        }}
      />

      {/* ══ SECOND OUTER GLOW RING — appears on hover, pulses ══ */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 9994,
          borderStyle: "solid",
          borderColor: "rgba(139,0,0,0.22)",
          borderWidth:  "1.5px",
        }}
        animate={{
          width:   hovered ? [88, 96, 88] : 36,
          height:  hovered ? [88, 96, 88] : 36,
          opacity: hovered && vis ? [0.5, 0.2, 0.5] : 0,
        }}
        transition={{
          width:   hovered
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.25 },
          height:  hovered
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.25 },
          opacity: hovered
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.2 },
        }}
      />

      {/* ══ INNER DOT — bold 8px default, pulses on hover ══ */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 rounded-full bg-primary"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 9999,
        }}
        animate={{
          width:   hovered ? 6 : clicking ? 14 : 8,
          height:  hovered ? 6 : clicking ? 14 : 8,
          opacity: vis ? 1 : 0,
          scale:   clicking ? 0.55 : hovered ? [1, 1.5, 1] : 1,
          backgroundColor: clicking ? "var(--gold)" : "var(--primary)",
        }}
        transition={{
          width:           { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
          height:          { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
          backgroundColor: { duration: 0.16 },
          opacity:         { duration: 0.14 },
          scale: hovered
            ? { duration: 0.85, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.14, ease: [0.22, 1, 0.36, 1] },
        }}
      />

      {/* ══ HOVER LABEL ══ */}
      <AnimatePresence>
        {label && vis && (
          <motion.div
            aria-hidden
            key="cursor-label"
            className="pointer-events-none fixed top-0 left-0 z-[9998] px-2.5 py-1 bg-ink text-paper font-sans text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
            style={{
              x: ringX,
              y: ringY,
              translateX: "calc(-50% + 32px)",
              translateY: "calc(-50% - 30px)",
            }}
            initial={{ opacity: 0, scale: 0.82, y: 5 }}
            animate={{ opacity: 1, scale: 1,    y: 0 }}
            exit={{    opacity: 0, scale: 0.82, y: 5 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ CLICK RIPPLES — two rings per click, bold borders ══ */}
      <AnimatePresence>
        {ripples.map(({ id, x, y }) => (
          <>
            {/* Inner fast ripple */}
            <motion.div
              key={`${id}-a`}
              aria-hidden
              className="pointer-events-none fixed top-0 left-0 rounded-full"
              style={{
                translateX: "-50%",
                translateY: "-50%",
                left: x,
                top:  y,
                zIndex: 9993,
                borderStyle: "solid",
                borderColor: "rgba(139,0,0,0.8)",
                borderWidth:  "2.5px",
              }}
              initial={{ width: 12,  height: 12,  opacity: 0.9 }}
              animate={{ width: 64,  height: 64,  opacity: 0   }}
              exit={{}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Outer slow ripple — gold tint */}
            <motion.div
              key={`${id}-b`}
              aria-hidden
              className="pointer-events-none fixed top-0 left-0 rounded-full"
              style={{
                translateX: "-50%",
                translateY: "-50%",
                left: x,
                top:  y,
                zIndex: 9992,
                borderStyle: "solid",
                borderColor: "rgba(201,169,97,0.6)",
                borderWidth:  "1.5px",
              }}
              initial={{ width: 12,  height: 12,  opacity: 0.7 }}
              animate={{ width: 96,  height: 96,  opacity: 0   }}
              exit={{}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          </>
        ))}
      </AnimatePresence>
    </>
  );
}
