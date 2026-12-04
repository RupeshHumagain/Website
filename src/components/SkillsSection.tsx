import {motion} from 'motion/react';
import {SKILLS} from '../data/portfolio';

export function SkillsSection() {
  const techSkills = SKILLS.filter((s) => s.group === 'technology');
  const businessSkills = SKILLS.filter((s) => s.group === 'business');

  const groups = [
    {
      number: '01',
      title: 'Technology & Development',
      subtitle: 'Engineering digital products, games, and applied AI.',
      items: techSkills,
    },
    {
      number: '02',
      title: 'Business & Innovation',
      subtitle: 'Connecting strategy, product thinking, and market execution.',
      items: businessSkills,
    },
  ];

  return (
    <section
      id="skills"
      className="border-b border-border bg-muted/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-bold tracking-wider text-primary tabular-nums">
              <span className="mr-2 text-muted-foreground">02</span> Capabilities
            </p>
            <h2 className="mt-3 text-balance font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Skills &amp; services
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Areas I’m focused on building through Apex and my technology ventures.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {groups.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{opacity: 0, y: 22}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.45, delay: groupIdx * 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-8"
            >
              <div className="border-b border-border pb-5">
                <p className="text-xs font-bold text-primary tabular-nums">{group.number}</p>
                <h3 className="mt-2 font-[var(--font-display)] text-xl font-extrabold tracking-tight text-card-foreground">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs text-muted-foreground">{group.subtitle}</p>
              </div>

              <div className="divide-y divide-border">
                {group.items.map((skill, idx) => (
                  <motion.div
                    key={skill.id}
                    whileHover={{x: 5}}
                    transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                    className="py-4 first:pt-5 last:pb-0"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-bold text-primary tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h4 className="font-[var(--font-display)] text-sm font-bold text-card-foreground sm:text-base">
                          {skill.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {skill.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
