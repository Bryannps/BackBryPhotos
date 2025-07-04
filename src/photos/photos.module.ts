import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PhotosController } from './photos.controller';
import { PhotosService } from './photos.service';
import { CloudinaryService } from './cloudinary.service';
import { Photo } from '../entities/photo.entity';
import { Folder } from '../entities/folder.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Photo, Folder])],
  controllers: [PhotosController],
  providers: [PhotosService, CloudinaryService],
  exports: [PhotosService],
})
export class PhotosModule {}
