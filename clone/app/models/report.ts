import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Comment from './comment.js'
import User from './user.js'

export default class Report extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare comment_id: number

  @column()
  declare reported_by: number

  @column()
  declare reason: string

  @belongsTo(() => Comment, {
    foreignKey: 'comment_id',
  })
  declare comment: BelongsTo<typeof Comment>

  @belongsTo(() => User, {
    foreignKey: 'reported_by',
  })
  declare reporter: BelongsTo<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
