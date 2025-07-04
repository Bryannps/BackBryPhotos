-- Script SQL para criar o banco de dados e tabelas do BRY Photos
-- Execute este script no PostgreSQL após criar o banco 'bryphotos'

-- Criar database (execute este comando separadamente como superuser)
-- CREATE DATABASE bryphotos;

-- Conectar ao database bryphotos e executar o resto

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS "user" (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    email VARCHAR UNIQUE NOT NULL,
    password VARCHAR NOT NULL,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de pastas
CREATE TABLE IF NOT EXISTS folder (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    description VARCHAR,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("userId") REFERENCES "user"(id) ON DELETE CASCADE
);

-- Tabela de fotos
CREATE TABLE IF NOT EXISTS photo (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    filename VARCHAR NOT NULL,
    "markedUrl" VARCHAR NOT NULL,
    "originalUrl" VARCHAR,
    "isPaid" BOOLEAN DEFAULT FALSE,
    price DECIMAL(10,2) NOT NULL,
    "publicId" VARCHAR,
    "folderId" UUID NOT NULL,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("folderId") REFERENCES folder(id) ON DELETE CASCADE
);

-- Índices para melhor performance
CREATE INDEX idx_user_email ON "user"(email);
CREATE INDEX idx_folder_userid ON folder("userId");
CREATE INDEX idx_photo_folderid ON photo("folderId");
CREATE INDEX idx_photo_ispaid ON photo("isPaid");

-- Comentários das tabelas
COMMENT ON TABLE "user" IS 'Usuários do sistema BRY Photos';
COMMENT ON TABLE folder IS 'Pastas para organizar as fotos';
COMMENT ON TABLE photo IS 'Fotos com marca d''água e controle de pagamento';

-- Comentários das colunas importantes
COMMENT ON COLUMN photo."markedUrl" IS 'URL da foto com marca d''água (sempre visível)';
COMMENT ON COLUMN photo."originalUrl" IS 'URL da foto original (só liberada após pagamento)';
COMMENT ON COLUMN photo."isPaid" IS 'Flag que indica se a foto foi paga e pode ser acessada sem marca d''água';
COMMENT ON COLUMN photo."publicId" IS 'ID público da imagem no Cloudinary para gerenciamento';
