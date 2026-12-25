import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const SCRIPT = join(process.cwd(), 'scripts', 'ffc-closed-page.mjs')
const run = (dir: string) => spawnSync('node', [SCRIPT, dir], { encoding: 'utf8' })
const OLD_PAGES = ['about-us', 'contact', 'donate', 'events', 'team', 'volunteer']

describe('closed page', () => {
  let out: string
  let home: string

  beforeAll(() => {
    out = mkdtempSync(join(tmpdir(), 'closed-'))
    cpSync(join(process.cwd(), 'public'), out, { recursive: true })
    const result = run(out)
    if (result.status !== 0) throw new Error(result.stderr)
    home = readFileSync(join(out, 'index.html'), 'utf8')
  })
  afterAll(() => rmSync(out, { recursive: true, force: true }))

  it('leaves no old page, picture or script in the build', () => {
    const files = ['404.html', 'CNAME', 'apple-icon.png', 'favicon.ico', 'icon.png', 'index.html']
    expect(readdirSync(out).sort()).toEqual(
      [...files, 'sitemap.xml', ...OLD_PAGES]
        .filter((name) => name !== 'CNAME' || existsSync(join(process.cwd(), 'public', 'CNAME')))
        .sort()
    )
  })

  it('forwards every old page address to the closed page', () => {
    for (const name of OLD_PAGES) {
      expect(readdirSync(join(out, name))).toEqual(['index.html'])
      const page = readFileSync(join(out, name, 'index.html'), 'utf8')
      expect(page).toContain('<meta http-equiv="refresh" content="0; url=../">')
    }
  })

  it('carries the final post, signed', () => {
    const text = home.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
    expect(text).toContain('To all who supported the mission of Tribute Aviation I give a big')
    expect(text).toContain('too much for this small organization to handle. It is my sincere hope')
    expect(text).toContain('Blue skies, Kurt Muller')
  })

  it('has no donation, volunteer or email link, form or script', () => {
    for (const name of ['index.html', '404.html']) {
      const page = readFileSync(join(out, name), 'utf8').replace(/base64,[^"]+/g, '')
      expect(page).not.toMatch(/donat|volunteer|mailto:|info@|givesendgo|paypal|venmo/i)
      expect(page).not.toMatch(/<script|<form|<iframe/i)
    }
  })

  it('links only to LinkedIn, Free For Charity and Manage this site', () => {
    const links = [...home.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1])
    expect(links).toEqual([
      'https://www.linkedin.com/company/93619804',
      'https://freeforcharity.org',
      'https://github.com/FreeForCharity/FFC-EX-tribute-aviation.com#manage-this-site',
    ])
  })

  it('stops, and deletes nothing, when it is not given a website build', () => {
    const empty = mkdtempSync(join(tmpdir(), 'closed-none-'))
    cpSync(join(process.cwd(), 'public', 'index.html'), join(empty, 'index.html'))
    const result = run(empty)
    expect(result.status).not.toBe(0)
    expect(result.stderr).toContain('No website build')
    expect(readdirSync(empty)).toEqual(['index.html'])
    rmSync(empty, { recursive: true, force: true })
  })
})
