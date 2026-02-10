import type { HttpContext } from '@adonisjs/core/http'
import { createPostValidator , updatePostValidator } from '#validators/post'
import PostService from '#services/post_service'

export default class PostsController {

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createPostValidator)

    const post = await PostService.createPost(payload)

    return response.created({
      message: 'Post created successfully',
      post,
    })
  }

  async index() {
    return await PostService.getAllPosts()
  }

  async show({ params }: HttpContext) {
    return await PostService.getPostById(params.id)
  }

  async update({ params, request }: HttpContext) {
    const payload = await request.validateUsing(updatePostValidator)

    return await PostService.updatePost(params.id, payload)
  }

  async destroy({ params, response }: HttpContext) {
    await PostService.deletePost(params.id)

    return response.ok({ message: 'Post deleted successfully' })
  }
}
