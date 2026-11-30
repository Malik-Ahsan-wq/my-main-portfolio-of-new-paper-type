import { motion } from "motion/react";
import { SKILL_GROUPS, SOFT_SKILLS, TICKER } from "./data";
import { fadeUp, stagger, viewportOnce } from "./motion";

export function Skills() {
  const items = [...TICKER, ...TICKER];

  return (
    <section id="skills" className="border-b border-ink/80" aria-labelledby="skills-title">
      {/* Market ticker */}
      <div className="overflow-hidden border-b-2 border-ink bg-ink py-3 group">
        <div
          className="flex w-max gap-12 whitespace-nowrap"
          style={{ animation: "ticker-scroll 48s linear infinite" }}
        >
          {items.map((s, i) => (
            <span key={`${s.name}-${i}`} className="eyebrow flex items-center gap-2.5 text-[10px] text-paper tracking-[0.2em]">
              {s.name}
              <span className={`font-sans text-[10px] font-semibold ${s.up ? "text-gold" : "text-paper/50"}`}>
                {s.up ? "▲" : "▼"} {s.value}
              </span>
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
        {/* Section header */}
        <motion.div variants={fadeUp} className="mb-10">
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
            <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.2em] hidden sm:block">
              Daily Close
            </span>
          </div>
          <div className="h-px bg-ink mt-[3px]" />
        </motion.div>

        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3 border-t-0">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className={`border-t-2 border-ink pt-5 pb-7 ${
                i % 3 !== 2 ? "lg:border-r lg:border-r-border lg:pr-6" : ""
              } ${i % 2 !== 1 ? "sm:border-r sm:border-r-border sm:pr-6 lg:border-r-0 lg:pr-0" : ""} ${
                i % 3 !== 2 ? "lg:border-r lg:border-r-border lg:pr-6" : ""
              } ${i < SKILL_GROUPS.length - (SKILL_GROUPS.length % 3 || 3) ? "" : ""}`}
            >
              <h3 className="font-display text-[1.1rem] font-black text-ink mb-3">{group.title}</h3>
              <ul className="space-y-0">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 border-b border-border py-2 last:border-0 text-[14px] text-ink-soft leading-snug">
                    <span className="text-primary shrink-0 mt-0.5 text-[11px]">§</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Soft skills */}
        <motion.div variants={fadeUp} className="mt-10 border-t-2 border-ink pt-5">
          <h3 className="font-display text-[1.1rem] font-black text-ink mb-4">Soft Skills</h3>
          <ul className="flex flex-wrap gap-2">
            {SOFT_SKILLS.map((skill) => (
              <li
                key={skill}
                className="eyebrow border border-border bg-card px-4 py-2.5 text-[10px] text-ink tracking-[0.18em] transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
