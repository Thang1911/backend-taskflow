import { PrismaClient } from "@prisma/client"
import * as bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  // Create demo user
  const hashedPassword = await bcrypt.hash("password123", 10)
  const user = await prisma.user.create({
    data: {
      email: "demo@example.com",
      name: "Demo User",
      password: hashedPassword,
    },
  })

  // Create demo project
  const project = await prisma.project.create({
    data: {
      name: "My First Project",
      description: "A sample project to get started",
      color: "#3B82F6",
      ownerId: user.id,
      members: {
        create: {
          userId: user.id,
        },
      },
    },
  })

  // Create demo tasks
  await prisma.task.create({
    data: {
      title: "Setup project",
      description: "Initialize the project structure",
      priority: "high",
      status: "todo",
      projectId: project.id,
    },
  })

  await prisma.task.create({
    data: {
      title: "Design database schema",
      description: "Create Prisma schema for all entities",
      priority: "high",
      status: "inprogress",
      projectId: project.id,
    },
  })

  console.log("Seeding completed!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
