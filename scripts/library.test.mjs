import { test } from 'node:test'
import assert from 'node:assert/strict'
import { library, validateAliases, validateOriginal, validateSvg } from './library.mjs'

test('selection mark stays separate from success circle', () => {
  const { icons, aliases } = library()
  assert.doesNotMatch(icons.check, /<circle/)
  assert.match(icons[aliases['check-circle']], /<circle/)
  assert.equal(aliases['carbon-add'], 'plus')
})
test('broken alias, chain and shadowed canonical name fail the build', () => {
  for (const aliases of [{ add: 'missing' }, { add: 'more', more: 'plus' }, { plus: 'plus' }]) {
    assert.throws(() => validateAliases({ plus: '' }, aliases))
  }
})
test('reject external references, event handlers and invalid names', () => {
  const svg = library().icons.check
  for (const attr of ['href="https://example.org"', 'onload="alert(1)"', 'style="fill:red"']) {
    assert.throws(() => validateSvg('check', svg.replace('<path ', `<path ${attr} `)))
  }
  assert.throws(() => validateSvg('BadName', svg))
})

test('all legacy names and CSS class forms resolve to the same SVG', async () => {
  const { readFile } = await import('node:fs/promises')
  const source = JSON.parse(await readFile(new URL('../iconfont-5109191.json', import.meta.url), 'utf8'))
  const { icons, aliases } = library()
  assert.equal(Object.keys(source.codes).length, 134)
  for (const key of Object.keys(source.codes)) {
    const canonical = aliases['card-icons-' + key]
    assert.ok(Object.hasOwn(icons, canonical), key)
    assert.equal(aliases[key] || key, canonical, key)
  }
})

test('device names keep the platform scale distinct from the dial scale', () => {
  const { icons, aliases, categories } = library()
  for (const key of ['frame-1896', 'a-Frame1896', 'card-icons-a-Frame1896']) {
    assert.equal(aliases[key], 'platform-scale')
  }
  assert.equal(aliases['card-icons-dayin'], 'printer')
  assert.equal(categories['platform-scale'], 'device')
  assert.equal(categories.printer, 'device')
  assert.notEqual(icons['platform-scale'], icons.scale)
})

test('payment marks use transparent cutouts for monochrome masks', () => {
  const { icons, aliases } = library()
  for (const [key, name] of [['yinlianzhifu', 'pay-unionpay'], ['yunshanfuzhifu', 'pay-quickpass']]) {
    assert.equal(aliases['card-icons-' + key], name)
    assert.match(icons[name], /<path fill-rule="evenodd" d="M[^"]+M/)
    assert.doesNotMatch(icons[name], /fill="#fff"/)
    assert.throws(() => validateSvg(name, icons[name].replace('evenodd', 'invalid')))
  }
})

test('color originals preserve palette, layers and a monochrome fallback', () => {
  const { icons, originals } = library()
  assert.deepEqual(Object.keys(originals).sort(), [
    'pay-alipay', 'pay-jialian', 'pay-quickpass', 'pay-saobei', 'pay-unionpay', 'pay-wechat',
  ])
  for (const [name, svg] of Object.entries(originals)) {
    assert.ok(icons[name], name)
    assert.match(svg, /fill="#[0-9a-fA-F]{6}"/)
    assert.doesNotThrow(() => validateOriginal(name, svg, icons))
  }
  assert.match(originals['pay-saobei'], /#28CCFF/)
  assert.match(originals['pay-saobei'], /#FEC049/)
  assert.match(originals['pay-unionpay'], /#E03333/)
  assert.match(originals['pay-unionpay'], /#004889/)
  assert.match(originals['pay-quickpass'], /#FD2821/)
  assert.throws(() => validateOriginal('pay-saobei', originals['pay-saobei'].replace('fill="#28CCFF"', 'fill="#28CCFF" onload="x"'), icons))
  assert.throws(() => validateOriginal('missing', originals['pay-saobei'], icons))
})

test('legacy technical names resolve to semantic icons without removing scale use', () => {
  const { icons, aliases } = library()
  assert.equal(aliases['cf-c73'], 'clipboard-return')
  assert.equal(aliases['card-icons-cf-c73'], 'clipboard-return')
  assert.equal(aliases['icon-test'], 'list')
  assert.equal(aliases['frame-1896'], 'platform-scale')
  assert.equal(aliases['card-icons-frame-1896'], 'platform-scale')
  assert.ok(icons.sampling)
})


test('common device and payment icons have semantic names', () => {
  const { icons, categories } = library()
  for (const name of ['bell', 'wifi', 'keyboard', 'currency-yen', 'scan-payment', 'member-card', 'pos-terminal', 'page-previous', 'page-next']) {
    assert.ok(icons[name], name)
    assert.ok(categories[name], name)
  }
})
