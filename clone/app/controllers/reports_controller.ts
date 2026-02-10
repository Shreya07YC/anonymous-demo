import type { HttpContext } from '@adonisjs/core/http'
import { createReportValidator } from '#validators/report'
import ReportService from '#services/report_service'

export default class ReportsController {

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createReportValidator)

    const report = await ReportService.createReport(payload)

    return response.created({
      message: 'Comment reported successfully',
      report,
    })
  }

  async index() {
    return await ReportService.getAllReports()
  }
}
