import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { MotionProps } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PERSON, STATS } from "./data";
import { fadeUp, stagger } from "./motion";
import { CountUp } from "./CountUp";

/* ── Walking crowd SVG peeps ── */
const PEEPS = [
  "381d6479-f5b5-49ca-82f3-474c87c62996",
  "9df39fca-20db-4273-bf7e-488d04a13321",
  "3c8ee64a-67b3-4a2c-84d5-c665c725e7c5",
  "3ccafa92-f479-4885-a6fb-0af92993b7f6",
  "735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0",
  "3f775475-8920-4f55-b7c1-16bf192a0b1f",
  "b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca",
  "4bd0452d-b321-4488-b57a-0c52dc73ceb1",
  "5d3553c5-a46f-4238-bcb5-02ff60b0f907",
  "6669baf9-e6d8-476b-abd4-e3d52517aee8",
  "2a2fffcb-9e4e-4610-a2ec-c2c334e29001",
  "742a5c0b-c77f-4ab3-96eb-dbca387f5ff8",
  "da0b3073-d6fd-46d2-a1f6-747fbfedf2b1",
  "d9738cd5-9685-47c4-9eab-e004c4d83776",
  "706557e0-8408-4b07-bcab-2968cf4c493e",
].map((id) => `https://floo.design/api/a/${id}.svg`);

const ROLES = [
  "Full-Stack Developer",
  "Shopify Developer",
  "Next.js Engineer",
  "MERN Stack Developer",
];

const MARQUEE_ITEMS = [
  "React", "Next.js", "Node.js", "Express", "MongoDB",
  "TypeScript", "Shopify Liquid", "Tailwind CSS", "REST APIs", "Canva",
];

const SOCIALS = [
  { label: "GitHub",   href: PERSON.github,   icon: Github   },
  { label: "LinkedIn", href: PERSON.linkedin,  icon: Linkedin },
  { label: "Email",    href: "#contact",        icon: Mail     },
];

interface Person {
  wrapper: HTMLDivElement;
  element: HTMLDivElement;
  image: HTMLImageElement;
  t: number; dir: number; speed: number; x: number; depth: number;
}

function loopProps(
  reduced: boolean,
  animate: MotionProps["animate"],
  transition: MotionProps["transition"],
): MotionProps {
  return reduced ? {} : { animate, transition };
}

function useTypewriter(roles: string[], disabled: boolean) {
  const [text, setText] = useState(disabled ? (roles[0] ?? "") : "");
  const [phase, setPhase] = useState<"start" | "typing" | "holding" | "deleting">("start");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (disabled) { setText(roles[0] ?? ""); return; }
    const current = roles[index] ?? "";
    let t: ReturnType<typeof setTimeout>;
    if (phase === "start")
      t = setTimeout(() => setPhase("typing"), 500);
    else if (phase === "typing") {
      if (text.length < current.length)
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), 55);
      else
        t = setTimeout(() => setPhase("holding"), 1800);
    } else if (phase === "holding")
      t = setTimeout(() => setPhase("deleting"), 1800);
    else {
      if (text.length > 0)
        t = setTimeout(() => setText(current.slice(0, text.length - 1)), 30);
      else { setIndex(i => (i + 1) % roles.length); setPhase("typing"); }
    }
    return () => clearTimeout(t);
  }, [text, phase, index, roles, disabled]);

  return { text, active: phase === "typing" || phase === "deleting" };
}

/* ── Crowd animation hook ── */
function useCrowd(crowdRef: React.RefObject<HTMLDivElement | null>, reduced: boolean) {
  useEffect(() => {
    const crowd = crowdRef.current;
    if (!crowd) return;

    const people: Person[] = [];
    let mx = 0, tx = 0, last = performance.now();
    let frame: number;

    const place = (p: Person, anywhere = false) => {
      p.t = 31 + Math.random() * 54;
      const w = 146 + (p.t - 31.8) * 2.62;
      p.dir = Math.random() < 0.5 ? 1 : -1;
      p.speed = 108 / (9 + Math.random() * 27);
      p.x = anywhere ? -5 + Math.random() * 110 : p.dir > 0 ? -5 : 104;
      p.depth = (p.t - 31) / 54;
      p.wrapper.style.cssText = `top:${p.t.toFixed(2)}%;width:${w.toFixed(1)}px;height:${(w * 1.35).toFixed(1)}px;z-index:${Math.floor(p.t)};`;
      p.image.src = PEEPS[Math.floor(Math.random() * PEEPS.length)];
      p.image.style.filter = `blur(${Math.max(0.04, (78 - p.t) * 0.05).toFixed(2)}px)`;
      p.image.style.transform = `scaleX(${p.dir})`;
    };

    for (let i = 0; i < 56; i++) {
      const wrapper = document.createElement("div");
      wrapper.className = "absolute left-0 will-change-transform";
      const element = document.createElement("div");
      element.className = "h-full w-full will-change-transform";
      const img = document.createElement("img");
      img.alt = ""; img.draggable = false; img.decoding = "async";
      img.className = "block h-full w-full";
      element.appendChild(img); wrapper.appendChild(element); crowd.appendChild(wrapper);
      const p: Person = { wrapper, element, image: img, t: 0, dir: 1, speed: 1, x: 0, depth: 0 };
      place(p, true);
      people.push(p);
    }

    const onPointer = (e: PointerEvent) => { tx = e.clientX / window.innerWidth - 0.5; };
    window.addEventListener("pointermove", onPointer);

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      mx += (tx - mx) * 0.06;
      people.forEach(p => {
        if (!reduced) {
          p.x += p.dir * p.speed * dt;
          if (p.x > 104 || p.x < -6) place(p);
        }
        p.element.style.transform = `translate3d(calc(-50% + ${p.x.toFixed(2)}vw),-50%,0)`;
        p.wrapper.style.transform = `translate3d(${(-mx * p.depth * 3).toFixed(2)}vw,0,0)`;
      });
      if (!reduced) frame = requestAnimationFrame(animate);
    };

    if (!reduced) frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      crowd.innerHTML = "";
    };
  }, [crowdRef, reduced]);
}

/* ── Composer typewriter ── */
function useComposerTypewriter(reduced: boolean) {
  const things = ["a full-stack app", "a Shopify store", "a landing page", "a REST API", "a dashboard", "an e-commerce store"];

  useEffect(() => {
    const output = document.getElementById("hero-composer-thing");
    if (!output || reduced) return;
    let ti = 0, ci = things[0].length, deleting = false;
    output.textContent = things[0];
    const interval = setInterval(() => {
      const word = things[ti];
      if (!deleting) {
        ci++;
        if (ci > word.length) { deleting = true; ci = word.length + 8; }
      } else {
        ci--;
        if (ci < 0) { deleting = false; ti = (ti + 1) % things.length; ci = 0; }
      }
      output.textContent = word.slice(0, Math.max(0, Math.min(ci, word.length)));
    }, 70);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
}

/* ══════════════════════════════════════════════════════════════
   HERO
══════════════════════════════════════════════════════════════ */
export function Hero() {
  const reduced = !!useReducedMotion();
  const crowdRef = useRef<HTMLDivElement>(null);
  const { text, active } = useTypewriter(ROLES, reduced);

  useCrowd(crowdRef, reduced);
  useComposerTypewriter(reduced);

  return (
    <section
      className="relative overflow-hidden border-b border-ink/80 bg-paper"
      aria-labelledby="hero-headline"
      style={{ minHeight: "100svh" }}
    >
      {/* ── Conic glow — uses primary red tones ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -top-[200px] -translate-x-1/2 h-[700px] w-[900px] rounded-full opacity-[0.18] blur-[130px]"
        style={{
          background: "conic-gradient(from 0deg, #C0392B, #8B0000, #5a0000, #C0392B)",
          animation: reduced ? "none" : "floo-orb-spin 22s linear infinite",
        }}
      />

      {/* ── Subtle grid ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right,var(--ink) 1px,transparent 1px),linear-gradient(to bottom,var(--ink) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 55% at 50% 0%,#000 40%,transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 55% at 50% 0%,#000 40%,transparent 100%)",
        }}
      />

      {/* ── Main content ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-5 pt-16 pb-10 text-center sm:pt-20"
      >
        {/* Eyebrow badges */}
        <motion.div variants={fadeUp} className="mb-5 flex flex-wrap items-center justify-center gap-3">
          <span className="eyebrow bg-primary px-3 py-1 text-[10px] text-primary-foreground tracking-[0.22em]">
            ★ Featured
          </span>
          <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.22em]">
            MERN Stack · Next.js · Shopify
          </span>
        </motion.div>

        {/* Available pill */}
        <motion.div
          variants={fadeUp}
          className="mb-8 inline-flex items-center gap-2 border border-border bg-card px-4 py-2 text-xs font-medium text-ink-soft"
        >
          <span className="relative flex size-2">
            <span className={`absolute inline-flex size-full rounded-full bg-emerald-500/70 ${reduced ? "" : "animate-ping"}`} />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Available for new projects
        </motion.div>

        {/* Headline — single line: prefix + typewriter */}
        <motion.h1
          variants={fadeUp}
          id="hero-headline"
          className="font-display text-[clamp(2rem,5.5vw,4rem)] font-black leading-[1.1] tracking-[-0.025em] text-ink"
        >
          <span className="sr-only">I build as a {ROLES.join(", ")}</span>
          <span aria-hidden="true" className="inline">
            <span className="font-semibold italic text-ink-soft">I build as a </span>
            <span className="relative inline-block">
              {text}
              <span
                className="ml-0.5 inline-block w-[0.38ch] translate-y-[-0.05em] bg-primary align-baseline"
                style={{
                  height: "0.85em",
                  animation: active || reduced ? "none" : "caret-blink 1.1s step-end infinite",
                }}
              />
              {/* Animated underline under the typewriter word */}
              <svg
                viewBox="0 0 520 22"
                preserveAspectRatio="none"
                className="absolute -bottom-[10px] left-0 h-[14px] w-full overflow-visible"
                aria-hidden
              >
                <defs>
                  <linearGradient id="hero-underline-grad" x1="0" x2="1">
                    <stop stopColor="#C0392B" />
                    <stop offset="0.5" stopColor="#8B0000" />
                    <stop offset="1" stopColor="#C9A961" />
                  </linearGradient>
                </defs>
                <path
                  pathLength="1"
                  d="M6 14C120 4 300 3 514 12"
                  style={{
                    fill: "none",
                    stroke: "url(#hero-underline-grad)",
                    strokeWidth: 5,
                    strokeLinecap: "round",
                    strokeDasharray: 1,
                    strokeDashoffset: 1,
                    animation: reduced ? "none" : "floo-underline-draw 1.2s 0.6s ease forwards",
                  }}
                />
              </svg>
            </span>
          </span>
        </motion.h1>

        {/* Byline */}
        <motion.p
          variants={fadeUp}
          className="mt-8 font-display text-[0.9rem] italic text-ink-soft border-l-2 border-primary pl-3 text-left max-w-xs mx-auto"
        >
          By {PERSON.name} — {PERSON.role}, {PERSON.city}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="mt-5 mx-auto max-w-2xl text-[1.0625rem] leading-[1.82] text-ink-soft"
        >
          A versatile full-stack developer with {PERSON.experience.toLowerCase()} of professional
          experience in MERN stack, Next.js and Shopify — building modern, scalable and
          high-performance web applications and e-commerce solutions, while crafting engaging
          designs and marketing assets with Canva.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="eyebrow group inline-flex items-center gap-2 border-2 border-ink bg-ink px-7 py-3.5 text-[10.5px] text-paper tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View my work
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={PERSON.resume}
            download
            className="eyebrow inline-flex items-center gap-2 border-2 border-primary px-7 py-3.5 text-[10.5px] text-primary tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Download className="size-3.5" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="eyebrow link-underline py-2 px-2 text-[10.5px] text-primary tracking-[0.18em]"
          >
            Hire me →
          </a>
        </motion.div>

        {/* Socials */}
        <motion.ul
          variants={fadeUp}
          className="mt-8 flex items-center justify-center gap-2.5"
          aria-label="Social links"
        >
          <li className="eyebrow text-[10px] text-muted-foreground mr-1 tracking-[0.2em]">Follow</li>
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex size-9 items-center justify-center border border-border text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-paper"
              >
                <Icon className="size-3.5" />
              </a>
            </li>
          ))}
        </motion.ul>

        {/* ── Composer bar ── */}
        <motion.div variants={fadeUp} className="relative mx-auto mt-10 w-full max-w-[580px]">
          {/* Radial fade behind composer */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-20 -inset-y-6 -z-10"
            style={{ background: "radial-gradient(closest-side, var(--paper) 40%, transparent)" }}
          />
          <p className="mb-3 eyebrow text-[10px] text-muted-foreground tracking-[0.22em]">
            Let's build something together
          </p>
          <div className="relative border border-border bg-card p-3 pl-5 text-left shadow-paper">
            {/* Animated border glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 border border-primary/20"
              style={{ animation: reduced ? "none" : "floo-orb-spin 6s linear infinite" }}
            />
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1 text-[16px] text-ink-soft font-serif">
                Let's build{" "}
                <b id="hero-composer-thing" className="font-semibold text-ink">
                  a full-stack app
                </b>
                <i
                  className="ml-0.5 inline-block w-0.5 bg-primary align-[-3px]"
                  style={{
                    height: "18px",
                    animation: reduced ? "none" : "caret-blink 1s step-end infinite",
                  }}
                />
              </div>
              <a
                href="#contact"
                className="eyebrow inline-flex h-[42px] shrink-0 items-center gap-2 bg-primary px-5 text-[10px] text-primary-foreground tracking-[0.18em] transition-colors hover:bg-primary/80"
              >
                Start
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Tech marquee ── */}
      <div
        className="relative z-10 overflow-hidden border-t border-border bg-paper-alt py-3.5"
        aria-hidden
        style={{
          maskImage: "linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)",
          WebkitMaskImage: "linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)",
        }}
      >
        <motion.div
          className="flex w-max gap-12 whitespace-nowrap"
          {...loopProps(reduced,
            { x: ["0%", "-50%"] },
            { duration: 28, repeat: Infinity, ease: "linear" }
          )}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="eyebrow flex items-center gap-12 text-[10px] text-muted-foreground tracking-[0.22em]">
              {item}
              <span className="size-1 rotate-45 bg-primary" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 border-t-2 border-ink bg-paper-alt"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={`px-4 py-6 text-center sm:py-8 ${
                i % 2 === 0 ? "border-r border-border" : "sm:border-r sm:border-border"
              } ${i < 2 ? "border-b border-border sm:border-b-0" : ""} ${
                i === STATS.length - 1 ? "sm:border-r-0" : ""
              }`}
            >
              <p className="font-display text-[2.2rem] font-black text-primary sm:text-[2.6rem] lg:text-[3rem] leading-none">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="eyebrow mt-2 text-[10px] text-muted-foreground tracking-[0.2em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Walking crowd ── */}
      <div
        ref={crowdRef}
        aria-hidden
        className="pointer-events-none absolute bottom-[88px] left-0 right-0 z-[3] h-[38vh] overflow-hidden"
        style={{
          maskImage: "linear-gradient(to top, transparent 0%, #000 30%, #000 80%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, transparent 0%, #000 30%, #000 80%, transparent 100%)",
          opacity: 0.55,
        }}
      />
    </section>
  );
}
