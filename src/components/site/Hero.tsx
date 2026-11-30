import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { MotionProps } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PERSON, STATS, heroPortrait } from "./data";
import { fadeUp, stagger } from "./motion";
import { CountUp } from "./CountUp";

/* ──────────────────────────────────────────────────────────────
 * HERO CONFIG — edit this block to customize the whole section.
 * Every feature below can be switched on/off or re-worded here
 * without touching the component code.
 * ────────────────────────────────────────────────────────────── */
const HERO_CONFIG = {
  badge: {
    show: true,
    label: "Featured",
    // Small status pill shown under the badge
    status: { show: true, text: "Available for new projects" },
  },

  eyebrow: "MERN Stack · Next.js · Shopify",

  headline: {
    // Static first line, followed by a typewriter that cycles through `roles`
    prefix: "I build as a",
    roles: [
      "Full-Stack Developer",
      "Shopify Developer",
      "Next.js Engineer",
      "MERN Stack Developer",
    ],
    typeSpeed: 55, // ms per character while typing
    deleteSpeed: 30, // ms per character while deleting
    holdDelay: 1700, // ms to pause once a role is fully typed
    startDelay: 400,
    loop: true, // false = stop on the last role
  },

  description: (experience: string) =>
    `A versatile full-stack developer with ${experience} of professional experience in MERN stack, Next.js and Shopify — building modern, scalable and high-performance web applications and e-commerce solutions, while crafting engaging designs and marketing assets with Canva.`,

  ctas: {
    primary: { label: "View my work", href: "#projects" },
    secondary: { label: "Hire me", href: "#contact" },
    resume: { show: true, label: "Download Resume" },
  },

  socials: {
    show: true,
    items: [
      { label: "GitHub", href: "https://github.com/", icon: Github },
      { label: "LinkedIn", href: "https://linkedin.com/", icon: Linkedin },
      { label: "Email", href: "#contact", icon: Mail },
    ] as { label: string; href: string; icon: LucideIcon }[],
  },

  techMarquee: {
    show: true,
    speedSeconds: 28,
    items: [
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
    ],
  },

  portrait: {
    tilt: true, // 3D mouse-follow tilt on desktop
    grayscaleUntilHover: true,
    spinningBorder: true,
    captionYear: 2026,
    floatingBadges: [
      { text: "MERN", position: "-left-3 top-8 sm:-left-6" },
      { text: "Shopify", position: "-right-3 top-1/3 sm:-right-6" },
      { text: "Next.js", position: "-left-3 bottom-24 sm:-left-6" },
    ],
  },

  background: {
    grid: true,
    glow: true,
  },

  stats: { show: true },
  scrollCue: { show: true, href: "#projects" },
};

type TypewriterOptions = Omit<typeof HERO_CONFIG.headline, "prefix" | "roles">;

/* ───────────────────────── Motion helper ─────────────────────────
 * Returns looping animation props, or nothing at all when the visitor
 * prefers reduced motion (safe with `exactOptionalPropertyTypes`).
 */
function loopProps(
  reduced: boolean,
  animate: MotionProps["animate"],
  transition: MotionProps["transition"],
): MotionProps {
  return reduced ? {} : { animate, transition };
}

/* ───────────────────────── Rotating typewriter ───────────────────────── */

function useRotatingTypewriter(roles: string[], options: TypewriterOptions, disabled: boolean) {
  const { typeSpeed, deleteSpeed, holdDelay, startDelay, loop } = options;
  const firstRole = roles[0] ?? "";

  const [text, setText] = useState(disabled ? firstRole : "");
  const [phase, setPhase] = useState<"start" | "typing" | "holding" | "deleting">("start");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (disabled || roles.length === 0) {
      setText(firstRole);
      return;
    }

    const current = roles[index] ?? "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    switch (phase) {
      case "start":
        timer = setTimeout(() => setPhase("typing"), startDelay);
        break;

      case "typing":
        if (text.length < current.length) {
          timer = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
        } else if (loop || index < roles.length - 1) {
          setPhase("holding");
        }
        break;

      case "holding":
        timer = setTimeout(() => setPhase("deleting"), holdDelay);
        break;

      case "deleting":
        if (text.length > 0) {
          timer = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
        } else {
          setIndex((i) => (i + 1) % roles.length);
          setPhase("typing");
        }
        break;
    }

    return () => clearTimeout(timer);
  }, [text, phase, index, roles, firstRole, typeSpeed, deleteSpeed, holdDelay, startDelay, loop, disabled]);

  return { text, typing: phase === "typing" || phase === "deleting" };
}

/* ───────────────────────── Tilt portrait ───────────────────────── */

function TiltFrame({ children, enabled }: { children: React.ReactNode; enabled: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 140, damping: 18 });
  const springY = useSpring(y, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);

  if (!enabled) return <div>{children}</div>;

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          const rect = ref.current?.getBoundingClientRect();
          if (!rect) return;
          x.set((e.clientX - rect.left) / rect.width - 0.5);
          y.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function Hero() {
  const reduced = !!useReducedMotion();
  const cfg = HERO_CONFIG;
  const { text, typing } = useRotatingTypewriter(cfg.headline.roles, cfg.headline, reduced);

  return (
    <section
      className="relative overflow-hidden border-b border-ink/80"
      aria-labelledby="hero-headline"
    >
      {/* ── Decorative background ── */}
      {cfg.background.grid && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--ink) 1px, transparent 1px), linear-gradient(to bottom, var(--ink) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 90% 80% at 50% 30%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 30%, #000 30%, transparent 100%)",
          }}
        />
      )}
      {cfg.background.glow && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 size-[500px] rounded-full bg-primary/10 blur-[80px]"
          {...loopProps(
            reduced,
            { scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] },
            { duration: 10, repeat: Infinity, ease: "easeInOut" },
          )}
        />
      )}

      {/* ── Main content ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-28"
      >
        {/* Text column */}
        <div className="order-2 lg:order-1">
          <motion.div variants={fadeUp} className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            {cfg.badge.show && (
              <span className="eyebrow bg-primary px-3 py-1 text-primary-foreground text-[10px] tracking-[0.22em]">
                ★ {cfg.badge.label}
              </span>
            )}
            <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.22em]">{cfg.eyebrow}</span>
          </motion.div>

          {cfg.badge.status.show && (
            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-2 border border-border bg-paper-alt px-3.5 py-2 text-xs font-medium text-ink-soft"
            >
              <span className="relative flex size-2">
                <span
                  className={`absolute inline-flex size-full rounded-full bg-emerald-500/70 ${
                    reduced ? "" : "animate-ping"
                  }`}
                />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {cfg.badge.status.text}
            </motion.div>
          )}

          <motion.h1
            variants={fadeUp}
            id="hero-headline"
            className="font-display text-[clamp(2.4rem,7.5vw,5rem)] font-black leading-[1.02] tracking-[-0.02em]"
          >
            <span className="block text-[0.38em] font-semibold italic tracking-[0.04em] text-ink-soft mb-1">
              {cfg.headline.prefix}
            </span>
            <span className="block min-h-[2.1em] sm:min-h-[1.1em]">
              <span className="sr-only">{cfg.headline.roles.join(", ")}</span>
              <span aria-hidden="true">
                {text}
                <span
                  className="ml-0.5 inline-block w-[0.4ch] translate-y-[-0.05em] bg-primary align-baseline"
                  style={{
                    height: "0.85em",
                    animation: typing || reduced ? "none" : "caret-blink 1.1s step-end infinite",
                  }}
                />
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 font-display text-[0.95rem] italic text-ink-soft border-l-2 border-primary pl-3"
          >
            By {PERSON.name} — {PERSON.role}, {PERSON.city}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-[1.0625rem] leading-[1.8] text-ink-soft"
          >
            {cfg.description(PERSON.experience.toLowerCase())}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href={cfg.ctas.primary.href}
              className={`eyebrow group inline-flex items-center justify-center gap-2 border-2 border-ink bg-ink px-7 py-3.5 text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary ${FOCUS_RING}`}
            >
              {cfg.ctas.primary.label}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {cfg.ctas.resume.show && (
              <a
                href={PERSON.resume}
                download
                className={`eyebrow inline-flex items-center justify-center gap-2 border-2 border-primary px-7 py-3.5 text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-paper ${FOCUS_RING}`}
              >
                <Download className="size-4" />
                {cfg.ctas.resume.label}
              </a>
            )}

            <a
              href={cfg.ctas.secondary.href}
              className="eyebrow link-underline self-start py-2 text-primary sm:self-auto sm:px-2"
            >
              {cfg.ctas.secondary.label} →
            </a>
          </motion.div>

          {/* Socials */}
          {cfg.socials.show && (
            <motion.ul
              variants={fadeUp}
              className="mt-8 flex items-center gap-2.5"
              aria-label="Social links"
            >
              <li className="eyebrow text-[10px] text-muted-foreground mr-1 tracking-[0.2em]">Follow</li>
              {cfg.socials.items.map(({ label, href, icon: Icon }) => {
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`inline-flex size-9 items-center justify-center border border-border text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-paper ${FOCUS_RING}`}
                    >
                      <Icon className="size-3.5" />
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </div>

        {/* Portrait column */}
        <motion.figure
          variants={fadeUp}
          className="relative order-1 mx-auto w-full max-w-sm self-start sm:max-w-md lg:order-2 lg:max-w-none"
        >
          <TiltFrame enabled={cfg.portrait.tilt && !reduced}>
            <div className="group relative border-2 border-ink p-2.5 shadow-paper">
              {cfg.portrait.spinningBorder && (
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div
                    className="absolute -inset-1.5 border-2 border-dashed border-primary/50"
                    style={{ animation: reduced ? "none" : "border-spin 14s linear infinite" }}
                  />
                </div>
              )}
              {/* BREAKING badge */}
              <div className="absolute -top-3 left-4 z-10">
                <span className="eyebrow bg-primary px-2.5 py-1 text-[9px] text-primary-foreground tracking-[0.25em]">
                  ★ Featured
                </span>
              </div>
              <img
                src={heroPortrait}
                alt={`${PERSON.name} at his desk`}
                width={1200}
                height={912}
                fetchPriority="high"
                decoding="async"
                className={`w-full transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  cfg.portrait.grayscaleUntilHover ? "grayscale group-hover:grayscale-0" : ""
                }`}
              />
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 bg-ink/90 px-4 py-2.5 text-center backdrop-blur-[2px]">
                <p className="font-display text-sm font-black uppercase tracking-[0.18em] text-paper sm:text-base">
                  {PERSON.name}
                </p>
                <p className="eyebrow text-[9px] text-paper/60 mt-0.5 tracking-[0.2em]">{PERSON.role}</p>
              </div>

              {/* Floating tech badges */}
              {cfg.portrait.floatingBadges.map((badge, i) => (
                <motion.span
                  key={badge.text}
                  aria-hidden
                  className={`eyebrow pointer-events-none absolute border-2 border-ink bg-paper px-2.5 py-1 text-[10px] text-ink shadow-paper ${badge.position}`}
                  style={{ transform: "translateZ(40px)" }}
                  {...loopProps(
                    reduced,
                    { y: [0, -7, 0] },
                    { duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 },
                  )}
                >
                  {badge.text}
                </motion.span>
              ))}
            </div>
          </TiltFrame>
          <figcaption className="mt-3 border-t border-border pt-2.5 text-[12px] italic text-muted-foreground">
            <span className="font-semibold not-italic text-ink-soft">Fig 1.</span> — {PERSON.name} at work, {PERSON.city.split(",")[0]}, {cfg.portrait.captionYear}.
          </figcaption>
        </motion.figure>
      </motion.div>

      {/* ── Scroll cue ── */}
      {cfg.scrollCue.show && (
        <div className="relative hidden justify-center pb-6 lg:flex">
          <a
            href={cfg.scrollCue.href}
            aria-label="Scroll to projects"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <motion.span
              className="block"
              {...loopProps(
                reduced,
                { y: [0, 6, 0] },
                { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              )}
            >
              <ArrowDown className="size-5" />
            </motion.span>
          </a>
        </div>
      )}

      {/* ── Tech marquee ── */}
      {cfg.techMarquee.show && (
        <div
          className="relative overflow-hidden border-t border-border bg-paper-alt py-3.5"
          aria-hidden
          style={{
            maskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <motion.div
            className="flex w-max gap-12 whitespace-nowrap"
            {...loopProps(
              reduced,
              { x: ["0%", "-50%"] },
              { duration: cfg.techMarquee.speedSeconds, repeat: Infinity, ease: "linear" },
            )}
          >
            {[...cfg.techMarquee.items, ...cfg.techMarquee.items].map((item, i) => (
              <span key={`${item}-${i}`} className="eyebrow flex items-center gap-12 text-[10px] text-muted-foreground tracking-[0.22em]">
                {item}
                <span className="size-1 rotate-45 bg-primary" />
              </span>
            ))}
          </motion.div>
        </div>
      )}

      {/* ── Stats ── */}
      {cfg.stats.show && (
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative border-t-2 border-ink bg-paper-alt"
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
      )}
    </section>
  );
}