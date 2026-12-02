import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  MapPin,
  CalendarDays,
  CheckCircle2,
  ArrowUpRight,
  Building2,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { EDUCATION, EXPERIENCE, PERSON } from "./data";
import { fadeUp, stagger, viewportOnce, EASE } from "./motion";

const PREVIEW = 2; // bullet points shown when collapsed

const childStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

const itemVariant = {
  hidden: { opacity: 0, x: -14 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

function JobCard({ job, index }: { job: typeof EXPERIENCE[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const hasMore = job.points.length > PREVIEW;
  const visible = open ? job.points : job.points.slice(0, PREVIEW);

  return (
    <motion.article variants={itemVariant} className="group relative">
      {/* Timeline node */}
      <div
        aria-hidden
        className="absolute -left-[46px] top-4 flex size-[20px] items-center justify-center border-2 border-ink bg-paper transition-colors duration-300 group-hover:border-primary group-hover:bg-primary sm:-left-[54px]"
      >
        <span className="font-sans text-[8px] font-black text-ink transition-colors duration-300 group-hover:text-paper">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Card */}
      <div className="border border-border bg-card shadow-paper transition-[transform,box-shadow,border-color] duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-paper-lift">

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border px-4 py-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[0.95rem] font-black leading-tight text-ink transition-colors duration-300 group-hover:text-primary">
              {job.role}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span className="flex items-center gap-1 text-[12px] font-semibold text-ink-soft">
                <Building2 className="size-3 text-primary" />
                {job.company}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <MapPin className="size-2.5" />
                {job.location}
              </span>
            </div>
          </div>
          <span className="eyebrow inline-flex shrink-0 items-center gap-1 border border-primary/25 bg-primary/5 px-2 py-0.5 text-[9px] text-primary tracking-[0.16em]">
            <CalendarDays className="size-2.5" />
            {job.period}
          </span>
        </div>

        {/* Bullet points */}
        <div className="px-4 py-3">
          <AnimatePresence initial={false}>
            <motion.ul
              key={open ? "open" : "closed"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="space-y-0"
            >
              {visible.map((point) => (
                <li
                  key={point}
                  className="flex gap-2 border-b border-border py-1.5 last:border-0 last:pb-0"
                >
                  <CheckCircle2 className="mt-[3px] size-3 shrink-0 text-primary" />
                  <span className="text-[12.5px] leading-[1.65] text-ink-soft">{point}</span>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          {/* Expand toggle */}
          {hasMore && (
            <button
              onClick={() => setOpen(!open)}
              className="mt-2.5 flex items-center gap-1.5 text-[10px] font-semibold text-primary tracking-[0.14em] uppercase transition-opacity hover:opacity-70"
            >
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <ChevronDown className="size-3.5" />
              </motion.span>
              {open ? "Show less" : `+${job.points.length - PREVIEW} more`}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-ink/80 bg-paper"
      aria-labelledby="career-title"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20"
      >

        {/* ── Section header ── */}
        <motion.div variants={fadeUp} className="mb-12">
          <div className="flex items-baseline justify-between border-b-[3px] border-ink pb-0">
            <div className="flex items-baseline gap-4">
              <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">Career</span>
              <h2
                id="career-title"
                className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-black uppercase tracking-[0.04em] text-ink"
              >
                The Career
              </h2>
            </div>
            <span className="eyebrow hidden text-[10px] text-muted-foreground tracking-[0.2em] sm:block">
              {PERSON.experience} Experience
            </span>
          </div>
          <div className="mt-[3px] h-px bg-ink" />
          <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-ink-soft">
            Full-stack engineering, Shopify development and production deployment across
            companies and freelance engagements.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_19rem]">

          {/* ── Timeline ── */}
          <div className="relative">
            {/* Animated vertical line */}
            <motion.div
              aria-hidden
              className="absolute left-[18px] top-0 w-[2px] origin-top bg-ink sm:left-[22px]"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 1.4, ease: EASE }}
              style={{ height: "100%" }}
            />

            <motion.div
              variants={childStagger}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="space-y-4 pl-12 sm:pl-14"
            >
              {EXPERIENCE.map((job, i) => (
                <JobCard key={`${job.company}-${i}`} job={job} index={i} />
              ))}
            </motion.div>
          </div>

          {/* ── Sidebar ── */}
          <motion.aside variants={fadeUp} className="h-fit space-y-4 lg:sticky lg:top-24">

            {/* Education */}
            <div className="border-2 border-ink bg-card shadow-paper">
              <div className="flex items-center gap-2 border-b-[3px] border-ink px-4 py-2.5">
                <GraduationCap className="size-3.5 text-primary" />
                <h3 className="eyebrow text-[10px] tracking-[0.22em] text-ink">Education</h3>
              </div>
              <ul className="divide-y divide-border">
                {EDUCATION.map((edu) => (
                  <li key={edu.degree} className="px-4 py-3">
                    <p className="text-[13px] font-semibold leading-snug text-ink">{edu.degree}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-muted-foreground">
                      <Building2 className="size-2.5 shrink-0" />
                      {edu.school}
                    </p>
                    <span className="eyebrow mt-1.5 inline-flex items-center gap-1 border border-primary/25 bg-primary/5 px-2 py-0.5 text-[9px] text-primary tracking-[0.16em]">
                      <CalendarDays className="size-2.5" />
                      {edu.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="relative overflow-hidden border-2 border-ink bg-ink p-5 text-paper shadow-paper"
            >
              <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/20 blur-2xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-6 -left-6 size-24 rounded-full bg-gold/10 blur-2xl" />
              <div className="relative">
                <span className="eyebrow flex items-center gap-1.5 text-[10px] text-gold tracking-[0.22em]">
                  <Sparkles className="size-3" /> The Outlook
                </span>
                <p className="mt-2.5 font-display text-[1rem] italic leading-[1.5]">
                  Available for freelance Shopify stores, full-stack projects and e-commerce
                  builds — on time, every time.
                </p>
                <div className="mt-3 flex items-center gap-1.5 border-t border-paper/15 pt-3">
                  <MapPin className="size-3 shrink-0 text-gold" />
                  <p className="eyebrow text-[9px] text-paper/70 tracking-[0.16em]">
                    Open to work — {PERSON.city}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="group mt-3 inline-flex items-center gap-1.5 border border-paper/30 px-3.5 py-2 text-[9px] font-semibold tracking-[0.16em] text-paper uppercase transition-colors duration-300 hover:border-gold hover:text-gold"
                >
                  Get in touch
                  <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>

          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
