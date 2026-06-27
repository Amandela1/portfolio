import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { fadeUp, getMotionVariants, viewportOnce } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const variants = getMotionVariants(fadeUp, prefersReducedMotion);

  return (
    <motion.div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
    >
      <h2 className="text-section-title text-foreground">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-foreground-muted text-body">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
