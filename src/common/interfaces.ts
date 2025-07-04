// Interfaces comuns para autenticação
export interface AuthRequest extends Request {
  user: {
    userId: string;
    email: string;
  };
}

// Interfaces para upload de arquivos
export interface FileUpload {
  mimetype: string;
  buffer: Buffer;
  originalname?: string;
  size?: number;
}

// Tipos para retorno do Cloudinary
export interface CloudinaryUploadResult {
  markedUrl: string;
  originalUrl: string;
  publicId: string;
}

// Tipos para responses padronizadas
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp?: string;
}

// Tipos para paginação
export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
