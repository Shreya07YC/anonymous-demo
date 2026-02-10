import Report from '#models/report'
import Comment from '#models/comment'
import User from '#models/user'

class ReportService {
  static async createReport(data: any) {
    const report = await Report.create(data)

    const comment = await Comment.find(data.comment_id)
    if (comment) {
      const user = await User.find(comment.user_id)
      if (user) {
        user.strikeCount += 1

        if (user.strikeCount >= 3) {
          user.isBanned = true
        }

        await user.save()
      }
    }

    return report
  }

  static async getAllReports() {
    return await Report.query()
      .preload('comment')
      .preload('reporter')
      .orderBy('id', 'desc')
  }

  static async countReports(commentId: number) {
    const result = await Report.query()
      .where('comment_id', commentId)
      .count('* as total')

    return Number(result[0].$extras.total)
  }
}

export default ReportService
