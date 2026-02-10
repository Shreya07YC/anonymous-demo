import axios from 'axios'
 
type AbuseResult = {
  isAbusive: boolean
  abusiveWords: string[]
  category: string
  confidence: number
  languageCode: string
  languageName: string
}
 
export default class AbuseDetectionService {
  private abusiveKeywords = [
    'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'damn', 'hell',
    'idiot', 'stupid', 'dumb', 'moron', 'loser', 'ugly', 'hate',
    'kill', 'die', 'death', 'murder', 'rape', 'abuse', 'violence'
  ]

  private async keywordBasedCheck(text: string): Promise<AbuseResult> {
    const lowerText = text.toLowerCase()
    const foundWords: string[] = []
    
    for (const keyword of this.abusiveKeywords) {
      if (lowerText.includes(keyword)) {
        foundWords.push(keyword)
      }
    }
    
    const isAbusive = foundWords.length > 0
    
    return {
      isAbusive,
      abusiveWords: foundWords,
      category: isAbusive ? 'abusive' : 'neutral',
      confidence: isAbusive ? 0.8 : 0.2,
      languageCode: 'en',
      languageName: 'English',
    }
  }

  public async check(text: string): Promise<AbuseResult> {
    try {
      const prompt = `
You are an AI system for content moderation.
 
Respond ONLY in strict valid JSON.
 
JSON format:
{
  "abusive": true | false,
  "language": "en | hi | mixed | unknown",
  "category": "abusive | threat | neutral",
  "severity": "low | medium | high",
  "words": [],
  "confidence": 0.0
}
 
Rules:
- If abusive is true → words must contain abusive words
- If abusive is false → words must be []
- confidence must be between 0 and 1
 
Text:
"${text}"
`
 
      const response = await axios.post('http://localhost:11434/api/generate', {
        model: 'llama3',
        prompt,
        stream: false,
      }, {
        timeout: 600000, 
      })
 
      const raw = String(response.data.response || '').trim()
 
      const jsonStart = raw.indexOf('{')
      const jsonEnd = raw.lastIndexOf('}')
 
      if (jsonStart === -1 || jsonEnd === -1) {
        throw new Error('Invalid JSON from Ollama')
      }
 
      const parsed = JSON.parse(raw.slice(jsonStart, jsonEnd + 1))
 
      const LANGUAGE_MAP: Record<string, string> = {
        en: 'English',
        hi: 'Hindi',
        mixed: 'Mixed',
        unknown: 'Unknown',
      }
 
      const languageCode = parsed.language || 'unknown'
 
      return {
        isAbusive: Boolean(parsed.abusive),
        abusiveWords: Array.isArray(parsed.words) ? parsed.words : [],
        category: parsed.category || 'neutral',
        confidence:
          typeof parsed.confidence === 'number'
            ? parsed.confidence
            : parsed.severity === 'high'
              ? 0.9
              : parsed.severity === 'medium'
                ? 0.6
                : 0.3,
        languageCode,
        languageName: LANGUAGE_MAP[languageCode] || 'Unknown',
      }
    } catch (error) {
      console.log('Ollama failed, using keyword-based detection:', error.message)
      return await this.keywordBasedCheck(text)
    }
  }
}
 
 