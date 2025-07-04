import { IsUUID, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
  @ApiProperty({
    description: 'UUID da foto a ser comprada',
    example: 'uuid-da-foto',
    format: 'uuid',
  })
  @IsUUID()
  photoId: string;

  @ApiProperty({
    description: 'Preço da foto (deve coincidir com o preço cadastrado)',
    example: 25.0,
    minimum: 0,
  })
  @IsNumber()
  price: number;

  @ApiProperty({
    description: 'Descrição opcional para o pagamento',
    example: 'Compra da foto do casamento - foto001.jpg',
    required: false,
  })
  @IsOptional()
  description?: string;
}
