import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
} from "typeorm"
import { Project } from "./project.entity"
import { User } from "./user.entity"
import { Label } from "./label.entity"
import { Comment } from "./comment.entity"
import { Activity } from "./activity.entity"
import { Attachment } from "./attachment.entity"

@Entity("tasks")
export class Task {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column()
  title: string

  @Column({ nullable: true, type: "text" })
  description: string

  @Column({ type: "enum", enum: ["low", "medium", "high", "urgent"], default: "medium" })
  priority: "low" | "medium" | "high" | "urgent"

  @Column({ type: "enum", enum: ["todo", "inprogress", "review", "done"], default: "todo" })
  status: "todo" | "inprogress" | "review" | "done"

  @Column({ nullable: true, type: "timestamp" })
  dueDate: Date

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date

  @ManyToOne(
    () => Project,
    (project) => project.tasks,
  )
  project: Project

  @ManyToMany(() => Label, { cascade: true })
  @JoinTable()
  labels: Label[]

  @ManyToMany(() => User)
  @JoinTable()
  assignees: User[]

  @OneToMany(
    () => Comment,
    (comment) => comment.task,
    { cascade: true },
  )
  comments: Comment[]

  @OneToMany(
    () => Activity,
    (activity) => activity.task,
    { cascade: true },
  )
  activities: Activity[]

  @OneToMany(
    () => Attachment,
    (attachment) => attachment.task,
    { cascade: true },
  )
  attachments: Attachment[]
}
