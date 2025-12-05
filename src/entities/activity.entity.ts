import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from "typeorm"
import { Task } from "./task.entity"
import { User } from "./user.entity"

@Entity("activities")
export class Activity {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: "enum", enum: ["created", "updated", "moved", "assigned", "commented"] })
  type: "created" | "updated" | "moved" | "assigned" | "commented"

  @Column()
  description: string

  @CreateDateColumn()
  timestamp: Date

  @ManyToOne(
    () => Task,
    (task) => task.activities,
  )
  task: Task

  @ManyToOne(() => User)
  user: User
}
