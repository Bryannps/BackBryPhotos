import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { AuthRequest } from '../common/interfaces';

@ApiTags('users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({
    summary: 'Obter perfil do usuário logado',
    description: 'Retorna os dados do perfil do usuário autenticado',
  })
  @ApiResponse({
    status: 200,
    description: 'Perfil do usuário retornado com sucesso',
    schema: {
      example: {
        id: 'uuid-do-usuario',
        name: 'João Silva',
        email: 'joao@email.com',
        createdAt: '2025-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
    schema: {
      example: {
        statusCode: 401,
        message: 'Unauthorized',
      },
    },
  })
  async getProfile(@Request() req: AuthRequest) {
    console.log('========================================');
    console.log('UsersController: Requisição de perfil recebida');
    console.log('UsersController: Headers da requisição:', req.headers);
    console.log('UsersController: Authorization header:', req.headers['authorization']);
    console.log('UsersController: Dados do usuário no token:', req.user);
    console.log('========================================');
    
    const profile = await this.usersService.getProfile(req.user.userId);
    console.log('UsersController: Perfil retornado:', profile);
    
    return profile;
  }
}
