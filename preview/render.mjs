import { readFileSync } from 'node:fs'
import { groups, labels } from './labels.mjs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function renderPreview({ version, icons, originals, aliases, categories }) {
  const entries = Object.entries(icons)
  const filters = Object.entries({ all: '全部', ...groups }).map(([key, title]) => {
    const count = entries.filter(([name]) => key === 'all' || categories[name] === key).length
    return `<button type="button" data-group="${key}" aria-pressed="${key === 'all'}">${title}<small>${count}</small></button>`
  })
  const cards = entries.map(([name, mono]) => {
    const svg = originals[name] || mono
    const type = originals[name] ? 'original' : 'mono'
    const group = categories[name]
    if (!groups[group] || !labels[name]) throw Error(`缺少中文分类或名称 ${group}/${name}`)
    const synonyms = Object.keys(aliases).filter(alias => aliases[alias] === name)
    const words = [name, labels[name], groups[group], group, type === 'original' ? '原色 彩色' : '单色', ...synonyms].join(' ').toLowerCase()
    return `<div class="card" data-name="${name}" data-type="${type}" data-group="${group}" data-search="${escape(words)}">
      <span class="glyph" aria-hidden="true">${svg}</span>
      <button type="button" class="primary" aria-label="复制名称 ${name}，${escape(labels[name])}">${name}</button>
      <span class="label">${escape(labels[name])}</span>
      <div class="actions">
        <button type="button" data-svg="${escape(svg)}" aria-label="复制 SVG · ${name}">复制 SVG</button>
        <button type="button" aria-label="复制 name · ${name}">复制 name</button>
      </div></div>`
  })
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SS Icons · 图标库</title><style>${read('style.css')}</style></head>
<body><header><div class="top">
  <h1>SS Icons <small>v${version}</small></h1>
  <div class="tools">
    <select aria-label="图标类型"><option value="all">全部类型</option><option value="original">原色图标</option><option value="mono">单色图标</option></select>
    <label class="search"><span aria-hidden="true">${icons.search}</span><input type="search" aria-label="搜索图标" placeholder="搜索名称或别名" autocomplete="off"></label>
  </div>
  <p>点击复制名称 · 悬停复制 SVG</p>
</div><nav aria-label="图标分类">${filters.join('\n')}</nav></header>
<main><div class="gallery">${cards.join('\n')}</div>
  <div id="empty" hidden>没有匹配的图标 <button type="button">重置筛选</button></div>
</main><div id="notice" role="status" aria-atomic="true"></div>
<dialog aria-labelledby="manual"><form method="dialog"><label id="manual" for="content">自动复制失败，请手动复制</label><textarea id="content" rows="4" readonly></textarea><button>关闭</button></form></dialog>
<script>${read('interactions.js')}</script></body></html>`
}
