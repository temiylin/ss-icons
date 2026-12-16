import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = fileURLToPath(new URL('../', import.meta.url))
const read = name => readFileSync(join(root, name), 'utf8').trim()
const validName = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

// Only monochrome, self-contained shapes are accepted by the mask renderer.
export function validateSvg(name, svg) {
  if (!validName.test(name) || Object.hasOwn(Object.prototype, name)) throw Error(`Invalid name: ${name}`)
  const tag = /<svg ([^<>]+)>((?:<(?:path|rect|circle|polyline) [^<>]+\/>)+)<\/svg>/
  if (svg.match(tag)?.[0] !== svg || !/ viewBox="0 0 (24 24|32 32)"/.test(svg)
    || !svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" ')) throw Error(`Invalid SVG: ${name}`)
  const rest = svg.replace(' xmlns="http://www.w3.org/2000/svg"', '')
    .replace(/ (?:viewBox|d|x|y|width|height|rx|ry|cx|cy|r|points|stroke-width)="[MmZzLlHhVvCcSsQqTtAaEe0-9., +\-]+"/g, '')
    .replace(/ (?:stroke|fill)="(?:none|#000|#fff)"/g, '')
    .replace(/ stroke-line(?:cap|join)="round"/g, '')
    .replace(/<\/?(?:svg|path|rect|circle|polyline)\/?>/g, '')
  if (rest) throw Error(`Unsupported attributes in ${name}: ${rest.slice(0, 90)}`)
}

export function validateAliases(icons, aliases) {
  for (const [name, target] of Object.entries(aliases)) {
    if (!/^[a-z][\w-]*$/.test(name) || name in icons || !Object.hasOwn(icons, target)) {
      throw Error(`Invalid alias: ${name} -> ${target}`)
    }
  }
}

export function library() {
  const icons = {}, categories = {}
  for (const group of readdirSync(join(root, 'icons')).sort()) {
    if (group.startsWith('.')) continue
    if (!validName.test(group)) throw Error(`Invalid category: ${group}`)
    for (const file of readdirSync(join(root, 'icons', group)).sort()) {
      if (!file.endsWith('.svg')) continue
      const name = file.slice(0, -4)
      if (name in icons) throw Error(`Duplicate icon: ${name}`)
      const svg = read(`icons/${group}/${file}`)
      validateSvg(name, svg)
      icons[name] = svg
      categories[name] = group
    }
  }
  const aliases = JSON.parse(read('aliases.json'))
  validateAliases(icons, aliases)
  return { version: JSON.parse(read('package.json')).version, icons, aliases, categories }
}
