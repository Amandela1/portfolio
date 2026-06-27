import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Section } from "@/components/layout/Background";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import {
  staggerContainer,
  staggerItem,
  getMotionVariants,
  viewportOnce,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants = getMotionVariants(staggerContainer, prefersReducedMotion);
  const itemVariants = getMotionVariants(staggerItem, prefersReducedMotion);

  if (certifications.length === 0) return null;

  return (
    <Section id="certifications" ariaLabelledBy="certifications-heading">
      <SectionHeading
        title="Education & Certifications"
        subtitle="Academic background and professional learning credentials."
      />

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={containerVariants}
      >
        {certifications.map((cert) => (
          <motion.div
            key={cert.id}
            variants={itemVariants}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            className="group rounded-xl border border-border bg-card p-6 transition-shadow hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 focus-within:border-accent/30 focus-within:shadow-lg"
          >
            <h3 className="text-lg font-semibold text-foreground">{cert.name}</h3>
            <p className="mt-1 text-sm text-foreground-muted">{cert.issuer}</p>
            <p className="mt-2 text-xs text-foreground-muted">{cert.date}</p>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
              >
                View credential
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
