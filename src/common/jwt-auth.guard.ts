import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    console.log('JwtAuthGuard: Verificando autenticação...');
    const request = context.switchToHttp().getRequest();
    console.log('JwtAuthGuard: Authorization header:', request.headers.authorization);
    
    try {
      const result = super.canActivate(context);
      console.log('JwtAuthGuard: canActivate result:', result);
      return result;
    } catch (error) {
      console.error('JwtAuthGuard: Erro em canActivate:', error);
      throw error;
    }
  }

  handleRequest(err: any, user: any, info: any): any {
    console.log('JwtAuthGuard: handleRequest chamado');
    console.log('JwtAuthGuard: err:', err);
    console.log('JwtAuthGuard: user:', user);
    console.log('JwtAuthGuard: info:', info);
    
    if (err || !user) {
      console.error('JwtAuthGuard: Rejeitando requisição - err:', err, 'user:', user);
      throw err || new UnauthorizedException('Token inválido ou ausente');
    }
    
    console.log('JwtAuthGuard: Autenticação bem-sucedida');
    return user;
  }
}
