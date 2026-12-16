const search = document.querySelector('.search input')
const type = document.querySelector('.tools select')
const filters = document.querySelectorAll('nav button')
const cards = document.querySelectorAll('.card')
const empty = document.querySelector('#empty')
const notice = document.querySelector('#notice')
const manual = document.querySelector('dialog')
let group = 'all'
let timer

function filter() {
  const terms = search.value.toLowerCase().trim().split(/\s+/)
  let matches = 0
  for (const card of cards) {
    card.hidden = (group !== 'all' && card.dataset.group !== group)
      || (type.value !== 'all' && card.dataset.type !== type.value)
      || !terms.every(term => card.dataset.search.includes(term))
    if (!card.hidden) matches++
  }
  empty.hidden = matches > 0
}
function selectGroup(next) {
  group = next
  for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.group === group))
  filter()
  window.scrollTo(0, 0)
}
for (const button of filters) button.onclick = () => selectGroup(button.dataset.group)
search.oninput = filter
type.onchange = filter
empty.querySelector('button').onclick = () => {
  search.value = ''
  type.value = 'all'
  selectGroup('all')
  filters[0].scrollIntoView({ inline: 'nearest', block: 'nearest' })
  search.focus()
}

// 部分浏览器直接打开本地文件时无法使用异步剪贴板。
function copySelection(text) {
  const field = document.createElement('textarea')
  field.value = text
  field.readOnly = true
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  const previous = document.activeElement
  document.body.append(field)
  try {
    field.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    previous?.focus({ preventScroll: true })
  }
}
async function copyIcon(button) {
  const { name } = button.closest('.card').dataset
  const svg = button.dataset.svg
  const text = svg || name
  clearTimeout(timer)
  notice.textContent = ''
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    if (!copySelection(text)) {
      const field = manual.querySelector('textarea')
      field.value = text
      manual.showModal()
      field.select()
      return
    }
  }
  notice.textContent = svg ? `已复制 ${name} 的 SVG` : `已复制 ${name}`
  clearTimeout(timer)
  timer = setTimeout(() => { notice.textContent = '' }, 1600)
}
document.querySelector('.gallery').onclick = event => {
  const button = event.target.closest('button')
  if (button) copyIcon(button)
}
