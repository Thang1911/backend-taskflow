import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { AuthModule } from "./modules/auth/auth.module"
import { UsersModule } from "./modules/users/users.module"
import { ProjectsModule } from "./modules/projects/projects.module"
import { TasksModule } from "./modules/tasks/tasks.module"
import { PrismaModule } from "./prisma/prisma.module"
import { TasksGateway } from "./gateways/tasks.gateway"

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    ProjectsModule,
    TasksModule,
  ],
  providers: [TasksGateway],
})
export class AppModule {}
