import { IsString, IsOptional, IsHexColor } from "class-validator"

export class CreateProjectDto {
  @IsString()
  name: string

  @IsString()
  @IsOptional()
  description?: string

  @IsHexColor()
  @IsOptional()
  color?: string
}
