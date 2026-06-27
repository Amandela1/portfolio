import { cn } from "@/lib/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "accent";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" && "bg-card text-foreground-muted border border-border",
        variant === "outline" && "border border-border text-foreground-muted",
        variant === "accent" && "bg-accent/10 text-accent border border-accent/20",
        className,
      )}
      {...props}
    />
  );
}
