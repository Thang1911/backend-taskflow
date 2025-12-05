import { NestFactory } from "@nestjs/core"
import { ValidationPipe } from "@nestjs/common"
import { IoAdapter } from "@nestjs/platform-socket.io"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // @biome-ignore lint/correctness/useHookAtTopLevel: NestJS adapter setup, not React hooks
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )
  // @biome-ignore lint/correctness/useHookAtTopLevel: NestJS adapter setup, not React hooks
  app.enableCors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })

  // @biome-ignore lint/correctness/useHookAtTopLevel: NestJS adapter setup, not React hooks
  app.useWebSocketAdapter(new IoAdapter(app))

  const port = process.env.PORT || 3001
  await app.listen(port)
  console.log(`Application is running on: http://localhost:${port}`)
}

bootstrap()
