"use client"
import { useState, useEffect, useRef, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'

const LS_KEY = 'toolhub:keyword-density:v1'

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'were',
  'will', 'with', 'the', 'this', 'but', 'they', 'have', 'had', 'what', 'when',
  'where', 'who', 'which', 'why', 'how', 'all', 'each', 'every', 'both', 'few',
  'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own',
  'same', 'so', 'than', 'too', 'very', 'can', 'just', 'should', 'now', 'i',
  'you', 'your', 'we', 'our', 'their', 'my', 'me', 'him', 'her', 'them', 'us'
])

export function KeywordDensity() {
  const [content, setContent] = useState('Coffee is one of the most popular beverages worldwide. Many people enjoy coffee in the morning to start their day. Coffee shops are found on almost every corner in major cities. The aroma of fresh coffee beans can be irresistible. Whether you prefer espresso, latte, or plain black coffee, there is a coffee drink for everyone.')
  const [targetKeyword, setTargetKeyword] = useState('coffee')
  const [includeStopWords, setIncludeStopWords] = useState(false)
  const saveTimer = useRef<number | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setContent(data.content ?? content)
        setTargetKeyword(data.targetKeyword ?? targetKeyword)
        setIncludeStopWords(data.includeStopWords ?? includeStopWords)
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ content, targetKeyword, includeStopWords }))
      } catch {}
    }, 300)
    return () => { if (saveTimer.current) window.clearTimeout(saveTimer.current) }
  }, [content, targetKeyword, includeStopWords])

  const analysis = useMemo(() => {
    const words = content.toLowerCase().match(/\b[a-z]+\b/gi) || []
    const filteredWords = includeStopWords ? words : words.filter(w => !STOP_WORDS.has(w.toLowerCase()))
    const totalWords = filteredWords.length

    const wordFreq: Record<string, number> = {}
    filteredWords.forEach(word => {
      const w = word.toLowerCase()
      wordFreq[w] = (wordFreq[w] || 0) + 1
    })

    const sortedWords = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)

    const targetLower = targetKeyword.toLowerCase().trim()
    const targetCount = targetLower ? (wordFreq[targetLower] || 0) : 0
    const targetDensity = totalWords > 0 && targetLower ? ((targetCount / totalWords) * 100).toFixed(2) : '0'

    const twoWordPhrases: Record<string, number> = {}
    for (let i = 0; i < filteredWords.length - 1; i++) {
      const phrase = `${filteredWords[i].toLowerCase()} ${filteredWords[i + 1].toLowerCase()}`
      twoWordPhrases[phrase] = (twoWordPhrases[phrase] || 0) + 1
    }
    const topTwoWordPhrases = Object.entries(twoWordPhrases)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)

    return {
      totalWords,
      uniqueWords: Object.keys(wordFreq).length,
      sortedWords,
      targetCount,
      targetDensity,
      topTwoWordPhrases
    }
  }, [content, includeStopWords, targetKeyword])

  const onClear = () => {
    setContent('')
    setTargetKeyword('')
  }

  const densityStatus = () => {
    const density = parseFloat(analysis.targetDensity)
    if (density === 0) return { color: 'text-gray-500 dark:text-gray-400', text: 'Enter a keyword to check density' }
    if (density < 1) return { color: 'text-yellow-600', text: 'Low density - consider using keyword more' }
    if (density <= 3) return { color: 'text-green-600', text: 'Optimal density range (1-3%)' }
    return { color: 'text-red-600', text: 'High density - may appear as keyword stuffing' }
  }

  const status = densityStatus()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Button variant="outline" onClick={onClear}>Clear</Button>
        <label className="flex items-center gap-2 ml-auto">
          <Checkbox
            checked={includeStopWords}
            onCheckedChange={(checked) => setIncludeStopWords(!!checked)}
          />
          Include stop words
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Content</label>
            <Textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Paste your content here..."
              className="mt-1 min-h-[200px]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Target Keyword</label>
            <Input
              value={targetKeyword}
              onChange={e => setTargetKeyword(e.target.value)}
              placeholder="Enter keyword to track..."
              className="mt-1"
            />
          </div>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{analysis.totalWords}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Words</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{analysis.uniqueWords}</p>
                  <p className="text-sm text-gray-500">Unique Words</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {targetKeyword && (
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-medium mb-2">Keyword: "{targetKeyword}"</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold">{analysis.targetCount}</p>
                    <p className="text-sm text-gray-500">Occurrences</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{analysis.targetDensity}%</p>
                    <p className="text-sm text-gray-500">Density</p>
                  </div>
                </div>
                <p className={`text-sm mt-2 ${status.color}`}>{status.text}</p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Top Words</h3>
              <div className="space-y-1 max-h-[150px] overflow-auto">
                {analysis.sortedWords.map(([word, count]) => (
                  <div key={word} className="flex justify-between text-sm">
                    <span className="font-mono">{word}</span>
                    <span className="text-gray-500 dark:text-gray-400">{count} ({((count / analysis.totalWords) * 100).toFixed(1)}%)</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">Top 2-Word Phrases</h3>
              <div className="space-y-1 max-h-[100px] overflow-auto">
                {analysis.topTwoWordPhrases.map(([phrase, count]) => (
                  <div key={phrase} className="flex justify-between text-sm">
                    <span className="font-mono">{phrase}</span>
                    <span className="text-gray-500 dark:text-gray-400">{count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
