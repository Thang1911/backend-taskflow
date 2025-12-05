import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from "typeorm"
import { Task } from "./task.entity"
import { User } from "./user.entity"

@Entity("comments")
export class Comment {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: "text" })
  text: string

  @CreateDateColumn()
  timestamp: Date

  @ManyToOne(
    () => Task,
    (task) => task.comments,
  )
  task: Task

  @ManyToOne(
    () => User,
    (user) => user.comments,
  )
  author: User
}
