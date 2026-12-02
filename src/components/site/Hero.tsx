import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
} from "lucide-react";
import { PERSON, STATS } from "./data";
import { fadeUp, stagger } from "./motion";
import { CountUp } from "./CountUp";

// three.js is loaded only in the browser, after the hero paints — keeps first paint fast
const HeroScene = lazy(() => import("./HeroScene"));

const ROLES = [
  "Full-Stack Developer",
  "Shopify Developer",
  "Next.js Engineer",
  "MERN Stack Developer",
];

const MARQUEE_ITEMS = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "TypeScript",
  "Shopify Liquid",
  "Tailwind CSS",
  "REST APIs",
  "Canva",
];

const SOCIALS = [
  { label: "GitHub", href: PERSON.github, icon: Github },
  { label: "LinkedIn", href: PERSON.linkedin, icon: Linkedin },
  { label: "Email", href: "#contact", icon: Mail },
];

function useTypewriter(roles: string[], disabled: boolean) {
  const [text, setText] = useState(disabled ? (roles[0] ?? "") : "");
  const [phase, setPhase] = useState<"start" | "typing" | "holding" | "deleting">("start");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (disabled) {
      setText(roles[0] ?? "");
      return;
    }
    const current = roles[index] ?? "";
    let t: ReturnType<typeof setTimeout> | undefined;

    if (phase === "start") {
      t = setTimeout(() => setPhase("typing"), 500);
    } else if (phase === "typing") {
      if (text.length < current.length) {
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), 55);
      } else {
        setPhase("holding");
      }
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("deleting"), 1800);
    } else if (text.length > 0) {
      t = setTimeout(() => setText(current.slice(0, text.length - 1)), 30);
    } else {
      setIndex((i) => (i + 1) % roles.length);
      setPhase("typing");
    }
    return () => clearTimeout(t);
  }, [text, phase, index, roles, disabled]);

  return { text, active: phase === "typing" || phase === "deleting" };
}

export function Hero() {
  const reduced = !!useReducedMotion();
  const { text, active } = useTypewriter(ROLES, reduced);
  const [paused, setPaused] = useState(false);
  const [sceneMounted, setSceneMounted] = useState(false);

  useEffect(() => {
    setSceneMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-paper" aria-labelledby="hero-headline">
      {/* Background: soft glow + subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(139,0,0,0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 90% 60%, rgba(139,0,0,0.05) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--ink) 1px, transparent 1px), linear-gradient(to bottom, var(--ink) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, #000 35%, transparent 88%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 40%, #000 35%, transparent 88%)",
        }}
      />

      {/* ── Main content ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:min-h-[calc(100svh-120px)] lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:py-24"
      >
        {/* LEFT — text */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          {/* Available pill */}
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 border border-border bg-card/80 px-3.5 py-1.5 text-[12px] text-ink-soft backdrop-blur"
          >
            <span className="relative flex size-2">
              <span
                className={`absolute inline-flex size-full rounded-full bg-emerald-500/70 ${reduced || paused ? "" : "animate-ping"}`}
              />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Available for new projects
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            id="hero-headline"
            className="font-display text-[clamp(2.1rem,6.2vw,4.5rem)] font-black leading-[1.08] tracking-[-0.02em] text-ink"
          >
            <span className="sr-only">I build as a {ROLES.join(", ")}</span>
            <span aria-hidden="true">
              <span className="mb-2 block text-[0.55em] font-semibold italic tracking-normal text-ink-soft">
                I build as a
              </span>
              {/* min-height prevents layout jump while the text is deleted/typed */}
              <span className="relative inline-block min-h-[1.1em] break-words">
                {text}
                <span
                  className="ml-0.5 inline-block w-[3px] translate-y-[-0.05em] bg-primary align-baseline"
                  style={{
                    height: "0.85em",
                    animation:
                      active || reduced || paused ? "none" : "caret-blink 1.1s step-end infinite",
                  }}
                />
              </span>
            </span>
          </motion.h1>

          {/* Accent bar */}
          <motion.div variants={fadeUp} className="mx-auto mt-5 h-[3px] w-14 bg-primary lg:mx-0" />

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-[1.8] text-ink-soft sm:text-[1.02rem] lg:mx-0"
          >
            A versatile full-stack developer with {PERSON.experience.toLowerCase()} of professional
            experience in MERN stack, Next.js and Shopify, building modern, scalable web
            applications and e-commerce solutions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="eyebrow group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 text-[10.5px] tracking-[0.18em] text-paper shadow-[0_8px_24px_-10px_rgba(139,0,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View my work
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PERSON.resume}
              download
              className="eyebrow inline-flex items-center justify-center gap-2 border border-border bg-card px-6 py-3.5 text-[10.5px] tracking-[0.18em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Download className="size-3.5" />
              Resume
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={fadeUp}
            className="mt-7 flex items-center justify-center gap-2 lg:justify-start"
          >
            <span className="eyebrow mr-1 text-[9.5px] tracking-[0.2em] text-muted-foreground">
              Follow
            </span>
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex size-10 items-center justify-center border border-border bg-card/60 text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-paper sm:size-9"
              >
                <Icon className="size-4 sm:size-3.5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — full-width 3D scene (visible on every screen size) */}
        <motion.div variants={fadeUp} className="order-1 flex flex-col lg:order-2">
          <div className="relative w-full">
            {/* Corner brackets */}
            <span
              aria-hidden
              className="absolute -left-3 -top-3 size-6 border-l-2 border-t-2 border-primary"
            />
            <span
              aria-hidden
              className="absolute -bottom-3 -right-3 size-6 border-b-2 border-r-2 border-primary"
            />

            {/* Scene fills the whole column, knot always fully framed */}
            <div className="h-[320px] w-full overflow-hidden border border-border shadow-paper sm:h-[400px] lg:h-[min(62vh,540px)]">
              {sceneMounted && (
                <Suspense fallback={null}>
                  <HeroScene paused={paused} reduced={reduced} />
                </Suspense>
              )}
            </div>

            {/* Caption */}
            <div className="border-x border-b border-border bg-card px-3 py-2">
              <p className="truncate font-serif text-[11px] italic text-muted-foreground">
                Interactive 3D · rendered live with three.js
              </p>
            </div>
          </div>

          {/* Pause motion */}
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="eyebrow mt-8 inline-flex items-center gap-2 self-center border border-border bg-card/70 px-3 py-1.5 text-[9.5px] tracking-[0.2em] text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:self-start"
            >
              {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          )}
        </motion.div>

        {/* Scroll cue (desktop only) */}
        <a
          href="#projects"
          aria-label="Scroll to projects"
          className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary lg:block"
        >
          <ArrowDown className={`size-4 ${reduced || paused ? "" : "animate-bounce"}`} />
        </a>
      </motion.div>

      {/* ── Tech marquee ── */}
      <div
        className="relative overflow-hidden border-t border-border bg-paper-alt py-3"
        aria-hidden
        style={{
          maskImage: "linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)",
          WebkitMaskImage: "linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)",
        }}
      >
        <div
          className="flex w-max whitespace-nowrap"
          style={
            reduced
              ? { animation: "none" }
              : {
                  animation: "ticker-scroll 28s linear infinite",
                  animationPlayState: paused ? "paused" : "running",
                }
          }
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="eyebrow flex items-center gap-8 pr-8 text-[10px] tracking-[0.22em] text-muted-foreground sm:gap-12 sm:pr-12"
            >
              {item}
              <span className="size-1 rotate-45 bg-primary/50" />
            </span>
          ))}
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="relative border-t border-border bg-paper-alt">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:grid-cols-4 sm:px-6"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={[
                "border-border px-4 py-6 text-center sm:py-8",
                i % 2 === 0 ? "border-r" : "",
                i < 2 ? "border-b" : "",
                "sm:border-b-0",
                i < STATS.length - 1 ? "sm:border-r" : "sm:border-r-0",
              ].join(" ")}
            >
              <p className="font-display text-[2rem] font-black leading-none text-primary sm:text-[2.4rem]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="eyebrow mt-2 text-[9.5px] tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
