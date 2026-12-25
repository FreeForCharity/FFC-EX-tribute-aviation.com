import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const SCRIPT = join(process.cwd(), 'scripts', 'ffc-holding-page.mjs')
const run = (dir: string) => spawnSync('node', [SCRIPT, dir], { encoding: 'utf8' })

describe('holding page', () => {
  let out: string
  let home: string

  beforeAll(() => {
    out = mkdtempSync(join(tmpdir(), 'holding-'))
    cpSync(join(process.cwd(), 'public'), out, { recursive: true })
    const result = run(out)
    if (result.status !== 0) throw new Error(result.stderr)
    home = readFileSync(join(out, 'index.html'), 'utf8')
  })
  afterAll(() => rmSync(out, { recursive: true, force: true }))

  it('removes every old page and picture from the build', () => {
    expect(readdirSync(out).sort()).toEqual(
      [
        '404.html',
        'CNAME',
        'apple-icon.png',
        'favicon.ico',
        'icon.png',
        'index.html',
        'sitemap.xml',
      ]
        .filter((name) => name !== 'CNAME' || existsSync(join(process.cwd(), 'public', 'CNAME')))
        .sort()
    )
  })

  it('asks for nothing and gives no address that does not work', () => {
    for (const name of ['index.html', '404.html']) {
      const page = readFileSync(join(out, name), 'utf8').replace(/base64,[^"]+/g, '')
      expect(page).not.toMatch(
        /donat|volunteer|book a|join us|mailto:|info@|givesendgo|paypal|venmo/i
      )
      expect(page).not.toMatch(/<script|<form|<iframe/i)
    }
  })

  it('links only to Facebook, Free For Charity and Manage this site', () => {
    const links = [...home.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1])
    expect(links).toEqual([
      'https://www.facebook.com/profile.php?id=100091575343647',
      'https://freeforcharity.org',
      'https://github.com/FreeForCharity/FFC-EX-tribute-aviation.com#manage-this-site',
    ])
  })

  it('stops, and deletes nothing, when it is not given a website build', () => {
    const empty = mkdtempSync(join(tmpdir(), 'holding-none-'))
    cpSync(join(process.cwd(), 'public', 'index.html'), join(empty, 'index.html'))
    const result = run(empty)
    expect(result.status).not.toBe(0)
    expect(result.stderr).toContain('No website build')
    expect(readdirSync(empty)).toEqual(['index.html'])
    rmSync(empty, { recursive: true, force: true })
  })
})
