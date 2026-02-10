import type { HttpContext } from '@adonisjs/core/http'
import CommentService from '#services/comment_service'
import { createCommentValidator } from '#validators/comment'
import { updateCommentValidator } from '#validators/comment'
 
export default class CommentsController {
  private commentService = new CommentService()

  async store({ request, response }: HttpContext) {
  try {
    const payload = await request.validateUsing(createCommentValidator)

    const comment = await this.commentService.create({
      userId: payload.user_id,
      postId: payload.post_id,
      commentText: payload.comment_text,
    })

    return response.created({
      message: 'Comment added successfully',
      data: comment,
    })

  } catch (err) {
    return response.forbidden({
      message: err.message,
    })
  }
}

 
  async index({ params, response }: HttpContext) {
    const comments = await this.commentService.findByPost(params.postId)
    return response.ok(comments)
  }
 
  async update({ params, request, response }: HttpContext) {
    const payload = await request.validateUsing(updateCommentValidator)
 
    try {
      const comment = await this.commentService.update(params.id, {
        comment_text: payload.comment_text || '',
      })
      return response.ok({
        message: 'Comment updated successfully',
        data: comment,
      })
    } catch (error) {
      return response.notFound({ message: error.message })
    }
  }
 
  async destroy({ params, response }: HttpContext) {
    try {
      await this.commentService.delete(params.id)
      return response.ok({ message: 'Comment deleted successfully' })
    } catch (error) {
      return response.notFound({ message: error.message })
    }
  }
 
  async all({ response }: HttpContext) {
    const comments = await this.commentService.findAll()
    return response.ok(comments)
  }
}
 
 


// import type { HttpContext } from '@adonisjs/core/http'
// import CommentService from '#services/comment_service'
// import { createCommentValidator, updateCommentValidator } from '#validators/comment'
 
// export default class CommentsController {
//   private commentService = new CommentService()
 
//   async store({ request, response }: HttpContext) {
//     const payload = await request.validateUsing(createCommentValidator)
    
//     try {
//       const comment = await this.commentService.create({
//         userId: payload.user_id,
//         postId: payload.post_id,
//         commentText: payload.comment_text,
//       })
   
//       return response.created({
//         message: 'Comment added successfully',
//         data: comment,
//       })
//     } catch (error) {
//       if (error.message === 'Comment flagged as abusive and blocked') {
//         return response.forbidden({
//           message: 'Your comment contains abusive content and has been blocked',
//           error: error.message,
//         })
//       }
      
//       return response.badRequest({
//         message: 'Failed to create comment',
//         error: error.message,
//       })
//     }
//   }
 
//   async index({ params, response }: HttpContext) {
//     const comments = await this.commentService.findByPost(params.postId)
//     return response.ok(comments)
//   }
 
//   async update({ params, request, response }: HttpContext) {
//     const payload = await request.validateUsing(updateCommentValidator)
 
//     try {
//       const comment = await this.commentService.update(params.id, {
//         comment_text: payload.comment_text || '',
//       })
//       return response.ok({
//         message: 'Comment updated successfully',
//         data: comment,
//       })
//     } catch (error) {
//       return response.notFound({ message: error.message })
//     }
//   }
 
//   async destroy({ params, response }: HttpContext) {
//     try {
//       await this.commentService.delete(params.id)
//       return response.ok({ message: 'Comment deleted successfully' })
//     } catch (error) {
//       return response.notFound({ message: error.message })
//     }
//   }
 
//   async all({ response }: HttpContext) {
//     const comments = await this.commentService.findAll()
//     return response.ok(comments)
//   }
// }