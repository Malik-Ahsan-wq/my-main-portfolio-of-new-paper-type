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
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex flex-col overflow-hidden bg-card border border-border shadow-paper transition-[box-shadow,border-color] duration-500 hover:shadow-paper-lift hover:border-ink/30"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image */}
      <button
        type="button"
        onClick={() => onImageClick(0)}
        aria-label={`View ${project.name} screenshots`}
        className="relative block w-full overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      >
        <div className="aspect-[16/10] overflow-hidden">
          {hero ? (
            <img
              src={hero.src}
              alt={hero.alt}
              loading="eager"
              decoding="async"
              className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
          ) : (
            <div className="size-full bg-muted" />
          )}
        </div>

        {/* Overlay on hover */}
        <div className="pointer-events-none absolute inset-0 bg-ink/50 opacity-0 transition-opacity duration-400 group-hover:opacity-100 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 border border-paper/60 bg-paper/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
            View Gallery
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>

        {/* Issue number badge */}
        <span className="absolute left-0 top-0 bg-primary px-3 py-1.5 font-sans text-[10px] font-bold tracking-[0.22em] text-primary-foreground uppercase">
          No. {num}
        </span>

        {/* Featured ribbon */}
        {project.featured && (
          <span className="absolute right-0 top-0 bg-gold px-3 py-1.5 font-sans text-[9px] font-bold tracking-[0.22em] text-ink uppercase">
            ★ Featured
          </span>
        )}
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Category eyebrow */}
        <div className="mb-3 flex items-center gap-3">
          <span className="eyebrow text-[9.5px] text-primary tracking-[0.28em]">Case Study</span>
          <span className="h-px flex-1 bg-border" />
          <span className="eyebrow text-[9.5px] text-muted-foreground tracking-[0.2em]">
            {project.tech[0]}
          </span>
        </div>

        {/* Headline */}
        <h3 className="font-display text-[1.3rem] font-black leading-[1.18] text-ink mb-3 transition-colors duration-300 group-hover:text-primary">
          {project.name}
        </h3>

        {/* Thin rule */}
        <div className="mb-4 h-px w-10 bg-primary transition-all duration-500 group-hover:w-full" />

        {/* Excerpt */}
        <p className="flex-1 text-[14px] leading-[1.8] text-ink-soft line-clamp-3 mb-5">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mb-5">
          <p className="eyebrow text-[9px] text-muted-foreground tracking-[0.22em] mb-2">
            Stack
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="border border-border px-2.5 py-1 text-[10.5px] font-medium tracking-wide text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-2.5 border-t border-border pt-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1.5 bg-ink px-5 py-2.5 text-[10px] text-paper tracking-[0.18em] transition-all duration-300 hover:bg-primary hover:-translate-y-0.5"
            >
              Live Demo
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[10px] text-ink tracking-[0.18em] transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
            >
              <FolderGit2 className="size-3.5" />
              GitHub
            </a>
          )}
          <span className="ml-auto font-serif text-[12px] italic text-muted-foreground link-underline cursor-default">
            Continue reading →
          </span>
        </div>
      </div>
    </motion.article>
  );
}
