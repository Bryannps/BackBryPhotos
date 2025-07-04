import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePhotoDto {
  @ApiProperty({
    description: 'Nome do arquivo da foto',
    example: 'foto-casamento-001.jpg',
    minLength: 1,
  })
  @IsNotEmpty()
  filename: string;

  @ApiProperty({
    description: 'Preço da foto em reais',
    example: 25.0,
    minimum: 0,
  })
  @IsNumber()
  price: number;

  @ApiProperty({
    description: 'UUID da pasta onde a foto será salva',
    example: 'uuid-da-pasta',
    format: 'uuid',
  })
  @IsUUID()
  folderId: string;
}
