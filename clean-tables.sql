-- Script para limpar e recriar tabelas do BRY Photos
-- Execute este script no PostgreSQL antes de reiniciar o backend

\c BryPhotos;

-- Apagar tabelas na ordem correta (por causa das foreign keys)
DROP TABLE IF EXISTS "photo" CASCADE;
DROP TABLE IF EXISTS "folder" CASCADE;
DROP TABLE IF EXISTS "user" CASCADE;

-- Verificar se as tabelas foram removidas
SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('user', 'folder', 'photo');

-- Resultado deve estar vazio
-- Agora pare e reinicie o backend para que o TypeORM recrie as tabelas