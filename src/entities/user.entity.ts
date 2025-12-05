import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from "typeorm"
import { Project } from "./project.entity"
import { Comment } from "./comment.entity"

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column()
  name: string

  @Column({ unique: true })
  email: string

  @Column()
  password: string

  @Column({ nullable: true })
  avatar: string

  @CreateDateColumn()
  createdAt: Date

  @OneToMany(
    () => Project,
    (project) => project.owner,
  )
  projects: Project[]

  @OneToMany(
    () => Comment,
    (comment) => comment.author,
  )
  comments: Comment[]
}
