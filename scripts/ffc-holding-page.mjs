#!/usr/bin/env node
/**
 * Publish one holding page instead of the full website.
 *
 * The full copy stays in public/ and is still built and tested by CI. Only the
 * deploy workflow runs this script, after the build, so removing that step
 * brings the whole site back.
 *
 *   node scripts/ffc-holding-page.mjs [outDir]        (default: out)
 *   node scripts/ffc-holding-page.mjs --check <url>   (after a deploy)
 */
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const HOLDING_MARKER = 'ffc-holding-page'
const ORIGIN = 'https://tribute-aviation.com/'
const LOGO = 'wp-content/uploads/2023/11/641244_a6d0f7bced4c424989d55e52eeb8a2camv2.png'
// Everything else in the build is removed, so no old page or picture stays online.
const KEEP = ['.nojekyll', 'CNAME', 'favicon.ico', 'icon.png', 'apple-icon.png', 'robots.txt']

export function holdingPage(logo, { notFound = false } = {}) {
  const src = `data:image/png;base64,${logo.toString('base64')}`
  const title = 'Tribute Aviation'
  const thanks = 'Thank you to everyone who supported the mission of Tribute Aviation'
  const found = `<link rel="canonical" href="${ORIGIN}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ORIGIN}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${thanks}.">`
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${thanks}.">
<meta name="theme-color" content="#193f9f">
<meta name="referrer" content="strict-origin-when-cross-origin">
${notFound ? '<meta name="robots" content="noindex">' : found}
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;border-top:8px solid #193f9f;background:#fff;color:#1f2933;font:400 1.125rem/1.6 Nunito,"Segoe UI",system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif}
main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;max-width:44rem;margin:0 auto;padding:3rem 1.5rem;text-align:center}
img{display:block;width:100%;max-width:385px;height:auto}
h1{margin:2.5rem 0 0;font-size:clamp(1.6rem,1.1rem + 2.2vw,2.4rem);line-height:1.25;font-weight:600;text-wrap:balance}
p{margin:1.25rem 0 0;text-wrap:balance}
a{color:#193f9f;text-underline-offset:.2em}
a:focus-visible{outline:3px solid #193f9f;outline-offset:3px}
footer{padding:1.25rem 1.5rem;border-top:1px solid #dde3ea;font-size:.9375rem;text-align:center}
footer p{margin:0}
</style>
</head>
<body>
<main id="${HOLDING_MARKER}">
<img src="${src}" width="385" height="174" alt="Tribute Aviation, Back in the Fight">
<h1>${thanks}</h1>
<p>This website is not being updated right now.</p>
<p><a href="https://www.facebook.com/profile.php?id=100091575343647" rel="noopener">Tribute Aviation on Facebook</a></p>
</main>
<footer>
<p>Supported by <a href="https://freeforcharity.org" rel="noopener">Free For Charity</a> | <a href="https://github.com/FreeForCharity/FFC-EX-tribute-aviation.com#manage-this-site" rel="noopener">Manage this site</a></p>
</footer>
</body>
</html>
`
}

export function writeHoldingPage(outDir) {
  const logoPath = join(outDir, LOGO)
  if (!existsSync(logoPath)) throw new Error(`No website build in ${outDir}: ${LOGO} is missing`)
  const logo = readFileSync(logoPath)
  for (const name of readdirSync(outDir)) {
    if (!KEEP.includes(name)) rmSync(join(outDir, name), { recursive: true, force: true })
  }
  writeFileSync(join(outDir, 'index.html'), holdingPage(logo))
  writeFileSync(join(outDir, '404.html'), holdingPage(logo, { notFound: true }))
  writeFileSync(
    join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${ORIGIN}</loc></url></urlset>\n`
  )
}

/** The holding page must answer at the root, and the old donation page must be gone. */
export async function checkHoldingPage(baseUrl, { tries = 12, waitMs = 10000 } = {}) {
  const base = baseUrl.replace(/\/*$/, '/')
  let problem = ''
  for (let i = 0; i < tries; i++) {
    if (i) await new Promise((done) => setTimeout(done, waitMs))
    const home = await fetch(base)
    const donate = await fetch(`${base}donate/`)
    if (home.status !== 200) problem = `home page answered ${home.status}`
    else if (!(await home.text()).includes(HOLDING_MARKER))
      problem = 'home page is not the holding page'
    else if (donate.status !== 404) problem = `donate/ answered ${donate.status}, expected 404`
    else return
  }
  throw new Error(problem)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [first, second] = process.argv.slice(2)
  if (first === '--check') {
    if (!second) throw new Error('Usage: node scripts/ffc-holding-page.mjs --check <url>')
    await checkHoldingPage(second)
    console.log(`Holding page is up at ${second}`)
  } else {
    writeHoldingPage(resolve(first ?? 'out'))
    console.log('Holding page written; the full website is not in this build')
  }
}
