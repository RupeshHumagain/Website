import {useEffect} from 'react';
import {ArrowDownToLine, Printer, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {CONTACT_CHANNELS, PROFILE, SKILLS, VENTURES} from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({open, onClose}: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    document.body.classList.add('printing-cv');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-cv');
    }, 500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 overflow-y-auto bg-background/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae of Rupesh Huamagain"
          onClick={onClose}
        >
          <motion.div
            key="cv-sheet-container"
            initial={{opacity: 0, y: 20, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="mx-auto max-w-[820px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Toolbar */}
            <div className="cv-print-hide mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground">
              <p className="text-xs font-semibold text-muted-foreground">
                Curriculum Vitae — {PROFILE.name}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.cvDownloadPath}
                  download="Rupesh_Huamagain_CV.pdf"
                  className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  Download PDF
                </a>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Executive Sheet */}
            <article className="cv-print-sheet overflow-hidden rounded-2xl bg-white text-[#1b1414] shadow-2xl">
              <header className="flex flex-col justify-between gap-6 bg-gradient-to-br from-[#110d0d] via-[#1c1414] to-[#261616] px-8 py-8 text-white sm:flex-row sm:items-center sm:px-10">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-[#e64646] uppercase">
                    Technology · Product · Entrepreneurship
                  </p>
                  <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#d6c9c9]">
                    Think Beyond<span className="text-[#e64646]">.</span> Build Bigger
                    <span className="text-[#e64646]">.</span>
                  </p>
                </div>

                <div className="border-t border-white/15 pt-4 text-xs text-[#cfc3c3] sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <p className="font-[var(--font-display)] text-sm font-bold text-white">
                    {PROFILE.role}
                  </p>
                  <p className="mt-1">Technology enthusiast</p>
                  <p>Aspiring entrepreneur · {PROFILE.location}</p>
                </div>
              </header>

              <div className="grid grid-cols-1 gap-8 px-8 py-8 sm:grid-cols-12 sm:px-10">
                {/* Main Column */}
                <div className="space-y-7 sm:col-span-7">
                  <section>
                    <h3 className="font-[var(--font-display)] text-base font-extrabold text-[#1b1414]">
                      Profile
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#544747]">
                      I’m a technology enthusiast and aspiring entrepreneur passionate about building
                      innovative digital products, mobile applications, games, and AI-powered solutions.
                      As the creator of Apex, I’m focused on ideas that solve real-world problems and on
                      growing a technology company with lasting global impact.
                    </p>
                  </section>

                  <section>
                    <h3 className="font-[var(--font-display)] text-base font-extrabold text-[#1b1414]">
                      Projects &amp; Ventures
                    </h3>
                    <div className="mt-3 space-y-4">
                      {VENTURES.map((venture) => (
                        <div
                          key={venture.id}
                          className="border-b border-[#ece3e3] pb-3 last:border-b-0 last:pb-0"
                        >
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h4 className="font-[var(--font-display)] text-sm font-bold text-[#1b1414]">
                              {venture.title}
                            </h4>
                            <span className="text-[11px] font-semibold text-[#c92a2a]">
                              {venture.categoryLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#544747]">
                            {venture.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-xl border border-[#f0dada] bg-[#fdf6f6] p-4">
                    <p className="text-[10px] font-bold tracking-widest text-[#b82525] uppercase">
                      Personal vision
                    </p>
                    <p className="mt-1.5 font-[var(--font-display)] text-sm font-bold text-[#2b1818]">
                      Build something meaningful. Create innovative technology. Grow Apex into a
                      successful global technology company.
                    </p>
                  </section>
                </div>

                {/* Side Column */}
                <aside className="space-y-7 border-t border-[#ece3e3] pt-6 sm:col-span-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-7">
                  <section>
                    <h3 className="font-[var(--font-display)] text-base font-extrabold text-[#1b1414]">
                      Skills &amp; Services
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-xs font-medium text-[#3b2d2d]">
                      {SKILLS.map((skill) => (
                        <li key={skill.id} className="flex items-start gap-2">
                          <span className="text-[#c92a2a]" aria-hidden="true">
                            ·
                          </span>
                          <span>{skill.title}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="font-[var(--font-display)] text-base font-extrabold text-[#1b1414]">
                      Education
                    </h3>
                    <p className="mt-2 text-sm font-bold text-[#1b1414]">
                      {PROFILE.education.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#544747]">
                      {PROFILE.education.summary}
                    </p>
                    <p className="mt-3 text-[11px] font-bold text-[#756767]">Areas of interest</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4f4242]">
                      {PROFILE.education.areas.join(' · ')}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-[var(--font-display)] text-base font-extrabold text-[#1b1414]">
                      Contact
                    </h3>
                    <div className="mt-3 space-y-2.5 text-xs">
                      {CONTACT_CHANNELS.map((channel) => (
                        <div key={channel.id}>
                          <p className="text-[10px] font-bold tracking-wider text-[#756767] uppercase">
                            {channel.label}
                          </p>
                          {channel.href ? (
                            <a
                              href={channel.href}
                              target={channel.external ? '_blank' : undefined}
                              rel={channel.external ? 'noopener noreferrer' : undefined}
                              className="font-medium text-[#2b1818] hover:text-[#c92a2a] hover:underline"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            <p className="font-medium text-[#2b1818]">{channel.value}</p>
                          )}
                        </div>
                      ))}
                      <div>
                        <p className="text-[10px] font-bold tracking-wider text-[#756767] uppercase">
                          Location
                        </p>
                        <p className="font-medium text-[#2b1818]">{PROFILE.location}</p>
                      </div>
                    </div>
                  </section>
                </aside>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ece3e3] px-8 py-4 text-xs text-[#756767] sm:px-10">
                <span>
                  <strong className="font-semibold text-[#3b2d2d]">{PROFILE.name}</strong> ·{' '}
                  {PROFILE.tagline}
                </span>
                <span>Curriculum Vitae</span>
              </footer>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
