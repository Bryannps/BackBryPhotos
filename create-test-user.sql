-- Criar um usuário de teste para login
-- Senha hash para "password": $2b$10$EixZxYVK61T1POr5BR.Hdu3PJTqHV/F2Z.SXQf1mQQZ7GKAW7GrBu

DELETE FROM "user" WHERE email = 'test@bryphotos.com';

INSERT INTO "user" (id, name, email, password, role) VALUES 
('test-user-id-123', 'Usuário Teste', 'test@bryphotos.com', '$2b$10$EixZxYVK61T1POr5BR.Hdu3PJTqHV/F2Z.SXQf1mQQZ7GKAW7GrBu', 'client');

-- Verificar se foi inserido
SELECT id, name, email, role FROM "user" WHERE email = 'test@bryphotos.com';