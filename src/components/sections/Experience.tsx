import { motion } from "framer-motion";
import { Section } from "@/components/layout/Background";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { experiences } from "@/data/experience";
import {
  staggerContainer,
  staggerItem,
  getMotionVariants,
  viewportOnce,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants = getMotionVariants(staggerContainer, prefersReducedMotion);
  const itemVariants = getMotionVariants(staggerItem, prefersReducedMotion);

  return (
    <Section id="experience" ariaLabelledBy="experience-heading">
      <SectionHeading
        title="Experience"
        subtitle="Roles spanning AI training data, structured writing, and client-facing documentation."
      />

      <motion.div
        className="relative space-y-0"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={containerVariants}
      >
        {/* Timeline line */}
        <div
          className="absolute left-[7px] top-2 hidden h-[calc(100%-16px)] w-px bg-border md:block"
          aria-hidden="true"
        />

        {experiences.map((exp) => (
          <motion.article
            key={exp.id}
            variants={itemVariants}
            className="relative pb-12 last:pb-0 md:pl-10"
          >
            {/* Timeline dot */}
            <div
              className="absolute left-0 top-2 hidden h-[15px] w-[15px] rounded-full border-2 border-accent bg-background md:block"
              aria-hidden="true"
            />

            <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {exp.title}
                  </h3>
                  <p className="mt-1 text-accent">{exp.company}</p>
                </div>
                <div className="text-right text-sm text-foreground-muted">
                  <p>{exp.startDate} – {exp.endDate}</p>
                  <p>{exp.location}</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-foreground-muted text-body"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="accent">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
