import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { API_CONFIG } from '../common/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    console.log('JwtStrategy: Inicializando com secret:', API_CONFIG.JWT_SECRET ? 'DEFINIDO' : 'UNDEFINED');
    console.log('JwtStrategy: Secret value:', API_CONFIG.JWT_SECRET);
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: API_CONFIG.JWT_SECRET,
    });
  }

  validate(payload: { sub: string; email: string }) {
    console.log('JwtStrategy: Validando token JWT');
    console.log('JwtStrategy: Payload:', payload);
    
    const user = { userId: payload.sub, email: payload.email };
    console.log('JwtStrategy: Usuário retornado:', user);
    
    return user;
  }
}
