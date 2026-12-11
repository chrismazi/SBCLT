import { ArrowUpRight, ArrowRight, Braces, CircleDot, FlaskConical, Github, Info, Layers3, Orbit, Ruler, Sparkles, Type } from "lucide-react"
import { Reveal, RollingLabel } from "./platform-motion"
import { AblationChart, ArchitectureDiagram, AttentionBlockDiagram, BleuChart, CorpusChart, DirectionCorrelationChart, LossChart, MetricCorrelationChart } from "./research-charts"
import "@/styles/sentira.css"
import "@/styles/research.css"

const repo = "https://github.com/chrismazi/SBCLT"

const pillars = [
  ["01", "Character-aware tokens", "Kinyarwanda packs into one word what English spreads over several. Reading the letters of a word, not just its id, lets the model see the pieces inside it."],
  ["02", "Sparse attention", "Each word keeps only its 32 best links to other words. The rest are switched off, so the model commits to a few strong guesses instead of spreading itself thin."],
  ["03", "A statistical prior", "Word pairs that turn up together often in the corpus get a small head start in the scores. It is a way of telling the model what the data already shows."],
]

const pipeline = [
  ["01", "Subword embedding", "Each word piece is looked up in a table and turned into 512 numbers.", "(B, T) → (B, T, 512)"],
  ["02", "Character encoding", "The letters of each word are read three at a time, and the strongest signal from each word is kept.", "(B, T, 12) → (B, T, 512)"],
  ["03", "Fusion", "The two views are joined and shrunk back down, so every word carries both what it is and how it is spelled.", "(B, T, 1024) → (B, T, 512)"],
  ["04", "Sparse encoder stack", "Four layers. Scores get the head start, keep only their top 32 entries, then pass through a wider layer and back.", "(B, T, 512) → (B, T, 512)"],
  ["05", "Sparse decoder stack", "Four more layers. Each one looks at the target so far, then back at what the encoder read.", "(B, T, 512) → (B, T, 512)"],
  ["06", "Projection", "One last layer gives every word in the 16,000-word vocabulary a score at each position.", "(B, T, 512) → (B, T, 16000)"],
]

const specs = [
  ["Model dimension", "d_model", "512"],
  ["Attention heads", "num_heads", "8"],
  ["Encoder / decoder depth", "num_layers", "4 + 4"],
  ["Feed-forward width", "ff_dim", "2048"],
  ["Sparsity budget", "top_k", "32"],
  ["Prior weight", "alpha", "0.1"],
  ["Characters per token", "max_char_len", "12"],
  ["Character embedding", "char_emb_dim", "32"],
  ["Dropout", "dropout", "0.1"],
  ["Joint vocabulary", "SentencePiece", "16,000"],
  ["Optimiser", "Adam", "lr 5e-4"],
  ["Batch size / epochs", "batch / epochs", "16 / 5"],
]

const results = [
  ["Dense Transformer", 18.3, 1.2, false],
  ["Char-Level Transformer", 20.1, 1.0, false],
  ["mBERT", 22.7, 1.1, false],
  ["SBCLT", 25.4, 1.0, true],
] as const

const ablation = [
  ["Full SBCLT", 25.4, true],
  ["− Alignment", 24.1, false],
  ["− CharEncoder", 23.2, false],
  ["− Sparse attention", 22.0, false],
  ["− PMI bias", 21.8, false],
] as const

// Row 4 is the query; the lit cells are the ones a top-k pass would keep.
const keptCells = new Set([3, 7, 12, 19, 26, 31, 38, 44, 51, 55, 63, 70, 77, 82, 89, 94, 101, 108, 115, 119])
const strongCells = new Set([19, 44, 70, 94])

export default function ResearchPage() {
  return <div className="platform" id="top">
    <a className="skip-link" href="#architecture">Skip to the architecture</a>

    <header className="site-header wrap">
      <nav aria-label="Main navigation"><a href="/"><RollingLabel>Translator</RollingLabel></a><a href="#architecture"><RollingLabel>Architecture</RollingLabel></a><a href="#comparison"><RollingLabel>Comparison</RollingLabel></a><a href="#results"><RollingLabel>Results</RollingLabel></a><a href="#evaluation"><RollingLabel>Evaluation</RollingLabel></a></nav>
      <a className="brand" href="/" aria-label="SBCLT home"><Orbit size={27} strokeWidth={1.2} />SBCLT</a>
      <a className="primary-link nav-cta" href={repo} target="_blank" rel="noreferrer"><RollingLabel>Read the code</RollingLabel><Github size={15} /></a>
    </header>

    <section className="research-hero wrap">
      <Reveal>
        <p className="eyebrow"><FlaskConical size={16} /> The research</p>
        <h1>Sparse-Bayesian <em>Cross-Lingual</em> Transformer</h1>
        <p className="research-lede">A translation model for English and Kinyarwanda built on one idea: when you have very little data, the model should look at fewer things and look at them properly. SBCLT reads words by their letters, keeps only the 32 strongest links per word, and gives common word pairs a head start.</p>
        <div className="research-meta"><span>English ↔ Kinyarwanda</span><span>11,520 parallel sentences</span><span>16k joint vocabulary</span><span>PyTorch</span></div>
      </Reveal>
    </section>

    <section className="research-section wrap" id="problem">
      <Reveal>
        <p className="eyebrow"><Orbit size={16} /> The problem</p>
        <h2>Long words.<br /><span>Not much data.</span></h2>
        <div className="research-body">
          <p>Kinyarwanda builds long words by gluing parts together. Who is doing something, who it is done to, when it happened, and whether it happened at all can all sit inside one verb. A single Kinyarwanda word often does the work of a short English sentence.</p><p>That matters for how the model reads text. A tokeniser chops those long words into pieces, and the meaning of a piece depends on the letters in it. Look the piece up in a table and you throw that away.</p>
          <p>The second problem is size. This project trains on <strong>11,520 sentence pairs</strong> and tests on <strong>1,440</strong>. Big translation models are built on corpora hundreds of times larger, and that changes what a good design looks like.</p><p>With lots of data, a normal transformer works out for itself which word links matter. With little data, it mostly picks up noise. It spreads its attention over every word in the sentence, including words that have nothing to do with each other, and there are not enough examples to teach it otherwise.</p>
          <p>SBCLT tries to fix both at once. It reads the letters the tokeniser threw away, and it makes the model pick a small number of links it can actually back up.</p>
        </div>
      </Reveal>
    </section>

    <section className="research-section wrap" id="architecture">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Layers3 size={16} /> The architecture</p><h2>Three ideas,<br /><span>one attention step.</span></h2></div>
        <p>Each one fixes a different thing that goes wrong when a transformer is trained on very little data.</p>
      </Reveal>
      <div className="arch-grid">
        {pillars.map(([index, title, body], i) => <Reveal key={index} className="arch-card" delay={i * 110}>
          <span className="arch-index">{index}</span><h3>{title}</h3><p>{body}</p>
        </Reveal>)}
      </div>

      <div className="arch-detail">
        <Reveal>
          <h2>Looking inside the word</h2>
          <div className="research-body">
            <p>Every word piece goes into the model twice. Once as an id, looked up in a table like any transformer does. And once as its actual letters, up to twelve of them, read three at a time.</p><p>Three is a deliberate choice. Kinyarwanda prefixes and suffixes tend to be about that long, so a window of three letters is wide enough to catch them.</p>
            <p>The model then keeps the strongest signal from those letters and joins it to the table lookup. What comes out holds both what the word <strong>is</strong> and how it is <strong>spelled</strong>. Words built from the same root end up near each other even when the tokeniser cut them in different places.</p>
          </div>
        </Reveal>
        <Reveal className="arch-visual" delay={130}>
          <div className="pipeline">
            {pipeline.slice(0, 3).map(([index, title, body, shape]) => <div key={index} className="pipeline-step">
              <span className="step-index">{index}</span><div><h4>{title}</h4><p>{body}</p></div><span className="step-shape">{shape}</span>
            </div>)}
          </div>
        </Reveal>
      </div>

      <div className="arch-detail">
        <Reveal>
          <h2>Looking at fewer things</h2>
          <div className="research-body">
            <p>Scores between words are worked out the usual way. Then two things happen that a normal transformer does not do.</p>
            <p>First comes the head start. For every pair of words, the model looks up how often those two turn up together across the whole corpus, and adds a small amount of that to the score. The setting <code>alpha</code> controls how much. This is the Bayesian part of the name: what the data already shows, mixed in with what the model is still learning.</p>
            <p>Then the model keeps only the <strong>top 32</strong> scores for each word and throws the rest away completely. Not a small weight, but zero. Attention stops being a ranking of everything and becomes a choice of a few, and the model only learns from links it picked on purpose.</p>
            <p>One detail worth saying plainly. The head start is used only when a sentence looks at itself. When the decoder looks back at the source sentence, it is switched off, because how often two words co-occur says little about which source word lines up with which target word.</p>
          </div>
        </Reveal>
        <Reveal className="arch-visual" delay={130}>
          <div className="attn-demo">
            <p className="attn-caption"><CircleDot size={13} /> One word’s attention: 32 links out of 144 survive</p>
            <div className="attn-grid" aria-hidden="true">
              {Array.from({length: 144}, (_, i) => <span key={i} className={`attn-cell${strongCells.has(i) ? " strong" : keptCells.has(i) ? " kept" : ""}`} style={{animationDelay: `${(i % 12) * 90 + Math.floor(i / 12) * 40}ms`}} />)}
            </div>
            <div className="attn-legend">
              <span><i style={{background: "#c4dca2"}} />Highest scoring</span>
              <span><i style={{background: "#8fa661"}} />Kept by top-k</span>
              <span><i style={{background: "#1a1c17"}} />Masked to −∞</span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal><AttentionBlockDiagram /></Reveal>

      <Reveal>
        <div className="equation-block">
          <div className="equation">
            Attention(Q, K, V) = softmax( <span className="hl-topk">TopK</span><sub>k=32</sub>( QKᵀ / √d<sub>h</sub> + <span className="hl-pmi">α · PMI</span>[i, j] ) ) V
          </div>
          <div className="eq-legend">
            <div><b>QKᵀ/√d<sub>h</sub></b><span>The usual score between two words, worked out separately by 8 heads of 64 numbers each.</span></div>
            <div><b>α · PMI[i,j]</b><span>The head start. How often two words appear together, scaled down to a tenth, added before the cut so it changes which links survive.</span></div>
            <div><b>TopK<sub>k=32</sub></b><span>Keeps the 32 best scores for each word. Everything else is switched off and gets no weight at all.</span></div>
          </div>
        </div>
      </Reveal>
    </section>

    <section className="research-section wrap" id="pipeline">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Braces size={16} /> End to end</p><h2>From letters<br /><span>to a guess.</span></h2></div>
        <p>Shapes at each step, for a batch of B sentences of length T, using the default settings.</p>
      </Reveal>
      <div className="pipeline">
        {pipeline.map(([index, title, body, shape], i) => <Reveal key={index} delay={i * 70}>
          <div className="pipeline-step"><span className="step-index">{index}</span><div><h4>{title}</h4><p>{body}</p></div><span className="step-shape">{shape}</span></div>
        </Reveal>)}
      </div>
      <Reveal><ArchitectureDiagram /></Reveal>
    </section>

    <section className="research-section wrap" id="comparison">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Layers3 size={16} /> Comparison</p><h2>How it differs<br /><span>from the rest.</span></h2></div>
        <p>The models SBCLT is measured against, and what each one does differently.</p>
      </Reveal>
      <Reveal>
        <table className="compare-table">
          <thead><tr><th>Property</th><th>Dense Transformer</th><th>Char-Level</th><th>mBERT</th><th className="own">SBCLT</th></tr></thead>
          <tbody>
            <tr><td>Attention density</td><td>All T² pairs</td><td>All T² pairs</td><td>All T² pairs</td><td className="own">Top 32 per query</td></tr>
            <tr><td>Sub-token morphology</td><td>None</td><td>Full characters</td><td>Subword only</td><td className="own">Char conv + subword</td></tr>
            <tr><td>Statistical prior</td><td>None</td><td>None</td><td>None</td><td className="own">PMI, weighted by α</td></tr>
            <tr><td>Pretraining</td><td>From scratch</td><td>From scratch</td><td>104 languages</td><td className="own">From scratch</td></tr>
            <tr><td>Sequence cost</td><td>Subword length</td><td>Character length</td><td>Subword length</td><td className="own">Subword length</td></tr>
            <tr><td>Suits scarce data</td><td>Poorly</td><td>Partly</td><td>Via transfer</td><td className="own">By design</td></tr>
          </tbody>
        </table>
      </Reveal>
    </section>

    <section className="research-section wrap" id="setup">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Type size={16} /> Configuration</p><h2>The training setup.</h2></div>
        <p>The settings as they stand in the training scripts. One shared vocabulary covers both languages.</p>
      </Reveal>
      <Reveal>
        <table className="spec-table">
          <thead><tr><th>Parameter</th><th>Name in code</th><th>Value</th></tr></thead>
          <tbody>{specs.map(([label, name, value]) => <tr key={label}><td>{label}</td><td><span className="inline-code">{name}</span></td><td>{value}</td></tr>)}</tbody>
        </table>
      </Reveal>
      <Reveal><CorpusChart /></Reveal>
    </section>

    <section className="research-section wrap" id="results">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Sparkles size={16} /> Reported results</p><h2>What the charts say.</h2></div>
        <p>BLEU on the test split, as written in the plotting scripts in the repo.</p>
      </Reveal>
      <Reveal><BleuChart /></Reveal>
      <Reveal><AblationChart /></Reveal>
      <Reveal>
        <table className="results-table">
          <thead><tr><th>Model</th><th>BLEU</th><th>σ</th></tr></thead>
          <tbody>{results.map(([name, bleu, sd, best]) => <tr key={name} className={best ? "best" : ""}>
            <td>{name}<span className="bar"><i style={{width: `${(bleu / 25.4) * 100}%`}} /></span></td><td className="num">{bleu.toFixed(1)}</td><td className="num">±{sd.toFixed(1)}</td>
          </tr>)}</tbody>
        </table>
      </Reveal>
      <Reveal>
        <table className="results-table">
          <thead><tr><th>Ablation</th><th>BLEU</th><th>Δ</th></tr></thead>
          <tbody>{ablation.map(([name, bleu, best]) => <tr key={name} className={best ? "best" : ""}>
            <td>{name}<span className="bar"><i style={{width: `${((bleu - 20) / 5.4) * 100}%`}} /></span></td><td className="num">{bleu.toFixed(1)}</td><td className="num">{best ? "0.0" : (bleu - 25.4).toFixed(1)}</td>
          </tr>)}</tbody>
        </table>
      </Reveal>
      <Reveal>
        <div className="provenance">
          <Info size={19} />
          <p><strong>Where these numbers come from.</strong> They are typed directly into the plotting scripts in <span className="inline-code">charts/</span>. No saved model or evaluation log in the repo produces them. So read them as the numbers this study reports, not as results anyone can re-run today. What they claim, that the letter reader and the sparse attention each help and the head start helps most, is a good question to test, not a settled answer.</p>
        </div>
      </Reveal>
    </section>

    <section className="research-section wrap" id="training">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><FlaskConical size={16} /> The training run</p><h2>What the loss curve<br /><span>really tells you.</span></h2></div>
        <p>The most useful chart in the repo, and not for the reason you might expect.</p>
      </Reveal>
      <Reveal><LossChart /></Reveal>
      <Reveal>
        <div className="research-body" style={{marginTop: 30}}>
          <p>By epoch five, training loss is down to <strong>0.0006</strong>. Validation loss stops at <strong>0.01</strong>, about <strong>17 times higher</strong>, and it flattens out while the training line keeps dropping.</p><p>That gap has a name. The model is memorising the sentences it was shown instead of learning the language behind them. It is what you would expect when a model this size meets only 11,520 sentence pairs.</p>
          <p>This is worth saying plainly, because it limits what the BLEU numbers above can mean. The model is clearly learning something, so the pieces are doing their job. But the headline score comes from a model far too big for the data it was given. Stopping training earlier, holding the model back a little, and above all finding more sentence pairs would each help more than adding another clever part.</p>
          <p>Two loss curves sit in the repo and they do not agree. The one drawn here is from <span className="inline-code">charts/chart1.py</span>. The other, in <span className="inline-code">charts/lossososos.py</span>, is marked <span className="inline-code">&#35; Example test loss values</span> and flattens near 2.3. Only the first looks like a real training run, so that is the one shown.</p>
        </div>
      </Reveal>
    </section>

    <section className="research-section wrap" id="evaluation">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Ruler size={16} /> Measuring it properly</p><h2>The score itself<br /><span>is the bigger problem.</span></h2></div>
        <p>A related project, <em>KinyCOMET</em>, asked whether BLEU means anything for this language pair. The answer changes how to read everything above.</p>
      </Reveal>
      <div className="research-body" style={{marginTop: 10}}>
        <Reveal>
          <p><strong>KinyCOMET</strong> (Mazimpaka, Nehring, Rutunda and España-Bonet, <a href="https://aclanthology.org/2026.lrec-1.383/" target="_blank" rel="noopener noreferrer">published at LREC 2026</a>) builds a scoring model for Kinyarwanda and English translation. Sixteen linguistics students rated translations from 1 to 100 for six systems: Claude 3.7 Sonnet, GPT-4o, GPT-4.1, Gemini 2.0 Flash, and NLLB at 1.3B and 600M, with three raters for each translation. After dropping the translations where raters disagreed too much, <strong>4,303 rated translations</strong> were left. Two COMET models were then trained on them.</p>
          <p>The main finding is not that the new score wins. It is <strong>how far behind BLEU is</strong>.</p>
        </Reveal>
      </div>
      <Reveal><MetricCorrelationChart /></Reveal>
      <Reveal>
        <div className="research-body" style={{marginTop: 30}}>
          <p>BLEU agrees with human ratings at <strong>0.30</strong>, which the paper calls weak. KinyCOMET Unbabel reaches <strong>0.75</strong>, two and a half times higher. chrF, which is meant to suit languages with long words, manages only 0.38. Even plain Unbabel COMET, trained on 102 languages that do not include Kinyarwanda, beats both at 0.54.</p>
          <p>Splitting the numbers by direction makes it starker.</p>
        </div>
      </Reveal>
      <Reveal><DirectionCorrelationChart /></Reveal>
      <Reveal>
        <div className="research-body" style={{marginTop: 30}}>
          <p>Translating <strong>out of</strong> Kinyarwanda, BLEU drops to <strong>0.16</strong> and chrF to 0.23. At that level a score tells you almost nothing. KinyCOMET XLM-RoBERTa, strong at 0.76 the other way round, also falls to 0.37. Only KinyCOMET Unbabel holds up at 0.63, which the paper puts down to what its base model learned from other languages.</p>
          <p className="callout"><strong>What this means for the numbers on this page.</strong> SBCLT’s 25.4 BLEU is measured with a ruler that, for this exact language pair, agrees with people about as often as not. The 3.6 point gap in the ablation above might be a real difference in quality, or it might be close to nothing. BLEU cannot tell you which. Running that test again with KinyCOMET is the most useful next step for this project, and both the model and the rated data are already public.</p>
        </div>
      </Reveal>
      <Reveal>
        <table className="results-table">
          <thead><tr><th>Annotated MT system</th><th>kin→en</th><th>en→kin</th><th>Both</th></tr></thead>
          <tbody>
            <tr><td>GPT-4o</td><td className="num">93 (8)</td><td className="num">88 (11)</td><td className="num">91 (10)</td></tr>
            <tr><td>GPT-4.1</td><td className="num">93 (7)</td><td className="num">88 (10)</td><td className="num">91 (9)</td></tr>
            <tr><td>Gemini 2.0 Flash</td><td className="num">91 (11)</td><td className="num">90 (9)</td><td className="num">91 (10)</td></tr>
            <tr><td>Claude 3.7 Sonnet</td><td className="num">92 (8)</td><td className="num">86 (11)</td><td className="num">89 (10)</td></tr>
            <tr><td>NLLB 1.3B</td><td className="num">89 (12)</td><td className="num">84 (16)</td><td className="num">87 (15)</td></tr>
            <tr><td>NLLB 600M</td><td className="num">89 (12)</td><td className="num">75 (28)</td><td className="num">83 (22)</td></tr>
          </tbody>
        </table>
      </Reveal>
      <Reveal>
        <div className="provenance">
          <Info size={19} />
          <p><strong>Read the spread, not the order.</strong> Average human rating, with the spread in brackets. The paper says plainly that every system falls inside every other system’s spread, so this table does not put them in order. What it does show is that the large language models and NLLB are closer together than a league table would suggest, and that the widest spread by far is NLLB 600M translating into Kinyarwanda.</p>
        </div>
      </Reveal>
      <Reveal>
        <div className="research-body" style={{marginTop: 30}}>
          <p>The KinyCOMET data and model are both public. The paper also sets out a plan to move from a Creative Commons licence to <strong>NOODL</strong>, where users from richer countries give something back in return for access, with the Rwandan government suggested as the keeper of the data. For a language whose digital resources are built from what its speakers know, who controls the data matters as much as the code.</p>
        </div>
      </Reveal>
    </section>

    <section className="research-section wrap" id="status">
      <Reveal className="section-heading">
        <div><p className="eyebrow"><Orbit size={16} /> Honest status</p><h2>What works,<br /><span>and what does not yet.</span></h2></div>
        <p>Where the project really stands today.</p>
      </Reveal>
      <div className="status-list">
        <Reveal><div className="status-item"><CircleDot size={15} /><div><h4>The head start is built, but switched off in training</h4><p>Every training and generation script builds the model with <span className="inline-code">pmi_matrix=None</span>, and the head start is skipped when nothing is passed in. It is only switched on in <span className="inline-code">test_sparse_attention.py</span>, using random numbers. Working out the real word pair counts and feeding them in is the clearest next job, and the one that would let the ablation above be tested properly.</p></div></div></Reveal>
        <Reveal delay={90}><div className="status-item"><CircleDot size={15} /><div><h4>Sparsity helps quality, not speed</h4><p>The model still works out every score first and only then throws most of them away. So the sparsity buys focus, not speed or memory. Making it genuinely faster would be a separate piece of work. What it gives today is a model that guesses less wildly when data is thin.</p></div></div></Reveal>
        <Reveal delay={180}><div className="status-item"><CircleDot size={15} /><div><h4>The live demo is not the model</h4><p>The translator on this site is SBCLT V1, the working version of the project. It is there so you can play with the language. The model itself lives in the research code, and no trained weights are saved in the repo.</p></div></div></Reveal>
        <Reveal delay={270}><div className="status-item"><CircleDot size={15} /><div><h4>Size is the real limit</h4><p>11,520 sentence pairs and five epochs is a first try, not a full training run. Numbers at this size point in a direction. They do not tell you how good the idea can get, and how much they move between runs matters as much as the averages.</p></div></div></Reveal>
        <Reveal delay={360}><div className="status-item"><CircleDot size={15} /><div><h4>The scoring should be redone with KinyCOMET</h4><p>Every number on this page is BLEU, and the work above shows BLEU agreeing with people only 0.30 of the time for this language pair, and 0.16 translating out of Kinyarwanda. The trained scoring model and the 4,303 rated translations are both public, so this is a matter of running the test, not gathering new data.</p></div></div></Reveal>
      </div>
    </section>

    <section className="research-closing wrap">
      <Reveal>
        <p className="eyebrow" style={{justifyContent: "center"}}><Sparkles size={16} /> Read it end to end</p>
        <h2>The code is<br /><em>the paper.</em></h2>
        <div className="hero-actions" style={{justifyContent: "center"}}>
          <a className="primary-link" href={repo} target="_blank" rel="noreferrer"><RollingLabel>Explore the repository</RollingLabel><Github size={17} /></a>
          <a className="secondary-link" href="/"><RollingLabel>Try the translator</RollingLabel><ArrowRight size={17} /></a>
        </div>
      </Reveal>
    </section>

    <footer className="platform-footer wrap">
      <div><a className="brand" href="/"><Orbit size={24} strokeWidth={1.2} />SBCLT</a><p>A language research project by Prince Chris Mazimpaka.</p></div>
      <div><a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a href="#top">Back to top <ArrowUpRight size={14} /></a></div>
    </footer>
  </div>
}
