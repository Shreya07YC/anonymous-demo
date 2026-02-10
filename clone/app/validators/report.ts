import vine from '@vinejs/vine'

export const createReportValidator = vine.compile(
  vine.object({
    comment_id: vine.number().positive(),
    reported_by: vine.number().positive(),
    reason: vine.string().minLength(3).maxLength(255),
  })
)
