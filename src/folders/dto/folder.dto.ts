import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFolderDto {
  @ApiProperty({
    description: 'Nome da pasta',
    example: 'Casamento João e Maria',
    minLength: 1,
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Descrição opcional da pasta',
    example: 'Fotos do casamento realizado em Janeiro de 2025',
    required: false,
  })
  @IsOptional()
  description?: string;
}

export class UpdateFolderDto {
  @ApiProperty({
    description: 'Novo nome da pasta',
    example: 'Casamento João e Maria - Atualizado',
    required: false,
  })
  @IsOptional()
  name?: string;

  @ApiProperty({
    description: 'Nova descrição da pasta',
    example: 'Fotos do casamento realizado em Janeiro de 2025 - Editado',
    required: false,
  })
  @IsOptional()
  description?: string;
}
