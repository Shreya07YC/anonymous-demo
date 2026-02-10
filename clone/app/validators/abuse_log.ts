import vine from '@vinejs/vine'

export const abuseLogValidator = vine.compile(
  vine.object({
    comment_id: vine.number().positive(),
    user_id: vine.number().positive(),
    text: vine.string().minLength(1).maxLength(1000),
    label: vine.string().minLength(1).maxLength(100),
    confidence: vine.number().min(0).max(1),
  })
)
