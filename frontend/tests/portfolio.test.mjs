import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, test } from 'node:test'
import { URL } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

// Exercise the actual TSX with Vite's transforms, without listening on a port.
const vite = await createServer({
  mode: 'test',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
after(() => vite.close())

const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
const { projects, profile, sections } = await vite.ssrLoadModule('/src/portfolio.ts')
const html = renderToStaticMarkup(createElement(App))

test('the intro shows the plain name and country and credits the photograph', () => {
  assert.ok(html.includes('<h1 id="name">' + profile.name + '</h1>'))
  assert.ok(html.includes('United States'))
  assert.doesNotMatch(html, /Hanover, NH|résumé|mark\.svg|lakeside/i)
  assert.ok(html.includes('Zill Niazi'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
})

test('ArduinoOS is marked as a work in progress on its card and in the dialog', () => {
  const card = Array.from(html.matchAll(/<article\b[\s\S]*?<\/article>/g), match => match[0])
    .find(article => article.includes('ArduinoOS'))
  assert.ok(card)
  const [summary, detail] = card.split('<dialog')
  assert.match(summary, /Work in progress/)
  assert.match(detail, /Work in progress/)
})

test('every menu item and in-page link has exactly one destination', () => {
  const ids = Array.from(html.matchAll(/ id="([^"]+)"/g), match => match[1])
  assert.equal(new Set(ids).size, ids.length)
  for (const section of sections) {
    assert.ok(html.includes('href="#' + section.toLowerCase() + '"'))
  }
  for (const [, target] of html.matchAll(/ href="#([^"]*)"/g)) {
    assert.ok(ids.includes(target), 'Broken link to #' + target)
  }
})

test('each project has an accessible dialog and its own GitHub source', () => {
  assert.equal(html.match(/aria-haspopup="dialog"/g)?.length, projects.length)
  assert.equal(new Set(projects.map(project => project.link)).size, projects.length)
  for (const project of projects) {
    assert.ok(html.includes('aria-labelledby="' + project.id + '-title"'))
    assert.ok(html.includes('id="' + project.id + '-title">' + project.title))
    assert.equal(new URL(project.link).origin, 'https://github.com')
    assert.ok(html.includes('href="' + project.link + '"'))
  }
})

test('contact links and the local PDF work without an API', async () => {
  for (const link of [profile.github, profile.linkedIn, 'mailto:' + profile.email, profile.resume]) {
    assert.ok(html.includes('href="' + link + '"'))
  }
  const file = await readFile(new URL('../public/' + profile.resume.split('/').at(-1), import.meta.url))
  assert.equal(file.subarray(0, 5).toString(), '%PDF-')
  assert.doesNotMatch(html, /(?:src|href)="\/api\//)
})

test('the development proxy keeps the API prefix and excludes frontend paths', () => {
  const proxy = Object.entries(vite.config.server.proxy)
  assert.equal(proxy.length, 1)
  const [[pattern, options]] = proxy
  const route = new RegExp(pattern)
  assert.match('/api/health', route)
  assert.doesNotMatch('/apiary', route)
  assert.doesNotMatch('/src/main.tsx', route)
  assert.equal(options.rewrite, undefined)
})
