import { motion } from "motion/react";
import { ArrowUpRight, FolderGit2, Star } from "lucide-react";
import { fadeUp } from "../motion";
import { ImagePreview } from "./ImagePreview";
import type { Project } from "./types";

type ProjectCardProps = {
  project: Project;
  onImageClick: (index: number) => void;
};

export function ProjectCard({ project, onImageClick }: ProjectCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden border border-border bg-card shadow-paper transition-[border-color,box-shadow] duration-300 hover:border-ink/40 hover:shadow-paper-lift"
    >
      <ImagePreview project={project} onImageClick={onImageClick} />

      <div className="flex flex-1 flex-col gap-0 p-6 sm:p-7">
        {/* Eyebrow */}
        <div className="flex items-center justify-between mb-3">
          <span className="eyebrow text-[10px] text-primary tracking-[0.22em]">
            Case Study
          </span>
          {project.featured && (
            <span className="inline-flex shrink-0 items-center gap-1 border border-gold/60 bg-gold/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">
              <Star className="size-2.5" />
              Featured
            </span>
          )}
        </div>

        {/* Headline */}
        <h3 className="font-display text-[1.35rem] font-black leading-[1.2] text-ink mb-3 group-hover:text-primary transition-colors duration-300">
          {project.name}
        </h3>

        {/* Excerpt */}
        <p className="text-[14.5px] leading-[1.75] text-ink-soft line-clamp-3 mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech stack as byline */}
        <div className="border-t border-border pt-4 mb-4">
          <p className="eyebrow text-[9.5px] text-muted-foreground tracking-[0.2em] mb-2">Tech Stack</p>
          <ul className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="border border-border bg-muted px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted-foreground transition-colors duration-300 group-hover:border-primary/30 group-hover:text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-1.5 bg-ink px-5 py-2.5 text-[10px] text-paper tracking-[0.18em] transition-colors duration-300 hover:bg-primary"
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
              className="eyebrow inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[10px] text-ink tracking-[0.18em] transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              <FolderGit2 className="size-3.5" />
              GitHub
            </a>
          )}
          <span className="ml-auto text-[12px] italic text-muted-foreground link-underline cursor-default">
            Continue reading →
          </span>
        </div>
      </div>
    </motion.article>
  );
}
