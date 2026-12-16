import { test } from 'node:test'
import assert from 'node:assert/strict'
import { library, validateAliases, validateSvg } from './library.mjs'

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
