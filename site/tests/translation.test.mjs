import assert from 'node:assert/strict'
import { test } from 'node:test'
import { translate } from '../lib/translation.ts'
const offline = async () => { throw new Error('offline') }
test('phrasebook works in both directions without a provider', async () => {
  for (const [text, from, to, expected] of [[' Hello! ', 'en', 'rw', 'Muraho'], ['MURAHO', 'rw', 'en', 'Hello'], ['Urakoze cyane', 'rw', 'en', 'Thank you very much']]) {
    const result = await translate({text, from, to}, offline)
    assert.equal(result.status, 200)
    assert.equal(result.body.translatedText, expected)
    assert.equal(result.body.source, 'SBCLT V1')
  }
})
test('validates types, languages, blanks and UTF-8 byte limit', async () => {
  for (const input of [null, {}, {text:42,from:'en',to:'rw'}, {text:' ',from:'en',to:'rw'}, {text:'Hi',from:'fr',to:'rw'}, {text:'é'.repeat(251),from:'en',to:'rw'}]) assert.equal((await translate(input, offline)).status, 400)
})
const modelReply = text => Response.json({choices:[{message:{content:text}}]})
const withKey = (fn) => async () => {
  const previous = process.env.OPENROUTER_API_KEY
  process.env.OPENROUTER_API_KEY = 'sk-or-test'
  try { return await fn() } finally {
    if (previous === undefined) delete process.env.OPENROUTER_API_KEY
    else process.env.OPENROUTER_API_KEY = previous
  }
}
test('sends the text and direction to the provider and labels it SBCLT V1', withKey(async () => {
  const result = await translate({text:'An unknown sentence',from:'rw',to:'en'}, async (url, options) => {
    assert.equal(url, 'https://openrouter.ai/api/v1/chat/completions')
    assert.match(options.headers.Authorization, /^Bearer /)
    const body = JSON.parse(options.body)
    assert.equal(body.model, 'openai/gpt-4o-2024-08-06')
    assert.match(body.messages[1].content, /from Kinyarwanda to English/)
    assert.match(body.messages[1].content, /An unknown sentence/)
    return modelReply('  "A translated sentence"  ')
  })
  assert.equal(result.status, 200)
  assert.equal(result.body.source, 'SBCLT V1')
  assert.equal(result.body.translatedText, 'A translated sentence')
}))
test('a failure never becomes a successful translation, and never silently falls back', withKey(async () => {
  const input = {text:'An unknown sentence',from:'en',to:'rw'}
  const cases = [
    [offline, 503], [async()=>Response.json({},{status:401}), 502], [async()=>Response.json({},{status:402}), 402],
    [async()=>Response.json({},{status:429}), 429], [async()=>Response.json({},{status:500}), 502],
    [async()=>modelReply('   '), 502], [async()=>modelReply(null), 502], [async()=>new Response('not json'), 502],
  ]
  for (const [fetcher, expected] of cases) {
    const result = await translate(input, fetcher)
    assert.equal(result.status, expected)
    assert.ok(result.body.error)
    assert.equal(result.body.translatedText, undefined)
  }
}))
test('without a key it reports a plain error and calls nothing', async () => {
  const previous = process.env.OPENROUTER_API_KEY
  delete process.env.OPENROUTER_API_KEY
  let called = false
  const result = await translate({text:'An unknown sentence',from:'en',to:'rw'}, async () => {called = true; return modelReply('nope')})
  if (previous !== undefined) process.env.OPENROUTER_API_KEY = previous
  assert.equal(called, false)
  assert.equal(result.status, 503)
  assert.match(result.body.error, /not available/)
})
test('the phrasebook still answers first, with no request at all', withKey(async () => {
  const result = await translate({text:'Hello',from:'en',to:'rw'}, offline)
  assert.equal(result.body.source, 'SBCLT V1')
}))
test('same language returns original text without any request', async () => {
  const result = await translate({text:'Keep this',from:'en',to:'en'}, offline)
  assert.equal(result.body.translatedText, 'Keep this')
})
