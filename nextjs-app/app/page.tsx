'use client'

import { useState } from 'react'

interface Flashcard {
  front: string
  back: string
}

interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation: string
}

export default function LearnAI() {
  const [activeTab, setActiveTab] = useState('flashcards')
  const [loading, setLoading] = useState(false)
  
  // Flashcard states
  const [notes, setNotes] = useState('')
  const [flashcards, setFlashcards] = useState<Flashcard[]>([])
  const [currentCard, setCurrentCard] = useState(0)
  const [flipped, setFlipped] = useState(false)
  
  // Quiz states
  const [quizText, setQuizText] = useState('')
  const [quiz, setQuiz] = useState<QuizQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  
  // Study Buddy states
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [chatHistory, setChatHistory] = useState<{question: string, answer: string}[]>([])

  // ---------------- API FUNCTIONS ----------------
  const generateFlashcards = async () => {
    if (!notes.trim()) return
    setLoading(true)
    try {
      const response = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes })
      })
      const data = await response.json()
      if (data.flashcards) {
        setFlashcards(data.flashcards)
        setCurrentCard(0)
        setFlipped(false)
      }
    } catch (error) {
      console.error('Error generating flashcards:', error)
    }
    setLoading(false)
  }

  const generateQuiz = async () => {
    if (!quizText.trim()) return
    setLoading(true)
    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: quizText })
      })
      const data = await response.json()
      if (data.quiz) {
        setQuiz(data.quiz)
        setCurrentQuestion(0)
        setSelectedAnswer(null)
        setShowResults(false)
        setScore(0)
      }
    } catch (error) {
      console.error('Error generating quiz:', error)
    }
    setLoading(false)
  }

  const askStudyBuddy = async () => {
    if (!question.trim()) return
    setLoading(true)
    try {
      const response = await fetch('/api/study-buddy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })
      const data = await response.json()
      if (data.answer) {
        const newChat = { question, answer: data.answer }
        setChatHistory(prev => [...prev, newChat])
        setAnswer(data.answer)
        setQuestion('')
      }
    } catch (error) {
      console.error('Error asking study buddy:', error)
    }
    setLoading(false)
  }

  // ---------------- HELPERS ----------------
  const nextCard = () => {
    if (currentCard < flashcards.length - 1) {
      setCurrentCard(currentCard + 1)
      setFlipped(false)
    }
  }

  const prevCard = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1)
      setFlipped(false)
    }
  }

  const selectAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    if (answerIndex === quiz[currentQuestion].correct) {
      setScore(score + 1)
    }
    setTimeout(() => {
      if (currentQuestion < quiz.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
      } else {
        setShowResults(true)
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600">
      <div className="container mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg animate-bounce">
            🌟 LearnAI
          </h1>
          <p className="text-white/90 text-lg mt-2 tracking-wide">
            AI-Powered Learning Wonderland ✨
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-3 flex space-x-3 shadow-xl">
            {[
              { id: 'flashcards', label: '🃏 Flashcards', desc: 'Memorize Faster' },
              { id: 'quiz', label: '📝 Quiz', desc: 'Test Yourself' },
              { id: 'study-buddy', label: '🤖 Study Buddy', desc: 'Ask Anything' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-xl transition-all transform hover:scale-105 font-semibold ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white shadow-2xl'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <div className="text-md">{tab.label}</div>
                <div className="text-xs opacity-80">{tab.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {/* FLASHCARDS */}
          {activeTab === 'flashcards' && (
            <div className="bg-gradient-to-br from-teal-400/30 via-cyan-500/30 to-blue-600/30 rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-white mb-6">🃏 Flashcard Maker</h2>
              
              {flashcards.length === 0 ? (
                <div>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Paste your study notes here..."
                    className="w-full h-40 p-4 rounded-lg border-0 bg-white/20 text-white placeholder-white/70 focus:ring-4 focus:ring-cyan-300 transition"
                  />
                  <button
                    onClick={generateFlashcards}
                    disabled={loading || !notes.trim()}
                    className="mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105 disabled:opacity-50"
                  >
                    {loading ? '✨ Generating...' : 'Generate Flashcards'}
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <div className="mb-4 text-white">
                    Card {currentCard + 1} of {flashcards.length}
                  </div>
                  
                  {/* Flashcard Flip */}
                  <div
                    className={`relative w-full h-48 perspective mx-auto mb-6 cursor-pointer`}
                    onClick={() => setFlipped(!flipped)}
                  >
                    <div
                      className={`absolute inset-0 transition-transform duration-700 transform-style-preserve-3d rounded-2xl shadow-lg ${
                        flipped ? 'rotate-y-180' : ''
                      }`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white text-lg font-bold rounded-2xl backface-hidden p-6">
                        {flashcards[currentCard]?.front}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-500 to-teal-500 text-white text-lg rounded-2xl p-6 rotate-y-180 backface-hidden">
                        {flashcards[currentCard]?.back}
                      </div>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex justify-between">
                    <button
                      onClick={prevCard}
                      disabled={currentCard === 0}
                      className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 disabled:opacity-50"
                    >
                      ⬅ Previous
                    </button>
                    <button
                      onClick={() => setFlashcards([])}
                      className="px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg hover:scale-105 transition"
                    >
                      🔄 New Flashcards
                    </button>
                    <button
                      onClick={nextCard}
                      disabled={currentCard === flashcards.length - 1}
                      className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 disabled:opacity-50"
                    >
                      Next ➡
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* QUIZ */}
          {activeTab === 'quiz' && (
            <div className="bg-gradient-to-br from-amber-400/30 via-pink-500/30 to-red-600/30 rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-white mb-6">📝 Quiz Maker</h2>
              
              {quiz.length === 0 && !showResults ? (
                <div>
                  <textarea
                    value={quizText}
                    onChange={(e) => setQuizText(e.target.value)}
                    placeholder="Paste text and I'll quiz you..."
                    className="w-full h-40 p-4 rounded-lg border-0 bg-white/20 text-white placeholder-white/70 focus:ring-4 focus:ring-pink-300 transition"
                  />
                  <button
                    onClick={generateQuiz}
                    disabled={loading || !quizText.trim()}
                    className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105 disabled:opacity-50"
                  >
                    {loading ? '⚡ Creating Quiz...' : 'Create Quiz'}
                  </button>
                </div>
              ) : showResults ? (
                <div className="text-center">
                  <h3 className="text-4xl font-extrabold text-white mb-4">🎉 Quiz Complete!</h3>
                  <p className="text-xl text-white mb-6">
                    You scored {score} / {quiz.length} ({Math.round((score / quiz.length) * 100)}%)
                  </p>
                  <button
                    onClick={() => {
                      setQuiz([])
                      setShowResults(false)
                      setScore(0)
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:scale-105 transition"
                  >
                    🔄 Take Another Quiz
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-4 text-white">
                    Question {currentQuestion + 1} of {quiz.length}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {quiz[currentQuestion]?.question}
                  </h3>
                  
                  <div className="space-y-3">
                    {quiz[currentQuestion]?.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => selectAnswer(index)}
                        disabled={selectedAnswer !== null}
                        className={`w-full p-4 text-left rounded-xl transition-all transform hover:scale-105 ${
                          selectedAnswer === null
                            ? 'bg-white/20 text-white hover:bg-white/30'
                            : selectedAnswer === index
                            ? index === quiz[currentQuestion].correct
                              ? 'bg-green-500 text-white'
                              : 'bg-red-500 text-white'
                            : index === quiz[currentQuestion].correct
                            ? 'bg-green-500 text-white'
                            : 'bg-white/10 text-white/50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  
                  {selectedAnswer !== null && (
                    <div className="mt-4 p-4 bg-white/20 rounded-xl">
                      <p className="text-white font-semibold">💡 Explanation:</p>
                      <p className="text-white/90">{quiz[currentQuestion]?.explanation}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STUDY BUDDY */}
          {activeTab === 'study-buddy' && (
            <div className="bg-gradient-to-br from-indigo-400/30 via-purple-500/30 to-pink-600/30 rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-white mb-6">🤖 Ask-Me Study Buddy</h2>
              
              <div className="mb-6 flex space-x-3">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 p-4 rounded-xl border-0 bg-white/20 text-white placeholder-white/60 focus:ring-4 focus:ring-indigo-300 transition"
                  onKeyDown={(e) => e.key === 'Enter' && askStudyBuddy()}
                />
                <button
                  onClick={askStudyBuddy}
                  disabled={loading || !question.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-pink-600 hover:to-purple-500 text-white rounded-xl font-semibold shadow-lg transition-all transform hover:scale-105 disabled:opacity-50"
                >
                  {loading ? '🤔 Thinking...' : 'Ask'}
                </button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {chatHistory.map((chat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="bg-blue-500/30 p-4 rounded-xl">
                      <p className="text-white font-semibold">You:</p>
                      <p className="text-white/90">{chat.question}</p>
                    </div>
                    <div className="bg-green-500/30 p-4 rounded-xl">
                      <p className="text-white font-semibold">Study Buddy:</p>
                      <p className="text-white/90">{chat.answer}</p>
                    </div>
                  </div>
                ))}
                
                {chatHistory.length === 0 && (
                  <div className="text-center text-white/70 py-8 italic">
                    Ask me anything ✨ I’ll explain it in simple words!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Extra CSS for Flashcard Flip */}
      <style jsx>{`
        .perspective { perspective: 1000px; }
        .transform-style-preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  )
}
