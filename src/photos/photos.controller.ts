import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Request,
  ValidationPipe,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { PhotosService } from './photos.service';
import { CreatePhotoDto } from './dto/photo.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { AuthRequest } from '../common/interfaces';

@ApiTags('photos')
@ApiBearerAuth('JWT-auth')
@Controller('photos')
@UseGuards(JwtAuthGuard)
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({
    summary: 'Upload de foto',
    description:
      "Faz upload de uma foto para uma pasta específica. A foto será automaticamente processada com marca d'água no Cloudinary.",
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Dados da foto e arquivo a ser enviado',
    schema: {
      type: 'object',
      properties: {
        filename: {
          type: 'string',
          description: 'Nome do arquivo',
          example: 'foto-casamento-001.jpg',
        },
        price: {
          type: 'number',
          description: 'Preço da foto',
          example: 25.0,
        },
        folderId: {
          type: 'string',
          format: 'uuid',
          description: 'UUID da pasta onde a foto será salva',
          example: 'uuid-da-pasta',
        },
        file: {
          type: 'string',
          format: 'binary',
          description: 'Arquivo de imagem (JPG, PNG, etc.)',
        },
      },
      required: ['filename', 'price', 'folderId', 'file'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Foto enviada e processada com sucesso',
    schema: {
      example: {
        id: 'uuid-da-foto',
        filename: 'foto-casamento-001.jpg',
        markedUrl: 'https://cloudinary.com/marked-photo.jpg',
        originalUrl: 'https://cloudinary.com/original-photo.jpg',
        isPaid: false,
        price: 25.0,
        publicId: 'bry-photos/originals/1640995200000-foto-casamento-001.jpg',
        folderId: 'uuid-da-pasta',
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Arquivo inválido ou dados incorretos',
    schema: {
      example: {
        statusCode: 400,
        message: 'Apenas imagens são permitidas',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Pasta não encontrada',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso negado a esta pasta',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  create(
    @Body(ValidationPipe) createPhotoDto: CreatePhotoDto,
    @UploadedFile() file: Express.Multer.File,
    @Request() req: AuthRequest,
  ) {
    return this.photosService.create(createPhotoDto, file, req.user.userId);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar fotos de uma pasta',
    description:
      "Retorna todas as fotos de uma pasta específica. Fotos não pagas retornam apenas a URL com marca d'água.",
  })
  @ApiQuery({
    name: 'folderId',
    description: 'UUID da pasta',
    example: 'uuid-da-pasta',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de fotos retornada com sucesso',
    schema: {
      example: [
        {
          id: 'uuid-da-foto',
          filename: 'foto-casamento-001.jpg',
          url: 'https://cloudinary.com/marked-photo.jpg',
          isPaid: false,
          price: 25.0,
          createdAt: '2025-01-01T00:00:00.000Z',
        },
        {
          id: 'uuid-da-foto-2',
          filename: 'foto-casamento-002.jpg',
          url: 'https://cloudinary.com/original-photo.jpg',
          isPaid: true,
          price: 25.0,
          createdAt: '2025-01-01T00:00:00.000Z',
        },
      ],
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Pasta não encontrada',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso negado a esta pasta',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  findByFolder(
    @Query('folderId') folderId: string,
    @Request() req: AuthRequest,
  ) {
    return this.photosService.findAll(req.user.userId, folderId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obter detalhes da foto',
    description:
      "Retorna os detalhes de uma foto específica. Se não foi paga, retorna apenas a URL com marca d'água.",
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da foto',
    example: 'uuid-da-foto',
  })
  @ApiResponse({
    status: 200,
    description: 'Detalhes da foto retornados com sucesso',
    schema: {
      example: {
        id: 'uuid-da-foto',
        filename: 'foto-casamento-001.jpg',
        url: 'https://cloudinary.com/marked-photo.jpg',
        isPaid: false,
        price: 25.0,
        createdAt: '2025-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Foto não encontrada',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso negado a esta foto',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  findOne(@Param('id') id: string, @Request() req: AuthRequest) {
    return this.photosService.findOne(id, req.user.userId);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Deletar foto',
    description: 'Remove uma foto permanentemente do sistema e do Cloudinary',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da foto',
    example: 'uuid-da-foto',
  })
  @ApiResponse({
    status: 200,
    description: 'Foto removida com sucesso',
    schema: {
      example: {
        message: 'Foto removida com sucesso',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Foto não encontrada',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso negado a esta foto',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  remove(@Param('id') id: string, @Request() req: AuthRequest) {
    return this.photosService.remove(id, req.user.userId);
  }
}
