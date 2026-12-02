import { motion } from "motion/react";
import {
  Code2,
  ShoppingBag,
  Plug,
  TrendingUp,
  Layers,
  Palette,
  MapPin,
  Calendar,
  Briefcase,
  Mail,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { PERSON } from "./data";
import { fadeUp, stagger, viewportOnce, EASE } from "./motion";
import heroPortrait from "@/assets/hero-portrait.png";

const SPECIALTIES = [
  { icon: Code2,       label: "MERN Stack",         sub: "React · Node · MongoDB" },
  { icon: ShoppingBag, label: "Shopify Dev",         sub: "Themes · Liquid · Apps" },
  { icon: Plug,        label: "REST APIs",           sub: "Auth · JWT · Webhooks" },
  { icon: TrendingUp,  label: "SEO & Performance",   sub: "Core Web Vitals · Speed" },
  { icon: Layers,      label: "Next.js & PWA",       sub: "SSR · ISR · App Router" },
  { icon: Palette,     label: "Canva & Design",      sub: "Branding · Marketing" },
];

const META = [
  { icon: MapPin,    value: PERSON.city },
  { icon: Calendar,  value: `Est. ${PERSON.since}` },
  { icon: Briefcase, value: PERSON.experience + " Experience" },
  { icon: Mail,      value: PERSON.email },
];

const TRAITS = [
  "Clean, maintainable code",
  "Pixel-perfect UI implementation",
  "Agile & collaborative mindset",
  "Fast delivery, zero compromise",
];

/* stagger variant for children */
const childStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.55, ease: EASE } },
};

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

        {/* ── Section header ── */}
        <motion.div variants={fadeUp} className="mb-12">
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
            <span className="eyebrow hidden text-[10px] text-muted-foreground tracking-[0.2em] sm:block">
              Page 1 of 1
            </span>
          </div>
          <div className="mt-[3px] h-px bg-ink" />
        </motion.div>

        {/* ── Main two-column layout ── */}
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">

          {/* LEFT — article body */}
          <div className="space-y-8">

            {/* Editorial body copy */}
            <motion.div variants={fadeUp}>
              <div className="lg:columns-2 lg:gap-10">
                <p className="dropcap break-inside-avoid text-[1.0625rem] leading-[1.82] text-ink">
                  I am a versatile Full-Stack Developer with {PERSON.experience.toLowerCase()} of
                  professional experience specialising in the MERN Stack, Next.js, Shopify
                  Development and Canva Design. I build modern, scalable and high-performance web
                  applications and e-commerce solutions, while crafting visually engaging designs
                  and marketing assets that strengthen brands.
                </p>

                {/* Pull quote */}
                <figure className="my-8 break-inside-avoid border-y-[3px] border-ink py-5">
                  <blockquote className="font-display text-[1.25rem] italic leading-[1.5] text-ink">
                    "Clean code and compelling design are two sides of the same coin — together
                    they build experiences users trust."
                  </blockquote>
                  <figcaption className="eyebrow mt-3 text-[10px] text-muted-foreground tracking-[0.2em]">
                    — {PERSON.name}, {PERSON.role}
                  </figcaption>
                </figure>

                <p className="break-inside-avoid text-[1.0625rem] leading-[1.82] text-ink-soft">
                  Proficient in MongoDB, Supabase, Express.js, React.js, Next.js, Node.js and
                  Shopify — with hands-on experience in RESTful APIs, secure auth systems,
                  responsive UI/UX, deployment pipelines and e-commerce optimisation.
                </p>
              </div>
            </motion.div>

            {/* ── Traits checklist ── */}
            <motion.ul
              variants={childStagger}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {TRAITS.map((t) => (
                <motion.li
                  key={t}
                  variants={cardVariant}
                  className="flex items-center gap-2.5 border border-border bg-card px-4 py-3 text-[13.5px] text-ink-soft transition-colors duration-300 hover:border-primary/40 hover:text-ink"
                >
                  <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                  {t}
                </motion.li>
              ))}
            </motion.ul>

            {/* ── Specialty icon cards ── */}
            <motion.div variants={fadeUp}>
              <p className="eyebrow mb-4 text-[10px] text-primary tracking-[0.25em]">
                Core Specialties
              </p>
              <motion.ul
                variants={childStagger}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {SPECIALTIES.map(({ icon: Icon, label, sub }) => (
                  <motion.li
                    key={label}
                    variants={cardVariant}
                    whileHover={{ y: -3, transition: { duration: 0.22, ease: EASE } }}
                    className="group flex flex-col gap-2 border border-border bg-card p-4 shadow-paper transition-[border-color,box-shadow] duration-300 hover:border-primary/50 hover:shadow-paper-lift"
                  >
                    <span className="flex size-8 items-center justify-center border border-border bg-muted transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/5">
                      <Icon className="size-4 text-primary" />
                    </span>
                    <span className="font-display text-[0.85rem] font-black leading-tight text-ink">
                      {label}
                    </span>
                    <span className="text-[11px] leading-snug text-muted-foreground">{sub}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>

          {/* RIGHT — sidebar */}
          <motion.aside variants={fadeUp} className="space-y-5">

            {/* Photo frame */}
            <div className="relative border-2 border-ink bg-card shadow-paper">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={heroPortrait}
                  alt={`${PERSON.name} — ${PERSON.role}`}
                  className="size-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                />
              </div>
              {/* Caption */}
              <div className="border-t border-border px-3 py-2">
                <p className="font-serif text-[11px] italic text-muted-foreground">
                  Fig 1. — {PERSON.name} at work, {new Date().getFullYear()}
                </p>
              </div>
              {/* Available badge */}
              <span className="absolute right-0 top-0 bg-primary px-3 py-1.5 font-sans text-[9px] font-bold tracking-[0.2em] text-primary-foreground uppercase">
                Available
              </span>
            </div>

            {/* Meta info */}
            <div className="border-2 border-ink bg-card shadow-paper">
              <div className="border-b-[3px] border-ink px-4 py-2.5">
                <h3 className="eyebrow text-[10px] tracking-[0.25em] text-ink">Profile</h3>
              </div>
              <ul className="divide-y divide-border">
                {META.map(({ icon: Icon, value }) => (
                  <li key={value} className="flex items-center gap-3 px-4 py-3">
                    <Icon className="size-3.5 shrink-0 text-primary" />
                    <span className="text-[13px] text-ink-soft">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group flex w-full items-center justify-between border-2 border-ink bg-ink px-5 py-4 text-paper transition-colors duration-300 hover:border-primary hover:bg-primary"
            >
              <span className="eyebrow text-[10px] tracking-[0.2em]">Let's work together</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>

          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
