import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from '../entities/photo.entity';
import { Folder } from '../entities/folder.entity';
import { CloudinaryService } from './cloudinary.service';
import { CreatePhotoDto } from './dto/photo.dto';
import { MESSAGES } from '../common/config';

@Injectable()
export class PhotosService {
  constructor(
    @InjectRepository(Photo)
    private photoRepository: Repository<Photo>,
    @InjectRepository(Folder)
    private folderRepository: Repository<Folder>,
    private cloudinaryService: CloudinaryService,
  ) {}

  // Type guard para verificar se é um arquivo válido
  private isValidFile(file: any): file is Express.Multer.File {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return (
      file &&
      typeof file === 'object' &&
      'buffer' in file &&
      'mimetype' in file &&
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      Buffer.isBuffer(file.buffer)
    );
  }

  async create(
    createPhotoDto: CreatePhotoDto,
    file: Express.Multer.File,
    userId: string,
  ): Promise<Photo> {
    // Verificar se a pasta existe e pertence ao usuário
    const folder = await this.folderRepository.findOne({
      where: { id: createPhotoDto.folderId, userId },
    });

    if (!folder) {
      throw new ForbiddenException(MESSAGES.FOLDERS.ACCESS_DENIED);
    }

    // Verificar se o arquivo é válido
    if (!this.isValidFile(file)) {
      throw new BadRequestException(MESSAGES.PHOTOS.INVALID_FILE);
    }

    const isImage = file.mimetype.startsWith('image/');
    if (!isImage) {
      throw new BadRequestException(MESSAGES.PHOTOS.ONLY_IMAGES);
    }

    try {
      // Upload para o Cloudinary
      const uploadResult = await this.cloudinaryService.uploadImage(
        file.buffer,
        `${Date.now()}-${createPhotoDto.filename}`,
      );

      // Salvar no banco
      const photo = this.photoRepository.create({
        filename: createPhotoDto.filename,
        price: createPhotoDto.price,
        folderId: createPhotoDto.folderId,
        markedUrl: uploadResult.markedUrl,
        originalUrl: uploadResult.originalUrl,
        publicId: uploadResult.publicId,
        isPaid: false,
      });

      return await this.photoRepository.save(photo);
    } catch {
      throw new BadRequestException('Erro ao fazer upload da foto');
    }
  }

  async findAll(userId: string, folderId?: string): Promise<Photo[]> {
    const queryBuilder = this.photoRepository
      .createQueryBuilder('photo')
      .leftJoinAndSelect('photo.folder', 'folder')
      .where('folder.userId = :userId', { userId })
      .orderBy('photo.createdAt', 'DESC');

    if (folderId) {
      queryBuilder.andWhere('photo.folderId = :folderId', { folderId });
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string, userId: string): Promise<Photo> {
    const photo = await this.photoRepository
      .createQueryBuilder('photo')
      .leftJoinAndSelect('photo.folder', 'folder')
      .where('photo.id = :id', { id })
      .andWhere('folder.userId = :userId', { userId })
      .getOne();

    if (!photo) {
      throw new NotFoundException('Foto não encontrada');
    }

    return photo;
  }

  async remove(id: string, userId: string): Promise<void> {
    const photo = await this.findOne(id, userId);

    try {
      // Remover do Cloudinary
      await this.cloudinaryService.deleteImage(photo.publicId);

      // Remover do banco
      await this.photoRepository.remove(photo);
    } catch {
      throw new BadRequestException('Erro ao remover foto');
    }
  }

  async markAsPaid(photoId: string): Promise<void> {
    const photo = await this.photoRepository.findOne({
      where: { id: photoId },
    });

    if (!photo) {
      throw new NotFoundException('Foto não encontrada');
    }

    photo.isPaid = true;
    await this.photoRepository.save(photo);
  }

  async getPaymentStatus(
    photoId: string,
    userId: string,
  ): Promise<{ isPaid: boolean }> {
    const photo = await this.photoRepository
      .createQueryBuilder('photo')
      .leftJoinAndSelect('photo.folder', 'folder')
      .where('photo.id = :photoId', { photoId })
      .andWhere('folder.userId = :userId', { userId })
      .getOne();

    if (!photo) {
      throw new NotFoundException('Foto não encontrada');
    }

    return { isPaid: photo.isPaid };
  }
}
