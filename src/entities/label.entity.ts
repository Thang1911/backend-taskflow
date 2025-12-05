import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("labels")
export class Label {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column()
  name: string

  @Column({ default: "#EF4444" })
  color: string
}
