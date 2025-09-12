-- Script para criar dados de teste no BRY Photos

-- Inserir usuário de teste (senha: password)
INSERT INTO "user" (id, name, email, password, role) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'Admin BRY Photos', 'admin@bryphotos.com', '$2b$10$EixZxYVK61T1POr5BR.Hdu3PJTqHV/F2Z.SXQf1mQQZ7GKAW7GrBu', 'admin');

-- Inserir usuário cliente de teste (senha: 123456)
INSERT INTO "user" (id, name, email, password, role) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'Cliente Teste', 'cliente@teste.com', '$2b$10$K3CtZZQJGKLZmFu6O6vFYu4nRKjpVYKjQFtQxfNdBZZDMZJJMKtqy', 'client');

-- Inserir pastas de exemplo
INSERT INTO "folder" (id, name, description, "ownerId", "createdAt") VALUES 
('f1111111-1111-1111-1111-111111111111', 'Ensaio João - 23/06/2024', 'Ensaio fotográfico individual do João', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('f2222222-2222-2222-2222-222222222222', 'Casamento Aline e Pedro', 'Fotos do casamento realizado no fim de semana', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('f3333333-3333-3333-3333-333333333333', 'Família Silva - 15/05/2024', 'Ensaio familiar da família Silva no parque', '550e8400-e29b-41d4-a716-446655440000', NOW());

-- Inserir fotos de exemplo (URLs do Unsplash para demonstração)
INSERT INTO "photo" (id, title, description, "imageUrl", "thumbnailUrl", price, "folderId", "ownerId", "createdAt") VALUES 
-- Fotos do Ensaio João
('p1111111-1111-1111-1111-111111111111', 'João - Foto 1', 'Retrato profissional', 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=300&fit=crop', 15.00, 'f1111111-1111-1111-1111-111111111111', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('p1111112-1111-1111-1111-111111111111', 'João - Foto 2', 'Retrato casual', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=300&fit=crop', 15.00, 'f1111111-1111-1111-1111-111111111111', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('p1111113-1111-1111-1111-111111111111', 'João - Foto 3', 'Foto artística', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop', 15.00, 'f1111111-1111-1111-1111-111111111111', '550e8400-e29b-41d4-a716-446655440000', NOW()),

-- Fotos do Casamento
('p2222221-2222-2222-2222-222222222222', 'Casamento - Cerimônia', 'Momento da cerimônia', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop', 25.00, 'f2222222-2222-2222-2222-222222222222', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('p2222222-2222-2222-2222-222222222222', 'Casamento - Festa', 'Momento da festa', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop', 25.00, 'f2222222-2222-2222-2222-222222222222', '550e8400-e29b-41d4-a716-446655440000', NOW()),

-- Fotos da Família Silva
('p3333331-3333-3333-3333-333333333333', 'Família Silva - Grupo', 'Foto da família completa', 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop', 20.00, 'f3333333-3333-3333-3333-333333333333', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('p3333332-3333-3333-3333-333333333333', 'Família Silva - Crianças', 'Foto das crianças brincando', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=300&fit=crop', 20.00, 'f3333333-3333-3333-3333-333333333333', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('p3333333-3333-3333-3333-333333333333', 'Família Silva - Pais', 'Retrato do casal', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop', 20.00, 'f3333333-3333-3333-3333-333333333333', '550e8400-e29b-41d4-a716-446655440000', NOW()),
('p3333334-3333-3333-3333-333333333333', 'Família Silva - Paisagem', 'Família no parque', 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=300&fit=crop', 20.00, 'f3333333-3333-3333-3333-333333333333', '550e8400-e29b-41d4-a716-446655440000', NOW());