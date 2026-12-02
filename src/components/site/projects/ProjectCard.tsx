import { motion } from "motion/react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { fadeUp } from "../motion";
import type { Project } from "./types";

type ProjectCardProps = {
  project: Project;
  index: number;
  onImageClick: (index: number) => void;
};

export function ProjectCard({ project, index, onImageClick }: ProjectCardProps) {
  const hero = project.images[0];
  const num  = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden border border-border bg-card shadow-paper transition-[box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-paper-lift"
    >
      {/* ── Thumbnail ── */}
      <button
        type="button"
        onClick={() => onImageClick(0)}
        aria-label={`View ${project.name} screenshots`}
        className="relative block w-full shrink-0 overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
      >
        <div className="aspect-[16/9] overflow-hidden">
          {hero ? (
            <img
              src={hero.src}
              alt={hero.alt}
              loading="eager"
              decoding="async"
              className="size-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <div className="size-full bg-muted" />
          )}
        </div>

        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/30" />

        {/* View label */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 border border-paper/70 bg-ink/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
            Gallery <ArrowUpRight className="size-3" />
          </span>
        </div>

        {/* Number badge */}
        <span className="absolute left-0 top-0 bg-primary px-2.5 py-1 font-sans text-[9px] font-bold tracking-[0.2em] text-primary-foreground uppercase">
          {num}
        </span>

        {/* Featured */}
        {project.featured && (
          <span className="absolute right-0 top-0 bg-gold px-2.5 py-1 font-sans text-[9px] font-bold tracking-[0.2em] text-ink uppercase">
            ★
          </span>
        )}
      </button>

      {/* ── Content ── */}
      <div className="flex flex-1 flex-col p-4">
        {/* Eyebrow row */}
        <div className="mb-2 flex items-center gap-2">
          <span className="eyebrow text-[8.5px] text-primary tracking-[0.26em]">Case Study</span>
          <span className="h-px flex-1 bg-border" />
          <span className="eyebrow text-[8.5px] text-muted-foreground tracking-[0.18em]">
            {project.tech[0]}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-[1rem] font-black leading-[1.2] text-ink transition-colors duration-250 group-hover:text-primary mb-2">
          {project.name}
        </h3>

        {/* Animated rule */}
        <div className="mb-3 h-[2px] w-6 bg-primary transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />

        {/* Description */}
        <p className="mb-3 flex-1 text-[12.5px] leading-[1.7] text-ink-soft line-clamp-2">
          {project.description}
        </p>

        {/* Tech pills */}
        <ul className="mb-4 flex flex-wrap gap-1">
          {project.tech.slice(0, 4).map((t) => (
            <li
              key={t}
              className="border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors duration-250 group-hover:border-primary/30 group-hover:text-ink"
            >
              {t}
            </li>
          ))}
          {project.tech.length > 4 && (
            <li className="border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
              +{project.tech.length - 4}
            </li>
          )}
        </ul>

        {/* CTAs */}
        <div className="flex items-center gap-2 border-t border-border pt-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1 bg-ink px-3.5 py-2 text-[9px] text-paper tracking-[0.16em] transition-all duration-250 hover:bg-primary hover:-translate-y-0.5"
            >
              Live <ArrowUpRight className="size-3" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1 border border-border px-3.5 py-2 text-[9px] text-ink tracking-[0.16em] transition-all duration-250 hover:border-primary hover:text-primary hover:-translate-y-0.5"
            >
              <FolderGit2 className="size-3" /> Code
            </a>
          )}
          <span className="ml-auto font-serif text-[11px] italic text-muted-foreground link-underline cursor-default">
            Read →
          </span>
        </div>
      </div>
    </motion.article>
  );
}
