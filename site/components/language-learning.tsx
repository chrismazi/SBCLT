"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Volume2, RotateCcw, CheckCircle, XCircle, BookOpen } from "lucide-react"

export default function LanguageLearning() {
  const [currentCard, setCurrentCard] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const flashcards = [
    { kinyarwanda: "Muraho", english: "Hello", pronunciation: "moo-rah-ho" },
    { kinyarwanda: "Urakoze", english: "Thank you", pronunciation: "oo-rah-ko-zeh" },
    { kinyarwanda: "Mwaramutse", english: "Good morning", pronunciation: "mwah-rah-moot-seh" },
    { kinyarwanda: "Amakuru", english: "How are you?", pronunciation: "ah-mah-koo-roo" },
    { kinyarwanda: "Ni meza", english: "I'm fine", pronunciation: "nee meh-zah" },
  ]

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % flashcards.length)
    setShowAnswer(false)
  }

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + flashcards.length) % flashcards.length)
    setShowAnswer(false)
  }

  const markAnswer = (correct: boolean) => {
    setScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }))
    setTimeout(nextCard, 1000)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Learn a Language Hub</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Interactive tools to help you learn Kinyarwanda and other African languages
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Flashcards - now full width */}
          <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-amber-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-orange-600" />
                  <span>Interactive Flashcards</span>
                </CardTitle>
                <Badge variant="outline" className="border-orange-300 text-orange-700">
                  {currentCard + 1} / {flashcards.length}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="bg-white rounded-2xl p-12 shadow-lg mb-6 min-h-48 flex flex-col justify-center">
                  {!showAnswer ? (
                    <div>
                      <div className="text-4xl font-bold text-gray-900 mb-4">{flashcards[currentCard].kinyarwanda}</div>
                      <div className="text-lg text-gray-600 mb-4">/{flashcards[currentCard].pronunciation}/</div>
                      <Button onClick={() => setShowAnswer(true)} className="bg-orange-600 hover:bg-orange-700">
                        Show Answer
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <div className="text-3xl font-bold text-orange-600 mb-4">{flashcards[currentCard].english}</div>
                      <div className="text-lg text-gray-600 mb-6">
                        {flashcards[currentCard].kinyarwanda} - /{flashcards[currentCard].pronunciation}/
                      </div>
                      <div className="flex items-center justify-center space-x-4">
                        <Button
                          onClick={() => markAnswer(false)}
                          variant="outline"
                          className="border-red-300 text-red-700 hover:bg-red-50"
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Incorrect
                        </Button>
                        <Button onClick={() => markAnswer(true)} className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Correct
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <Button variant="outline" onClick={prevCard}>
                    Previous
                  </Button>
                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm">
                      <Volume2 className="h-4 w-4 mr-1" />
                      Listen
                    </Button>
                    <Button variant="ghost" size="sm">
                      <RotateCcw className="h-4 w-4 mr-1" />
                      Reset
                    </Button>
                  </div>
                  <Button variant="outline" onClick={nextCard}>
                    Next
                  </Button>
                </div>
              </div>

              {score.total > 0 && (
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">
                    Score: {score.correct}/{score.total} ({Math.round((score.correct / score.total) * 100)}%)
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Progress Tracking */}
        <Card className="mt-8 shadow-lg border-0 bg-gradient-to-r from-orange-600 to-red-600 text-white">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">127</div>
                <div className="text-orange-100">Words Learned</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">23</div>
                <div className="text-orange-100">Lessons Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">7</div>
                <div className="text-orange-100">Day Streak</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">89%</div>
                <div className="text-orange-100">Accuracy Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
