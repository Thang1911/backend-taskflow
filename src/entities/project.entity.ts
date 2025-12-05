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
import { User } from "./user.entity"
import { Task } from "./task.entity"

@Entity("projects")
export class Project {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column()
  name: string

  @Column({ nullable: true })
  description: string

  @Column({ default: "#3B82F6" })
  color: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date

  @ManyToOne(
    () => User,
    (user) => user.projects,
  )
  owner: User

  @ManyToMany(() => User)
  @JoinTable()
  members: User[]

  @OneToMany(
    () => Task,
    (task) => task.project,
    { cascade: true },
  )
  tasks: Task[]
}
