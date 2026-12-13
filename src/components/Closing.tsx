import { nav, site } from '../content/site'
import { CopyEmail, CvButton, SocialLinks, mailto, whatsappHref } from './shared'
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons'
import { Reveal } from './ui'

export function Contact() {
  const rows = [
    { label: 'Email', value: site.contact.email, href: mailto('Hello Fassih'), icon: MailIcon },
    { label: 'LinkedIn', value: 'fassih-shah', href: site.contact.linkedin, icon: LinkedInIcon },
    ...(site.contact.github ? [{ label: 'GitHub', value: site.contact.github.replace(/^https?:\/\/(www\.)?/, ''), href: site.contact.github, icon: GitHubIcon }] : []),
    { label: 'WhatsApp', value: site.contact.whatsappDisplay, href: whatsappHref, icon: WhatsAppIcon },
  ]
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line/70 py-24 sm:py-32">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="min-w-0 lg:col-span-6">
          <h2 id="contact-title" className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Have a role or a project in mind?
          </h2>
          <p className="mt-6 max-w-[38ch] text-lg text-muted">
            I’m looking for junior developer roles and freelance mobile or web work, remote or in Pakistan. Email is the fastest way to reach me.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={mailto('Hello Fassih')}
              className="inline-flex h-12 items-center gap-2 rounded-xl accent-gradient px-6 font-medium text-white shadow-[0_10px_40px_-12px_var(--color-blue)] transition-transform hover:-translate-y-0.5"
            >
              <MailIcon width={18} height={18} />
              Email me
            </a>
            <CvButton />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/60">
            {rows.map(({ label, value, href, icon: Icon }) => {
              const external = href.startsWith('http')
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-raised/70"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line-strong text-muted transition-colors group-hover:text-text">
                      <Icon width={18} height={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-muted">{label}</span>
                      <span className="block text-text [overflow-wrap:anywhere]">{value}</span>
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <CopyEmail />
            <p className="text-sm text-muted">{site.location}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-muted">© {new Date().getFullYear()} {site.fullName}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="hover:text-text">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
    </footer>
  )
}
