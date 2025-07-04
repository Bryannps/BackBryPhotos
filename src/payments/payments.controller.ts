import {
  Controller,
  Get,
  Post,
  Body,
  Param,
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
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/payment.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { AuthRequest } from '../common/interfaces';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Criar preferência de pagamento',
    description:
      'Cria uma preferência de pagamento no Mercado Pago para uma foto específica',
  })
  @ApiBody({
    type: CreatePaymentDto,
    description: 'Dados do pagamento a ser criado',
  })
  @ApiResponse({
    status: 201,
    description: 'Preferência de pagamento criada com sucesso',
    schema: {
      example: {
        preferenceId: 'preference-id-mercadopago',
        initPoint:
          'https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=preference-id',
        sandboxInitPoint:
          'https://sandbox.mercadopago.com.br/checkout/v1/redirect?pref_id=preference-id',
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Foto já foi paga anteriormente',
    schema: {
      example: {
        message: 'Esta foto já foi paga',
        photoUrl: 'https://cloudinary.com/original-photo.jpg',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Foto não encontrada',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso negado a esta foto',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  @ApiResponse({
    status: 500,
    description: 'Erro ao criar preferência de pagamento',
  })
  createPayment(
    @Body(ValidationPipe) createPaymentDto: CreatePaymentDto,
    @Request() req: AuthRequest,
  ) {
    return this.paymentsService.createPayment(
      createPaymentDto,
      req.user.userId,
    );
  }

  @Post('webhook')
  @ApiOperation({
    summary: 'Webhook do Mercado Pago',
    description:
      'Endpoint para receber notificações de pagamento do Mercado Pago. Libera automaticamente a foto após confirmação de pagamento.',
  })
  @ApiBody({
    description: 'Dados do webhook do Mercado Pago',
    schema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          example: 'payment.created',
          description: 'Tipo de ação do webhook',
        },
        data: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              example: 'payment-id',
              description: 'ID do pagamento',
            },
          },
        },
        external_reference: {
          type: 'string',
          example: 'uuid-da-foto',
          description: 'UUID da foto (referência externa)',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Webhook processado com sucesso',
    schema: {
      example: {
        status: 'ok',
      },
    },
  })
  @ApiResponse({
    status: 500,
    description: 'Erro ao processar webhook',
  })
  handleWebhook(
    @Body() data: { action?: string; external_reference?: string },
  ) {
    return this.paymentsService.handleWebhook(data);
  }

  @Get('status/:photoId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Verificar status de pagamento',
    description:
      "Verifica se uma foto foi paga e retorna a URL apropriada (com ou sem marca d'água)",
  })
  @ApiParam({
    name: 'photoId',
    description: 'UUID da foto',
    example: 'uuid-da-foto',
  })
  @ApiResponse({
    status: 200,
    description: 'Status de pagamento retornado com sucesso',
    schema: {
      example: {
        photoId: 'uuid-da-foto',
        isPaid: true,
        price: 25.0,
        photoUrl: 'https://cloudinary.com/original-photo.jpg',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Foto não encontrada',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso negado a esta foto',
  })
  @ApiResponse({
    status: 401,
    description: 'Token JWT inválido ou ausente',
  })
  getPaymentStatus(
    @Param('photoId') photoId: string,
    @Request() req: AuthRequest,
  ) {
    return this.paymentsService.getPaymentStatus(photoId, req.user.userId);
  }
}
