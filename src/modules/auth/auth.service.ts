import { Injectable, UnauthorizedException } from "@nestjs/common"
import type { JwtService } from "@nestjs/jwt"
import type { UsersService } from "../users/users.service"
import * as bcrypt from "bcryptjs"
import type { CreateUserDto } from "../users/dto/create-user.dto"

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10)
    const user = await this.usersService.create({
      ...createUserDto,
      password: hashedPassword,
    })
    const token = this.jwtService.sign({ sub: user.id, email: user.email })
    return { user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar }, token }
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email)
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException("Invalid credentials")
    }
    const token = this.jwtService.sign({ sub: user.id, email: user.email })
    return { user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar }, token }
  }

  async validateUser(id: string) {
    return this.usersService.findOne(id)
  }
}
