import { motion } from "motion/react";
import { PERSON } from "./data";
import { fadeUp, stagger, viewportOnce } from "./motion";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-ink/80 bg-paper-alt"
      aria-labelledby="about-title"
    >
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
              <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">Section A</span>
              <h2
                id="about-title"
                className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-black uppercase tracking-[0.04em] text-ink"
              >
                About Me
              </h2>
            </div>
            <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.2em] hidden sm:block">
              Page 1 of 1
            </span>
          </div>
          <div className="h-px bg-ink mt-[3px]" />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          {/* Article body */}
          <motion.div variants={fadeUp}>
            <div className="lg:columns-2 lg:gap-10">
              <p className="dropcap text-[1.0625rem] leading-[1.82] text-ink break-inside-avoid">
                I am a versatile Full-Stack Developer with {PERSON.experience.toLowerCase()} of
                professional experience specializing in the MERN Stack, Next.js, Shopify Development
                and Canva Design. I build modern, scalable and high-performance web applications and
                e-commerce solutions, while also creating visually engaging designs and marketing
                assets that strengthen brands.
              </p>

              {/* Pull quote */}
              <figure className="my-8 border-y-[3px] border-ink py-5 break-inside-avoid">
                <div className="h-px bg-ink mb-5 -mt-[3px] hidden" />
                <blockquote className="font-display text-[1.35rem] italic leading-[1.45] text-ink">
                  "Clean code and compelling design are two sides of the same coin — together they
                  build experiences users trust."
                </blockquote>
                <figcaption className="mt-3 eyebrow text-[10px] text-muted-foreground tracking-[0.2em]">
                  — {PERSON.name}, {PERSON.role}
                </figcaption>
              </figure>

              <p className="text-[1.0625rem] leading-[1.82] text-ink-soft break-inside-avoid">
                I am proficient in MongoDB, Supabase SQL, Express.js, React.js, Next.js, Node.js and
                Shopify, with hands-on experience in RESTful APIs, secure authentication systems,
                responsive UI/UX, deployment and e-commerce optimization.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.82] text-ink-soft break-inside-avoid">
                I excel in collaborative, Agile environments, delivering clean, efficient code and
                visually appealing designs that enhance both functionality and user experience — from
                a single landing page to a fully managed Shopify store.
              </p>
            </div>
          </motion.div>

          {/* Sidebar info-box */}
          <motion.aside
            variants={fadeUp}
            className="h-fit border-2 border-ink bg-card p-6 shadow-paper"
          >
            <div className="border-b-[3px] border-ink pb-2 mb-4">
              <h3 className="eyebrow text-[10px] tracking-[0.25em] text-ink">Specialties</h3>
            </div>
            <ul className="space-y-0">
              {[
                "MERN stack development",
                "Shopify stores & themes",
                "RESTful APIs & auth systems",
                "E-commerce & SEO optimization",
                "PWA & web applications",
                "Canva design & marketing assets",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 border-b border-border py-2.5 last:border-0 last:pb-0">
                  <span className="text-primary mt-0.5 shrink-0">§</span>
                  <span className="text-[14.5px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-[12px] italic text-muted-foreground leading-relaxed">
                Delivering clean, efficient code and compelling design since {PERSON.since}.
              </p>
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
