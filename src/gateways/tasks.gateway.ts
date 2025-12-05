import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  type OnGatewayConnection,
  type OnGatewayDisconnect,
} from "@nestjs/websockets"
import type { Server, Socket } from "socket.io"
import { Injectable } from "@nestjs/common"
import type { TasksService } from "../modules/tasks/tasks.service"
import type { PrismaService } from "../prisma/prisma.service"

@Injectable()
@WebSocketGateway({
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  },
})
export class TasksGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server

  private connectedUsers = new Map<string, Set<string>>()

  constructor(
    private tasksService: TasksService,
    private prisma: PrismaService,
  ) {}

  handleConnection(client: Socket) {
    const userId = client.handshake.auth.userId
    if (userId) {
      if (!this.connectedUsers.has(userId)) {
        this.connectedUsers.set(userId, new Set())
      }
      this.connectedUsers.get(userId).add(client.id)
      console.log(`[v0] User ${userId} connected with socket ${client.id}`)
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.handshake.auth.userId
    if (userId) {
      this.connectedUsers.get(userId)?.delete(client.id)
      if (this.connectedUsers.get(userId)?.size === 0) {
        this.connectedUsers.delete(userId)
      }
      console.log(`[v0] User ${userId} disconnected`)
    }
  }

  @SubscribeMessage("join-project")
  handleJoinProject(client: Socket, data: { projectId: string; userId: string }) {
    const room = `project-${data.projectId}`
    client.join(room)
    this.server.to(room).emit("user-online", { userId: data.userId })
  }

  @SubscribeMessage("leave-project")
  handleLeaveProject(client: Socket, data: { projectId: string; userId: string }) {
    const room = `project-${data.projectId}`
    client.leave(room)
    this.server.to(room).emit("user-offline", { userId: data.userId })
  }

  @SubscribeMessage("task-created")
  async handleTaskCreated(client: Socket, data: { projectId: string; task: any }) {
    const room = `project-${data.projectId}`
    this.server.to(room).emit("task-created", { task: data.task })
  }

  @SubscribeMessage("task-updated")
  async handleTaskUpdated(client: Socket, data: { projectId: string; taskId: string; updates: any }) {
    const room = `project-${data.projectId}`
    this.server.to(room).emit("task-updated", { taskId: data.taskId, updates: data.updates })
  }

  @SubscribeMessage("task-status-changed")
  async handleTaskStatusChanged(client: Socket, data: { projectId: string; taskId: string; newStatus: string }) {
    const room = `project-${data.projectId}`
    this.server.to(room).emit("task-status-changed", { taskId: data.taskId, newStatus: data.newStatus })
  }

  @SubscribeMessage("comment-added")
  async handleCommentAdded(client: Socket, data: { projectId: string; taskId: string; comment: any }) {
    const room = `project-${data.projectId}`
    this.server.to(room).emit("comment-added", { taskId: data.taskId, comment: data.comment })
  }

  @SubscribeMessage("task-deleted")
  async handleTaskDeleted(client: Socket, data: { projectId: string; taskId: string }) {
    const room = `project-${data.projectId}`
    this.server.to(room).emit("task-deleted", { taskId: data.taskId })
  }

  // Broadcast method for server-side events
  broadcastTaskEvent(projectId: string, eventName: string, data: any) {
    const room = `project-${projectId}`
    this.server.to(room).emit(eventName, data)
  }
}
