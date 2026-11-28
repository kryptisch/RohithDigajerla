import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { certifications, education, experience, profile, projects, skillGroups } from './src/data'

// Public URL of the deployed site. Change this if you move to a custom domain.
const SITE_URL = 'https://rohithdigajerla.vercel.app'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Injects SEO tags and a crawlable, static copy of the page content into index.html at build time.
// React replaces the static content on load, so it only matters for crawlers and no-JS clients.
function seo(): Plugin {
  const title = `${profile.name} | Full Stack AI Developer`
  const description = `${profile.name} is a Full Stack AI Developer in Hyderabad with ${profile.experience} years of experience building AI agents, RAG and MCP tools on Azure AI Foundry and AWS Bedrock, with FastAPI and React / Next.js.`

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`,
    jobTitle: 'Full Stack AI Developer',
    description,
    email: `mailto:${profile.email}`,
    worksFor: { '@type': 'Organization', name: 'EY' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
    address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
    knowsAbout: skillGroups[0].items,
    hasCredential: certifications.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.name })),
    sameAs: [profile.linkedin, profile.github, profile.hackerrank],
  }
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: profile.name, url: SITE_URL }

  const head = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="${esc(profile.name)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${SITE_URL}/" />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="${esc(profile.name)}" />
    <meta property="og:url" content="${SITE_URL}/" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${SITE_URL}/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="profile:first_name" content="Rohith" />
    <meta property="profile:last_name" content="Digajerla" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.jpg" />
    <script type="application/ld+json">${JSON.stringify(person)}</script>
    <script type="application/ld+json">${JSON.stringify(website)}</script>`

  const body = `
      <main>
        <header>
          <h1>${esc(profile.name)}</h1>
          <p>Full Stack AI Developer · Hyderabad, India</p>
          <p>With ${esc(profile.experience)} ${esc(profile.summary)}</p>
          <p><a href="${profile.resume}">Resume</a> · <a href="${profile.linkedin}">LinkedIn</a> · <a href="${profile.github}">GitHub</a> · <a href="mailto:${profile.email}">${profile.email}</a></p>
        </header>
        <section><h2>Experience</h2>${experience
          .map((j) => `<article><h3>${esc(j.role)}, ${esc(j.company)} (${esc(j.period)})</h3><p>${esc(j.summary)}</p></article>`)
          .join('')}</section>
        <section><h2>Projects</h2>${projects
          .map((p) => `<article><h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p></article>`)
          .join('')}</section>
        <section><h2>Skills</h2>${skillGroups.map((g) => `<p>${esc(g.title)}: ${esc(g.items.join(', '))}</p>`).join('')}</section>
      </main>`

  return {
    name: 'portfolio-seo',
    transformIndexHtml: (html) =>
      html.replace('<!--seo-head-->', head).replace('<div id="root"></div>', `<div id="root">${body}\n    </div>`),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>1.0</priority></url>
</urlset>
`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
