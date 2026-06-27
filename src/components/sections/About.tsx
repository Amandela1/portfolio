import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Section } from "@/components/layout/Background";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  getMotionVariants,
  viewportOnce,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/lib/site-config";

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getMotionVariants(fadeUp, prefersReducedMotion);
  const containerVariants = getMotionVariants(staggerContainer, prefersReducedMotion);
  const itemVariants = getMotionVariants(staggerItem, prefersReducedMotion);

  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <SectionHeading
        title="About Me"
        subtitle="Software engineer focused on AI systems, backend APIs, and high-quality data workflows."
      />

      <div className="grid items-center gap-12 lg:grid-cols-[1fr_280px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={containerVariants}
          className="space-y-6"
        >
          <motion.p variants={itemVariants} className="text-foreground-muted text-body">
            I&apos;m {siteConfig.name}, a software engineering graduate from
            Addis Ababa University with growing expertise in Python and machine
            learning. I build production backend systems and AI projects while
            bringing rigorous attention to detail from years of data annotation
            and transcription work.
          </motion.p>
          <motion.p variants={itemVariants} className="text-foreground-muted text-body">
            My GitHub projects span university application management
            (ScholarFlow), real-time collaborative APIs (Collabify), e-commerce
            backends, and ML classifiers — all built with the same focus on
            structured data, clear architecture, and reliable behavior.
          </motion.p>
          <motion.p variants={itemVariants} className="text-foreground-muted text-body">
            I&apos;m actively seeking roles in AI training, data annotation, and
            software engineering where precision, consistency, and continuous
            learning matter.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 text-sm text-foreground-muted"
          >
            <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {siteConfig.location}
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={variants}
          className="mx-auto lg:mx-0"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border">
            <img
              src="/profile.jpg"
              alt={`Portrait of ${siteConfig.name}`}
              width={280}
              height={280}
              className="aspect-square w-full max-w-[280px] object-cover"
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "flex";
              }}
            />
            <div
              className="hidden aspect-square w-full max-w-[280px] items-center justify-center bg-background-secondary"
              aria-hidden="true"
            >
              <span className="text-6xl font-bold text-accent/30">
                {siteConfig.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
