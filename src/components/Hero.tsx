import {useEffect, useState} from 'react';
import {ArrowDownToLine, ArrowUpRight, Moon, Sun} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useTheme} from '../context/ThemeContext';
import {HERO_HIGHLIGHTS, PROFILE} from '../data/portfolio';

interface HeroProps {
  onOpenCv: () => void;
}

function TypewriterTagline({text}: {text: string}) {
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(text);
      return;
    }

    setDisplayed('');
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        window.clearInterval(timer);
      }
    }, 45);

    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span>
      {displayed}
      <motion.span
        aria-hidden="true"
        animate={{opacity: [1, 0, 1]}}
        transition={{duration: 0.9, repeat: Infinity, ease: 'linear'}}
        className="ml-1 inline-block h-5 w-0.5 bg-primary align-middle"
      />
    </span>
  );
}

export function Hero({onOpenCv}: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const {theme, toggleTheme} = useTheme();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-background"
    >
      <motion.div
        aria-hidden="true"
        animate={{scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85]}}
        transition={{duration: 10, repeat: Infinity, ease: 'easeInOut'}}
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{scale: [1, 1.08, 1], opacity: [0.7, 0.95, 0.7]}}
        transition={{duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.5}}
        className="pointer-events-none absolute bottom-0 -left-32 h-[380px] w-[380px] rounded-full bg-primary/5 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-10 pb-12 sm:px-8 lg:pt-16 lg:pb-16">
        {/* Top Context & Light/Dark Theme Switch */}
        <motion.div
          initial={{opacity: 0, y: -10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-xs font-bold tracking-wider text-primary">
            {PROFILE.eyebrow}
          </p>

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{y: -1}}
            whileTap={{scale: 0.96}}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors duration-150 hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{rotate: -45, opacity: 0}}
                  animate={{rotate: 0, opacity: 1}}
                  exit={{rotate: 45, opacity: 0}}
                  transition={{duration: 0.18}}
                  className="inline-flex items-center gap-2"
                >
                  <Sun className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Light mode</span>
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{rotate: 45, opacity: 0}}
                  animate={{rotate: 0, opacity: 1}}
                  exit={{rotate: -45, opacity: 0}}
                  transition={{duration: 0.18}}
                  className="inline-flex items-center gap-2"
                >
                  <Moon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Dark mode</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.h1
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="max-w-2xl text-balance font-[var(--font-display)] text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.04]"
            >
              {PROFILE.firstName}
              <br />
              <span className="text-primary">{PROFILE.lastName}</span>
              <span className="text-muted-foreground">.</span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 min-h-8 font-[var(--font-display)] text-lg font-bold tracking-tight text-muted-foreground sm:text-xl"
            >
              <TypewriterTagline text={PROFILE.tagline} />
            </motion.p>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.26, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#ventures"
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                See my work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={PROFILE.cvDownloadPath}
                download="Rupesh_Huamagain_CV.pdf"
                whileHover={{y: -2}}
                whileTap={{scale: 0.98}}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-primary/40 bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Download CV
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-2 py-3 text-sm font-semibold text-muted-foreground underline underline-offset-4 transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Preview CV
              </button>
            </motion.div>

            <motion.p
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.45, delay: 0.34}}
              className="mt-6 text-xs text-muted-foreground"
            >
              {PROFILE.heroNote}
            </motion.p>
          </div>

          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            whileHover={{y: -4}}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-primary/25 bg-card p-2 shadow-xl sm:min-h-[440px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                {!imgError ? (
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center bg-muted p-8 text-center">
                    <span className="font-[var(--font-display)] text-4xl font-extrabold text-primary">
                      {PROFILE.monogram}
                    </span>
                    <span className="mt-3 text-sm font-medium text-muted-foreground">
                      {PROFILE.name}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold tracking-wider text-primary">
                    {PROFILE.role} · {PROFILE.location}
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
                    Ideas with a purpose.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, delay: 0.32 + idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="min-w-0"
            >
              <p className="font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-foreground tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
