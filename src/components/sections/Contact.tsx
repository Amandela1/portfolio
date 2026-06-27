import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { Section } from "@/components/layout/Background";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { fadeUp, getMotionVariants, viewportOnce } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { isValidEmail } from "@/lib/utils";
import { cn } from "@/lib/cn";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT ?? "";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const variants = getMotionVariants(fadeUp, prefersReducedMotion);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (!FORMSPREE_ENDPOINT) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const contactLinks = [
    { href: `mailto:${siteConfig.email}`, label: siteConfig.email, icon: Mail },
    { href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, label: siteConfig.phone, icon: Phone },
    { href: siteConfig.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: siteConfig.github, label: "GitHub", icon: Github },
  ];

  return (
    <Section id="contact" ariaLabelledBy="contact-heading">
      <SectionHeading
        title="Let's Build Something Great Together"
        subtitle="Have a project in mind or want to connect? I'd love to hear from you."
        align="center"
      />

      <div className="mx-auto grid max-w-4xl gap-12 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={variants}
          className="space-y-6"
        >
          <p className="text-foreground-muted text-body">
            Whether you&apos;re looking for a developer, have a question, or
            just want to say hello — my inbox is always open.
          </p>

          <ul className="space-y-4">
            {contactLinks.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="focus-ring inline-flex items-center gap-3 rounded-lg text-foreground-muted transition-colors hover:text-accent"
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={variants}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-border bg-card p-6"
          noValidate
        >
          {/* Honeypot spam protection */}
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            className="absolute -left-[9999px] opacity-0"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={cn(
                "focus-ring w-full rounded-lg border bg-background px-4 py-3 text-foreground transition-colors",
                errors.name ? "border-error" : "border-border",
              )}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={cn(
                "focus-ring w-full rounded-lg border bg-background px-4 py-3 text-foreground transition-colors",
                errors.email ? "border-error" : "border-border",
              )}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={cn(
                "focus-ring w-full resize-none rounded-lg border bg-background px-4 py-3 text-foreground transition-colors",
                errors.message ? "border-error" : "border-border",
              )}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-1 text-sm text-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {status === "success" && (
            <div className="flex items-center gap-2 rounded-lg bg-success/10 p-3 text-sm text-success" role="status">
              <CheckCircle className="h-4 w-4 shrink-0" />
              Message sent successfully! I&apos;ll get back to you soon.
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center gap-2 rounded-lg bg-error/10 p-3 text-sm text-error" role="alert">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {FORMSPREE_ENDPOINT
                ? "Something went wrong. Please try again or email me directly."
                : "Contact form not configured. Set VITE_FORMSPREE_ENDPOINT in your .env file."}
            </div>
          )}

          <Button type="submit" disabled={status === "loading"} className="w-full">
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </Section>
  );
}
