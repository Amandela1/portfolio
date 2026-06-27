import { motion } from "framer-motion";
import { Section } from "@/components/layout/Background";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { skillCategories } from "@/data/skills";
import {
  staggerContainer,
  staggerItem,
  getMotionVariants,
  viewportOnce,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants = getMotionVariants(staggerContainer, prefersReducedMotion);
  const itemVariants = getMotionVariants(staggerItem, prefersReducedMotion);

  return (
    <Section id="skills" ariaLabelledBy="skills-heading">
      <SectionHeading
        title="Skills"
        subtitle="Technologies and tools I use to build modern applications."
      />

      <motion.div
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={containerVariants}
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.id}
            variants={itemVariants}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge key={skill} variant="accent">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
