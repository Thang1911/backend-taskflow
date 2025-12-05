import { Controller, Get, Post, Body, Param, Put, Delete, Request, UseGuards } from "@nestjs/common"
import type { TasksService } from "./tasks.service"
import type { CreateTaskDto } from "./dto/create-task.dto"
import type { UpdateTaskDto } from "./dto/update-task.dto"
import { JwtAuthGuard } from "../auth/jwt-auth.guard"

@Controller("tasks")
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post("project/:projectId")
  async create(@Param("projectId") projectId: string, @Body() createTaskDto: CreateTaskDto, @Request() req) {
    return this.tasksService.create(projectId, createTaskDto, req.user.id)
  }

  @Get("project/:projectId")
  async findAll(@Param("projectId") projectId: string) {
    return this.tasksService.findAll(projectId)
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    return this.tasksService.findOne(id)
  }

  @Put(":id")
  async update(@Param("id") id: string, @Body() updateTaskDto: UpdateTaskDto, @Request() req) {
    return this.tasksService.update(id, updateTaskDto, req.user.id)
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.tasksService.remove(id)
  }

  @Post(":id/comments")
  async addComment(@Param("id") taskId: string, @Body() { content }: { content: string }, @Request() req) {
    return this.tasksService.addComment(taskId, content, req.user.id)
  }

  @Post("labels")
  async createLabel(@Body() { name, color }: { name: string; color: string }) {
    return this.tasksService.createLabel(name, color)
  }

  @Post(":id/labels/:labelId")
  async addLabelToTask(@Param("id") taskId: string, @Param("labelId") labelId: string) {
    return this.tasksService.addLabelToTask(taskId, labelId)
  }
}
