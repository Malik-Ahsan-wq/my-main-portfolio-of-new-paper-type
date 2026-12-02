import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PERSON, STATS } from "./data";
import { fadeUp, stagger, EASE } from "./motion";
import { CountUp } from "./CountUp";
import heroPortrait from "@/assets/hero-portrait.png";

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
  { label: "GitHub",   href: PERSON.github,  icon: Github   },
  { label: "LinkedIn", href: PERSON.linkedin, icon: Linkedin },
  { label: "Email",    href: "#contact",       icon: Mail     },
];

function useTypewriter(roles: string[], disabled: boolean) {
  const [text, setText]   = useState(disabled ? (roles[0] ?? "") : "");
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

export function Hero() {
  const reduced = !!useReducedMotion();
  const { text, active } = useTypewriter(ROLES, reduced);

  return (
    <section
      className="relative overflow-hidden bg-paper"
      aria-labelledby="hero-headline"
    >
      {/* Soft radial glow — very subtle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(139,0,0,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Main content ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16"
      >
        {/* LEFT — text */}
        <div>
          {/* Available pill */}
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 border border-border bg-card px-3.5 py-1.5 text-[12px] text-ink-soft"
          >
            <span className="relative flex size-2">
              <span className={`absolute inline-flex size-full rounded-full bg-emerald-500/70 ${reduced ? "" : "animate-ping"}`} />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Available for new projects
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            id="hero-headline"
            className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-[1.08] tracking-[-0.02em] text-ink"
          >
            <span className="sr-only">I build as a {ROLES.join(", ")}</span>
            <span aria-hidden="true">
              <span className="block text-ink-soft font-semibold italic text-[0.55em] mb-2 tracking-normal">
                I build as a
              </span>
              <span className="relative inline-block">
                {text}
                <span
                  className="ml-0.5 inline-block w-[3px] translate-y-[-0.05em] bg-primary align-baseline"
                  style={{
                    height: "0.85em",
                    animation: active || reduced ? "none" : "caret-blink 1.1s step-end infinite",
                  }}
                />
              </span>
            </span>
          </motion.h1>

          {/* Red accent bar */}
          <motion.div
            variants={fadeUp}
            className="mt-5 h-[3px] w-14 bg-primary"
          />

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-[1rem] leading-[1.8] text-ink-soft"
          >
            A versatile full-stack developer with {PERSON.experience.toLowerCase()} of
            professional experience in MERN stack, Next.js and Shopify — building modern,
            scalable web applications and e-commerce solutions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="eyebrow group inline-flex items-center gap-2 bg-primary px-6 py-3 text-[10.5px] text-paper tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/85"
            >
              View my work
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PERSON.resume}
              download
              className="eyebrow inline-flex items-center gap-2 border border-border bg-card px-6 py-3 text-[10.5px] text-ink tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <Download className="size-3.5" />
              Resume
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={fadeUp}
            className="mt-7 flex items-center gap-2"
          >
            <span className="eyebrow text-[9.5px] text-muted-foreground tracking-[0.2em] mr-1">
              Follow
            </span>
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex size-8 items-center justify-center border border-border text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-paper"
              >
                <Icon className="size-3.5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — portrait */}
        <motion.div
          variants={fadeUp}
          className="hidden lg:block"
        >
          <div className="relative w-[260px] xl:w-[300px]">
            {/* Photo */}
            <div className="overflow-hidden border border-border bg-muted shadow-paper">
              <div className="aspect-[3/4]">
                <img
                  src={heroPortrait}
                  alt={`${PERSON.name} — ${PERSON.role}`}
                  className="size-full object-cover object-top"
                />
              </div>
            </div>
            {/* Caption */}
            <div className="border-x border-b border-border bg-card px-3 py-2">
              <p className="font-serif text-[11px] italic text-muted-foreground">
                {PERSON.name} — {PERSON.role}
              </p>
            </div>
            {/* Available badge */}
            <span className="absolute right-0 top-0 bg-primary px-2.5 py-1 font-sans text-[9px] font-bold tracking-[0.2em] text-primary-foreground uppercase">
              Available
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Tech marquee ── */}
      <div
        className="overflow-hidden border-t border-border bg-paper-alt py-3"
        aria-hidden
        style={{
          maskImage: "linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)",
          WebkitMaskImage: "linear-gradient(to right,transparent,#000 6%,#000 94%,transparent)",
        }}
      >
        <motion.div
          className="flex w-max gap-12 whitespace-nowrap"
          animate={reduced ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="eyebrow flex items-center gap-12 text-[10px] text-muted-foreground tracking-[0.22em]"
            >
              {item}
              <span className="size-1 rotate-45 bg-primary/50" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <div className="border-t border-border bg-paper-alt">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:grid-cols-4"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={[
                "px-4 py-6 text-center sm:py-8",
                i % 2 === 0 ? "border-r border-border" : "",
                i < 2 ? "border-b border-border sm:border-b-0" : "",
                i === 1 ? "sm:border-r sm:border-border" : "",
                i === 3 ? "sm:border-r-0" : "",
              ].filter(Boolean).join(" ")}
            >
              <p className="font-display text-[2rem] font-black leading-none text-primary sm:text-[2.4rem]">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="eyebrow mt-2 text-[9.5px] text-muted-foreground tracking-[0.2em]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
