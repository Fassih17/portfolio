import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { site, withBase, type Asset } from '../content/site'
import { ImageIcon } from './Icons'

/** Small, once-only reveal. Disabled automatically under prefers-reduced-motion (MotionConfig). */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}

/**
 * Section shell: heading lives in a sticky left column on desktop,
 * so scanning the left edge gives the whole page outline.
 */
export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line/70 py-20 sm:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {title}
              </h2>
              {lead && <p className="mt-4 max-w-sm text-muted">{lead}</p>}
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-line-strong/70 bg-surface px-3 py-1 text-sm text-text/90">{children}</li>
  )
}

/**
 * Image with a designed placeholder. When `asset.src` is null it renders a
 * labelled frame telling you exactly which file to add. Space is reserved via aspect-ratio to avoid layout shift.
 */
export function Media({ asset, className = '', rounded = 'rounded-2xl', sizes }: { asset: Asset; className?: string; rounded?: string; sizes?: string }) {
  const style = { aspectRatio: asset.ratio ?? '16 / 10' }
  if (asset.src && asset.fit === 'contain') {
    return (
      <div
        style={style}
        className={`flex w-full items-center justify-center overflow-hidden border border-line bg-[radial-gradient(circle_at_30%_20%,rgb(142_114_255/0.18),transparent_60%),radial-gradient(circle_at_80%_90%,rgb(91_140_255/0.14),transparent_55%)] bg-surface p-5 ${rounded} ${className}`}
      >
        <img src={withBase(asset.src)} alt={asset.alt} loading="lazy" decoding="async" className="h-full w-auto rounded-xl object-contain shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)]" />
      </div>
    )
  }
  if (asset.src) {
    return (
      <img
        src={withBase(asset.src)}
        alt={asset.alt}
        loading="lazy"
        decoding="async"
        sizes={sizes}
        style={{ ...style, objectPosition: asset.position }}
        className={`w-full object-cover ${rounded} border border-line ${className}`}
      />
    )
  }
  // No image supplied: show nothing on the live site. Placeholders only appear in `npm run dev`.
  if (!import.meta.env.DEV && !site.showPlaceholderHints) return null
  return (
    <div
      role="img"
      aria-label={`${asset.alt} (image coming soon)`}
      style={style}
      className={`relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden border border-dashed border-line-strong bg-surface/70 p-4 text-center ${rounded} ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 20%, rgb(91 140 255 / 0.10), transparent 55%), radial-gradient(circle at 80% 90%, rgb(142 114 255 / 0.10), transparent 50%)',
        }}
      />
      <ImageIcon className="relative text-muted/70" />
      <span className="relative text-sm text-muted">{asset.alt}</span>
      {(import.meta.env.DEV || site.showPlaceholderHints) && (
        <span className="relative max-w-[90%] break-words text-xs text-muted/60">{asset.hint}</span>
      )}
    </div>
  )
}
