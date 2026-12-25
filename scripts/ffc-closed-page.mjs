#!/usr/bin/env node
/**
 * Publish one closed-down page instead of the full website.
 *
 * The words are the charity's own final post on its LinkedIn page, with two
 * misspellings corrected (substantial, federal). Do not reword them.
 *
 * The full seven-page copy stays in public/ and is still built and tested by
 * CI. Only the deploy workflow runs this script, after the build, so removing
 * that step brings the whole site back.
 *
 *   node scripts/ffc-closed-page.mjs [outDir]        (default: out)
 *   node scripts/ffc-closed-page.mjs --check <url>   (after a deploy)
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const CLOSED_MARKER = 'ffc-closed-page'
const ORIGIN = 'https://tribute-aviation.com/'
const HEADLINE = 'Tribute Aviation has shut down operations'
const LOGO = 'wp-content/uploads/2023/11/641244_a6d0f7bced4c424989d55e52eeb8a2camv2.png'
// Everything else in the build is removed, so no old page or picture stays online.
const KEEP = ['.nojekyll', 'CNAME', 'favicon.ico', 'icon.png', 'apple-icon.png', 'robots.txt']

const POST = [
  'To all who supported the mission of Tribute Aviation I give a big “thank you”!!',
  'Unfortunately Tribute Aviation has shut down operations. After a right brake failure led to a ground loop and substantial damage to the Stearman we are left in a position unable to continue operations. Additionally, the administrative burden that the government (federal, state, county, and city) imposes was too much for this small organization to handle.',
  'It is my sincere hope that we have enriched a few lives during our tenure.',
]

export function closedPage(logo, { notFound = false } = {}) {
  const src = `data:image/png;base64,${logo.toString('base64')}`
  const found = `<link rel="canonical" href="${ORIGIN}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ORIGIN}">
<meta property="og:title" content="Tribute Aviation">
<meta property="og:description" content="${HEADLINE}.">`
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${HEADLINE}</title>
<meta name="description" content="${HEADLINE}. A final message from Kurt Muller.">
<meta name="theme-color" content="#193f9f">
<meta name="referrer" content="strict-origin-when-cross-origin">
${notFound ? '<meta name="robots" content="noindex">' : found}
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;border-top:8px solid #193f9f;background:#fff;color:#1f2933;font:400 1.125rem/1.65 Nunito,"Segoe UI",system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif}
main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;max-width:46rem;margin:0 auto;padding:2.5rem 1.5rem}
img{display:block;width:100%;max-width:320px;height:auto}
h1{margin:2rem 0 0;font-size:clamp(1.6rem,1.1rem + 2.2vw,2.4rem);line-height:1.25;font-weight:600;text-align:center;text-wrap:balance}
figure{margin:2rem 0 0}
blockquote{margin:0;padding:.25rem 0 .25rem 1.25rem;border-left:4px solid #face01}
blockquote p{margin:0 0 1rem}
blockquote p:last-child{margin:0}
.name{font-weight:700}
figcaption{margin-top:1.25rem;padding-left:1.5rem;font-size:.9375rem;color:#52606d}
a{color:#193f9f;text-underline-offset:.2em}
a:focus-visible{outline:3px solid #193f9f;outline-offset:3px}
footer{padding:1.25rem 1.5rem;border-top:1px solid #dde3ea;font-size:.9375rem;text-align:center}
footer p{margin:0}
footer a{display:inline-block}
</style>
</head>
<body>
<main id="${CLOSED_MARKER}">
<img src="${src}" width="385" height="174" alt="Tribute Aviation, Back in the Fight">
<h1>${HEADLINE}</h1>
<figure>
<blockquote>
${POST.map((text) => `<p>${text}</p>`).join('\n')}
<p>Blue skies,<br><span class="name">Kurt Muller</span></p>
</blockquote>
<figcaption>Shared on <a href="https://www.linkedin.com/company/93619804" rel="noopener">Tribute Aviation’s LinkedIn page</a>, 2026</figcaption>
</figure>
</main>
<footer>
<p>Supported by <a href="https://freeforcharity.org" rel="noopener">Free For Charity</a> | <a href="https://github.com/FreeForCharity/FFC-EX-tribute-aviation.com#manage-this-site" rel="noopener">Manage this site</a></p>
</footer>
</body>
</html>
`
}

/** GitHub Pages has no server redirects, so each old address gets this page. */
const forwardPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${HEADLINE}</title>
<link rel="canonical" href="${ORIGIN}">
<meta http-equiv="refresh" content="0; url=../">
</head>
<body><p><a href="../">${HEADLINE}</a></p></body>
</html>
`

export function writeClosedPage(outDir) {
  const logoPath = join(outDir, LOGO)
  if (!existsSync(logoPath)) throw new Error(`No website build in ${outDir}: ${LOGO} is missing`)
  const logo = readFileSync(logoPath)
  const oldPages = readdirSync(outDir).filter((name) =>
    existsSync(join(outDir, name, 'index.html'))
  )
  for (const name of readdirSync(outDir)) {
    if (!KEEP.includes(name)) rmSync(join(outDir, name), { recursive: true, force: true })
  }
  for (const name of oldPages) {
    mkdirSync(join(outDir, name))
    writeFileSync(join(outDir, name, 'index.html'), forwardPage)
  }
  writeFileSync(join(outDir, 'index.html'), closedPage(logo))
  writeFileSync(join(outDir, '404.html'), closedPage(logo, { notFound: true }))
  writeFileSync(
    join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${ORIGIN}</loc></url></urlset>\n`
  )
}

/** The closed page must answer at the root, and the old donation page must forward to it. */
export async function checkClosedPage(baseUrl, { tries = 12, waitMs = 10000 } = {}) {
  const base = baseUrl.replace(/\/*$/, '/')
  let problem = ''
  for (let i = 0; i < tries; i++) {
    if (i) await new Promise((done) => setTimeout(done, waitMs))
    const home = await fetch(base)
    const donate = await fetch(`${base}donate/`)
    if (home.status !== 200) problem = `home page answered ${home.status}`
    else if (!(await home.text()).includes(CLOSED_MARKER))
      problem = 'home page is not the closed page'
    else if (!(await donate.text()).includes('http-equiv="refresh"'))
      problem = 'donate/ does not forward to the closed page'
    else return
  }
  throw new Error(problem)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [first, second] = process.argv.slice(2)
  if (first === '--check') {
    if (!second) throw new Error('Usage: node scripts/ffc-closed-page.mjs --check <url>')
    await checkClosedPage(second)
    console.log(`Closed page is up at ${second}`)
  } else {
    writeClosedPage(resolve(first ?? 'out'))
    console.log('Closed page written; the full website is not in this build')
  }
}
