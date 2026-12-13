import { AnimatePresence, m } from 'motion/react'
import { useState } from 'react'
import { site, withBase } from '../content/site'
import { CheckIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons'

export const mailto = (subject?: string) =>
  `mailto:${site.contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export const whatsappHref = `https://wa.me/${site.contact.whatsapp}`

export function CvButton({ className = '' }: { className?: string }) {
  const cls = `inline-flex h-12 items-center gap-2 rounded-xl border border-line-strong bg-surface/80 px-5 font-medium text-text transition-colors hover:border-blue/60 hover:bg-raised ${className}`
  if (site.cv.available) {
    return (
      <a href={withBase(site.cv.path)} download className={cls}>
        <DownloadIcon />
        Download CV
      </a>
    )
  }
  return (
    <a href={mailto('CV request')} className={cls}>
      <MailIcon width={18} height={18} />
      Request CV
    </a>
  )
}

export function socials() {
  const list = [
    { label: 'Email', href: mailto(), icon: MailIcon },
    { label: 'LinkedIn', href: site.contact.linkedin, icon: LinkedInIcon },
    ...(site.contact.github ? [{ label: 'GitHub', href: site.contact.github, icon: GitHubIcon }] : []),
    { label: 'WhatsApp', href: whatsappHref, icon: WhatsAppIcon },
  ]
  return list
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`} aria-label="Contact links">
      {socials().map(({ label, href, icon: Icon }) => {
        const external = href.startsWith('http')
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid size-11 place-items-center rounded-xl border border-line bg-surface/60 text-muted transition-colors hover:border-line-strong hover:text-text"
            >
              <Icon width={18} height={18} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = site.contact.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong px-4 text-sm font-medium text-text/90 transition-colors hover:border-blue/60 hover:text-text"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={copied ? 'y' : 'n'}
          className="inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? <CheckIcon className="text-ok" /> : <CopyIcon />}
          {copied ? 'Email copied' : 'Copy email'}
        </m.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  )
}
