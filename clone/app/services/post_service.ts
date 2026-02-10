import Post from '#models/post'

export default class PostService {

  static async createPost(data: any) {
    return await Post.create({
      user_id: data.user_id,
      caption: data.caption,
      media_url: data.media_url,
    })
  }

  static async getAllPosts() {
    return await Post.query().preload('user')
  }

  static async getPostById(id: number) {
    return await Post.query()
      .where('id', id)
      .preload('user')
      .firstOrFail()
  }

  static async updatePost(id: number, data: any) {
    const post = await Post.findOrFail(id)

    post.caption = data.caption ?? post.caption
    post.media_url = data.media_url ?? post.media_url

    await post.save()
    return post
  }

  static async deletePost(id: number) {
    const post = await Post.findOrFail(id)
    await post.delete()
    return true
  }
}
