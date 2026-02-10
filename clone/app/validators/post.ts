import vine from '@vinejs/vine'

export const createPostValidator = vine.compile(
  vine.object({
    user_id: vine.number().positive(),
    caption: vine.string().minLength(1).maxLength(2200),
    media_url: vine.string().url(),
  })
)
export const updatePostValidator = vine.compile(
  vine.object({
    caption: vine.string().minLength(1).maxLength(2200).optional(),
    media_url: vine.string().url().optional(),
  })
)
export const deletePostValidator = vine.compile(
  vine.object({
    post_id: vine.number().positive(),
  })
)
