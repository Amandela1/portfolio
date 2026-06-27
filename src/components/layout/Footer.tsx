import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border py-8">
      <div className="section-container flex items-center justify-between">
        <p className="text-sm text-foreground-muted">
          {siteConfig.name} &copy; {new Date().getFullYear()}
        </p>
        <Button
          variant="ghost"
          size="icon"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="rounded-full"
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </div>
    </footer>
  );
}
