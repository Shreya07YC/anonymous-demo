import User from '#models/user'
import Hash from '@adonisjs/core/services/hash'

export default class UserService {
  public static async createUser(data: any) {
    const hashedPassword = await Hash.make(data.password)

    const user = await User.create({
      username: data.username,
      email: data.email,
      password: hashedPassword,
      strikeCount: 0,
      isBanned: false,
    })

    return user
  }

  public static async addStrike(userId: number) {
    const user = await User.findOrFail(userId)
    user.strikeCount += 1

    if (user.strikeCount >= 5) {
      user.isBanned = true
    }

    await user.save()
    return user
  }

  public static async checkBan(userId: number) {
    const user = await User.findOrFail(userId)
    return user.isBanned
  }
}
