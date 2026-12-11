"use client"
import { useEffect, useRef, useState } from "react"
import { ArrowLeftRight, ArrowRight, Check, Copy, Loader2, RotateCcw, Languages } from "lucide-react"
export default function TranslationEngine() {
  const [text, setText] = useState("")
  const [from, setFrom] = useState("en")
  const [result, setResult] = useState<{translatedText: string; source: string} | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [copyMessage, setCopyMessage] = useState("")
  const controller = useRef<AbortController | null>(null)
  const generation = useRef(0)
  const to = from === "en" ? "rw" : "en"
  const bytes = new TextEncoder().encode(text.trim()).length
  useEffect(() => () => controller.current?.abort(), [])
  function resetResult() {
    generation.current += 1
    controller.current?.abort()
    setResult(null); setError(""); setBusy(false); setCopyMessage("")
  }
  async function translate() {
    if (!text.trim() || bytes > 500 || busy) return
    resetResult()
    const current = generation.current
    const request = new AbortController()
    controller.current = request
    setBusy(true)
    const timeout = setTimeout(() => request.abort(), 15000)
    try {
      const response = await fetch("/api/translate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({text: text.trim(), from, to}), signal: request.signal})
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Translation is unavailable. Please try again.")
      if (typeof data.translatedText !== "string" || !data.translatedText.trim()) throw new Error("No translation was returned. Please try again.")
      if (current === generation.current) setResult(data)
    } catch (err) {
      if (current === generation.current) setError(request.signal.aborted ? "The request took too long. Please try again." : err instanceof Error ? err.message : "Unable to connect. Please try again.")
    } finally {
      clearTimeout(timeout)
      if (current === generation.current) setBusy(false)
    }
  }
  async function copy() {
    if (!result) return
    const current = generation.current
    try {await navigator.clipboard.writeText(result.translatedText); if (current === generation.current) setCopyMessage("Copied")}
    catch {if (current === generation.current) setCopyMessage("Could not copy. Select the translation and copy it manually.")}
  }
  return <section className="translator-section wrap" id="translation-engine" aria-labelledby="translator-title">
    <div className="section-heading"><div><p className="eyebrow">A SPACE FOR UNDERSTANDING</p><h2 id="translator-title">What would you like to say?</h2></div><span className="demo-badge"><span className="status-dot" /> Translation demo</span></div>
    <form className="translator-card" onSubmit={event => {event.preventDefault(); void translate()}}>
      <div className="language-bar"><label className="language-picker"><span className="language-code">{from.toUpperCase()}</span><select aria-label="Source language" value={from} onChange={event => {resetResult(); setFrom(event.target.value); setText("")}}><option value="en">English</option><option value="rw">Kinyarwanda</option></select></label><button className="swap-button" type="button" aria-label="Swap languages" onClick={() => {const previous = result?.translatedText || ""; resetResult(); setFrom(to); setText(previous)}}><ArrowLeftRight size={18} /></button><div className="target-language"><span className="language-code">{to.toUpperCase()}</span>{to === "rw" ? "Kinyarwanda" : "English"}<span className="target-caption">Translation</span></div></div>
      <div className="translation-panels"><div className="source-panel"><label className="sr-only" htmlFor="source-text">Text to translate</label><textarea id="source-text" lang={from} value={text} placeholder={from === "en" ? "Start with a word, a thought, a hello…" : "Andika hano…"} onChange={event => {resetResult(); setText(event.target.value)}} onKeyDown={event => {if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {event.preventDefault(); void translate()}}} aria-describedby="input-limit" /><div className="panel-bottom"><button type="button" className="icon-button" aria-label="Clear text" disabled={!text} onClick={() => {resetResult(); setText("")}}><RotateCcw size={16} /></button><span id="input-limit" className={bytes > 500 ? "limit-error" : ""}>{bytes} / 500 bytes</span></div></div>
      <div className="result-panel" aria-busy={busy}><div className="translation-output" role="status" aria-live="polite" lang={to}>{busy ? <span className="result-placeholder"><Loader2 className="loading-icon" size={23} /> Finding your words…</span> : result ? result.translatedText : <span className="result-placeholder"><Languages size={28} strokeWidth={1.3} /> A new way to say it.<small>Your translation will appear here.</small></span>}</div><div className="panel-bottom">{result ? <span className="engine-badge"><span className="engine-dot" />{result.source}</span> : <span>English ↔ Kinyarwanda</span>}<button className="icon-button" type="button" disabled={!result} onClick={() => void copy()} aria-label="Copy translation">{copyMessage === "Copied" ? <Check size={17} /> : <Copy size={17} />}</button></div></div></div>
      <div className="translator-actions"><p>Make a connection, one sentence at a time.</p><button className="primary-link" type="submit" disabled={!text.trim() || busy || bytes > 500}>{busy ? "Translating…" : "Translate text"}{busy ? <Loader2 className="loading-icon" size={17} /> : <ArrowRight size={17} />}</button></div>
    </form>
    {bytes > 500 && <p className="translation-error" role="alert">Please shorten your text to 500 UTF-8 bytes or fewer.</p>}
    {error && <p className="translation-error" role="alert">{error}</p>}
    {copyMessage && <p className="copy-message" role="status">{copyMessage}</p>}
    <div className="sample-row"><span>Try a little hello</span>{(from === "en" ? ["Hello", "Thank you very much", "Good morning"] : ["Muraho", "Urakoze cyane", "Mwaramutse"]).map(sample => <button type="button" key={sample} onClick={() => {resetResult(); setText(sample)}}>{sample}<span aria-hidden="true">↗</span></button>)}</div>
    <p className="translator-note">Translations are produced by SBCLT V1 and are sent only when you choose Translate. Machine translation can miss context, so check important wording with a fluent speaker.</p>
  </section>
}
