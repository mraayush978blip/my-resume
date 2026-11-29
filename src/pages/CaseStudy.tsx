import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

import SplitText from '../components/reactbits/SplitText';
import ClickSpark from '../components/reactbits/ClickSpark';
import Magnet from '../components/reactbits/Magnet';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { Arrow } from '../components/Icons';
import { useSmoothScroll } from '../components/useSmoothScroll';
import { asset, projects, type Project } from '../data';

const navItems = [
  { label: 'Challenge', href: '#challenge' },
  { label: 'Approach', href: '#approach' },
  { label: 'Results', href: '#results' },
  { label: 'All work', href: './index.html#work' },
];

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.85, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Block({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-rule py-16 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="label text-accent">{n}</p>
            <h2 className="display mt-3 text-4xl font-bold sm:text-5xl">{title}</h2>
          </div>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function Media({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);

  return (
    <motion.div ref={ref} style={{ scale }} className="overflow-hidden rounded-2xl border border-rule" >
      {p.image ? (
        <div className="relative aspect-[16/9] overflow-hidden" style={{ background: p.tone }}>
          <motion.img style={{ y }} src={asset(p.image)} alt={p.imageAlt} className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover object-top" />
        </div>
      ) : (
        <div className="grid aspect-[16/9] grid-cols-1 items-center gap-8 p-8 sm:grid-cols-2 sm:p-14" style={{ background: p.tone, color: p.ink }}>
          <div>
            {p.logo && <img src={p.logo.startsWith('http') ? p.logo : asset(p.logo)} alt="" className="mb-6 size-14 rounded-full" />}
            <p className="display text-[clamp(3rem,9vw,8rem)] font-extrabold leading-none">{p.stats[0].value}</p>
            <p className="mt-3 font-mono text-sm opacity-70">{p.stats[0].label}</p>
          </div>
          <div className="hidden font-mono text-sm leading-8 sm:block sm:text-base">
            {(p.panel ?? []).map((line, k) => (
              <motion.p
                key={k}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: line.startsWith('  ') ? 0.65 : 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + k * 0.25 }}
                className="whitespace-pre"
              >
                {line}
              </motion.p>
            ))}
          </div>
        </div>
      )}
      {p.image && (
        <figcaption className="flex justify-between gap-4 border-t border-rule bg-paper-2 px-4 py-3 font-mono text-xs text-muted">
          <span className="truncate">{p.imageAlt}</span>
          {p.url && <span className="shrink-0">{p.url.replace(/^https:\/\/|\/$/g, '')}</span>}
        </figcaption>
      )}
    </motion.div>
  );
}

export default function CaseStudy({ slug }: { slug: string }) {
  useSmoothScroll();
  const idx = Math.max(0, projects.findIndex(p => p.slug === slug));
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  return (
    <ClickSpark sparkColor="#e4471c" sparkCount={9} sparkRadius={22} sparkSize={9}>
      <div className="grain min-h-screen">
        <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />
        <Nav items={navItems} home="./index.html" />

        <main className="px-4 sm:px-8">
          <div className="mx-auto max-w-[1400px]">
            {/* hero */}
            <section className="pb-14 pt-28 sm:pt-36">
              <Reveal>
                <a href="./index.html#work" className="label link-u text-muted hover:text-ink">
                  ← All work
                </a>
              </Reveal>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                {p.logo && (
                  <img src={p.logo.startsWith('http') ? p.logo : asset(p.logo)} alt="" className="size-11 rounded-full border border-rule bg-white object-contain p-1" />
                )}
                <span className="label rounded-full border border-rule px-3 py-1.5 text-ink-2">{p.kind}</span>
                <span className="label flex items-center gap-2 rounded-full border border-rule px-3 py-1.5 text-ink-2">
                  <span className="size-1.5 rounded-full bg-accent" /> {p.status}
                </span>
                <span className="label text-muted">{p.year}</span>
              </div>

              <SplitText
                text={p.name}
                tag="h1"
                splitType="words"
                delay={80}
                trigger="load"
                mask
                textAlign="left"
                className="display mt-6 text-[clamp(3.2rem,10vw,9.5rem)] font-extrabold"
              />

              <div className="mt-10 grid gap-8 lg:grid-cols-12">
                <Reveal delay={0.4} className="lg:col-span-7">
                  <p className="label mb-4 text-accent">{p.subtitle}</p>
                  <p className="text-xl leading-snug text-ink-2 sm:text-2xl">{p.summary}</p>
                </Reveal>
                <Reveal delay={0.55} className="flex flex-wrap items-end gap-3 lg:col-span-5 lg:justify-end">
                  {p.url && (
                    <Magnet padding={40} magnetStrength={4}>
                      <a href={p.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent">
                        Visit live site <Arrow className="size-4 transition-transform group-hover:rotate-45" />
                      </a>
                    </Magnet>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-ink/80 px-5 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper">
                      GitHub <Arrow className="size-4" />
                    </a>
                  )}
                  {p.extra && (
                    <a href={asset(p.extra.href)} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-ink/80 px-5 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper">
                      {p.extra.label} <Arrow className="size-4" />
                    </a>
                  )}
                </Reveal>
              </div>
            </section>

            {/* stats */}
            <dl className="grid grid-cols-2 border-y border-rule lg:grid-cols-4">
              {p.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className={`py-6 pr-4 ${i ? 'pl-4 sm:pl-6' : ''} ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} border-rule`}>
                  <dd className="display text-4xl font-bold sm:text-5xl">{s.value}</dd>
                  <dt className="mt-2 text-sm text-muted">{s.label}</dt>
                </Reveal>
              ))}
            </dl>

            {p.slug !== 'acroams' ? (
              <div className="py-16 sm:py-24">
                <Media p={p} />
              </div>
            ) : (
              <div className="py-8" />
            )}

            <Block id="challenge" n="01" title="The problem">
              <div className="space-y-6 text-xl leading-relaxed text-ink-2">
                {p.problem.map((t, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <p>{t}</p>
                  </Reveal>
                ))}
              </div>
            </Block>

            <Block id="approach" n="02" title="What I built">
              <ol className="divide-y divide-rule border-y border-rule">
                {p.approach.map((a, i) => (
                  <Reveal key={a.title} delay={i * 0.06}>
                    <li className="grid gap-2 py-7 sm:grid-cols-[3.5rem_1fr]">
                      <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className="text-2xl font-semibold">{a.title}</h3>
                        <p className="mt-2 text-lg leading-relaxed text-ink-2">{a.body}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </Block>

            {p.slug === 'acroams' && p.image && (
              <Reveal className="pb-16">
                <figure className="mx-auto max-w-3xl rotate-[-1deg] bg-[#fbfaf7] p-3 pb-10 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)]">
                  <img src={asset(p.image)} alt={p.imageAlt} loading="lazy" className="w-full" />
                  <figcaption className="mt-3 font-mono text-xs text-[#5a564d]">
                    Receiving the certificate from Dr. Prashant Lakkadwala, HOD (IT)
                  </figcaption>
                </figure>
              </Reveal>
            )}

            <Block id="results" n="03" title="What changed">
              <div className="grid gap-5 sm:grid-cols-2">
                {p.results.map((r, i) => (
                  <Reveal key={r.title} delay={i * 0.06}>
                    <div className="h-full rounded-2xl border border-rule bg-paper-2 p-6 transition-colors hover:border-accent">
                      <p className="display text-2xl font-bold">{r.title}</p>
                      <p className="mt-2 text-ink-2">{r.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Block>

            <Block id="stack" n="04" title="Stack">
              <ul className="flex flex-wrap gap-2">
                {p.tools.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, type: 'spring', stiffness: 260, damping: 18 }}
                    className="rounded-full border border-rule px-4 py-2 font-mono text-sm"
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>
            </Block>

            {/* next */}
            <a href={`./project-${next.slug}.html`} className="group block border-t border-rule py-20 sm:py-28">
              <p className="label text-muted">Next project</p>
              <div className="mt-4 flex items-end justify-between gap-6">
                <p className="display text-[clamp(2.8rem,9vw,8rem)] font-extrabold transition-colors duration-300 group-hover:text-accent">
                  {next.name}
                </p>
                <Arrow className="mb-4 size-12 shrink-0 transition-transform duration-500 group-hover:rotate-45 sm:size-20" />
              </div>
              <p className="mt-4 max-w-xl text-ink-2">{next.oneLiner}</p>
            </a>
          </div>
        </main>
        <Footer />
      </div>
    </ClickSpark>
  );
}
