import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { API_CONFIG } from './common/config';
import * as dotenv from 'dotenv';

// Carregar variáveis de ambiente
dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Filtros e interceptors globais
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Habilitar CORS de forma mais flexível
  app.enableCors({
    origin: process.env.NODE_ENV === 'production' 
      ? [API_CONFIG.FRONTEND_URL] 
      : [
          'http://localhost:5173',
          'http://localhost:5174',
          'http://localhost:3000',
          'http://127.0.0.1:5173',
          API_CONFIG.FRONTEND_URL,
        ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Pipe de validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('BRY Photos API')
    .setDescription(
      "API completa para o sistema BRY Photos - Venda de fotos com marca d'água e sistema de pagamento integrado ao Mercado Pago",
    )
    .setVersion('1.0')
    .addTag('auth', 'Autenticação e autorização')
    .addTag('users', 'Gerenciamento de usuários')
    .addTag('folders', 'Organização de fotos em pastas')
    .addTag('photos', 'Upload e gerenciamento de fotos')
    .addTag('payments', 'Sistema de pagamentos via Mercado Pago')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Token JWT obtido no login',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    customSiteTitle: 'BRY Photos API Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(API_CONFIG.PORT);

  console.log(`🚀 BRY Photos Backend rodando na porta ${API_CONFIG.PORT}`);
  console.log(
    `📚 Documentação Swagger disponível em: ${API_CONFIG.BACKEND_URL}/api`,
  );
}
void bootstrap();
