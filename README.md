# Fassih Shah: portfolio

Personal portfolio for Syed Fassih-ur-Rehman Shah. A single-page site built with React, TypeScript, Vite, Tailwind CSS v4 and Motion (Framer Motion).

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the production build locally
```

## Editing content

**All text, links, statuses and image paths live in one file: `src/content/site.ts`.** You shouldn't need to touch components to update the site. Search the file for `TODO` to find facts that still need confirming.

| What | Where in `site.ts` |
| --- | --- |
| Headline, intro, availability badge | `site.headline`, `site.intro`, `site.availability` |
| GitHub link (hidden until set) | `site.contact.github` |
| CV download | `site.cv` (see below) |
| Mashvira case study, video chapters | `mashvira` (chapter times are in seconds) |
| Mashvira architecture diagram | `mashviraArchitecture` |
| Project cards | `projects`, plus `moreProjects` for extra work (empty means hidden) |
| Experience timeline | `experience` |

### Adding your CV

1. Save your CV as `public/cv/Fassih-Shah-CV.pdf`.
2. In `site.ts`, set `cv.available: true`.

Until then the button says **Request CV** and opens an email, so visitors never hit a broken download.

### Replacing image placeholders

Every image slot is an `Asset` with `src: null`. The placeholder shows the expected file path.

1. Export the image as `.webp` at about 2× its display size. Keep each file under ~300 KB (use [squoosh.app](https://squoosh.app)).
2. Put it in `public/assets/...` at the path shown.
3. Set `src` to that path, e.g. `src: '/assets/signverse/conversation.webp'`.
4. Write a real `alt` describing what the image shows.

Image slots with `src: null` are hidden on the live site. Set `site.showPlaceholderHints: true` to see labelled boxes for them instead (they always show in `npm run dev`).

Change `ratio` if your images differ, since it reserves space and prevents layout shift.

### Replacing the demo video

Put an H.264 `.mp4` at `public/assets/mashvira/demo.mp4` and a still at `demo-poster.webp`, then update `mashvira.video.ratio` and the chapter times in `site.ts`. Keep it short (60–90 s) and under ~10 MB; the video only loads when someone scrolls to it.

## Deploying

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repo. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Deploy.

### Netlify / Cloudflare Pages / GitHub Pages

Build command `npm run build`, publish directory `dist`. No server is required.

### After you know your domain

The domain `fassihshah.vercel.app` is a placeholder. Replace it in:

- `index.html` (canonical, Open Graph and JSON-LD URLs)
- `public/sitemap.xml`
- `public/robots.txt`
- `src/content/site.ts` (`site.url`)

Then submit the sitemap in Google Search Console.

## Project structure

```
public/
  assets/            your images (placeholders until added)
  cv/                your CV PDF
  favicon.svg, apple-touch-icon.png, og-image.png, robots.txt, sitemap.xml
src/
  content/site.ts    ← all content
  components/
    Nav.tsx          sticky nav, active-section indicator, mobile menu
    Hero.tsx         headline reveal and code/phone composition
    Sections.tsx     About, Skills, Experience + Education
    Projects.tsx     project cards and Mashvira case study (video, architecture)
    Closing.tsx      Contact, Footer
    shared.tsx       CV button, social links, copy-email
    ui.tsx           Section shell, Reveal, Media placeholder
  index.css          design tokens (colours, fonts) and base styles
```

## Notes

- **Contact** uses `mailto:` and WhatsApp links. There's deliberately no form: a form needs an email service (for example Resend or Formspree) and credentials. To add one later, create a serverless function and keep keys in environment variables, never in the client bundle.
- **Motion** respects `prefers-reduced-motion`. Entrance and transform animations are turned off, and the content shows straight away.
- **Fonts** (Bricolage Grotesque and Instrument Sans) are self-hosted via Fontsource, so there are no third-party font requests.
- **SEO**: this is a client-rendered single page. Google renders JavaScript, and `index.html` carries full meta tags, Open Graph, JSON-LD and a `<noscript>` summary.
- To regenerate `og-image.png` after changing the headline, edit the image in any design tool at 1200×630.
