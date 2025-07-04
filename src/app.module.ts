import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { FoldersModule } from './folders/folders.module';
import { PhotosModule } from './photos/photos.module';
import { PaymentsModule } from './payments/payments.module';
import { User, Folder, Photo } from './entities';
import { API_CONFIG } from './common/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: API_CONFIG.DB_CONFIG.host,
      port: API_CONFIG.DB_CONFIG.port,
      username: API_CONFIG.DB_CONFIG.username,
      password: API_CONFIG.DB_CONFIG.password,
      database: API_CONFIG.DB_CONFIG.database,
      entities: [User, Folder, Photo],
      synchronize: true, // só usar em desenvolvimento
      logging: true,
    }),
    AuthModule,
    UsersModule,
    FoldersModule,
    PhotosModule,
    PaymentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
