import {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {VentureItem} from '../data/portfolio';

interface VentureModalProps {
  venture: VentureItem | null;
  onClose: () => void;
}

export function VentureModal({venture, onClose}: VentureModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [venture?.id]);

  useEffect(() => {
    if (!venture) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [venture, onClose]);

  return (
    <AnimatePresence>
      {venture && (
        <motion.div
          key="venture-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="venture-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={venture.id}
            initial={{opacity: 0, y: 18, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-primary tabular-nums">
                  {venture.index} <span className="mx-1.5 text-muted-foreground">·</span>{' '}
                  {venture.categoryLabel}
                </p>
                <h3
                  id="venture-modal-title"
                  className="mt-2 font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-card-foreground sm:text-3xl"
                >
                  {venture.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close venture brief"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-muted">
              {!imgFailed ? (
                <img
                  src={venture.image}
                  alt={venture.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-muted p-6 text-center">
                  <span className="font-[var(--font-display)] text-2xl font-bold text-primary">
                    {venture.title}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-6 text-base leading-relaxed text-card-foreground">{venture.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{venture.details}</p>

            <div className="mt-6 border-t border-border pt-5">
              <h4 className="font-[var(--font-display)] text-sm font-bold text-card-foreground">
                Core Focus Areas
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {venture.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <span className="text-primary" aria-hidden="true">
                      —
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <p className="text-xs font-medium text-muted-foreground">
                {venture.attributes.join(' · ')}
              </p>

              <a
                href="#connect"
                onClick={onClose}
                className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Discuss this venture
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
