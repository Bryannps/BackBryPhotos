export const API_CONFIG = {
  // Configurações da API
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],

  // Configurações JWT
  JWT_SECRET: process.env.JWT_SECRET || 'fallback_secret_key',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  // Configurações do banco
  DB_CONFIG: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'sua_senha',
    database: process.env.DB_DATABASE || 'bryphotos',
  },

  // URLs
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
  BACKEND_URL: process.env.BACKEND_URL || 'http://localhost:3001',

  // Cloudinary
  CLOUDINARY: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || 'your_cloud_name',
    apiKey: process.env.CLOUDINARY_API_KEY || 'your_api_key',
    apiSecret: process.env.CLOUDINARY_API_SECRET || 'your_api_secret',
  },

  // Mercado Pago
  MERCADOPAGO: {
    accessToken:
      process.env.MERCADOPAGO_ACCESS_TOKEN || 'your_mercadopago_access_token',
  },

  // Configurações de servidor
  PORT: parseInt(process.env.PORT || '3001'),
} as const;

export const MESSAGES = {
  AUTH: {
    INVALID_CREDENTIALS: 'Email ou senha inválidos',
    USER_ALREADY_EXISTS: 'Usuário já existe com este email',
    USER_NOT_FOUND: 'Usuário não encontrado',
    INVALID_TOKEN: 'Token inválido ou expirado',
  },
  PHOTOS: {
    INVALID_FILE: 'Arquivo inválido ou não enviado',
    ONLY_IMAGES: 'Apenas imagens são permitidas',
    UPLOAD_ERROR: 'Erro ao fazer upload da foto',
    NOT_FOUND: 'Foto não encontrada',
    DELETE_ERROR: 'Erro ao remover foto',
  },
  FOLDERS: {
    NOT_FOUND: 'Pasta não encontrada',
    ACCESS_DENIED: 'Acesso negado a esta pasta',
    DELETE_ERROR: 'Erro ao remover pasta',
  },
  PAYMENTS: {
    CREATE_ERROR: 'Erro ao criar preferência de pagamento',
    NOT_FOUND: 'Pagamento não encontrado',
  },
  COMMON: {
    INTERNAL_ERROR: 'Erro interno do servidor',
    VALIDATION_ERROR: 'Erro de validação',
    UNAUTHORIZED: 'Não autorizado',
    FORBIDDEN: 'Acesso negado',
  },
} as const;
