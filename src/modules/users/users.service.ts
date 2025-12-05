import { Injectable, ConflictException, NotFoundException } from "@nestjs/common"
import type { PrismaService } from "../../prisma/prisma.service"
import type { CreateUserDto } from "./dto/create-user.dto"

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    })
    if (existingUser) {
      throw new ConflictException("Email already exists")
    }
    return this.prisma.user.create({
      data: createUserDto,
    })
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    return user
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    })
  }

  async findAll() {
    return this.prisma.user.findMany()
  }
}
