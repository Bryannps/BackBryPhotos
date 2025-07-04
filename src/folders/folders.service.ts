import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Folder } from '../entities/folder.entity';
import { CreateFolderDto, UpdateFolderDto } from './dto/folder.dto';

@Injectable()
export class FoldersService {
  constructor(
    @InjectRepository(Folder)
    private folderRepository: Repository<Folder>,
  ) {}

  async create(createFolderDto: CreateFolderDto, userId: string) {
    const folder = this.folderRepository.create({
      ...createFolderDto,
      userId,
    });

    return this.folderRepository.save(folder);
  }

  async findAllByUser(userId: string) {
    return this.folderRepository.find({
      where: { userId },
      relations: ['photos'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string) {
    const folder = await this.folderRepository.findOne({
      where: { id },
      relations: ['photos'],
    });

    if (!folder) {
      throw new NotFoundException('Pasta não encontrada');
    }

    if (folder.userId !== userId) {
      throw new ForbiddenException('Acesso negado a esta pasta');
    }

    return folder;
  }

  async update(id: string, updateFolderDto: UpdateFolderDto, userId: string) {
    const folder = await this.findOne(id, userId);

    Object.assign(folder, updateFolderDto);
    return this.folderRepository.save(folder);
  }

  async remove(id: string, userId: string) {
    const folder = await this.findOne(id, userId);
    await this.folderRepository.remove(folder);

    return { message: 'Pasta removida com sucesso' };
  }
}
