import { about, education, experience, site, skills } from '../content/site'
import { Media, Reveal, Section } from './ui'

export function About() {
  return (
    <Section id="about" title="About" lead="Who I am, what I build, and where I’m heading.">
      <div className="grid gap-12 md:grid-cols-[1fr_220px] md:gap-10">
        <div className="space-y-5 text-[1.075rem] leading-[1.7] text-text/85">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="max-w-[62ch]">{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="order-first md:order-none">
          <div className="max-w-[220px]">
            <Media asset={site.headshot} rounded="rounded-2xl" />
            <p className="mt-3 text-sm text-muted">{site.fullName}</p>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {about.focus.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06} className="bg-base">
            <div className="h-full p-6">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-[0.97rem] text-muted">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" lead="Tools I’ve used in real projects. No percentage bars: the projects below show what I can do with them.">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.03}>
            <div className="grid gap-3 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
              <dt className="font-display text-lg font-medium">{g.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-lg border border-line-strong/70 bg-surface px-3 py-1.5 text-[0.94rem] text-text/90">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience" lead="Internships, freelance work, leadership and education.">
      <ol className="relative space-y-12 border-l border-line pl-8">
        {experience.map((e, i) => (
          <li key={e.org} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[38px] top-1.5 grid size-[19px] place-items-center rounded-full border ${
                i === 0 ? 'border-blue/60 bg-blue/15' : 'border-line-strong bg-base'
              }`}
            >
              <span className={`size-[7px] rounded-full ${i === 0 ? 'accent-gradient' : 'bg-line-strong'}`} />
            </span>
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold">{e.role}</h3>
                {e.dates && <p className="text-sm tabular-nums text-muted">{e.dates}</p>}
              </div>
              <p className="mt-1 text-text/80">
                {e.org}
                {e.link && (
                  <>
                    <span className="text-muted">, </span>
                    <a href={e.link.href} target="_blank" rel="noopener noreferrer" className="text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue">
                      {e.link.label}
                    </a>
                  </>
                )}
              </p>
              <ul className="mt-4 space-y-2 text-[0.98rem] text-muted">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
                    <span className="max-w-[60ch]">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div id="education" className="mt-16 rounded-2xl border border-line bg-surface/50 p-6 sm:p-8">
          <h3 className="text-sm text-muted">Education</h3>
          <p className="mt-2 font-display text-2xl font-semibold">{education.degree}</p>
          <p className="mt-1 text-text/85">{education.school}</p>
          <p className="mt-3 text-sm text-muted">{education.detail}</p>
        </div>
      </Reveal>
    </Section>
  )
}
