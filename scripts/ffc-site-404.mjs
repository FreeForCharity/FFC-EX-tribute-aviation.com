#!/usr/bin/env node
/**
 * Replace the template's 404 page with one in the cloned site's own design.
 *
 * Next.js exports out/404.html from the FFC template (FFC header and footer,
 * "Awaiting information" placeholders, root-path styles). GitHub Pages serves
 * that file for any missing URL, so a visitor who mistypes an address lands on
 * a page that looks like another organization's.
 *
 * The new page reuses the clone's home page as the shell, with the live site's
 * own 404 wording. 404.html is served at whatever depth the missing URL had,
 * so the clone's document-relative links are pinned with a <base> tag taken
 * from NEXT_PUBLIC_BASE_PATH: the repo path on the github.io preview, "/" on
 * the custom domain (deploy.yml picks it from public/CNAME).
 *
 *   node scripts/ffc-site-404.mjs [outDir]       (default: out)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { contentRegion } from './ffc-wrap-policy-pages.mjs'

export const NOT_FOUND_MARKER = 'ffc-site-404'

export function build404(shellHtml) {
  const shell = String(shellHtml)
  const region = contentRegion(shell)
  if (!region) return null
  const block =
    `<div id="${NOT_FOUND_MARKER}" style="max-width:860px;margin:80px auto;padding:0 20px;` +
    `text-align:center;line-height:1.7"><h1>404</h1>` +
    `<p>This page could not be found.</p>` +
    `<p><a class="wp-element-button" href="./" style="display:inline-block;` +
    `background:#face01;color:#000000;border-radius:6px;padding:.6em 1.4em;` +
    `text-decoration:none">Back to the home page</a></p></div>`
  let out = shell.slice(0, region[0]) + block + shell.slice(region[1])
  out = out.replace(
    /<title[^>]*>[\s\S]*?<\/title>/i,
    () => '<title>Page not found – Tribute Aviation</title>'
  )
  out = out.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
  out = out.replace(/<link\b[^>]*rel=["']shortlink["'][^>]*>/gi, '')
  out = out.replace(
    /<meta\b[^>]*(?:property|name)=["'](?:og|twitter):(?:url|title|description)["'][^>]*>/gi,
    ''
  )
  out = out.replace(/<meta\b[^>]*name=["']description["'][^>]*>/gi, '')
  // <base> must come before any relative URL in <head>. It is written as a
  // static tag from the build's base path (deploy.yml sets
  // NEXT_PUBLIC_BASE_PATH to /<repo> for the github.io preview and to "" once
  // public/CNAME exists), because the browser's preload scanner honours a
  // static <base> but not one written by script: the script version made the
  // 404 request ~18 assets at the wrong path before it styled itself.
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '')
  out = out.replace(
    /<head(\s[^>]*)?>/i,
    (m) => `${m}<meta name="robots" content="noindex"><base href="${basePath}/">`
  )
  return out
}

export function writeSite404(outDir) {
  const shellPath = join(outDir, 'index.html')
  if (!existsSync(shellPath)) return []
  const page = build404(readFileSync(shellPath, 'utf8'))
  if (!page) return []
  const written = []
  for (const rel of ['404.html', join('404', 'index.html')]) {
    const p = join(outDir, rel)
    if (!existsSync(p)) continue
    writeFileSync(p, page)
    written.push(rel)
  }
  return written
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const done = writeSite404(resolve(process.argv[2] || 'out'))
  console.log(
    `[ffc-site-404] ${done.length ? done.join(', ') : 'nothing'} replaced with the site's own 404`
  )
}
