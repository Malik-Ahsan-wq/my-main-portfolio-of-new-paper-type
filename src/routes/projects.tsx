import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  FolderGit2,
  Layers,
  Star,
  Grid3X3,
  Mail,
  ExternalLink,
} from "lucide-react";
import { Masthead } from "@/components/site/Masthead";
import { PROJECTS, STATS } from "@/components/site/data";
import { EASE, fadeUp, stagger, viewportOnce } from "@/components/site/motion";
import { toUiProject } from "@/components/site/projects/toUiProject";
import { Lightbox } from "@/components/site/projects/Lightbox";
import { useProjectsQuery } from "@/hooks/useProjects";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { Project } from "@/components/site/projects/types";

/* ── Meta ── */
const TITLE = "All Projects — Ahsan Bashir";
const DESC  = "Browse every project built by Ahsan Bashir — full-stack applications, e-commerce stores and developer tools.";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
});

/* ── Filter categories derived from tech stacks ── */
const FILTERS = ["All", "React", "Next.js", "Shopify", "Node.js"] as const;
type Filter = (typeof FILTERS)[number];

/* ── Variants ── */
const childStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const cardIn = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/* ══════════════════════════════════════════════
   FEATURED LEAD CARD
══════════════════════════════════════════════ */
function LeadCard({
  project,
  index,
  onImageClick,
}: {
  project: Project;
  index: number;
  onImageClick: () => void;
}) {
  const hero = project.images[0];
  return (
    <motion.article
      variants={cardIn}
      className="group relative grid overflow-hidden border-2 border-ink bg-card shadow-paper transition-[box-shadow,border-color] duration-500 hover:border-primary/60 hover:shadow-paper-lift lg:grid-cols-[1fr_42%]"
    >
      {/* Image */}
      <button
        type="button"
        onClick={onImageClick}
        aria-label={`View ${project.name} screenshots`}
        className="relative block overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full">
          {hero && (
            <img
              src={hero.src}
              alt={hero.alt}
              loading="eager"
              decoding="async"
              className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
        {/* Lead badge */}
        <span className="absolute left-0 top-0 bg-primary px-4 py-2 font-sans text-[10px] font-bold tracking-[0.22em] text-primary-foreground uppercase">
          Lead Story
        </span>
        {project.featured && (
          <span className="absolute right-0 top-0 bg-gold px-3 py-2 font-sans text-[9px] font-bold tracking-[0.2em] text-ink uppercase">
            ★ Featured
          </span>
        )}
      </button>

      {/* Content */}
      <div className="flex flex-col justify-between p-7 lg:p-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="eyebrow text-[9.5px] text-primary tracking-[0.28em]">Case Study · {String(index + 1).padStart(2, "0")}</span>
            <span className="h-px flex-1 bg-border" />
            <span className="eyebrow text-[9.5px] text-muted-foreground">{project.tech[0]}</span>
          </div>

          <h2 className="font-display text-[1.6rem] font-black leading-[1.15] text-ink transition-colors duration-300 group-hover:text-primary sm:text-[1.9rem]">
            {project.name}
          </h2>

          {/* Animated rule */}
          <div className="my-4 h-[2px] w-8 bg-primary transition-all duration-500 group-hover:w-24" />

          <p className="text-[14.5px] leading-[1.8] text-ink-soft">
            {project.description}
          </p>

          {/* Tech stack */}
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <li key={t} className="border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors duration-300 group-hover:border-primary/30 group-hover:text-ink">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1.5 bg-ink px-5 py-2.5 text-[10px] text-paper tracking-[0.18em] transition-all duration-300 hover:bg-primary hover:-translate-y-0.5"
            >
              Live Demo <ArrowUpRight className="size-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[10px] text-ink tracking-[0.18em] transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
            >
              <FolderGit2 className="size-3.5" /> GitHub
            </a>
          )}
          <span className="ml-auto font-serif text-[12px] italic text-muted-foreground">
            Continue reading →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* ══════════════════════════════════════════════
   COMPACT GRID CARD
══════════════════════════════════════════════ */
function GridCard({
  project,
  index,
  onImageClick,
}: {
  project: Project;
  index: number;
  onImageClick: () => void;
}) {
  const hero = project.images[0];
  const num  = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      variants={cardIn}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: EASE }}
      className="group flex flex-col overflow-hidden border border-border bg-card shadow-paper transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-paper-lift"
    >
      <button
        type="button"
        onClick={onImageClick}
        aria-label={`View ${project.name} screenshots`}
        className="relative block overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="aspect-[16/9] overflow-hidden">
          {hero && (
            <img
              src={hero.src}
              alt={hero.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/35">
          <span className="inline-flex items-center gap-1.5 border border-paper/60 bg-ink/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            Gallery <ArrowUpRight className="size-3" />
          </span>
        </div>
        <span className="absolute left-0 top-0 bg-primary px-2.5 py-1 font-sans text-[9px] font-bold tracking-[0.2em] text-primary-foreground uppercase">
          {num}
        </span>
        {project.featured && (
          <span className="absolute right-0 top-0 bg-gold px-2.5 py-1 font-sans text-[9px] font-bold tracking-[0.2em] text-ink">★</span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="eyebrow text-[8.5px] text-primary tracking-[0.24em]">Case Study</span>
          <span className="h-px flex-1 bg-border" />
          <span className="eyebrow text-[8.5px] text-muted-foreground">{project.tech[0]}</span>
        </div>

        <h3 className="mb-2 font-display text-[1rem] font-black leading-[1.2] text-ink transition-colors duration-250 group-hover:text-primary">
          {project.name}
        </h3>

        <div className="mb-3 h-[2px] w-5 bg-primary transition-all duration-400 group-hover:w-full" />

        <p className="mb-3 flex-1 text-[12.5px] leading-[1.7] text-ink-soft line-clamp-2">
          {project.description}
        </p>

        <ul className="mb-4 flex flex-wrap gap-1">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t} className="border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors duration-250 group-hover:border-primary/30 group-hover:text-ink">
              {t}
            </li>
          ))}
          {project.tech.length > 4 && (
            <li className="border border-border px-2 py-0.5 text-[10px] text-muted-foreground">+{project.tech.length - 4}</li>
          )}
        </ul>

        <div className="flex items-center gap-2 border-t border-border pt-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1 bg-ink px-3 py-1.5 text-[9px] text-paper tracking-[0.14em] transition-all duration-250 hover:bg-primary hover:-translate-y-0.5">
              Live <ArrowUpRight className="size-3" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1 border border-border px-3 py-1.5 text-[9px] text-ink tracking-[0.14em] transition-all duration-250 hover:border-primary hover:text-primary hover:-translate-y-0.5">
              <FolderGit2 className="size-3" /> Code
            </a>
          )}
          <span className="ml-auto font-serif text-[11px] italic text-muted-foreground">Read →</span>
        </div>
      </div>
    </motion.article>
  );
}

/* ══════════════════════════════════════════════
   SKELETON
══════════════════════════════════════════════ */
function Skeleton() {
  return (
    <div className="animate-pulse border border-border bg-card">
      <div className="aspect-[16/9] bg-muted" />
      <div className="space-y-2.5 p-4">
        <div className="h-4 w-2/3 bg-muted" />
        <div className="h-2.5 w-full bg-muted" />
        <div className="h-2.5 w-4/5 bg-muted" />
        <div className="flex gap-1.5 pt-1">
          {[1,2,3].map(i => <div key={i} className="h-4 w-12 bg-muted" />)}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════ */
function ProjectsPage() {
  const { data, isLoading } = useProjectsQuery();
  const [filter, setFilter] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);

  const dbProjects = (data ?? []).map(toUiProject);
  const useLiveData = isSupabaseConfigured && dbProjects.length > 0;
  const allProjects = useLiveData ? dbProjects : PROJECTS;

  const filtered = filter === "All"
    ? allProjects
    : allProjects.filter(p => p.tech.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  const lead   = filtered[0];
  const rest   = filtered.slice(1);

  return (
    <>
      <div aria-hidden className="grain-overlay" />
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <Masthead />
        <main>

          {/* ══ HERO BANNER ══ */}
          <section className="relative overflow-hidden border-b-2 border-ink bg-paper">
            {/* Conic glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 -top-40 -translate-x-1/2 h-[500px] w-[700px] rounded-full opacity-[0.12] blur-[120px]"
              style={{ background: "conic-gradient(from 0deg,#C0392B,#8B0000,#5a0000,#C0392B)", animation: "floo-orb-spin 22s linear infinite" }}
            />
            {/* Grid */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: "linear-gradient(to right,var(--ink) 1px,transparent 1px),linear-gradient(to bottom,var(--ink) 1px,transparent 1px)",
                backgroundSize: "60px 60px",
                maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%,#000 40%,transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%,#000 40%,transparent 100%)",
              }}
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="relative mx-auto max-w-6xl px-5 py-14 sm:py-18"
            >
              {/* Back link */}
              <motion.div variants={fadeUp}>
                <Link
                  to="/"
                  className="eyebrow group inline-flex items-center gap-2 text-[10px] text-muted-foreground tracking-[0.2em] transition-colors hover:text-primary"
                >
                  <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                  Back to Home
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-6">
                <div className="flex items-baseline justify-between border-b-[3px] border-ink pb-0">
                  <div className="flex items-baseline gap-4">
                    <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">Portfolio</span>
                    <h1
                      id="all-projects-title"
                      className="font-display text-[clamp(2rem,5vw,3.5rem)] font-black uppercase tracking-[0.04em] text-ink"
                    >
                      All Projects
                    </h1>
                  </div>
                  <span className="eyebrow hidden text-[10px] text-muted-foreground tracking-[0.2em] sm:block">
                    {allProjects.length} Case Studies
                  </span>
                </div>
                <div className="mt-[3px] h-px bg-ink" />
              </motion.div>

              {/* Stats row */}
              <motion.div
                variants={childStagger}
                initial="hidden"
                animate="show"
                className="mt-8 grid grid-cols-2 gap-0 border border-border sm:grid-cols-4"
              >
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    variants={cardIn}
                    className={`px-5 py-5 text-center ${i < 3 ? "border-r border-border" : ""}`}
                  >
                    <p className="font-display text-[2rem] font-black leading-none text-primary">{s.value}{s.suffix}</p>
                    <p className="eyebrow mt-1.5 text-[9px] text-muted-foreground tracking-[0.2em]">{s.label}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Description */}
              <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft">
                Every product and experience I have designed and built — full-stack applications,
                Shopify stores and developer tools. Click any screenshot to view it in fullscreen.
              </motion.p>
            </motion.div>
          </section>

          {/* ══ FILTER TABS ══ */}
          <div className="sticky top-[60px] z-30 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-5">
              <div className="flex items-center gap-0 overflow-x-auto">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`eyebrow relative shrink-0 px-5 py-3.5 text-[10px] tracking-[0.2em] transition-colors duration-250 ${
                      filter === f
                        ? "text-primary"
                        : "text-muted-foreground hover:text-ink"
                    }`}
                  >
                    {f}
                    {filter === f && (
                      <motion.div
                        layoutId="filter-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                        transition={{ duration: 0.25, ease: EASE }}
                      />
                    )}
                  </button>
                ))}
                <span className="ml-auto eyebrow hidden items-center gap-1.5 text-[9.5px] text-muted-foreground tracking-[0.18em] sm:flex pr-1">
                  <Grid3X3 className="size-3" />
                  {filtered.length} project{filtered.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>

          {/* ══ PROJECTS CONTENT ══ */}
          <section className="bg-paper-alt">
            <div className="mx-auto max-w-6xl px-5 py-12">

              <AnimatePresence mode="wait">
                <motion.div
                  key={filter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {isLoading && isSupabaseConfigured ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
                    </div>
                  ) : filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                      <Layers className="size-10 text-muted-foreground/40 mb-4" />
                      <p className="font-display text-[1.2rem] font-black text-ink">No projects found</p>
                      <p className="mt-2 text-[14px] text-muted-foreground">Try a different filter</p>
                      <button
                        onClick={() => setFilter("All")}
                        className="eyebrow mt-5 border border-border px-5 py-2.5 text-[10px] text-ink tracking-[0.18em] transition-colors hover:border-primary hover:text-primary"
                      >
                        Show all
                      </button>
                    </div>
                  ) : (
                    <motion.div
                      variants={childStagger}
                      initial="hidden"
                      animate="show"
                      className="space-y-8"
                    >
                      {/* Lead card */}
                      {lead && (
                        <LeadCard
                          project={lead}
                          index={0}
                          onImageClick={() => setLightbox({ project: lead, index: 0 })}
                        />
                      )}

                      {/* Supporting grid */}
                      {rest.length > 0 && (
                        <>
                          {/* Grid header */}
                          <div className="flex items-center gap-4 border-b border-ink pb-2">
                            <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">More Work</span>
                            <div className="h-px flex-1 bg-border" />
                            <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.2em]">{rest.length} projects</span>
                          </div>

                          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {rest.map((project, i) => (
                              <GridCard
                                key={project.name}
                                project={project}
                                index={i + 1}
                                onImageClick={() => setLightbox({ project, index: 0 })}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* ══ CTA FOOTER BANNER ══ */}
          <section className="border-t-2 border-ink bg-ink">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mx-auto max-w-6xl px-5 py-16 text-center"
            >
              <motion.span variants={fadeUp} className="eyebrow text-[10px] text-gold tracking-[0.28em]">
                Let's collaborate
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="mt-3 font-display text-[clamp(1.8rem,4vw,3rem)] font-black uppercase tracking-[0.04em] text-paper"
              >
                Have a project in mind?
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-paper/60"
              >
                I'm available for freelance work — Shopify stores, full-stack apps, and
                everything in between. Let's build something great together.
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap items-center justify-center gap-4"
              >
                <Link
                  to="/"
                  hash="contact"
                  className="eyebrow group inline-flex items-center gap-2 border-2 border-paper bg-paper px-7 py-3.5 text-[10.5px] text-ink tracking-[0.18em] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-paper"
                >
                  <Mail className="size-3.5" />
                  Get in Touch
                </Link>
                <Link
                  to="/"
                  className="eyebrow inline-flex items-center gap-2 border-2 border-paper/30 px-7 py-3.5 text-[10.5px] text-paper tracking-[0.18em] transition-all duration-300 hover:border-paper hover:bg-paper/10"
                >
                  <ExternalLink className="size-3.5" />
                  View Portfolio
                </Link>
              </motion.div>
            </motion.div>
          </section>

        </main>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            project={lightbox.project}
            index={lightbox.index}
            onClose={() => setLightbox(null)}
            onNavigate={(i) => setLightbox(lb => lb ? { ...lb, index: i } : lb)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
