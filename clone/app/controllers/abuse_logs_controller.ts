import type { HttpContext } from '@adonisjs/core/http'
import AbuseLogService from '#services/abuse_log_service'
import AbuseLog from '#models/abuse_log'
import Comment from '#models/comment'

export default class AbuseLogsController {

  async detect({ request, response }: HttpContext) {
    const { comment_id, text, user_id } = request.body()

    if (!text) {
      return response.badRequest({ message: 'Text is required' })
    }

    const result = await AbuseLogService.detect(text)

    const log = await AbuseLog.create({
      user_id,
      comment_id,
      text,
      label: result.label,
      confidence: result.confidence,
    })

    if (result.label === 'abusive' && result.confidence > 0.8) {
      const comment = await Comment.find(comment_id)
      if (comment) {
        comment.is_abusive = true
        await comment.save()
      }
    }

    return {
      message: 'AI detection completed',
      result,
      log,
    }
  }

  async index() {
    return await AbuseLog.query().orderBy('id', 'desc')
  }
}
