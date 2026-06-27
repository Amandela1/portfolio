import { cn } from "@/lib/cn";

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Layer 1: Dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background-secondary" />

      {/* Layer 2: Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-60" />

      {/* Layer 3: Radial glow behind hero */}
      <div
        className="absolute -top-1/4 left-1/4 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
        }}
      />

      {/* Layer 4: Accent lights */}
      <div
        className="absolute right-1/4 top-1/3 h-64 w-64 rounded-full opacity-10 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 h-48 w-48 rounded-full opacity-10 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-accent-hover) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  ariaLabelledBy?: string;
}

export function Section({ id, children, className, ariaLabelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("py-section scroll-mt-20", className)}
    >
      <div className="section-container">{children}</div>
    </section>
  );
}
