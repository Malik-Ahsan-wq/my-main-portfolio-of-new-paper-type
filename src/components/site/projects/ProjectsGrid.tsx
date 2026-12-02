import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fadeUp, stagger, viewportOnce } from "../motion";
import { ProjectCard } from "./ProjectCard";
import { Lightbox } from "./Lightbox";
import type { Project } from "./types";

type ProjectsGridProps = {
  projects: Project[];
  isLoading?: boolean;
};

function CardSkeleton() {
  return (
    <div className="animate-pulse border border-border bg-card shadow-paper">
      <div className="aspect-[16/9] bg-muted" />
      <div className="space-y-2.5 p-4">
        <div className="h-4 w-2/3 bg-muted" />
        <div className="h-2.5 w-full bg-muted" />
        <div className="h-2.5 w-4/5 bg-muted" />
        <div className="flex gap-1.5 pt-1">
          <div className="h-4 w-12 bg-muted" />
          <div className="h-4 w-12 bg-muted" />
          <div className="h-4 w-12 bg-muted" />
        </div>
      </div>
    </div>
  );
}

export function ProjectsGrid({ projects, isLoading = false }: ProjectsGridProps) {
  const [active, setActive] = useState<{ project: Project; index: number } | null>(null);

  return (
    <>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
          : projects.map((project, i) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={i}
                onImageClick={(imageIndex) => setActive({ project, index: imageIndex })}
              />
            ))}
      </motion.div>

      <AnimatePresence>
        {active && (
          <Lightbox
            project={active.project}
            index={active.index}
            onClose={() => setActive(null)}
            onNavigate={(imageIndex) =>
              setActive((current) => (current ? { ...current, index: imageIndex } : current))
            }
          />
        )}
      </AnimatePresence>
    </>
  );
}
