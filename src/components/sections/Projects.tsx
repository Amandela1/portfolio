import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section } from "@/components/layout/Background";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectImagePlaceholder } from "@/components/ui/ProjectImagePlaceholder";
import { projects } from "@/data/projects";
import {
  staggerContainer,
  staggerItem,
  getMotionVariants,
  viewportOnce,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants = getMotionVariants(staggerContainer, prefersReducedMotion);
  const itemVariants = getMotionVariants(staggerItem, prefersReducedMotion);

  return (
    <Section id="projects" ariaLabelledBy="projects-heading">
      <SectionHeading
        title="Featured Projects"
        subtitle="Production APIs and ML projects from my GitHub — ScholarFlow, Collabify, and more."
      />

      <motion.div
        className="space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={containerVariants}
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            variants={itemVariants}
            className={cn(
              "group rounded-2xl border border-border bg-card transition-all duration-300",
              "hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5",
              "focus-within:border-accent/40 focus-within:shadow-lg focus-within:shadow-accent/5",
            )}
          >
            <div
              className={cn(
                "grid items-center gap-8 p-6 md:p-8",
                index % 2 === 0
                  ? "lg:grid-cols-[1.2fr_1fr]"
                  : "lg:grid-cols-[1fr_1.2fr]",
              )}
            >
              <div className={cn(index % 2 !== 0 && "lg:order-2")}>
                <div className="overflow-hidden rounded-lg">
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProjectImagePlaceholder
                      alt={project.imageAlt}
                      title={project.title}
                    />
                  </motion.div>
                </div>
              </div>

              <div className={cn(index % 2 !== 0 && "lg:order-1")}>
                <h3 className="text-2xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 text-foreground-muted text-body">
                  {project.description}
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
                      Challenge
                    </h4>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
                      Solution
                    </h4>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
                      Outcome
                    </h4>
                    <p className="mt-1 text-sm text-foreground-muted">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  {project.liveUrl && (
                    <Button size="sm" asChild>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
