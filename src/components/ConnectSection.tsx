import {FormEvent, ReactNode, useState} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {CONTACT_CHANNELS, PROFILE, SOCIAL_LINKS, SocialLinkItem} from '../data/portfolio';

type ConnectMode = 'hub' | 'message';

function SocialBrandIcon({id}: {id: SocialLinkItem['id']}) {
  const icons: Record<SocialLinkItem['id'], ReactNode> = {
    facebook: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13A22.7 22.7 0 0 0 14.32 3c-2.44 0-4.12 1.49-4.12 4.23v2.37H7.44v3.2h2.76V21h3.3z" />
      </svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="1" className="fill-current stroke-none" />
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.36 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
    x: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 3H21l-6.56 7.498L22.156 21h-6.04l-4.73-6.185L5.973 21H3.215l7.016-8.018L2.844 3h6.193l4.276 5.653L18.244 3Zm-1.057 16.2h1.68L7.977 4.706H6.174L17.187 19.2Z" />
      </svg>
    ),
    youtube: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    ),
    reddit: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2.25c-5.38 0-9.75 4.37-9.75 9.75s4.37 9.75 9.75 9.75 9.75-4.37 9.75-9.75S17.38 2.25 12 2.25Zm5.69 11.09c.04.22.06.45.06.68 0 2.54-2.96 4.6-6.6 4.6-3.65 0-6.61-2.06-6.61-4.6 0-.23.02-.46.07-.68a1.46 1.46 0 0 1-.56-1.15c0-.8.65-1.45 1.45-1.45.39 0 .74.15 1 .4 1.01-.72 2.38-1.18 3.91-1.23l.74-3.47a.36.36 0 0 1 .43-.28l2.44.52a1.02 1.02 0 1 1-.2.74l-2.08-.44-.65 3.04c1.49.07 2.82.52 3.81 1.23.26-.25.61-.4.99-.4.8 0 1.45.65 1.45 1.45 0 .45-.21.86-.55 1.14ZM9.42 13.03a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Zm5.16 0a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Zm-4.9 3.6c-.17-.17-.17-.44 0-.6.16-.17.43-.17.6 0 .45.44 1.11.67 1.72.67.61 0 1.27-.23 1.72-.67.17-.17.44-.17.6 0 .17.16.17.43 0 .6-.62.61-1.47.92-2.32.92s-1.7-.31-2.32-.92Z" />
      </svg>
    ),
  };

  return <>{icons[id]}</>;
}

function DirectChannelIcon({id}: {id: string}) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
    case 'phone':
      return <Phone className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ConnectSection() {
  const [mode, setMode] = useState<ConnectMode>('hub');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  const handleComposeEmail = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`,
    );
    const mailBody = encodeURIComponent(
      `${senderName ? `From: ${senderName}\n\n` : ''}${message.trim()}`,
    );
    window.location.href = `mailto:huamagainrupesh@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="connect"
      className="relative overflow-hidden border-b border-border bg-muted/30 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header + SmartBio Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-primary tabular-nums">
              <span className="mr-2 text-muted-foreground">06</span> Connect
            </p>
            <h2 className="mt-3 text-balance font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Connect with <span className="text-primary">me.</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              One central bio-link hub for my social profiles, direct channels, and project
              inquiries.
            </p>
          </div>

          {/* Segmented Mode Switcher */}
          <div
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-xl border border-border bg-card p-1 lg:self-auto"
            role="tablist"
            aria-label="Connect view mode"
          >
            {(
              [
                {id: 'hub', label: 'Bio Link Hub'},
                {id: 'message', label: 'Send Message'},
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`relative min-h-10 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                    active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="connectModePill"
                      transition={{type: 'spring', stiffness: 380, damping: 32}}
                      className="absolute inset-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SmartBio Main Workspace */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: SmartBio Creator Card with Direct Contact */}
          <motion.aside
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:col-span-5"
          >
            <div className="relative h-24 overflow-hidden bg-gradient-to-br from-primary/25 via-primary/10 to-transparent">
              <motion.div
                aria-hidden="true"
                animate={{x: ['-15%', '15%', '-15%'], opacity: [0.35, 0.7, 0.35]}}
                transition={{duration: 9, repeat: Infinity, ease: 'easeInOut'}}
                className="pointer-events-none absolute -top-12 left-1/4 h-36 w-56 rounded-full bg-primary/20 blur-2xl"
              />
              <button
                type="button"
                onClick={() => handleCopy('bio-url', 'https://rupeshhumagain.com.np')}
                className="absolute top-4 right-4 inline-flex min-h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-primary/60 hover:text-primary"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedId === 'bio-url' ? (
                    <motion.span
                      key="copied"
                      initial={{opacity: 0, scale: 0.9}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0, scale: 0.9}}
                      className="inline-flex items-center gap-1.5 text-primary"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Link copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{opacity: 0, scale: 0.9}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0, scale: 0.9}}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Share bio</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <div className="-mt-11 flex items-end justify-between gap-4">
                <motion.div
                  whileHover={{scale: 1.04}}
                  transition={{type: 'spring', stiffness: 320, damping: 22}}
                  className="h-20 w-20 overflow-hidden rounded-2xl border-4 border-card bg-muted shadow-md"
                >
                  {!avatarFailed ? (
                    <img
                      src={PROFILE.portrait}
                      alt={PROFILE.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted font-[var(--font-display)] text-xl font-extrabold text-primary">
                      {PROFILE.monogram}
                    </div>
                  )}
                </motion.div>

                <span className="text-xs font-semibold text-muted-foreground">
                  {PROFILE.location}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-[var(--font-display)] text-xl font-extrabold tracking-tight text-card-foreground">
                  {PROFILE.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-primary">
                  {PROFILE.role} · {PROFILE.tagline}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Technology enthusiast &amp; aspiring entrepreneur building digital products, mobile
                  apps, games, and AI solutions.
                </p>
              </div>

              {/* Direct Contact Stack inside Creator Card */}
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs font-bold text-card-foreground">Contact</p>
                <div className="mt-1 divide-y divide-border">
                  {CONTACT_CHANNELS.map((channel, idx) => (
                    <motion.div
                      key={channel.id}
                      initial={{opacity: 0, x: -10}}
                      whileInView={{opacity: 1, x: 0}}
                      viewport={{once: true, amount: 0.2}}
                      transition={{duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
                      whileHover={{x: 3}}
                      className="group flex items-center justify-between gap-3 py-3.5 last:pb-0"
                    >
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <DirectChannelIcon id={channel.id} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold text-muted-foreground">
                            {channel.label}
                          </span>
                          <span className="block truncate text-xs font-bold text-foreground transition-colors group-hover:text-primary sm:text-sm">
                            {channel.value}
                          </span>
                        </span>
                      </a>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {channel.copyable && (
                          <button
                            type="button"
                            onClick={() => handleCopy(channel.id, channel.value)}
                            aria-label={`Copy ${channel.label}`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                          >
                            {copiedId === channel.id ? (
                              <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        )}
                        {channel.href && (
                          <a
                            href={channel.href}
                            target={channel.external ? '_blank' : undefined}
                            rel={channel.external ? 'noopener noreferrer' : undefined}
                            aria-label={`Open ${channel.label}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Right Column: Social Media Bio-Link Grid OR Direct Message Composer */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {mode === 'hub' ? (
                <motion.div
                  key="hub-panel"
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -12}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                >
                  <div className="flex items-baseline justify-between border-b border-border pb-3">
                    <h3 className="font-[var(--font-display)] text-lg font-extrabold text-foreground">
                      Social media
                    </h3>
                    <span className="text-xs font-medium text-muted-foreground tabular-nums">
                      06 Official Profiles
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {SOCIAL_LINKS.map((social, idx) => (
                      <motion.a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{opacity: 0, y: 12}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true, amount: 0.2}}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{y: -3}}
                        whileTap={{scale: 0.99}}
                        className="group flex min-h-18 items-center justify-between gap-4 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-150 hover:border-primary/60"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <SocialBrandIcon id={social.id} />
                          </span>
                          <div className="min-w-0">
                            <p className="font-[var(--font-display)] text-sm font-bold text-card-foreground transition-colors group-hover:text-primary">
                              {social.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="message-panel"
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -12}}
                  transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                  className="rounded-2xl border border-border bg-card p-6 sm:p-8"
                >
                  <div className="border-b border-border pb-4">
                    <h3 className="font-[var(--font-display)] text-xl font-extrabold text-card-foreground">
                      Send a direct message
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Draft a note and open it straight in your email client addressed to{' '}
                      <span className="font-semibold text-foreground">
                        huamagainrupesh@gmail.com
                      </span>
                      .
                    </p>
                  </div>

                  <form onSubmit={handleComposeEmail} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="connect-name"
                          className="block text-xs font-semibold text-muted-foreground"
                        >
                          Your name
                        </label>
                        <input
                          id="connect-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Alex Sharma"
                          className="mt-1.5 min-h-11 w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="connect-subject"
                          className="block text-xs font-semibold text-muted-foreground"
                        >
                          Topic
                        </label>
                        <input
                          id="connect-subject"
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Collaboration / Apex"
                          className="mt-1.5 min-h-11 w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="connect-message"
                        className="block text-xs font-semibold text-muted-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="connect-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief note about your project or inquiry..."
                        className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        Open in email client
                      </button>

                      <button
                        type="button"
                        onClick={() => setMode('hub')}
                        className="cursor-pointer text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                      >
                        Back to Bio Link Hub
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.p
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.4, delay: 0.1}}
          className="mt-12 text-center font-[var(--font-display)] text-base font-bold text-foreground"
        >
          Thanks for connecting.
        </motion.p>
      </div>
    </section>
  );
}
