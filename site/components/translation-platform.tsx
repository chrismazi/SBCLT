import { ArrowUpRight, ArrowRight, AudioLines, BookOpen, Braces, Check, Github, Globe2, Languages, Layers3, Orbit, ScanText, Sparkles } from "lucide-react"
import TranslationEngine from "./translation-engine"
import { ParticleLandscape, Reveal, RollingLabel } from "./platform-motion"
import "@/styles/sentira.css"

const repo = "https://github.com/chrismazi/SBCLT"
const phrases = [
  {rw: "Muraho", en: "Hello", detail: "A simple way to begin a conversation.", tag: "Greetings"},
  {rw: "Urakoze cyane", en: "Thank you very much", detail: "A little gratitude goes a long way.", tag: "Gratitude"},
  {rw: "Mwaramutse", en: "Good morning", detail: "Start the day with a connection.", tag: "Everyday"},
  {rw: "Murakaza neza", en: "Welcome", detail: "Make someone feel at home.", tag: "Connection"},
]
const questions = [
  ["What is SBCLT?", "SBCLT stands for Sparse-Bayesian Cross-Lingual Transformer. It is a research project by Prince Chris Mazimpaka on translating between English and Kinyarwanda, and on what works when a language has little training data."],
  ["Which languages can I translate?", "The current demo supports English to Kinyarwanda and Kinyarwanda to English. Use the language selector or swap button to change direction."],
  ["Is this the research model running live?", "Not yet. The translator you see here is SBCLT V1, the working version of the project. The sparse-Bayesian model described on the research page is still in training, and its code lives in the repository rather than on this site."],
  ["Where does my text go?", "Your text is sent for translation only when you choose Translate. Typing alone sends nothing anywhere, and nothing you type is stored."],
  ["What should I know about translation quality?", "Machine translation misses context, tone, and small differences in meaning. Check anything important with a fluent speaker. This page accepts up to 500 UTF-8 bytes per request, and the outside service can be slow or unavailable."],
]

export default function TranslationPlatform() {
  return <div className="platform" id="top">
    <a className="skip-link" href="#translation-engine">Skip to translator</a>
    <header className="site-header wrap">
      <nav aria-label="Main navigation"><a href="/research"><RollingLabel>The research</RollingLabel></a><a href="#language-learning"><RollingLabel>Phrasebook</RollingLabel></a><a href="#faq"><RollingLabel>FAQs</RollingLabel></a></nav>
      <a className="brand" href="#top" aria-label="SBCLT home"><Orbit size={27} strokeWidth={1.2} />SBCLT</a>
      <a className="primary-link nav-cta" href="#translation-engine"><RollingLabel>Try the translator</RollingLabel><ArrowUpRight size={15} /></a>
    </header>

    <section className="sentira-hero" aria-labelledby="hero-title">
      <div className="hero-content wrap">
        <p className="hero-kicker"><span className="status-dot" /> English and Kinyarwanda, both ways.</p>
        <h1 id="hero-title" aria-label="SBCLT">{"SBCLT".split("").map((letter, i) => <span key={i} aria-hidden="true" style={{animationDelay: `${i * 110 + 100}ms`}}>{letter}</span>)}</h1>
        <p className="hero-description">Type a sentence in English or Kinyarwanda.<br />Get it back in the other one. Then read how<br className="desktop-break" /> the model behind it works, and where it falls short.</p>
        <div className="hero-actions"><a className="primary-link" href="#translation-engine"><RollingLabel>Start translating</RollingLabel></a><a className="secondary-link" href="/research"><RollingLabel>Discover the research</RollingLabel><span className="arrow-circle"><ArrowUpRight size={13} /></span></a></div>
      </div>
      <ParticleLandscape />
      <div className="hero-foundation wrap"><p>Open code. Open notes. No made-up scores.</p><div><span><Languages />English ↔ Kinyarwanda</span><span><Layers3 />Top-32 attention</span><span><Braces />Open code</span><span><Globe2 />Honest limits</span></div></div>
    </section>

    <section className="intro-section wrap" id="research">
      <Reveal className="section-heading"><div><p className="eyebrow"><Orbit size={16} /> The purpose</p><h2>Big models<br /><span>skip Kinyarwanda.</span></h2></div><p>XLM-RoBERTa was trained on more than 100 languages. Kinyarwanda is not one of them. This project asks what you can build without that head start.</p></Reveal>
      <div className="purpose-grid"><Reveal className="purpose-card language-card"><span className="eyebrow">Both directions</span><div className="language-pair"><span>En</span><ArrowLeftRightArt /><span>Rw</span></div><h3>English in.<br />Kinyarwanda out.</h3><p>Pick a direction, type your text, and see which source answered you.</p><a className="text-link" href="#translation-engine">Try it <ArrowUpRight size={16} /></a></Reveal>
      <Reveal className="purpose-card research-card" delay={120}><div className="mini-network" aria-hidden="true"><Orbit size={110} strokeWidth={.6} /><i /><i /><i /></div><span className="eyebrow">What the name means</span><h3>Sparse-Bayesian<br />Cross-Lingual Transformer.</h3><p>Each word is read by its letters as well as its id. Each word then looks at only its best 32 matches, not the whole sentence.</p><a className="text-link" href="/research">Read how it works <ArrowUpRight size={16} /></a></Reveal></div>
    </section>

    <Reveal className="translator-reveal"><TranslationEngine /></Reveal>

    <section className="process-section wrap" id="how-it-works"><Reveal className="section-heading"><div><p className="eyebrow"><Orbit size={16} /> How it works</p><h2>How a translation<br /><span>actually happens.</span></h2></div><p>Three steps, and you always see which source gave you the answer.</p></Reveal><div className="process-grid">{[
      {icon: ScanText, title:"Pick a direction.", label:"01", body:"Choose English or Kinyarwanda. Type your text, or start from a phrase further down."},
      {icon: Languages, title:"Press Translate.", label:"02", body:"SBCLT V1 reads your text and returns it in the other language."},
      {icon: Check, title:"Read it back.", label:"03", body:"Check the translation, copy it, swap the direction, or try another sentence."},
    ].map((item, i) => <Reveal className="process-card" key={item.label} delay={i*100}><div className="process-top"><item.icon size={27} strokeWidth={1.2}/><span>{item.label}</span></div><h3>{item.title}</h3><p>{item.body}</p></Reveal>)}</div></section>

    <section className="phrase-section wrap" id="language-learning"><Reveal className="section-heading"><div><p className="eyebrow"><Orbit size={16} /> Everyday phrases</p><h2>Four phrases<br /><span>to start with.</span></h2></div><a className="secondary-link" href="#translation-engine"><RollingLabel>Use these</RollingLabel><ArrowUpRight size={17} /></a></Reveal><div className="phrase-list">{phrases.map((phrase, i) => <Reveal key={phrase.rw} delay={i*60}><article className="phrase-row"><span className="phrase-number">0{i+1}</span><div><h3 lang="rw">{phrase.rw}</h3><p>{phrase.detail}</p></div><span className="phrase-tag">{phrase.tag}</span><strong>{phrase.en}</strong><AudioLines size={25} strokeWidth={1} aria-hidden="true" /></article></Reveal>)}</div></section>

    <section className="honesty-section wrap"><Reveal><div className="honesty-panel"><div className="orb-art" aria-hidden="true"><div /><Orbit size={110} strokeWidth={.55} /></div><p className="eyebrow">Straight answers</p><h2>What this site is,<br />and what it is not.</h2><p>This is a research project, still in progress. The translator on this page is SBCLT V1. The sparse-Bayesian model described in the research is still in training and is not what answers you here. No made-up accuracy scores.</p><a className="primary-link" href={repo} target="_blank" rel="noreferrer"><RollingLabel>See the code</RollingLabel><Github size={17}/></a></div></Reveal></section>

    <section className="faq-section wrap" id="faq"><Reveal><p className="eyebrow"><Orbit size={16} /> Common questions</p><h2>Questions<br /><span>people ask.</span></h2><p className="faq-intro">About the languages, the tools,<br />and what is really running here.</p></Reveal><div>{questions.map(([question, answer]) => <Reveal key={question}><details className="faq-item"><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details></Reveal>)}</div></section>

    <section className="closing-section wrap"><Reveal><p className="eyebrow"><Sparkles size={16} /> Ready when you are</p><h2>Go on,<br /><em>try a sentence.</em></h2><a className="primary-link" href="#translation-engine"><RollingLabel>Start translating</RollingLabel><ArrowRight size={17} /></a></Reveal></section>
    <footer className="platform-footer wrap"><div><a className="brand" href="#top"><Orbit size={24} strokeWidth={1.2}/>SBCLT</a><p>A language research project by Prince Chris Mazimpaka.</p></div><div><a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href="#top">Back to top <ArrowUpRight size={14}/></a></div></footer>
  </div>
}
function ArrowLeftRightArt() {return <span className="pair-connection" aria-hidden="true"><span /><ArrowRight size={22}/><span /></span>}
