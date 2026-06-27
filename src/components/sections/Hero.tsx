import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import {
  heroSequence,
  heroItem,
  getMotionVariants,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToSection } from "@/lib/utils";

const socialLinks = [
  {
    href: siteConfig.github,
    label: "GitHub profile",
    icon: Github,
  },
  {
    href: siteConfig.linkedin,
    label: "LinkedIn profile",
    icon: Linkedin,
  },
  {
    href: `mailto:${siteConfig.email}`,
    label: "Send email",
    icon: Mail,
  },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants = getMotionVariants(heroSequence, prefersReducedMotion);
  const itemVariants = getMotionVariants(heroItem, prefersReducedMotion);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center scroll-mt-20 pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="section-container">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.p
            variants={itemVariants}
            className="mb-4 text-accent font-medium"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="text-hero text-foreground"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 text-xl font-medium text-foreground md:text-2xl"
          >
            {siteConfig.title}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-foreground-muted text-body"
          >
            {siteConfig.heroDescription}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center gap-4"
          >
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="focus-ring rounded-lg p-2 text-foreground-muted transition-colors hover:text-accent"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {!prefersReducedMotion && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            aria-hidden="true"
          >
            <ArrowDown className="h-5 w-5 animate-bounce text-foreground-muted/50" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
