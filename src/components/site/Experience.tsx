import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCE, PERSON } from "./data";
import { fadeUp, stagger, viewportOnce } from "./motion";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-ink/80 bg-paper-alt"
      aria-labelledby="career-title"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20"
      >
        {/* Section header */}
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
            <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.2em] hidden sm:block">
              {PERSON.experience} Experience
            </span>
          </div>
          <div className="h-px bg-ink mt-[3px]" />
          <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">
            Professional experience and education — full-stack engineering, Shopify development and
            production deployment across companies and freelance engagements.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* Timeline */}
          <div className="relative border-l-2 border-ink pl-7 sm:pl-9">
            {EXPERIENCE.map((job, i) => (
              <motion.article
                key={`${job.company}-${i}`}
                variants={fadeUp}
                className="group relative mb-8 last:mb-0"
              >
                <span
                  aria-hidden
                  className="absolute -left-[33px] top-5 size-3.5 border-2 border-ink bg-paper transition-colors duration-300 group-hover:bg-primary sm:-left-[39px]"
                />
                <div className="border border-border bg-card p-5 shadow-paper transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-paper-lift sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-3 mb-3">
                    <h3 className="font-display text-[1.1rem] font-black leading-tight text-ink">
                      {job.role}
                    </h3>
                    <span className="eyebrow text-[10px] shrink-0 text-primary tracking-[0.2em]">{job.period}</span>
                  </div>
                  <p className="flex flex-wrap items-center gap-1.5 text-[14px] font-semibold text-ink mb-3">
                    <Briefcase className="size-3.5 text-primary" aria-hidden />
                    {job.company}
                    <span className="font-normal text-muted-foreground text-[13px]">— {job.location}</span>
                  </p>
                  <ul className="space-y-2 text-[14px] leading-relaxed text-ink-soft">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden className="mt-[4px] shrink-0 text-primary text-[11px]">§</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <motion.aside variants={fadeUp} className="h-fit space-y-6">
            {/* Education */}
            <div className="border border-border bg-card p-6 shadow-paper">
              <div className="flex items-center gap-2 border-b-[3px] border-ink pb-2 mb-4">
                <GraduationCap className="size-4 text-primary" aria-hidden />
                <h3 className="eyebrow text-[10px] tracking-[0.22em]">Education</h3>
              </div>
              <ul className="space-y-0">
                {EDUCATION.map((edu) => (
                  <li
                    key={edu.degree}
                    className="border-b border-border py-3.5 last:border-0 last:pb-0"
                  >
                    <p className="text-[14.5px] font-semibold leading-snug text-ink">{edu.degree}</p>
                    <p className="mt-0.5 text-[13px] text-muted-foreground">{edu.school}</p>
                    <p className="eyebrow mt-1.5 text-[10px] text-primary tracking-[0.2em]">{edu.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Availability card */}
            <div className="relative overflow-hidden border-2 border-ink bg-ink p-6 text-paper shadow-paper">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-primary/15"
              />
              <h3 className="eyebrow text-[10px] text-gold tracking-[0.25em]">The Outlook</h3>
              <p className="mt-3 font-display text-[1.15rem] italic leading-[1.45]">
                Currently available for freelance Shopify stores, full-stack projects and e-commerce
                builds — delivered with precision, on time.
              </p>
              <div className="mt-5 flex items-center gap-2 border-t border-paper/15 pt-4">
                <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden />
                <p className="eyebrow text-[10px] text-paper/80 tracking-[0.18em]">Open to work — {PERSON.city}</p>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
