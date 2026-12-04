import {ArrowUp} from 'lucide-react';
import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolio';

interface FooterProps {
  onOpenCv: () => void;
}

export function Footer({onOpenCv}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <motion.div
        initial={{opacity: 0, y: 10}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.5}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="mx-auto flex min-h-20 max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8"
      >
        <a
          href="#top"
          className="font-[var(--font-display)] text-sm font-bold text-foreground transition-colors hover:text-primary"
        >
          {PROFILE.name}
        </a>

        <p className="text-xs font-semibold text-primary">{PROFILE.tagline}</p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <button
            type="button"
            onClick={onOpenCv}
            className="cursor-pointer font-medium text-foreground transition-colors hover:text-primary"
          >
            View CV
          </button>
          <span aria-hidden="true">·</span>
          <span>
            © {year} {PROFILE.name}
          </span>
          <motion.a
            href="#top"
            whileHover={{y: -2}}
            whileTap={{scale: 0.94}}
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>
        </div>
      </motion.div>
    </footer>
  );
}
