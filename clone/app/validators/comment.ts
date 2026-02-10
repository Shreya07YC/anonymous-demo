import vine from '@vinejs/vine'

export const createCommentValidator = vine.compile(
  vine.object({
    user_id: vine.number().positive(),
    post_id: vine.number().positive(),
    comment_text: vine.string().minLength(1).maxLength(1000),
  })
)

export const updateCommentValidator = vine.compile(
  vine.object({
    comment_text: vine.string().minLength(1).maxLength(1000).optional(),
  })
)

export const deleteCommentValidator = vine.compile(
  vine.object({
    comment_id: vine.number().positive(),
  })
)
