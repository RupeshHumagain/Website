import {useEffect, useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {VENTURES, VENTURE_FILTERS, VentureCategory, VentureItem} from '../data/portfolio';

interface VenturesSectionProps {
  onSelectVenture: (venture: VentureItem) => void;
}

export function VenturesSection({onSelectVenture}: VenturesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<VentureCategory>('all');
  const [activeId, setActiveId] = useState<string>(VENTURES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleVentures =
    activeFilter === 'all'
      ? VENTURES
      : VENTURES.filter((venture) => venture.category === activeFilter);

  useEffect(() => {
    if (!visibleVentures.some((v) => v.id === activeId) && visibleVentures[0]) {
      setActiveId(visibleVentures[0].id);
    }
  }, [activeFilter, activeId, visibleVentures]);

  const activeIndex = Math.max(
    0,
    visibleVentures.findIndex((v) => v.id === activeId),
  );
  const activeVenture = visibleVentures[activeIndex] ?? visibleVentures[0];

  const handleStep = (direction: -1 | 1) => {
    if (visibleVentures.length <= 1) return;
    const nextIndex =
      (activeIndex + direction + visibleVentures.length) % visibleVentures.length;
    setActiveId(visibleVentures[nextIndex].id);
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section id="ventures" className="border-b border-border bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header & Segmented Category Filter */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-bold tracking-wider text-primary tabular-nums">
              <span className="mr-2 text-muted-foreground">03</span> Portfolio
            </p>
            <h2 className="mt-3 text-balance font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Projects &amp; <span className="text-primary">work.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Select any venture to preview its visual showcase, focus areas, and product direction.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-border bg-card p-1 lg:self-auto"
            role="tablist"
            aria-label="Filter ventures by category"
          >
            {VENTURE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative min-h-10 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ventureTabIndicator"
                      transition={{type: 'spring', stiffness: 400, damping: 32}}
                      className="absolute inset-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Split Showcase: Spotlight Stage (Left) + Venture Index Selector (Right) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Active Venture Spotlight */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVenture.id}
                  initial={{opacity: 0, scale: 1.04}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0, scale: 0.98}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="h-full w-full"
                >
                  {!failedImages[activeVenture.id] ? (
                    <img
                      src={activeVenture.image}
                      alt={activeVenture.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeVenture.id)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-muted p-8 text-center">
                      <span className="font-[var(--font-display)] text-3xl font-extrabold text-primary">
                        {activeVenture.title}
                      </span>
                      <span className="mt-2 text-xs text-muted-foreground">
                        {activeVenture.categoryLabel}
                      </span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Measured Scrim Overlay for Image Legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />

              {/* Top Overlay Controls: Counter + Prev/Next */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-5">
                <span className="rounded-md bg-black/55 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleVentures.length).padStart(2, '0')}
                </span>

                {visibleVentures.length > 1 && (
                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{scale: 0.92}}
                      onClick={() => handleStep(-1)}
                      aria-label="Previous venture"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-primary"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{scale: 0.92}}
                      onClick={() => handleStep(1)}
                      aria-label="Next venture"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-primary"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                )}
              </div>

              {/* Bottom Title Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeVenture.id}-caption`}
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                  >
                    <p className="text-xs font-bold tracking-wider text-primary">
                      {activeVenture.index} · {activeVenture.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {activeVenture.title}
                    </h3>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Spotlight Details Footer */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeVenture.id}-body`}
                  initial={{opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                >
                  <p className="text-sm leading-relaxed text-card-foreground sm:text-base">
                    {activeVenture.summary}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {activeVenture.details}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-xs font-medium text-muted-foreground">
                  {activeVenture.attributes.join(' · ')}
                </p>

                <motion.button
                  type="button"
                  whileHover={{y: -1}}
                  whileTap={{scale: 0.97}}
                  onClick={() => onSelectVenture(activeVenture)}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Explore venture brief
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Venture Directory Rail */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-baseline justify-between border-b border-border pb-3.5">
                <h3 className="font-[var(--font-display)] text-base font-extrabold text-card-foreground">
                  Ventures index
                </h3>
                <span className="text-xs font-medium text-muted-foreground tabular-nums">
                  {String(visibleVentures.length).padStart(2, '0')} Projects
                </span>
              </div>

              <div className="mt-3 space-y-2">
                <AnimatePresence initial={false}>
                  {visibleVentures.map((venture) => {
                    const isSelected = venture.id === activeVenture.id;
                    return (
                      <motion.button
                        key={venture.id}
                        type="button"
                        initial={{opacity: 0, x: 10}}
                        animate={{opacity: 1, x: 0}}
                        exit={{opacity: 0, x: -10}}
                        transition={{duration: 0.22}}
                        whileHover={{x: 3}}
                        onClick={() => setActiveId(venture.id)}
                        className={`relative flex w-full cursor-pointer items-center gap-3.5 rounded-xl p-3 text-left transition-colors ${
                          isSelected ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="activeVentureRow"
                            transition={{type: 'spring', stiffness: 380, damping: 32}}
                            className="absolute inset-0 rounded-xl border border-primary/45 bg-primary/10"
                          />
                        )}

                        <div className="relative z-10 h-13 w-17 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                          {!failedImages[venture.id] ? (
                            <img
                              src={venture.image}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              onError={() => markImageFailed(venture.id)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-xs font-bold text-primary">
                              {venture.index}
                            </div>
                          )}
                        </div>

                        <div className="relative z-10 min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-primary tabular-nums">
                              {venture.index} · {venture.categoryLabel}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate font-[var(--font-display)] text-sm font-extrabold text-card-foreground sm:text-base">
                            {venture.title}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {venture.summary}
                          </p>
                        </div>

                        <ArrowUpRight
                          className={`relative z-10 h-4 w-4 shrink-0 transition-transform duration-150 ${
                            isSelected ? 'translate-x-0.5 -translate-y-0.5 text-primary' : 'opacity-40'
                          }`}
                          aria-hidden="true"
                        />
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              Click any project row to preview it on stage, or open its full brief for focus areas.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
