import { Injectable, NotFoundException, ForbiddenException } from "@nestjs/common"
import type { PrismaService } from "../../prisma/prisma.service"
import type { CreateProjectDto } from "./dto/create-project.dto"
import type { UpdateProjectDto } from "./dto/update-project.dto"

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(createProjectDto: CreateProjectDto, userId: string) {
    return this.prisma.project.create({
      data: {
        ...createProjectDto,
        ownerId: userId,
        members: {
          create: {
            userId,
          },
        },
      },
      include: {
        owner: true,
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
      },
    })
  }

  async findAll(userId: string) {
    return this.prisma.project.findMany({
      where: {
        OR: [{ ownerId: userId }, { members: { some: { userId } } }],
      },
      include: {
        owner: true,
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
      },
    })
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        owner: true,
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
      },
    })
    if (!project) {
      throw new NotFoundException("Project not found")
    }
    return project
  }

  async update(id: string, userId: string, updateProjectDto: UpdateProjectDto) {
    const project = await this.findOne(id)
    if (project.ownerId !== userId) {
      throw new ForbiddenException("You can only update your own projects")
    }
    return this.prisma.project.update({
      where: { id },
      data: updateProjectDto,
      include: {
        owner: true,
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
      },
    })
  }

  async remove(id: string, userId: string) {
    const project = await this.findOne(id)
    if (project.ownerId !== userId) {
      throw new ForbiddenException("You can only delete your own projects")
    }
    return this.prisma.project.delete({
      where: { id },
    })
  }

  async addMember(projectId: string, userId: string, ownerId: string) {
    const project = await this.findOne(projectId)
    if (project.ownerId !== ownerId) {
      throw new ForbiddenException("Only project owner can add members")
    }

    return this.prisma.projectMember.create({
      data: {
        projectId,
        userId,
      },
      include: {
        user: true,
      },
    })
  }

  async removeMember(projectId: string, userId: string, ownerId: string) {
    const project = await this.findOne(projectId)
    if (project.ownerId !== ownerId) {
      throw new ForbiddenException("Only project owner can remove members")
    }

    return this.prisma.projectMember.delete({
      where: {
        projectId_userId: {
          projectId,
          userId,
        },
      },
    })
  }
}
