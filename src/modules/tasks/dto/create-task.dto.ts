import { IsString, IsOptional, IsUUID, IsDateString, IsEnum, IsArray } from "class-validator"

export class CreateTaskDto {
  @IsString()
  title: string

  @IsString()
  @IsOptional()
  description?: string

  @IsEnum(["low", "medium", "high", "urgent"])
  @IsOptional()
  priority?: string

  @IsEnum(["todo", "inprogress", "review", "done"])
  @IsOptional()
  status?: string

  @IsUUID()
  projectId: string

  @IsDateString()
  @IsOptional()
  dueDate?: string

  @IsArray()
  @IsOptional()
  assignees?: any[]
}
