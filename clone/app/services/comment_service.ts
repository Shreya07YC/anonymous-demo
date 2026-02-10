import Comment from '../models/comment.js'
import AbuseLog from '#models/abuse_log'
import AbuseDetectionService from './ollama_service.js'
import User from '#models/user';

export default class CommentService {
  private abuseService = new AbuseDetectionService()
  
public async create(payload: { postId: number; userId: number; commentText: string }) {

  const user = await User.find(payload.userId)
  if (!user) throw new Error('User not found')

  if (user.isBanned) {
    throw new Error('User is banned from commenting')
  }

  const comment = await Comment.create({
    user_id: payload.userId,
    post_id: payload.postId,
    comment_text: payload.commentText,
    is_abusive: false,
  })

  try {
    const result = await this.abuseService.check(payload.commentText)

    if (result.isAbusive) {
      comment.is_abusive = true
      await comment.save()

      await AbuseLog.create({
        comment_id: comment.id,
        user_id: payload.userId,
        text: result.abusiveWords.join(', '),
        label: result.category,
        confidence: result.confidence,
      })

      user.strikeCount += 1

      if (user.strikeCount >= 3) {
        user.isBanned = true
      }

      await user.save()
    }

  } catch (err) {
    console.error('Abuse detection failed:', err.message)
  }

  return comment
}
  public async findByPost(postId: number) {
    return await Comment.query()
      .where('post_id', postId)
      .preload('user')
      .orderBy('created_at', 'asc')
  }
 
  public async update(id: number, payload: { comment_text: string }) {
    const comment = await Comment.find(id)
    if (!comment) {
      throw new Error('Comment not found')
    }
 
    comment.merge(payload)
    await comment.save()
    await comment.refresh()
 
    return comment
  }
 
  public async delete(id: number) {
    const comment = await Comment.find(id)
    if (!comment) {
      throw new Error('Comment not found')
    }
 
    await comment.delete()
    return comment
  }
 
  public async findAll() {
    return await Comment.query().preload('user').preload('post').orderBy('created_at', 'desc')
  }
}

// import Comment from '../models/comment.js'
// import AbuseLog from '#models/abuse_log'
// import AbuseDetectionService from './ollama_service.js'

// export default class CommentService {
//   private abuseService = new AbuseDetectionService()
  
//   public async create(payload: { postId: number; userId: number; commentText: string }) {
//     const result = await this.abuseService.check(payload.commentText)
    
//     if (result.isAbusive) {
//       await AbuseLog.create({
//         user_id: payload.userId,
//         comment_id: null,  
//         text: payload.commentText,
//         label: result.category,
//         confidence: result.confidence,
//       })
      
//       throw new Error('Comment flagged as abusive and blocked')
//     }
    
//     const comment = await Comment.create({
//       user_id: payload.userId,
//       post_id: payload.postId,
//       comment_text: payload.commentText,
//       is_abusive: false,
//     })
 
//     return comment
//   }
 
//   public async findByPost(postId: number) {
//     return await Comment.query()
//       .where('post_id', postId)
//       .where('is_abusive', false)
//       .preload('user')
//       .orderBy('created_at', 'asc')
//   }
 
//   public async update(id: number, payload: { comment_text: string }) {
//     const comment = await Comment.find(id)
//     if (!comment) {
//       throw new Error('Comment not found')
//     }
 
//     comment.merge(payload)
//     await comment.save()
//     await comment.refresh()
 
//     return comment
//   }
 
//   public async delete(id: number) {
//     const comment = await Comment.find(id)
//     if (!comment) {
//       throw new Error('Comment not found')
//     }
 
//     await comment.delete()
//     return comment
//   }
 
//   public async findAll() {
//     return await Comment.query()
//       .preload('user')
//       .preload('post')
//       .orderBy('created_at', 'desc')
//   }
// }