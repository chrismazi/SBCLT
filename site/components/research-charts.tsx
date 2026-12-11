// Inline SVG figures for the research page. Values are transcribed from the
// scripts under charts/ and the model defaults under data/model/.

const SAGE = "#8fa661"
const SAGE_MUTED = "#414c33"
const TRAIN = "#6f9c35"
const VALID = "#4a90d9"
const GRID = "#1f2119"
const AXIS = "#6f7268"

export function BleuChart() {
  const rows = [["Dense Transformer", 18.3, 1.2], ["Char-Level Transformer", 20.1, 1.0], ["mBERT", 22.7, 1.1], ["SBCLT", 25.4, 1.0]] as const
  const max = 28, x0 = 176, x1 = 604, rowH = 44, top = 34
  const scale = (v: number) => x0 + (v / max) * (x1 - x0)
  return <figure className="figure">
    <figcaption><h4>BLEU by model</h4><p>Test split, with the reported spread.</p></figcaption>
    <svg viewBox={`0 0 640 ${top + rows.length * rowH + 30}`} role="img" aria-label="Bar chart of BLEU scores: Dense Transformer 18.3, Char-Level Transformer 20.1, mBERT 22.7, SBCLT 25.4.">
      {[0, 7, 14, 21, 28].map(t => <g key={t}>
        <line x1={scale(t)} y1={top - 12} x2={scale(t)} y2={top + rows.length * rowH - 10} stroke={GRID} strokeWidth="1" />
        <text x={scale(t)} y={top + rows.length * rowH + 8} fill={AXIS} fontSize="10" textAnchor="middle" fontFamily="ui-monospace,monospace">{t}</text>
      </g>)}
      {rows.map(([name, bleu, sd], i) => {
        const y = top + i * rowH, best = name === "SBCLT"
        return <g key={name} className="bar-row">
          <title>{`${name}: BLEU ${bleu.toFixed(1)} ± ${sd.toFixed(1)}`}</title>
          <text x={164} y={y + 12} fill={best ? "#f2f2ed" : "#a5a6a1"} fontSize="12" textAnchor="end">{name}</text>
          <rect x={x0} y={y} width={Math.max(scale(bleu) - x0, 2)} height="17" rx="4" fill={best ? SAGE : SAGE_MUTED} />
          <line x1={scale(bleu - sd)} y1={y + 8.5} x2={scale(bleu + sd)} y2={y + 8.5} stroke="#0c0d0b" strokeWidth="2" opacity=".55" />
          <text x={scale(bleu) + 9} y={y + 13} fill={best ? SAGE : "#a5a6a1"} fontSize="12" fontFamily="ui-monospace,monospace">{bleu.toFixed(1)}</text>
        </g>
      })}
      <text x={x0} y={top + rows.length * rowH + 24} fill={AXIS} fontSize="10">BLEU</text>
    </svg>
  </figure>
}

export function AblationChart() {
  // Plotted as BLEU lost when a component is removed, so the axis starts at zero.
  const rows = [["Alignment", 24.1], ["CharEncoder", 23.2], ["Sparse attention", 22.0], ["PMI bias", 21.8]] as const
  const full = 25.4, max = 4, x0 = 176, x1 = 590, rowH = 44, top = 34
  const scale = (v: number) => x0 + (v / max) * (x1 - x0)
  return <figure className="figure">
    <figcaption><h4>Ablation: BLEU lost per component removed</h4><p>Measured against the full model at 25.4. Drawn as a drop from zero, so the gaps are not exaggerated.</p></figcaption>
    <svg viewBox={`0 0 640 ${top + rows.length * rowH + 30}`} role="img" aria-label="Bar chart of BLEU lost when each component is removed: Alignment 1.3, CharEncoder 2.2, Sparse attention 3.4, PMI bias 3.6.">
      {[0, 1, 2, 3, 4].map(t => <g key={t}>
        <line x1={scale(t)} y1={top - 12} x2={scale(t)} y2={top + rows.length * rowH - 10} stroke={GRID} strokeWidth="1" />
        <text x={scale(t)} y={top + rows.length * rowH + 8} fill={AXIS} fontSize="10" textAnchor="middle" fontFamily="ui-monospace,monospace">−{t}</text>
      </g>)}
      {rows.map(([name, bleu], i) => {
        const drop = full - bleu, y = top + i * rowH
        return <g key={name} className="bar-row">
          <title>{`Without ${name}: BLEU ${bleu.toFixed(1)}, a drop of ${drop.toFixed(1)}`}</title>
          <text x={164} y={y + 12} fill="#a5a6a1" fontSize="12" textAnchor="end">− {name}</text>
          <rect x={x0} y={y} width={Math.max(scale(drop) - x0, 2)} height="17" rx="4" fill={i === rows.length - 1 ? SAGE : SAGE_MUTED} />
          <text x={scale(drop) + 9} y={y + 13} fill="#a5a6a1" fontSize="12" fontFamily="ui-monospace,monospace">−{drop.toFixed(1)} → {bleu.toFixed(1)}</text>
        </g>
      })}
      <text x={x0} y={top + rows.length * rowH + 24} fill={AXIS} fontSize="10">BLEU lost</text>
    </svg>
  </figure>
}

export function LossChart() {
  const epochs = [1, 2, 3, 4, 5]
  const train = [2.19, 0.16, 0.0041, 0.0011, 0.0006]
  const valid = [2.34, 0.40, 0.06, 0.02, 0.01]
  const x0 = 62, x1 = 596, top = 26, h = 208
  const hi = 0.6, lo = -3.5 // log10 domain
  const px = (i: number) => x0 + (i / (epochs.length - 1)) * (x1 - x0)
  const py = (v: number) => top + ((hi - Math.log10(v)) / (hi - lo)) * h
  const path = (s: readonly number[]) => s.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(" ")
  const ticks = [1, 0.1, 0.01, 0.001]
  return <figure className="figure">
    <figcaption><h4>Training and validation loss</h4><p>Five epochs. The axis steps by tens so the whole drop fits. From <span className="inline-code">charts/chart1.py</span>.</p></figcaption>
    <svg viewBox={`0 0 640 ${top + h + 46}`} role="img" aria-label="Line chart of training loss falling from 2.19 to 0.0006 and validation loss falling from 2.34 to 0.01 across five epochs on a logarithmic axis.">
      {ticks.map(t => <g key={t}>
        <line x1={x0} y1={py(t)} x2={x1} y2={py(t)} stroke={GRID} strokeWidth="1" />
        <text x={x0 - 10} y={py(t) + 3.5} fill={AXIS} fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">{t}</text>
      </g>)}
      {epochs.map((e, i) => <text key={e} x={px(i)} y={top + h + 20} fill={AXIS} fontSize="10" textAnchor="middle" fontFamily="ui-monospace,monospace">{e}</text>)}
      <text x={(x0 + x1) / 2} y={top + h + 38} fill={AXIS} fontSize="10" textAnchor="middle">Epoch</text>

      <path d={path(valid)} fill="none" stroke={VALID} strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round" />
      <path d={path(train)} fill="none" stroke={TRAIN} strokeWidth="2" strokeLinecap="round" />
      {valid.map((v, i) => <rect key={i} x={px(i) - 4} y={py(v) - 4} width="8" height="8" fill={VALID} stroke="#0c0d0b" strokeWidth="2"><title>{`Epoch ${i + 1} validation loss ${v}`}</title></rect>)}
      {train.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r="4.5" fill={TRAIN} stroke="#0c0d0b" strokeWidth="2"><title>{`Epoch ${i + 1} training loss ${v}`}</title></circle>)}

      <text x={px(4) - 8} y={py(train[4]) + 16} fill={TRAIN} fontSize="11" textAnchor="end" fontFamily="ui-monospace,monospace">0.0006</text>
      <text x={px(4) - 8} y={py(valid[4]) - 9} fill={VALID} fontSize="11" textAnchor="end" fontFamily="ui-monospace,monospace">0.01</text>
    </svg>
    <div className="figure-legend">
      <span><i style={{background: TRAIN}} />Training loss</span>
      <span><i className="dashed" style={{background: VALID}} />Validation loss</span>
    </div>
  </figure>
}

export function ArchitectureDiagram() {
  const box = (x: number, y: number, w: number, h: number, label: string, sub?: string, accent?: boolean) => <g key={`${x}-${y}-${label}`}>
    <rect x={x} y={y} width={w} height={h} rx="10" fill={accent ? "#182010" : "#12140f"} stroke={accent ? "#5a6b3c" : "#292b27"} strokeWidth="1" />
    <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 4} fill="#f2f2ed" fontSize="12" textAnchor="middle">{label}</text>
    {sub && <text x={x + w / 2} y={y + h / 2 + 14} fill="#8b8e83" fontSize="10" textAnchor="middle" fontFamily="ui-monospace,monospace">{sub}</text>}
  </g>
  const arrow = (x1: number, y1: number, x2: number, y2: number, key: string) => <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4a4f43" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

  return <figure className="figure">
    <figcaption><h4>Data flow</h4><p>One pass through the model, using the default settings.</p></figcaption>
    <svg viewBox="0 0 640 430" role="img" aria-label="Diagram: token ids and character ids are embedded, fused, passed through four sparse encoder layers, then four sparse decoder layers with cross-attention from encoder memory, then projected to the vocabulary.">
      <defs>
        <marker id="arrowhead" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="#4a4f43" /></marker>
      </defs>

      {box(38, 14, 190, 44, "Token ids", "(B, T)")}
      {box(262, 14, 190, 44, "Character ids", "(B, T, 12)")}
      {box(38, 88, 190, 44, "Embedding", "→ (B, T, 512)")}
      {box(262, 88, 190, 44, "Conv1d k=3 + max-pool", "→ (B, T, 512)")}
      {arrow(133, 58, 133, 86, "a1")}
      {arrow(357, 58, 357, 86, "a2")}

      {box(126, 162, 240, 44, "Concat + project", "(B, T, 1024) → (B, T, 512)", true)}
      {arrow(133, 132, 200, 160, "a3")}
      {arrow(357, 132, 292, 160, "a4")}

      {box(126, 236, 240, 52, "Sparse encoder × 4", "top-k 32 · PMI bias · 8 heads", true)}
      {arrow(246, 206, 246, 234, "a5")}

      {box(126, 318, 240, 52, "Sparse decoder × 4", "self-attn + cross-attn", true)}
      {arrow(246, 288, 246, 316, "a6")}

      {box(430, 236, 176, 52, "Encoder memory", "K, V")}
      <path d="M366 262 L418 262" stroke="#4a4f43" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
      <path d="M518 288 L518 344 L370 344" fill="none" stroke="#5a6b3c" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#arrowhead)" />
      <text x="530" y="318" fill="#8fa661" fontSize="10" fontFamily="ui-monospace,monospace">cross-attn</text>

      {box(126, 390, 240, 34, "Linear → vocabulary", "(B, T, 16000)")}
      {arrow(246, 370, 246, 388, "a7")}
    </svg>
  </figure>
}

export function AttentionBlockDiagram() {
  return <figure className="figure">
    <figcaption><h4>Inside one attention block</h4><p>The two places SBCLT differs from a normal transformer, marked in green.</p></figcaption>
    <svg viewBox="0 0 640 210" role="img" aria-label="Diagram: scaled dot-product scores receive a PMI bias, then a top-k mask keeps 32 entries, then softmax and a weighted sum of values.">
      <defs><marker id="ah2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="#4a4f43" /></marker></defs>
      {[["Q Kᵀ / √d", 14, false], ["+ α · PMI[i,j]", 142, true], ["TopK k=32 → −∞", 278, true], ["softmax", 428, false], ["× V", 540, false]].map(([label, x, accent], i) => {
        const w = i === 2 ? 132 : i === 1 ? 118 : i === 0 ? 110 : i === 3 ? 92 : 86
        return <g key={label as string}>
          <rect x={x as number} y={72} width={w} height={54} rx="10" fill={accent ? "#182010" : "#12140f"} stroke={accent ? "#5a6b3c" : "#292b27"} />
          <text x={(x as number) + w / 2} y={103} fill={accent ? "#c4dca2" : "#f2f2ed"} fontSize="12" textAnchor="middle" fontFamily="ui-monospace,monospace">{label as string}</text>
          {i < 4 && <line x1={(x as number) + w + 3} y1={99} x2={(x as number) + w + 18} y2={99} stroke="#4a4f43" strokeWidth="1.5" markerEnd="url(#ah2)" />}
        </g>
      })}
      <text x="201" y="152" fill="#8b8e83" fontSize="10" textAnchor="middle">statistical prior</text>
      <text x="344" y="152" fill="#8b8e83" fontSize="10" textAnchor="middle">sparsification</text>
      <text x="320" y="44" fill="#8b8e83" fontSize="10" textAnchor="middle">used only when a sentence looks at itself, not at the source</text>
    </svg>
  </figure>
}

export function CorpusChart() {
  const total = 12960, train = 11520, test = 1440
  const w = 560, x0 = 40
  const trainW = (train / total) * w
  return <figure className="figure">
    <figcaption><h4>Corpus split</h4><p>English and Kinyarwanda sentence pairs, counted from the corpus files.</p></figcaption>
    <svg viewBox="0 0 640 116" role="img" aria-label="Bar showing 11,520 training pairs and 1,440 test pairs, 12,960 in total.">
      <rect x={x0} y={34} width={trainW - 1} height="30" rx="4" fill={SAGE} />
      <rect x={x0 + trainW + 1} y={34} width={w - trainW - 1} height="30" rx="4" fill={SAGE_MUTED} />
      <text x={x0} y={24} fill="#f2f2ed" fontSize="12">11,520 train</text>
      <text x={x0 + w} y={24} fill="#a5a6a1" fontSize="12" textAnchor="end">1,440 test</text>
      <text x={x0} y={84} fill={AXIS} fontSize="10" fontFamily="ui-monospace,monospace">88.9%</text>
      <text x={x0 + w} y={84} fill={AXIS} fontSize="10" textAnchor="end" fontFamily="ui-monospace,monospace">11.1%</text>
    </svg>
  </figure>
}

// Figures from KinyCOMET (Mazimpaka, Nehring, Rutunda, España-Bonet;
// LREC-COLING 2026 submission), Tables 3 and 4.

export function MetricCorrelationChart() {
  const rows = [["BLEU", 0.30], ["AfriCOMET QE STL 1.1", 0.34], ["chrF", 0.38], ["AfriCOMET STL 1.1", 0.52], ["Unbabel", 0.54], ["KinyCOMET XLM-R", 0.73], ["KinyCOMET Unbabel", 0.75]] as const
  const max = 0.8, x0 = 196, x1 = 592, rowH = 38, top = 30
  const scale = (v: number) => x0 + (v / max) * (x1 - x0)
  return <figure className="figure">
    <figcaption><h4>How well each metric agrees with human judgment</h4><p>How closely each score tracks human ratings, averaged over both directions. KinyCOMET, Table 3.</p></figcaption>
    <svg viewBox={`0 0 640 ${top + rows.length * rowH + 32}`} role="img" aria-label="Bar chart of Pearson correlation with human judgment: BLEU 0.30, AfriCOMET QE 0.34, chrF 0.38, AfriCOMET STL 0.52, Unbabel 0.54, KinyCOMET XLM-R 0.73, KinyCOMET Unbabel 0.75.">
      {[0, 0.2, 0.4, 0.6, 0.8].map(t => <g key={t}>
        <line x1={scale(t)} y1={top - 10} x2={scale(t)} y2={top + rows.length * rowH - 12} stroke={GRID} strokeWidth="1" />
        <text x={scale(t)} y={top + rows.length * rowH + 6} fill={AXIS} fontSize="10" textAnchor="middle" fontFamily="ui-monospace,monospace">{t.toFixed(1)}</text>
      </g>)}
      {rows.map(([name, r], i) => {
        const ours = name.startsWith("KinyCOMET"), y = top + i * rowH
        return <g key={name} className="bar-row">
          <title>{`${name}: Pearson ${r.toFixed(2)}`}</title>
          <text x={184} y={y + 12} fill={ours ? "#f2f2ed" : "#a5a6a1"} fontSize="12" textAnchor="end">{name}</text>
          <rect x={x0} y={y} width={Math.max(scale(r) - x0, 2)} height="16" rx="4" fill={ours ? SAGE : SAGE_MUTED} />
          <text x={scale(r) + 9} y={y + 12.5} fill={ours ? SAGE : "#a5a6a1"} fontSize="12" fontFamily="ui-monospace,monospace">{r.toFixed(2)}</text>
        </g>
      })}
      <text x={x0} y={top + rows.length * rowH + 24} fill={AXIS} fontSize="10">Pearson r vs. human DA</text>
    </svg>
  </figure>
}

export function DirectionCorrelationChart() {
  const rows = [["BLEU", 0.30, 0.16], ["chrF", 0.48, 0.23], ["Unbabel", 0.52, 0.43], ["AfriCOMET STL 1.1", 0.67, 0.41], ["KinyCOMET XLM-R", 0.76, 0.37], ["KinyCOMET Unbabel", 0.75, 0.63]] as const
  const max = 0.8, x0 = 196, x1 = 578, rowH = 44, top = 30
  const scale = (v: number) => x0 + (v / max) * (x1 - x0)
  return <figure className="figure">
    <figcaption><h4>The same metrics, split by direction</h4><p>Scores hold up much better translating into Kinyarwanda than out of it. KinyCOMET Unbabel is the exception. KinyCOMET Table 3.</p></figcaption>
    <svg viewBox={`0 0 640 ${top + rows.length * rowH + 32}`} role="img" aria-label="Grouped bar chart comparing Pearson correlation for English-to-Kinyarwanda and Kinyarwanda-to-English across six metrics.">
      {[0, 0.2, 0.4, 0.6, 0.8].map(t => <g key={t}>
        <line x1={scale(t)} y1={top - 10} x2={scale(t)} y2={top + rows.length * rowH - 14} stroke={GRID} strokeWidth="1" />
        <text x={scale(t)} y={top + rows.length * rowH + 4} fill={AXIS} fontSize="10" textAnchor="middle" fontFamily="ui-monospace,monospace">{t.toFixed(1)}</text>
      </g>)}
      {rows.map(([name, eng2kin, kin2eng], i) => {
        const y = top + i * rowH
        return <g key={name} className="bar-row">
          <title>{`${name}: eng2kin ${eng2kin.toFixed(2)}, kin2eng ${kin2eng.toFixed(2)}`}</title>
          <text x={184} y={y + 16} fill="#a5a6a1" fontSize="12" textAnchor="end">{name}</text>
          <rect x={x0} y={y} width={Math.max(scale(eng2kin) - x0, 2)} height="13" rx="4" fill={TRAIN} />
          <rect x={x0} y={y + 16} width={Math.max(scale(kin2eng) - x0, 2)} height="13" rx="4" fill={VALID} />
          <text x={scale(eng2kin) + 8} y={y + 10.5} fill="#8b8e83" fontSize="11" fontFamily="ui-monospace,monospace">{eng2kin.toFixed(2)}</text>
          <text x={scale(kin2eng) + 8} y={y + 26.5} fill="#8b8e83" fontSize="11" fontFamily="ui-monospace,monospace">{kin2eng.toFixed(2)}</text>
        </g>
      })}
    </svg>
    <div className="figure-legend">
      <span><i style={{background: TRAIN}} />English → Kinyarwanda</span>
      <span><i style={{background: VALID}} />Kinyarwanda → English</span>
    </div>
  </figure>
}
