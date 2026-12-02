import { motion } from "motion/react";
import { SKILL_GROUPS, SOFT_SKILLS, TICKER } from "./data";
import { fadeUp, stagger, viewportOnce } from "./motion";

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
              <span className="font-sans text-[10px] font-semibold text-gold">
                ▲ {s.value}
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
        </motion.div>

        {/* ── Skill groups grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className={[
                "border-t-2 border-ink px-0 pb-8 pt-5",
                /* right border on col 1 & 2 of 3-col layout */
                i % 3 !== 2 ? "lg:border-r lg:border-r-border lg:pr-6 lg:pl-0" : "lg:pl-6",
                /* right border on col 1 of 2-col layout, reset at lg */
                i % 2 === 0 ? "sm:border-r sm:border-r-border sm:pr-6 lg:border-r-0 lg:pr-0" : "sm:pl-6 lg:pl-0",
                /* left padding for col 2 in 3-col, col 3 gets its own pl-6 */
                i % 3 === 1 ? "lg:px-6" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {/* Group title */}
              <h3 className="font-display text-[1rem] font-black uppercase tracking-[0.06em] text-ink mb-4">
                {group.title}
              </h3>

              {/* Items */}
              <ul className="space-y-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 border-b border-border py-2 last:border-0 text-[13.5px] text-ink-soft leading-snug"
                  >
                    <span className="size-1 shrink-0 rotate-45 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* ── Soft skills ── */}
        <motion.div variants={fadeUp} className="mt-10 border-t-2 border-ink pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow text-[10px] text-primary tracking-[0.25em] mr-2">
              Soft Skills
            </span>
            {SOFT_SKILLS.map((skill) => (
              <span
                key={skill}
                className="eyebrow border border-border bg-card px-4 py-2 text-[10px] text-ink tracking-[0.18em] transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
