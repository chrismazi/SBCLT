const phrases: [string, string][] = [
  ["Hello", "Muraho"], ["Thank you", "Urakoze"], ["Good morning", "Mwaramutse"],
  ["Good evening", "Mwiriwe"], ["How are you", "Amakuru"], ["Goodbye", "Murabeho"],
  ["Please", "Nyabuneka"], ["Yes", "Yego"], ["No", "Oya"], ["Water", "Amazi"],
  ["Food", "Ibiryo"], ["House", "Inzu"], ["Family", "Umuryango"], ["Friend", "Inshuti"],
  ["Love", "Urukundo"], ["Peace", "Amahoro"], ["Welcome", "Murakaza neza"],
  ["I love Rwanda", "Ndakunda u Rwanda"], ["Hello, how are you?", "Muraho, amakuru?"],
  ["Thank you very much", "Urakoze cyane"], ["Welcome to our country", "Murakaza neza mu gihugu cyacu"],
]
const normalize = (text: string) => text.normalize("NFC").trim().toLowerCase().replace(/[.!?]+$/, "").replace(/\s+/g, " ")
const engineName = "SBCLT V1"
const names: Record<string, string> = {en: "English", rw: "Kinyarwanda"}
const model = "openai/gpt-4o-2024-08-06"
type Attempt = {text: string} | {status: number; error: string}
async function askModel(text: string, from: string, to: string, fetcher: typeof fetch): Promise<Attempt> {
  const key = process.env.OPENROUTER_API_KEY?.trim()
  if (!key) console.warn("[translate] OPENROUTER_API_KEY is not set; translation is disabled.")
  if (!key) return {status: 503, error: "The translator is not available right now. Please try again later."}
  let response: Response
  try {
    response = await fetcher("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {Authorization: `Bearer ${key}`, "Content-Type": "application/json"},
      body: JSON.stringify({
        model,
        temperature: 0,
        max_tokens: 400,
        messages: [
          {role: "system", content: "You translate between English and Kinyarwanda. Reply with the translation and nothing else. No quotation marks, no notes, no alternatives."},
          {role: "user", content: `Translate from ${names[from]} to ${names[to]}:

${text}`},
        ],
      }),
      signal: AbortSignal.timeout(20000),
      cache: "no-store",
    })
  } catch {return {status: 503, error: "Could not reach the translator. Check your connection and try again."}}
  if (response.status === 401 || response.status === 403) return {status: 502, error: "The translator is not available right now. Please try again later."}
  if (response.status === 402) return {status: 402, error: "The translator has reached its limit for now. Please try again later."}
  if (response.status === 429) return {status: 429, error: "Too many requests at the moment. Wait a few seconds and try again."}
  if (!response.ok) return {status: 502, error: "The translator ran into a problem. Please try again shortly."}
  let data: any
  try {data = await response.json()} catch {return {status: 502, error: "The translator ran into a problem. Please try again shortly."}}
  const output = data?.choices?.[0]?.message?.content
  if (typeof output !== "string") return {status: 502, error: "The translator ran into a problem. Please try again shortly."}
  const cleaned = output.trim().replace(/^["“']|["”']$/g, "").trim()
  if (!cleaned) return {status: 502, error: "No translation came back for this text. Try rewording it."}
  return {text: cleaned}
}
export async function translate(input: unknown, fetcher: typeof fetch = fetch) {
  const fail = (status: number, error: string) => ({status, body: {error}})
  if (!input || typeof input !== "object") return fail(400, "Text and source and target languages are required.")
  const {text, from, to} = input as Record<string, unknown>
  if (typeof text !== "string" || !text.trim()) return fail(400, "Enter some text to translate.")
  if ((from !== "en" && from !== "rw") || (to !== "en" && to !== "rw")) return fail(400, "Choose English or Kinyarwanda.")
  const trimmed = text.trim()
  if (new TextEncoder().encode(trimmed).length > 500) return fail(400, "Please shorten your text to 500 UTF-8 bytes or fewer.")
  const success = (translatedText: string, source: string) => ({status: 200, body: {translatedText, source, originalText: trimmed, fromLanguage: from, toLanguage: to}})
  if (from === to) return success(trimmed, "Original text, same language")
  const phrase = phrases.find(pair => normalize(pair[from === "en" ? 0 : 1]) === normalize(trimmed))
  if (phrase) return success(phrase[to === "en" ? 0 : 1], engineName)
  const attempt = await askModel(trimmed, from, to, fetcher)
  if ("text" in attempt) return success(attempt.text, engineName)
  return fail(attempt.status, attempt.error)
}
