import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import User from './user.js'
import Post from './post.js'
import Report from './report.js'

export default class Comment extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare post_id: number

  @column()  
  declare user_id: number

  @column()
  declare comment_text: string

  @column()
  declare is_abusive: boolean

  @belongsTo(() => User, {
    foreignKey: 'user_id',  
  })
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Post, {
    foreignKey: 'post_id', 
  })
  declare post: BelongsTo<typeof Post>

  @hasMany(() => Report)
  declare reports: HasMany<typeof Report>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}