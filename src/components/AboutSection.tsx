import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolio';

const MARQUEE_ITEMS = [
  'Think Beyond. Build Bigger.',
  'Creator of Apex',
  'AI Applications',
  'Mobile Games',
  'Digital Products',
  'Nepal',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="overflow-hidden border-b border-border bg-background pb-20 lg:pb-28"
    >
      {/* Kinetic Section Divider Ribbon */}
      <div
        aria-hidden="true"
        className="mb-16 overflow-hidden border-b border-border bg-muted/35 py-3.5 select-none lg:mb-20"
      >
        <motion.div
          animate={{x: ['0%', '-50%']}}
          transition={{duration: 28, repeat: Infinity, ease: 'linear'}}
          className="flex w-max whitespace-nowrap"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6 text-xs font-semibold text-muted-foreground">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-6">
                  <span>{item}</span>
                  <span className="text-primary">·</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-wider text-primary tabular-nums">
            <span className="mr-2 text-muted-foreground">01</span> About me
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Building useful technology,{' '}
            <span className="text-primary">one idea at a time.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-7">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{opacity: 0, x: -16}}
                whileInView={{opacity: 1, x: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.42, delay: index * 0.08, ease: [0.16, 1, 0.3, 1]}}
                className="max-w-[65ch] text-base leading-relaxed text-muted-foreground sm:text-[17px]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.aside
            initial={{opacity: 0, x: 18}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            whileHover={{y: -3}}
            className="rounded-2xl border border-primary/25 bg-card p-7 shadow-sm sm:p-8 lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-wider text-primary">My vision</p>
            <p className="mt-4 font-[var(--font-display)] text-xl font-bold leading-snug text-card-foreground">
              {PROFILE.longView}
            </p>
            <motion.div
              initial={{scaleX: 0}}
              whileInView={{scaleX: 1}}
              viewport={{once: true, amount: 0.5}}
              transition={{duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="my-6 h-px w-12 origin-left bg-primary"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold text-muted-foreground">{PROFILE.tagline}</p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
