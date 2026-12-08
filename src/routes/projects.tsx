import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, FolderGit2, Layers, Mail } from "lucide-react";
import { Masthead } from "@/components/site/Masthead";
import { PROJECTS, STATS } from "@/components/site/data";
import { EASE, fadeUp, stagger, viewportOnce } from "@/components/site/motion";
import { toUiProject } from "@/components/site/projects/toUiProject";
import { Lightbox } from "@/components/site/projects/Lightbox";
import { useProjectsQuery } from "@/hooks/useProjects";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import {
  absoluteUrl,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_ALT,
} from "@/lib/site-meta";
import type { Project } from "@/components/site/projects/types";

/* ── Meta ── */
const TITLE = "All Projects — Ahsan Bashir";
const DESC =
  "Browse every project built by Ahsan Bashir — full-stack applications, e-commerce stores and developer tools.";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/projects") },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:secure_url", content: OG_IMAGE_URL },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: OG_IMAGE_WIDTH },
      { property: "og:image:height", content: OG_IMAGE_HEIGHT },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/projects") }],
  }),
});

const GRID = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const cardIn = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/* ── Project card (lead = large, full width) ── */
function ProjectCard({
  project,
  lead = false,
  onImageClick,
}: {
  project: Project;
  lead?: boolean;
  onImageClick: () => void;
}) {
  const hero = project.images[0];

  return (
    <motion.article
      variants={cardIn}
      className={`group overflow-hidden border bg-card shadow-paper transition-[box-shadow,border-color] duration-300 hover:border-primary/50 hover:shadow-paper-lift ${
        lead ? "grid border-ink lg:grid-cols-[1.4fr_1fr]" : "flex flex-col border-border"
      }`}
    >
      <button
        type="button"
        onClick={onImageClick}
        aria-label={`View ${project.name} screenshots`}
        className="relative block overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className={`aspect-[16/10] overflow-hidden ${lead ? "lg:aspect-auto lg:h-full" : ""}`}>
          {hero && (
            <img
              src={hero.src}
              alt={hero.alt}
              loading={lead ? "eager" : "lazy"}
              decoding="async"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
        </div>
        {project.featured && (
          <span className="eyebrow absolute left-3 top-3 bg-gold px-2.5 py-1 text-[9px] text-ink tracking-[0.18em]">
            ★ Featured
          </span>
        )}
      </button>

      <div className={`flex flex-1 flex-col ${lead ? "justify-center p-7 lg:p-9" : "p-5"}`}>
        <h2
          className={`font-display font-black leading-tight text-ink transition-colors group-hover:text-primary ${
            lead ? "text-[1.8rem]" : "text-[1.15rem]"
          }`}
        >
          {project.name}
        </h2>

        <p
          className={`mt-3 leading-relaxed text-ink-soft ${
            lead ? "text-[14.5px]" : "line-clamp-2 text-[13px]"
          }`}
        >
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {(lead ? project.tech : project.tech.slice(0, 4)).map((t) => (
            <li
              key={t}
              className="border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
            >
              {t}
            </li>
          ))}
          {!lead && project.tech.length > 4 && (
            <li className="border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
              +{project.tech.length - 4}
            </li>
          )}
        </ul>

        {(project.live || project.github) && (
          <div className={`flex flex-wrap gap-2 pt-5 ${lead ? "" : "mt-auto"}`}>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-[10px] text-paper tracking-[0.16em] transition-colors hover:bg-primary"
              >
                Live Demo <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow inline-flex items-center gap-1.5 border border-border px-4 py-2 text-[10px] text-ink tracking-[0.16em] transition-colors hover:border-primary hover:text-primary"
              >
                <FolderGit2 className="size-3.5" /> GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function Skeleton() {
  return (
    <div className="animate-pulse border border-border bg-card">
      <div className="aspect-[16/10] bg-muted" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-2/3 bg-muted" />
        <div className="h-3 w-full bg-muted" />
        <div className="h-3 w-4/5 bg-muted" />
      </div>
    </div>
  );
}

/* ── Page ── */
function ProjectsPage() {
  const { data, isLoading } = useProjectsQuery();
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);

  const dbProjects = (data ?? []).map(toUiProject);
  const useLiveData = isSupabaseConfigured && dbProjects.length > 0;
  const allProjects = useLiveData ? dbProjects : PROJECTS;

  const [lead, ...rest] = allProjects;
  const openGallery = (project: Project) => setLightbox({ project, index: 0 });

  return (
    <>
      <div aria-hidden className="grain-overlay" />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Masthead />
        <main>
          {/* Header */}
          <section className="border-b border-ink bg-paper">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="mx-auto max-w-6xl px-5 py-12"
            >
              <motion.div variants={fadeUp}>
                <Link
                  to="/"
                  className="eyebrow inline-flex items-center gap-2 text-[10px] text-muted-foreground tracking-[0.2em] transition-colors hover:text-primary"
                >
                  <ArrowLeft className="size-3.5" /> Back to Home
                </Link>
              </motion.div>

              <motion.h1
                id="all-projects-title"
                variants={fadeUp}
                className="mt-6 font-display text-[clamp(2rem,5vw,3.25rem)] font-black uppercase text-ink"
              >
                All Projects
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft"
              >
                Every product and experience I have designed and built — full-stack applications,
                Shopify stores and developer tools. Click any screenshot to view it in fullscreen.
              </motion.p>

              <motion.dl variants={fadeUp} className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="eyebrow mt-1 text-[9px] text-muted-foreground tracking-[0.2em]">
                      {s.label}
                    </dt>
                    <dd className="font-display text-[1.75rem] font-black leading-none text-primary">
                      {s.value}
                      {s.suffix}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </motion.div>
          </section>

          {/* Projects */}
          <section className="bg-paper-alt">
            <div className="mx-auto max-w-6xl px-5 py-12">
              {isLoading && isSupabaseConfigured ? (
                <div className={GRID}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} />
                  ))}
                </div>
              ) : !lead ? (
                <div className="flex flex-col items-center py-24 text-center">
                  <Layers className="mb-4 size-10 text-muted-foreground/40" />
                  <p className="font-display text-[1.2rem] font-black text-ink">
                    No projects found
                  </p>
                </div>
              ) : (
                <motion.div variants={list} initial="hidden" animate="show" className="space-y-6">
                  <ProjectCard project={lead} lead onImageClick={() => openGallery(lead)} />
                  {rest.length > 0 && (
                    <div className={GRID}>
                      {rest.map((project) => (
                        <ProjectCard
                          key={project.name}
                          project={project}
                          onImageClick={() => openGallery(project)}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </section>

          {/* Contact */}
          <section className="bg-ink">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mx-auto max-w-6xl px-5 py-14 text-center"
            >
              <h2 className="font-display text-[clamp(1.6rem,4vw,2.5rem)] font-black uppercase text-paper">
                Have a project in mind?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[14.5px] leading-relaxed text-paper/60">
                I'm available for freelance work — Shopify stores, full-stack apps, and everything
                in between. Let's build something great together.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to="/"
                  hash="contact"
                  className="eyebrow inline-flex items-center gap-2 border-2 border-paper bg-paper px-6 py-3 text-[10.5px] text-ink tracking-[0.18em] transition-colors hover:border-primary hover:bg-primary hover:text-paper"
                >
                  <Mail className="size-3.5" /> Get in Touch
                </Link>
                <Link
                  to="/"
                  className="eyebrow inline-flex items-center border-2 border-paper/30 px-6 py-3 text-[10.5px] text-paper tracking-[0.18em] transition-colors hover:border-paper"
                >
                  View Portfolio
                </Link>
              </div>
            </motion.div>
          </section>
        </main>
      </motion.div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            project={lightbox.project}
            index={lightbox.index}
            onClose={() => setLightbox(null)}
            onNavigate={(i) => setLightbox((lb) => (lb ? { ...lb, index: i } : lb))}
          />
        )}
      </AnimatePresence>
    </>
  );
}
