import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { FoldersService } from './folders.service';
import { CreateFolderDto, UpdateFolderDto } from './dto/folder.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

interface AuthRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

@ApiTags('folders')
@ApiBearerAuth('JWT-auth')
@Controller('folders')
@UseGuards(JwtAuthGuard)
export class FoldersController {
  constructor(private readonly foldersService: FoldersService) {}

  @Post()
  @ApiOperation({
    summary: 'Criar nova pasta',
    description: 'Cria uma nova pasta para organizar fotos',
  })
  @ApiBody({
    type: CreateFolderDto,
    description: 'Dados da pasta a ser criada',
  })
  @ApiResponse({
    status: 201,
    description: 'Pasta criada com sucesso',
    schema: {
      example: {
        id: 'uuid-da-pasta',
        name: 'Casamento João e Maria',
        description: 'Fotos do casamento realizado em Janeiro',
        userId: 'uuid-do-usuario',
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos',
    schema: {
      example: {
        statusCode: 400,
        message: ['name should not be empty'],
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  create(
    @Body(ValidationPipe) createFolderDto: CreateFolderDto,
    @Request() req: AuthRequest,
  ) {
    return this.foldersService.create(createFolderDto, req.user.userId);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar pastas do usuário',
    description: 'Retorna todas as pastas do usuário logado com suas fotos',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pastas retornada com sucesso',
    schema: {
      example: [
        {
          id: 'uuid-da-pasta',
          name: 'Casamento João e Maria',
          description: 'Fotos do casamento realizado em Janeiro',
          userId: 'uuid-do-usuario',
          photos: [
            {
              id: 'uuid-da-foto',
              filename: 'foto001.jpg',
              markedUrl: 'https://cloudinary.com/marked-photo.jpg',
              isPaid: false,
              price: 25.0,
            },
          ],
          createdAt: '2025-01-01T00:00:00.000Z',
          updatedAt: '2025-01-01T00:00:00.000Z',
        },
      ],
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  findAll(@Request() req: AuthRequest) {
    return this.foldersService.findAllByUser(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obter detalhes da pasta',
    description: 'Retorna os detalhes de uma pasta específica com suas fotos',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da pasta',
    example: 'uuid-da-pasta',
  })
  @ApiResponse({
    status: 200,
    description: 'Detalhes da pasta retornados com sucesso',
    schema: {
      example: {
        id: 'uuid-da-pasta',
        name: 'Casamento João e Maria',
        description: 'Fotos do casamento realizado em Janeiro',
        userId: 'uuid-do-usuario',
        photos: [
          {
            id: 'uuid-da-foto',
            filename: 'foto001.jpg',
            markedUrl: 'https://cloudinary.com/marked-photo.jpg',
            isPaid: false,
            price: 25.0,
          },
        ],
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-01T00:00:00.000Z',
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
  findOne(@Param('id') id: string, @Request() req: AuthRequest) {
    return this.foldersService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Atualizar pasta',
    description: 'Atualiza os dados de uma pasta existente',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da pasta',
    example: 'uuid-da-pasta',
  })
  @ApiBody({
    type: UpdateFolderDto,
    description: 'Dados para atualização da pasta',
  })
  @ApiResponse({
    status: 200,
    description: 'Pasta atualizada com sucesso',
    schema: {
      example: {
        id: 'uuid-da-pasta',
        name: 'Casamento João e Maria - Atualizado',
        description: 'Fotos do casamento realizado em Janeiro - Editado',
        userId: 'uuid-do-usuario',
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-02T00:00:00.000Z',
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
  update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateFolderDto: UpdateFolderDto,
    @Request() req: AuthRequest,
  ) {
    return this.foldersService.update(id, updateFolderDto, req.user.userId);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Deletar pasta',
    description: 'Remove uma pasta e todas as suas fotos permanentemente',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da pasta',
    example: 'uuid-da-pasta',
  })
  @ApiResponse({
    status: 200,
    description: 'Pasta removida com sucesso',
    schema: {
      example: {
        message: 'Pasta removida com sucesso',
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
  remove(@Param('id') id: string, @Request() req: AuthRequest) {
    return this.foldersService.remove(id, req.user.userId);
  }
}
