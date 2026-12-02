import { motion } from "motion/react";
import {
  Monitor,
  Server,
  ShoppingBag,
  Lock,
  Rocket,
  Palette,
  CheckCircle2,
  Brain,
  MessageSquare,
  Bug,
  ScanEye,
  type LucideIcon,
} from "lucide-react";
import { SKILL_GROUPS, SOFT_SKILLS, TICKER } from "./data";
import { fadeUp, stagger, viewportOnce, EASE } from "./motion";

/* ── Icon map — one icon per skill group (order matches SKILL_GROUPS) ── */
const GROUP_ICONS: LucideIcon[] = [
  Monitor,      // Frontend Development
  Server,       // Backend Development
  ShoppingBag,  // E-commerce & Shopify
  Lock,         // API & Authentication
  Rocket,       // Deployment & DevOps
  Palette,      // Canva & Design
];

/* ── Accent colors per group (Tailwind arbitrary values) ── */
const GROUP_ACCENTS = [
  { bg: "bg-blue-500/8",   border: "border-blue-500/20",   icon: "text-blue-500",   dot: "bg-blue-500"   },
  { bg: "bg-emerald-500/8",border: "border-emerald-500/20",icon: "text-emerald-500",dot: "bg-emerald-500" },
  { bg: "bg-primary/8",    border: "border-primary/20",    icon: "text-primary",    dot: "bg-primary"    },
  { bg: "bg-violet-500/8", border: "border-violet-500/20", icon: "text-violet-500", dot: "bg-violet-500" },
  { bg: "bg-amber-500/8",  border: "border-amber-500/20",  icon: "text-amber-500",  dot: "bg-amber-500"  },
  { bg: "bg-pink-500/8",   border: "border-pink-500/20",   icon: "text-pink-500",   dot: "bg-pink-500"   },
];

const SOFT_ICONS: LucideIcon[] = [Brain, ScanEye, MessageSquare, Bug];

const cardStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.55, ease: EASE } },
};

const itemVariant = {
  hidden: { opacity: 0, x: -10 },
  show:   { opacity: 1, x: 0,  transition: { duration: 0.35, ease: EASE } },
};

export function Skills() {
  const items = [...TICKER, ...TICKER];

  return (
    <section id="skills" className="border-b border-ink/80" aria-labelledby="skills-title">

      {/* ── Market ticker ── */}
      <div className="overflow-hidden border-b-2 border-ink bg-ink py-3">
        <div
          className="flex w-max gap-12 whitespace-nowrap"
          style={{ animation: "ticker-scroll 48s linear infinite" }}
        >
          {items.map((s, i) => (
            <span
              key={`${s.name}-${i}`}
              className="eyebrow flex items-center gap-2.5 text-[10px] text-paper tracking-[0.2em]"
            >
              {s.name}
              <span className="font-sans text-[10px] font-semibold text-gold">▲ {s.value}</span>
              <span className="size-1 rotate-45 bg-primary/60" />
            </span>
          ))}
        </div>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto max-w-6xl px-5 py-16 sm:py-20"
      >

        {/* ── Section header ── */}
        <motion.div variants={fadeUp} className="mb-12">
          <div className="flex items-baseline justify-between border-b-[3px] border-ink pb-0">
            <div className="flex items-baseline gap-4">
              <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">Markets</span>
              <h2
                id="skills-title"
                className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-black uppercase tracking-[0.04em] text-ink"
              >
                Core Competencies
              </h2>
            </div>
            <span className="eyebrow hidden text-[10px] text-muted-foreground tracking-[0.2em] sm:block">
              Daily Close
            </span>
          </div>
          <div className="mt-[3px] h-px bg-ink" />
          <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-ink-soft">
            A full spectrum of skills across frontend, backend, e-commerce and design —
            each honed through real-world production projects.
          </p>
        </motion.div>

        {/* ── Skill group cards ── */}
        <motion.div
          variants={cardStagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_GROUPS.map((group, i) => {
            const Icon   = GROUP_ICONS[i]!;
            const accent = GROUP_ACCENTS[i]!;

            return (
              <motion.div
                key={group.title}
                variants={cardVariant}
                whileHover={{ y: -5, transition: { duration: 0.25, ease: EASE } }}
                className="group relative flex flex-col overflow-hidden border border-border bg-card shadow-paper transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-paper-lift"
              >
                {/* Top accent bar */}
                <div className={`h-[3px] w-full ${accent.dot} opacity-70 transition-opacity duration-300 group-hover:opacity-100`} />

                {/* Card header */}
                <div className="flex items-start gap-3 px-5 pt-5 pb-4 border-b border-border">
                  <div className={`flex size-10 shrink-0 items-center justify-center border ${accent.border} ${accent.bg} transition-all duration-300 group-hover:scale-110`}>
                    <Icon className={`size-5 ${accent.icon}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[0.95rem] font-black uppercase tracking-[0.05em] text-ink leading-tight group-hover:text-primary transition-colors duration-300">
                      {group.title}
                    </h3>
                    <p className="eyebrow mt-0.5 text-[9px] text-muted-foreground tracking-[0.18em]">
                      {group.items.length} skills
                    </p>
                  </div>
                </div>

                {/* Items */}
                <motion.ul
                  variants={cardStagger}
                  className="flex flex-1 flex-col px-5 py-3"
                >
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      variants={itemVariant}
                      className="flex items-center gap-2.5 border-b border-border py-2 last:border-0 text-[13px] text-ink-soft leading-snug transition-colors duration-200 hover:text-ink"
                    >
                      <CheckCircle2 className={`size-3 shrink-0 ${accent.icon} opacity-70`} />
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Hover glow */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${accent.bg}`}
                  style={{ maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 0%, transparent 100%)" }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Soft skills ── */}
        <motion.div variants={fadeUp} className="mt-10 border-t-2 border-ink pt-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">Soft Skills</span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="flex flex-wrap gap-3">
            {SOFT_SKILLS.map((skill, i) => {
              const Icon = SOFT_ICONS[i] ?? CheckCircle2;
              return (
                <motion.div
                  key={skill}
                  whileHover={{ y: -3, transition: { duration: 0.2, ease: EASE } }}
                  className="group flex items-center gap-2.5 border border-border bg-card px-4 py-2.5 shadow-paper transition-[border-color,box-shadow] duration-300 hover:border-primary/50 hover:shadow-paper-lift"
                >
                  <Icon className="size-3.5 text-primary transition-transform duration-300 group-hover:scale-110" />
                  <span className="eyebrow text-[10px] text-ink tracking-[0.18em] transition-colors duration-300 group-hover:text-primary">
                    {skill}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
