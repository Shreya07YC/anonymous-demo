import AbuseDetectionService from "./ollama_service.js"

export default class AbuseLogService {
  static async detect(text: string) {
    try {
      const ollama = new AbuseDetectionService()
      const result = await ollama.check(text)

      return {
        label: result.isAbusive ? 'abusive' : 'normal',
        confidence: result.confidence,
        words: result.abusiveWords,
        language: result.languageCode,
        category: result.category,
      }
    } catch (err) {
      console.error('AbuseLogService error:', err.message)
      return { label: 'error', confidence: 0 }
    }
  }
}
