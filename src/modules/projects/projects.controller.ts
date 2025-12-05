import { Controller, Get, Post, Param, Put, Delete, UseGuards, Request, Body } from "@nestjs/common"
import type { ProjectsService } from "./projects.service"
import type { CreateProjectDto } from "./dto/create-project.dto"
import type { UpdateProjectDto } from "./dto/update-project.dto"
import { JwtAuthGuard } from "../auth/jwt-auth.guard"

@Controller("projects")
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Post()
  async create(@Body() createProjectDto: CreateProjectDto, @Request() req) {
    return this.projectsService.create(createProjectDto, req.user.id)
  }

  @Get()
  async findAll(@Request() req) {
    return this.projectsService.findAll(req.user.id)
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.projectsService.findOne(id)
  }

  @Put(":id")
  async update(@Param("id") id: string, @Body() updateProjectDto: UpdateProjectDto, @Request() req) {
    return this.projectsService.update(id, req.user.id, updateProjectDto)
  }

  @Delete(":id")
  async remove(@Param("id") id: string, @Request() req) {
    return this.projectsService.remove(id, req.user.id)
  }

  @Post(":id/members/:userId")
  async addMember(@Param("id") projectId: string, @Param("userId") userId: string, @Request() req) {
    return this.projectsService.addMember(projectId, userId, req.user.id)
  }

  @Delete(":id/members/:userId")
  async removeMember(@Param("id") projectId: string, @Param("userId") userId: string, @Request() req) {
    return this.projectsService.removeMember(projectId, userId, req.user.id)
  }
}
