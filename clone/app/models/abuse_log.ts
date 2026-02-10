import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class AbuseLog extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare user_id:number

  @column()
  declare comment_id:number | null

  @column() 
  declare text:string

  @column()
  declare label:string

  @column()
  declare confidence: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}