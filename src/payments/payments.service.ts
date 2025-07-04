import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { Photo } from '../entities/photo.entity';
import { PhotosService } from '../photos/photos.service';
import { CreatePaymentDto } from './dto/payment.dto';

@Injectable()
export class PaymentsService {
  private client: MercadoPagoConfig;
  private preference: Preference;

  constructor(
    @InjectRepository(Photo)
    private photoRepository: Repository<Photo>,
    private photosService: PhotosService,
  ) {
    this.client = new MercadoPagoConfig({
      accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
    });
    this.preference = new Preference(this.client);
  }

  async createPayment(createPaymentDto: CreatePaymentDto, userId: string) {
    const { photoId, description } = createPaymentDto;

    // Verificar se a foto existe e pertence ao usuário
    const photo = await this.photoRepository.findOne({
      where: { id: photoId },
      relations: ['folder'],
    });

    if (!photo) {
      throw new NotFoundException('Foto não encontrada');
    }

    if (photo.folder.userId !== userId) {
      throw new ForbiddenException('Acesso negado a esta foto');
    }

    if (photo.isPaid) {
      return {
        message: 'Esta foto já foi paga',
        photoUrl: photo.originalUrl,
      };
    }

    try {
      const preferenceData = {
        items: [
          {
            id: photo.id,
            title: description || `Foto: ${photo.filename}`,
            quantity: 1,
            unit_price: Number(photo.price),
          },
        ],
        back_urls: {
          success: `${process.env.FRONTEND_URL}/payment/success`,
          failure: `${process.env.FRONTEND_URL}/payment/failure`,
          pending: `${process.env.FRONTEND_URL}/payment/pending`,
        },
        auto_return: 'approved',
        notification_url: `${process.env.BACKEND_URL}/payments/webhook`,
        external_reference: photo.id,
      };

      const response = await this.preference.create({ body: preferenceData });

      return {
        preferenceId: response.id,
        initPoint: response.init_point,
        sandboxInitPoint: response.sandbox_init_point,
      };
    } catch {
      throw new Error('Erro ao criar preferência de pagamento');
    }
  }

  async handleWebhook(data: { action?: string; external_reference?: string }) {
    try {
      if (
        data.action === 'payment.created' ||
        data.action === 'payment.updated'
      ) {
        // Aqui você faria uma verificação do pagamento no Mercado Pago
        // Por enquanto, vamos simular que o pagamento foi aprovado
        const photoId = data.external_reference;

        if (photoId && typeof photoId === 'string') {
          await this.photosService.markAsPaid(photoId);
        }
      }

      return { status: 'ok' };
    } catch {
      throw new Error('Erro ao processar webhook');
    }
  }

  async getPaymentStatus(photoId: string, userId: string) {
    const photo = await this.photoRepository.findOne({
      where: { id: photoId },
      relations: ['folder'],
    });

    if (!photo) {
      throw new NotFoundException('Foto não encontrada');
    }

    if (photo.folder.userId !== userId) {
      throw new ForbiddenException('Acesso negado a esta foto');
    }

    return {
      photoId: photo.id,
      isPaid: photo.isPaid,
      price: photo.price,
      photoUrl: photo.isPaid ? photo.originalUrl : photo.markedUrl,
    };
  }
}
