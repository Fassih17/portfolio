import { m } from 'motion/react'
import { mashviraArchitecture, moreProjects, projects, signverse, statusLabel, withBase, type FeatureStatus, type Project } from '../content/site'
import { ArrowUpRight } from './Icons'
import { Media, Reveal, Section } from './ui'

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md bg-raised px-2 py-0.5 text-[0.82rem] text-text/80">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Status({ children, tone = 'muted' }: { children: string; tone?: 'ok' | 'warn' | 'muted' | 'blue' }) {
  const t = {
    ok: 'border-ok/30 text-ok',
    warn: 'border-warn/30 text-warn',
    blue: 'border-blue/35 text-blue',
    muted: 'border-line-strong text-muted',
  }[tone]
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.8rem] ${t}`}>{children}</span>
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.06}>
      <m.article
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 transition-colors hover:border-line-strong"
      >
        {p.cover.src && (
          <div className="overflow-hidden border-b border-line">
            <Media asset={p.cover} rounded="rounded-none" className="!border-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted">{p.category}</p>
            <Status tone="muted">{p.status}</Status>
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
          <p className="mt-1 text-sm text-text/70">{p.role}</p>
          <p className="mt-4 flex-1 text-[0.98rem] text-muted">{p.summary}</p>
          {p.note && <p className="mt-3 text-sm italic text-muted/80">{p.note}</p>}
          <div className="mt-5">
            <Tech items={p.tech} />
          </div>
          {p.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-4">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline">
                  {l.label}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </m.article>
    </Reveal>
  )
}

const toneCls = {
  blue: 'border-blue/40 bg-blue/[0.08]',
  neutral: 'border-line-strong bg-raised',
  violet: 'border-violet/40 bg-violet/[0.08]',
  cyan: 'border-[#46b8e0]/40 bg-[#46b8e0]/[0.07]',
} as const

const layerCols = ['grid-cols-1 sm:grid-cols-3', 'grid-cols-1', 'grid-cols-2 sm:grid-cols-4', 'grid-cols-2 sm:grid-cols-3']

function Down() {
  return (
    <div aria-hidden className="flex justify-center py-2 text-muted/70">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v15m0 0-5-5m5 5 5-5" />
      </svg>
    </div>
  )
}

function MashviraDiagram() {
  const a = mashviraArchitecture
  return (
    <Reveal>
      <figure className="mt-6 rounded-2xl border border-line bg-surface/40 p-5 sm:p-7" aria-labelledby="mashvira-arch-title">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-[46ch]">
            <h3 id="mashvira-arch-title" className="text-xl font-semibold">{a.title}</h3>
            <p className="mt-1.5 text-[0.95rem] text-muted">{a.intro}</p>
          </div>
          <a
            href={withBase(a.fullDiagram)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm font-medium text-text/90 transition-colors hover:border-blue/60 hover:text-text"
          >
            Full diagram
            <ArrowUpRight />
          </a>
        </div>

        <div className="mt-7">
          {a.layers.map((layer, li) => (
            <div key={layer.name}>
              {li > 0 && <Down />}
              <section aria-label={layer.name}>
                <h4 className="mb-2.5 text-sm text-muted">{layer.name}</h4>
                <ul className={`grid gap-2 ${layerCols[li] ?? 'grid-cols-2'}`}>
                  {layer.nodes.map((n) => (
                    <li
                      key={n.name}
                      className={`rounded-xl border px-3.5 py-2.5 ${
                        n.planned ? 'border-dashed border-line-strong bg-transparent' : toneCls[layer.tone]
                      }`}
                    >
                      <span className={`block text-[0.92rem] font-medium leading-snug ${n.planned ? 'text-text/70' : ''}`}>{n.name}</span>
                      {n.detail && <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{n.detail}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-line pt-5">
          <h4 className="text-sm text-muted">How data moves</h4>
          <ul className="mt-3 space-y-2.5">
            {a.flows.map((f) => (
              <li key={f} className="flex gap-3 text-[0.95rem] text-text/85">
                <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-violet/80" />
                <span className="max-w-[64ch]">{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.8rem] text-muted">Dashed boxes are planned and not built yet.</p>
        </div>
      </figure>
    </Reveal>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" lead="A final-year project, internship work and a production web app. Status is marked honestly on each.">
      <Reveal>
        <a
          href="#signverse"
          className="group relative block overflow-hidden rounded-3xl border border-line-strong bg-surface p-6 transition-colors hover:border-blue/50 sm:p-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
            style={{ background: 'radial-gradient(closest-side, rgb(91 140 255 / 0.35), rgb(142 114 255 / 0.2), transparent)' }}
          />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm text-muted">{signverse.category}</p>
                <Status tone="blue">{signverse.status}</Status>
              </div>
              <h3 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{signverse.title}</h3>
              <p className="mt-3 max-w-[44ch] text-lg text-text/80">{signverse.tagline}</p>
              <div className="mt-6">
                <Tech items={signverse.tech.slice(0, 5)} />
              </div>
            </div>
            <div className="flex items-end gap-3" aria-hidden>
              {signverse.screens.slice(0, 2).map((sc, i) => (
                <img
                  key={sc.alt}
                  src={sc.src ? withBase(sc.src) : undefined}
                  alt=""
                  loading="lazy"
                  className={`w-[110px] rounded-2xl border border-line-strong object-cover object-top shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)] transition-transform duration-500 sm:w-[130px] ${
                    i === 0 ? 'aspect-[540/760] group-hover:-translate-y-1' : 'aspect-[540/680] group-hover:-translate-y-2'
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="relative mt-7 inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong bg-base/60 px-4 text-sm font-medium transition-colors group-hover:border-blue/60">
            Read the case study
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden className="transition-transform group-hover:translate-y-0.5">
              <path d="M12 5v14m0 0-5-5m5 5 5-5" />
            </svg>
          </span>
        </a>
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      <MashviraDiagram />

      {moreProjects.length > 0 && (
        <>
          <h3 className="mt-16 text-xl font-semibold">More projects</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {moreProjects.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} />
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

const statusTone: Record<FeatureStatus, 'ok' | 'blue' | 'muted' | 'warn'> = {
  done: 'ok',
  'in-progress': 'blue',
  planned: 'muted',
  research: 'warn',
}

/** Draws a watch case and strap around the real watch-screen capture. */
function WatchFrame({ src, alt }: { src: string; alt: string }) {
  const strap = 'mx-auto h-16 w-[46%] bg-[linear-gradient(90deg,#1a2033,#2a3350_50%,#1a2033)] border-x border-line-strong/60'
  return (
    <div className="relative mx-auto w-[210px] sm:w-[230px]">
      <div className={`${strap} rounded-t-2xl`} aria-hidden />
      <div className="relative -my-3 aspect-square rounded-full bg-[linear-gradient(145deg,#3a4566,#141a2c_45%,#2b3452)] p-[9px] shadow-[0_30px_70px_-25px_rgb(0_0_0/0.9),0_0_60px_-20px_rgb(142_114_255/0.45)]">
        <span aria-hidden className="absolute -right-[7px] top-[38%] h-9 w-[9px] rounded-r-md bg-[linear-gradient(90deg,#2b3452,#4a5578)]" />
        <span aria-hidden className="absolute -right-[6px] top-[60%] h-5 w-[8px] rounded-r-md bg-[linear-gradient(90deg,#2b3452,#4a5578)]" />
        <div className="h-full w-full rounded-full bg-black p-[7px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
          <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full rounded-full object-cover" />
        </div>
      </div>
      <div className={`${strap} rounded-b-2xl`} aria-hidden />
    </div>
  )
}

export function SignVerseCaseStudy() {
  const s = signverse
  return (
    <section id="signverse" aria-labelledby="signverse-title" className="relative overflow-hidden border-t border-line/70 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(91_140_255/0.12),transparent)]" />
      <div className="container-x">
        <Reveal>
          <p className="text-muted">Case study</p>
          <h2 id="signverse-title" className="mt-3 text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">
            {s.title}
          </h2>
          <p className="mt-5 max-w-[40ch] text-xl text-text/80 sm:text-2xl">{s.tagline}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Type', s.category],
              ['My role', s.role],
              ['Status', s.status],
              ['Stack', s.tech.join(', ')],
            ].map(([k, v]) => (
              <div key={k} className="bg-base p-5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-1.5 text-[0.97rem] leading-snug text-text/90">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Screens */}
        <div className="mt-14 rounded-3xl border border-line bg-surface/40 px-4 py-10 sm:px-8">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {s.screens.map((a, i) => (
              <Reveal key={a.alt} delay={i * 0.06} className="w-[140px] sm:w-[170px]">
                <Media asset={a} rounded="rounded-[1.25rem]" sizes="170px" />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">Screens from the current build, running on an Android phone.</p>
        </div>

        {/* Watch */}
        <div className="mt-6 grid items-center gap-8 rounded-3xl border border-line bg-surface/40 px-5 py-10 sm:grid-cols-[minmax(0,280px)_1fr] sm:gap-12 sm:px-10">
          <Reveal>
            <WatchFrame src={withBase(s.watch.src!)} alt={s.watch.alt} />
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="text-2xl font-semibold">On the wrist</h3>
            <p className="mt-3 max-w-[52ch] text-muted">{s.watchText}</p>
          </Reveal>
        </div>

        {/* Problem / users / solution */}
        <div className="mt-20 grid gap-12 lg:grid-cols-3 lg:gap-10">
          <Reveal>
            <h3 className="text-2xl font-semibold">The problem</h3>
            <p className="mt-4 text-muted">{s.problem}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="text-2xl font-semibold">Who it’s for</h3>
            <ul className="mt-4 space-y-3 text-muted">
              {s.users.map((u) => (
                <li key={u} className="flex gap-3">
                  <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue/70" />
                  {u}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-2xl font-semibold">The approach</h3>
            <p className="mt-4 text-muted">{s.solution}</p>
          </Reveal>
        </div>

        {/* Feature status */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="text-2xl font-semibold">Where it stands</h3>
            <p className="mt-4 max-w-sm text-muted">
              SignVerse is still being built. Each feature is marked with its real status, and I update this list as work lands.
            </p>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-8">
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {s.features.map((f) => (
                <li key={f.name} className="flex items-center justify-between gap-4 bg-surface/40 px-5 py-4">
                  <span className="text-text/90">{f.name}</span>
                  <Status tone={statusTone[f.status]}>{statusLabel[f.status]}</Status>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Design decisions */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-semibold">Design decisions</h3>
            <p className="mt-3 max-w-[56ch] text-muted">Accessibility shaped the interface from the first sketch.</p>
          </Reveal>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {s.decisions.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="bg-base">
                <div className="h-full p-6 sm:p-7">
                  <h4 className="font-display text-lg font-semibold">{d.title}</h4>
                  <p className="mt-2 text-[0.97rem] text-muted">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* What's next */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="text-2xl font-semibold">What’s next</h3>
            <p className="mt-4 max-w-sm text-muted">The work planned before the final submission in 2027.</p>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-8">
            <ol className="space-y-4">
              {s.next.map((n, i) => (
                <li key={n} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-sm tabular-nums text-muted">{i + 1}</span>
                  <span className="pt-0.5 text-text/85">{n}</span>
                </li>
              ))}
            </ol>
            {s.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-4">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-blue hover:underline">
                    {l.label}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
