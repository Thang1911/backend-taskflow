import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from "typeorm"
import { Task } from "./task.entity"
import { User } from "./user.entity"

@Entity("attachments")
export class Attachment {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column()
  name: string

  @Column()
  url: string

  @Column({ type: "bigint" })
  size: number

  @CreateDateColumn()
  uploadedAt: Date

  @ManyToOne(() => User)
  uploadedBy: User

  @ManyToOne(
    () => Task,
    (task) => task.attachments,
  )
  task: Task
}
