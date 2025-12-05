import { Controller, Post, Body } from "@nestjs/common"
import type { AuthService } from "./auth.service"
import type { CreateUserDto } from "../users/dto/create-user.dto"

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  async login(@Body() { email, password }: { email: string; password: string }) {
    return this.authService.login(email, password);
  }
}
