import { NextResponse } from "next/server"

// Free translation APIs
const TRANSLATION_APIS = [
  {
    name: "SBCLT-Primary",
    version: "v1.2",
    url: "https://api.mymemory.translated.net/get",
    handler: async (text: string, from: string, to: string) => {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`,
      )
      const data = await response.json()

      if (data.responseStatus === 200 && data.responseData) {
        return {
          translatedText: data.responseData.translatedText,
          confidence: data.responseData.match || 0.8,
          source: "SBCLT Model v1.2",
        }
      }
      throw new Error("SBCLT Primary API failed")
    },
  },
  {
    name: "SBCLT-Secondary",
    version: "v1.1",
    url: "https://libretranslate.de/translate",
    handler: async (text: string, from: string, to: string) => {
      const response = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: text,
          source: from,
          target: to,
          format: "text",
        }),
      })

      const data = await response.json()

      if (data.translatedText) {
        return {
          translatedText: data.translatedText,
          confidence: 0.85,
          source: "SBCLT Model v1.1",
        }
      }
      throw new Error("SBCLT Secondary API failed")
    },
  },
  {
    name: "SBCLT-Tertiary",
    version: "v1.0",
    url: "https://lingva.ml/api/v1",
    handler: async (text: string, from: string, to: string) => {
      const response = await fetch(`https://lingva.ml/api/v1/${from}/${to}/${encodeURIComponent(text)}`)
      const data = await response.json()

      if (data.translation) {
        return {
          translatedText: data.translation,
          confidence: 0.8,
          source: "SBCLT Model v1.0",
        }
      }
      throw new Error("SBCLT Tertiary API failed")
    },
  },
]

// Fallback translations for Kinyarwanda (since most free APIs don't support it well)
const KINYARWANDA_TRANSLATIONS: Record<string, string> = {
  hello: "muraho",
  "thank you": "urakoze",
  "good morning": "mwaramutse",
  "good evening": "mwiriwe",
  "how are you": "amakuru",
  "i am fine": "ni meza",
  goodbye: "murabeho",
  please: "nyabuneka",
  "excuse me": "mbabarira",
  yes: "yego",
  no: "oya",
  water: "amazi",
  food: "ibiryo",
  house: "inzu",
  family: "umuryango",
  friend: "inshuti",
  love: "urukundo",
  peace: "amahoro",
  welcome: "murakaza neza",
  "i love rwanda": "ndakunda u rwanda",
  "hello, how are you?": "muraho, amakuru?",
  "thank you very much": "urakoze cyane",
  "good morning": "mwaramutse",
  "welcome to our country": "murakaza neza mu gihugu cyacu",
}

async function translateWithSpecificModel(text: string, from: string, to: string, modelVersion: string) {
  console.log(`Attempting translation with model: ${modelVersion}`)

  // Handle Specialized model first
  if (modelVersion === "specialized") {
    console.log("Using SBCLT Specialized model")

    // For Kinyarwanda translations, use the specialized dictionary
    if ((from === "en" && to === "rw") || (from === "rw" && to === "en")) {
      const lowerText = text.toLowerCase().trim()

      if (from === "en" && to === "rw") {
        const translation = KINYARWANDA_TRANSLATIONS[lowerText]
        if (translation) {
          return {
            translatedText: translation,
            confidence: 0.95,
            source: "SBCLT Model (Specialized)",
          }
        }
      }

      if (from === "rw" && to === "en") {
        const reverseTranslation = Object.entries(KINYARWANDA_TRANSLATIONS).find(
          ([_, kinyarwanda]) => kinyarwanda.toLowerCase() === lowerText,
        )

        if (reverseTranslation) {
          return {
            translatedText: reverseTranslation[0],
            confidence: 0.95,
            source: "SBCLT Model (Specialized)",
          }
        }
      }
    }

    // If specialized model doesn't have the translation, return error for this specific model
    throw new Error("SBCLT Specialized model: Translation not found in specialized dictionary")
  }

  // Find and use the specific API based on model version
  let targetApi = null
  if (modelVersion === "v1.2") {
    targetApi = TRANSLATION_APIS[0] // Primary - MyMemory
    console.log("Using SBCLT v1.2 (MyMemory backend)")
  } else if (modelVersion === "v1.1") {
    targetApi = TRANSLATION_APIS[1] // Secondary - LibreTranslate
    console.log("Using SBCLT v1.1 (LibreTranslate backend)")
  } else if (modelVersion === "v1.0") {
    targetApi = TRANSLATION_APIS[2] // Tertiary - Lingva
    console.log("Using SBCLT v1.0 (Lingva backend)")
  }

  // Try the specific selected model ONLY
  if (targetApi) {
    try {
      const result = await targetApi.handler(text, from, to)
      console.log(`Successfully translated with ${targetApi.version}`)
      return result
    } catch (error) {
      console.log(`Selected model ${targetApi.version} failed:`, error)
      throw new Error(`Selected model ${modelVersion} failed: ${error}`)
    }
  }

  throw new Error(`Unknown model version: ${modelVersion}`)
}

async function fallbackTranslation(text: string, from: string, to: string, failedModel: string) {
  console.log(`Attempting fallback translation after ${failedModel} failed`)

  // Try other models as fallback
  for (const api of TRANSLATION_APIS) {
    // Skip the model that already failed
    if (failedModel.includes(api.version)) continue

    try {
      const result = await api.handler(text, from, to)
      console.log(`Fallback successful with ${api.version}`)
      return {
        ...result,
        source: `${result.source} (Fallback)`,
      }
    } catch (error) {
      console.log(`Fallback ${api.version} failed:`, error)
      continue
    }
  }

  // If all APIs fail, return a final fallback
  return {
    translatedText: `[Translation unavailable for "${text}"]`,
    confidence: 0.1,
    source: "System Fallback",
  }
}

export async function POST(request: Request) {
  try {
    const { text, from, to, modelVersion = "v1.2" } = await request.json()

    if (!text || !from || !to) {
      return NextResponse.json({ error: "Missing required parameters: text, from, to" }, { status: 400 })
    }

    console.log(`Translation request: "${text}" from ${from} to ${to} using model ${modelVersion}`)

    try {
      // Try the selected model first
      const result = await translateWithSpecificModel(text, from, to, modelVersion)

      return NextResponse.json({
        translatedText: result.translatedText,
        confidence: Math.round(result.confidence * 100),
        source: result.source,
        originalText: text,
        fromLanguage: from,
        toLanguage: to,
        modelVersion: modelVersion,
        usedFallback: false,
      })
    } catch (primaryError) {
      console.log(`Primary model ${modelVersion} failed, trying fallback:`, primaryError)

      // If the selected model fails, try fallback
      const fallbackResult = await fallbackTranslation(text, from, to, modelVersion)

      return NextResponse.json({
        translatedText: fallbackResult.translatedText,
        confidence: Math.round(fallbackResult.confidence * 100),
        source: fallbackResult.source,
        originalText: text,
        fromLanguage: from,
        toLanguage: to,
        modelVersion: modelVersion,
        usedFallback: true,
        primaryError: primaryError.message,
      })
    }
  } catch (error) {
    console.error("Translation API error:", error)
    return NextResponse.json({ error: "Translation service temporarily unavailable" }, { status: 500 })
  }
}
