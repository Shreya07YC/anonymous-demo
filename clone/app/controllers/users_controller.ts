import type { HttpContext } from '@adonisjs/core/http'
import { createUserValidator, loginValidator } from '#validators/user'
import UserService from '#services/user_service'
import User from '#models/user'
import Hash from '@adonisjs/core/services/hash'

export default class UsersController {
  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createUserValidator)
    const user = await UserService.createUser(payload)

    return response.created({
      message: 'User created successfully',
      user,
    })
  }

  async login({ request, response }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)

    const user = await User.query().where('email', email).first()
    if (!user) return response.unauthorized({ message: 'Invalid credentials' })

    const isValid = await Hash.verify(user.password, password)
    if (!isValid) return response.unauthorized({ message: 'Invalid credentials' })

    return { message: 'Login success', user }
  }

  async index() {
    return await User.all()
  }
}
