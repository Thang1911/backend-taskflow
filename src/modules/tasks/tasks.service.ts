import { Injectable, NotFoundException } from "@nestjs/common"
import type { PrismaService } from "../../prisma/prisma.service"
import type { CreateTaskDto } from "./dto/create-task.dto"
import type { UpdateTaskDto } from "./dto/update-task.dto"
import type { TasksGateway } from "../../gateways/tasks.gateway"

@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService,
    private tasksGateway?: TasksGateway,
  ) {}

  async create(projectId: string, createTaskDto: CreateTaskDto, userId: string) {
    const task = await this.prisma.task.create({
      data: {
        ...createTaskDto,
        projectId,
        assignees: {
          create:
            createTaskDto.assigneeIds?.map((id) => ({
              userId: id,
            })) || [],
        },
      },
      include: {
        project: true,
        labels: true,
        assignees: {
          include: {
            user: true,
          },
        },
        comments: {
          include: {
            user: true,
          },
        },
        activities: {
          include: {
            user: true,
          },
        },
        attachments: true,
      },
    })

    await this.prisma.activity.create({
      data: {
        taskId: task.id,
        userId,
        action: "created",
        field: "task",
      },
    })

    if (this.tasksGateway) {
      this.tasksGateway.broadcastTaskEvent(projectId, "task-created", { task })
    }

    return task
  }

  async findAll(projectId: string) {
    return this.prisma.task.findMany({
      where: { projectId },
      include: {
        project: true,
        labels: true,
        assignees: {
          include: {
            user: true,
          },
        },
        comments: {
          include: {
            user: true,
          },
        },
        activities: {
          include: {
            user: true,
          },
        },
        attachments: true,
      },
      orderBy: { createdAt: "desc" },
    })
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({
      where: { id },
      include: {
        project: true,
        labels: true,
        assignees: {
          include: {
            user: true,
          },
        },
        comments: {
          include: {
            user: true,
          },
          orderBy: { createdAt: "desc" },
        },
        activities: {
          include: {
            user: true,
          },
          orderBy: { createdAt: "desc" },
        },
        attachments: true,
      },
    })
    if (!task) {
      throw new NotFoundException("Task not found")
    }
    return task
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, userId: string) {
    const task = await this.findOne(id)

    const updatedTask = await this.prisma.task.update({
      where: { id },
      data: {
        ...updateTaskDto,
        assignees: updateTaskDto.assigneeIds
          ? {
              deleteMany: {},
              create: updateTaskDto.assigneeIds.map((assigneeId) => ({
                userId: assigneeId,
              })),
            }
          : undefined,
      },
      include: {
        project: true,
        labels: true,
        assignees: {
          include: {
            user: true,
          },
        },
        comments: {
          include: {
            user: true,
          },
        },
        activities: {
          include: {
            user: true,
          },
        },
        attachments: true,
      },
    })

    await this.prisma.activity.create({
      data: {
        taskId: id,
        userId,
        action: "updated",
        field: "task",
      },
    })

    if (this.tasksGateway) {
      this.tasksGateway.broadcastTaskEvent(task.projectId, "task-updated", {
        taskId: id,
        updates: updateTaskDto,
      })
    }

    return updatedTask
  }

  async remove(id: string) {
    const task = await this.findOne(id)
    await this.prisma.task.delete({
      where: { id },
    })

    if (this.tasksGateway) {
      this.tasksGateway.broadcastTaskEvent(task.projectId, "task-deleted", { taskId: id })
    }
  }

  async addComment(taskId: string, content: string, userId: string) {
    await this.findOne(taskId)
    const comment = await this.prisma.comment.create({
      data: {
        content,
        taskId,
        userId,
      },
      include: {
        user: true,
      },
    })

    const task = await this.findOne(taskId)

    await this.prisma.activity.create({
      data: {
        taskId,
        userId,
        action: "commented",
        field: "comment",
        newValue: content,
      },
    })

    if (this.tasksGateway) {
      this.tasksGateway.broadcastTaskEvent(task.projectId, "comment-added", {
        taskId,
        comment,
      })
    }

    return comment
  }

  async createLabel(name: string, color: string) {
    return this.prisma.label.create({
      data: { name, color },
    })
  }

  async addLabelToTask(taskId: string, labelId: string) {
    await this.findOne(taskId)
    return this.prisma.task.update({
      where: { id: taskId },
      data: {
        labels: {
          connect: { id: labelId },
        },
      },
      include: {
        labels: true,
      },
    })
  }
}
