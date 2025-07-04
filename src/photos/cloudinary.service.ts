import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadImage(
    fileBuffer: Buffer,
    filename: string,
  ): Promise<{ markedUrl: string; originalUrl: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      // Upload da imagem original
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: 'image',
            public_id: `bry-photos/originals/${filename}`,
            folder: 'bry-photos/originals',
          },
          (error, result) => {
            if (error) {
              reject(new Error(error.message || 'Erro no upload'));
              return;
            }

            if (!result) {
              reject(new Error('Falha no upload'));
              return;
            }

            // Criar URL com marca d'água
            const markedUrl = cloudinary.url(result.public_id, {
              transformation: [
                {
                  overlay: {
                    font_family: 'Arial',
                    font_size: 40,
                    font_weight: 'bold',
                    text: 'BRY PHOTOS',
                  },
                  color: 'white',
                  opacity: 70,
                  gravity: 'center',
                },
              ],
            });

            resolve({
              markedUrl,
              originalUrl: result.secure_url,
              publicId: result.public_id,
            });
          },
        )
        .end(fileBuffer);
    });
  }

  async deleteImage(publicId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      void cloudinary.uploader.destroy(publicId, (error) => {
        if (error) {
          reject(new Error('Erro ao deletar imagem'));
        } else {
          resolve();
        }
      });
    });
  }
}
