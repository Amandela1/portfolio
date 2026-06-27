interface ProjectImagePlaceholderProps {
  alt: string;
  title: string;
  className?: string;
}

export function ProjectImagePlaceholder({
  alt,
  title,
  className,
}: ProjectImagePlaceholderProps) {
  return (
    <div
      className={`flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-background-secondary ${className ?? ""}`}
      role="img"
      aria-label={alt}
    >
      <div className="text-center px-6">
        <svg
          className="mx-auto mb-3 h-10 w-10 text-foreground-muted/50"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm font-medium text-foreground-muted">
          Screenshot placeholder
        </p>
        <p className="mt-1 text-xs text-foreground-muted/70">{title}</p>
      </div>
    </div>
  );
}
