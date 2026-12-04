import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {BUILD_GOALS, PROFILE} from '../data/portfolio';

export function EducationAndVision() {
  return (
    <>
      <section
        id="education"
        className="border-b border-border bg-muted/25 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{opacity: 0, x: -18}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-5"
            >
              <p className="text-xs font-bold tracking-wider text-primary tabular-nums">
                <span className="mr-2 text-muted-foreground">04</span> Education
              </p>
              <h2 className="mt-3 text-balance font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Learning for <span className="text-primary">what comes next.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              whileHover={{y: -3}}
              className="lg:col-span-7"
            >
              <article className="rounded-2xl border border-border bg-card p-7 text-card-foreground shadow-sm sm:p-10">
                <p className="text-xs font-bold tracking-wider text-primary">
                  {PROFILE.education.kicker}
                </p>
                <h3 className="mt-3 font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-card-foreground sm:text-3xl">
                  {PROFILE.education.title}
                </h3>
                <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {PROFILE.education.summary}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold text-muted-foreground">Areas of interest</p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {PROFILE.education.areas.join(' · ')}
                  </p>
                </div>
              </article>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="vision"
        className="relative overflow-hidden border-b border-border bg-background py-20 lg:py-28"
      >
        <motion.div
          aria-hidden="true"
          animate={{rotate: 360}}
          transition={{duration: 60, repeat: Infinity, ease: 'linear'}}
          className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full border border-dashed border-primary/20"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold tracking-wider text-primary tabular-nums">
              <span className="mr-2 text-muted-foreground">05</span> Personal vision
            </p>
            <h2 className="mt-3 text-balance font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {PROFILE.tagline}
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: What I want to build */}
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-2xl border border-border bg-card p-7 text-card-foreground sm:p-8 lg:col-span-7"
            >
              <h3 className="font-[var(--font-display)] text-xl font-extrabold text-card-foreground">
                What I want to build
              </h3>
              <div className="mt-6 divide-y divide-border">
                {BUILD_GOALS.map((goal, idx) => (
                  <motion.div
                    key={goal.number}
                    initial={{opacity: 0, x: -12}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.2}}
                    transition={{duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
                    className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 font-[var(--font-display)] text-xs font-bold text-primary tabular-nums">
                      {goal.number}
                    </span>
                    <div>
                      <h4 className="font-[var(--font-display)] text-base font-bold text-card-foreground">
                        {goal.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {goal.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: The Apex vision */}
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.48, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              whileHover={{y: -3}}
              className="flex flex-col justify-between rounded-2xl border border-primary/35 bg-card p-7 text-card-foreground sm:p-8 lg:col-span-5"
            >
              <div>
                <p className="text-xs font-bold tracking-wider text-primary">
                  The Apex vision
                </p>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl font-extrabold leading-snug text-card-foreground">
                  {PROFILE.personalVisionTitle}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {PROFILE.personalVision}
                </p>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <motion.a
                  href="#connect"
                  whileHover={{y: -2}}
                  whileTap={{scale: 0.98}}
                  className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Let’s connect
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
