"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, FileText, BarChart3, Target, Zap } from "lucide-react"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

type ModelIntelligenceProps = {}

export default function ModelIntelligence() {
  // Real data from your research
  const modelComparison = [
    {
      model: "Dense Transformer",
      score: 18.3,
      category: "Baseline",
      color: "#6b7280",
      improvement: 0,
    },
    {
      model: "mBERT",
      score: 22.7,
      category: "Pre-trained",
      color: "#f97316",
      improvement: 24.0,
    },
    {
      model: "Char-Level Transformer",
      score: 20.1,
      category: "Character-based",
      color: "#8b5cf6",
      improvement: 9.8,
    },
    {
      model: "SBCLT",
      score: 25.4,
      category: "Our Model",
      color: "#0ea5e9",
      improvement: 38.8,
    },
  ]

  const ablationStudy = [
    {
      configuration: "Full SBCLT",
      score: 25.4,
      change: 0,
      description: "Complete architecture with all components",
    },
    {
      configuration: "No CharEncoder",
      score: 23.2,
      change: -2.2,
      description: "Without character-level encoding",
    },
    {
      configuration: "No Sparse Attention",
      score: 22.0,
      change: -3.4,
      description: "Without sparse attention mechanism",
    },
    {
      configuration: "No PMI Bias",
      score: 21.8,
      change: -3.6,
      description: "Without pointwise mutual information bias",
    },
    {
      configuration: "No Alignment",
      score: 24.1,
      change: -1.3,
      description: "Without cross-lingual alignment",
    },
  ]

  const statisticalSignificance = [
    {
      comparison: "SBCLT vs Dense Transformer",
      deltaBLEU: 7.1,
      confidenceInterval: "[+6.4, +7.8]",
      pValue: "< 0.001",
      significant: true,
    },
    {
      comparison: "SBCLT vs mBERT",
      deltaBLEU: 2.7,
      confidenceInterval: "[+1.8, +3.5]",
      pValue: "< 0.043",
      significant: true,
    },
    {
      comparison: "SBCLT vs Char-Level",
      deltaBLEU: 5.3,
      confidenceInterval: "[+4.6, +6.0]",
      pValue: "< 0.001",
      significant: true,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-amber-50 pattern-dots">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Model Intelligence Panel</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive performance analysis and research validation of our SBCLT architecture
          </p>
        </div>

        {/* Main Performance Comparison */}
        <Card className="mb-8 shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <BarChart3 className="h-6 w-6 text-orange-600 mr-3" />
                  BLEU Score Comparison Across Models
                </CardTitle>
                <p className="text-sm text-gray-600 mt-2">
                  Comprehensive evaluation on English-Kinyarwanda translation task
                </p>
              </div>
              <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-lg px-4 py-2">SBCLT: 25.4 BLEU</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-96 bg-gradient-to-br from-blue-50/30 to-orange-50/30 rounded-lg p-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modelComparison} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                  <defs>
                    {modelComparison.map((model, index) => (
                      <linearGradient key={index} id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={model.color} stopOpacity={0.9} />
                        <stop offset="100%" stopColor={model.color} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.7} />
                  <XAxis
                    dataKey="model"
                    tick={{ fontSize: 11, fill: "#374151" }}
                    axisLine={{ stroke: "#d1d5db" }}
                    tickLine={{ stroke: "#d1d5db" }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#374151" }}
                    axisLine={{ stroke: "#d1d5db" }}
                    tickLine={{ stroke: "#d1d5db" }}
                    label={{
                      value: "BLEU Score",
                      angle: -90,
                      position: "insideLeft",
                      style: { textAnchor: "middle", fill: "#374151", fontSize: "14px" },
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                      padding: "16px",
                    }}
                    formatter={(value, name, props) => [
                      <div key="tooltip" className="space-y-2">
                        <div className="font-bold text-lg" style={{ color: props.payload.color }}>
                          {value} BLEU
                        </div>
                        <div className="text-sm text-gray-600">Category: {props.payload.category}</div>
                        {props.payload.improvement > 0 && (
                          <div className="text-sm text-green-600 font-medium">
                            +{props.payload.improvement.toFixed(1)}% vs Baseline
                          </div>
                        )}
                      </div>,
                      "",
                    ]}
                    labelFormatter={(label) => `Model: ${label}`}
                  />
                  {modelComparison.map((model, index) => (
                    <Bar
                      key={index}
                      dataKey="score"
                      fill={`url(#gradient-${index})`}
                      radius={[6, 6, 0, 0]}
                      stroke={model.color}
                      strokeWidth={2}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Performance Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              {modelComparison.map((model, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${
                    model.model === "SBCLT" ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="text-center">
                    <div
                      className="text-2xl font-bold mb-1"
                      style={{ color: model.model === "SBCLT" ? "#0ea5e9" : model.color }}
                    >
                      {model.score}
                    </div>
                    <div className="text-xs font-medium text-gray-700 mb-2">{model.model}</div>
                    <Badge
                      variant={model.model === "SBCLT" ? "default" : "secondary"}
                      className={model.model === "SBCLT" ? "bg-blue-600" : ""}
                    >
                      {model.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Statistical Significance Analysis */}
          <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-green-600" />
                <span>Statistical Significance Analysis</span>
              </CardTitle>
              <p className="text-sm text-gray-600">Paired resampling with 1,000 samples (95% confidence level)</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {statisticalSignificance.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border border-green-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 text-sm">{stat.comparison}</h4>
                    <Badge className="bg-green-600 text-white">✓ Significant</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Δ BLEU:</span>
                      <div className="font-bold text-green-600">+{stat.deltaBLEU}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">95% CI:</span>
                      <div className="font-mono text-xs">{stat.confidenceInterval}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">p-value:</span>
                      <div className="font-mono text-xs">{stat.pValue}</div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 font-medium">
                  All improvements are statistically significant at the 95% confidence level.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Ablation Study */}
          <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-purple-600" />
                <span>Ablation Study</span>
              </CardTitle>
              <p className="text-sm text-gray-600">Impact of SBCLT components on performance</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {ablationStudy.map((config, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${
                    config.configuration === "Full SBCLT" ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 text-sm">{config.configuration}</h4>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-lg">{config.score}</span>
                      {config.change !== 0 && (
                        <Badge variant="outline" className="text-red-600 border-red-300">
                          {config.change}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{config.description}</p>
                  {config.configuration === "Full SBCLT" && (
                    <div className="mt-2">
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full w-full"></div>
                      </div>
                    </div>
                  )}
                  {config.change !== 0 && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-red-400 h-2 rounded-full"
                          style={{ width: `${(config.score / 25.4) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Research Links */}
        <Card className="mt-8 shadow-lg border-0 bg-gradient-to-r from-orange-600 to-red-600 text-white">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Explore the Research</h3>
              <p className="text-orange-100">Dive deeper into the technical details and methodology behind SBCLT</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="bg-white text-orange-600 hover:bg-orange-50">
                <Github className="h-4 w-4 mr-2" />
                View Source Code
              </Button>
              <Button className="bg-white text-orange-600 hover:bg-orange-50">
                <FileText className="h-4 w-4 mr-2" />
                Read Full Paper
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
