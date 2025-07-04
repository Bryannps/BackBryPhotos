# 📸 BRY Photos Backend

Backend do sistema BRY Photos desenvolvido com NestJS, TypeORM e PostgreSQL.

## 🚀 Funcionalidades

- ✅ **Autenticação JWT** - Sistema completo de login/registro
- ✅ **Upload de Imagens** - Com marca d'água automática via Cloudinary
- ✅ **Organização em Pastas** - Estrutura hierárquica de fotos
- ✅ **Sistema de Pagamento** - Integração com Mercado Pago
- ✅ **Controle de Acesso** - Fotos liberadas após pagamento
- ✅ **API RESTful** - Endpoints organizados e seguros

## 🛠️ Tecnologias

- **NestJS** - Framework principal
- **TypeORM** - ORM para PostgreSQL
- **PostgreSQL** - Banco de dados
- **Cloudinary** - Upload e processamento de imagens
- **Mercado Pago** - Gateway de pagamento
- **JWT + Passport** - Autenticação
- **Bcrypt** - Criptografia de senhas

## 📦 Instalação

1. **Clone o repositório**

```bash
git clone [seu-repo]
cd bry-photos-backend
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**
   Renomeie `.env.example` para `.env` e configure:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha
DB_DATABASE=bryphotos

# JWT
JWT_SECRET=seu_jwt_secret_muito_seguro_aqui
JWT_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# MercadoPago
MERCADOPAGO_ACCESS_TOKEN=your_mercadopago_access_token

# URLs
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:3001

# App
PORT=3001
```

4. **Configure o banco PostgreSQL**

```sql
CREATE DATABASE bryphotos;
```

5. **Execute o projeto**

```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod
```

## 📚 API Endpoints

### 🔐 Autenticação

```
POST /auth/register - Cadastro de usuário
POST /auth/login    - Login
```

### 👤 Usuários

```
GET /users/profile  - Perfil do usuário logado
```

### 📁 Pastas

```
GET    /folders     - Listar pastas do usuário
POST   /folders     - Criar nova pasta
GET    /folders/:id - Detalhes da pasta
PATCH  /folders/:id - Atualizar pasta
DELETE /folders/:id - Deletar pasta
```

### 📷 Fotos

```
GET    /photos?folderId=:id - Listar fotos da pasta
POST   /photos              - Upload de foto
GET    /photos/:id          - Detalhes da foto
DELETE /photos/:id          - Deletar foto
```

### 💳 Pagamentos

```
POST /payments/create        - Criar preferência de pagamento
POST /payments/webhook       - Webhook do Mercado Pago
GET  /payments/status/:photoId - Status do pagamento
```

## 🔒 Segurança

- Todas as rotas (exceto auth e webhook) requerem JWT válido
- Verificação de propriedade dos recursos (fotos/pastas)
- Senhas criptografadas com bcrypt
- URLs originais só liberadas após pagamento

## 🎯 Fluxo Principal

1. **Usuário se cadastra/loga** → Recebe JWT
2. **Cria pastas** → Organiza fotos
3. **Faz upload** → Cloudinary aplica marca d'água
4. **Visualiza fotos** → Apenas versão com marca d'água
5. **Inicia pagamento** → Mercado Pago gera checkout
6. **Confirma pagamento** → Webhook libera foto original

## 📱 Estrutura do Projeto

```
src/
├── auth/              # Autenticação e JWT
├── users/             # Gerenciamento de usuários
├── folders/           # CRUD de pastas
├── photos/            # Upload e listagem de fotos
├── payments/          # Integração Mercado Pago
├── common/            # Guards, interceptors
├── entities/          # Entidades TypeORM
│   ├── user.entity.ts
│   ├── folder.entity.ts
│   └── photo.entity.ts
├── app.module.ts
└── main.ts
```

## 🚦 Como testar

1. Registre um usuário via `POST /auth/register`
2. Faça login via `POST /auth/login`
3. Use o token JWT no header: `Authorization: Bearer <token>`
4. Crie pastas e faça upload de fotos
5. Teste o fluxo de pagamento

## ⚠️ Importante

- Configure corretamente o Cloudinary para aplicar marca d'água
- Configure o webhook do Mercado Pago em produção
- Use HTTPS em produção
- Altere `synchronize: false` em produção

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-feature`
3. Commit: `git commit -m 'Add nova feature'`
4. Push: `git push origin feature/nova-feature`
5. Abra um Pull Request

---

**BRY Photos** - Sistema profissional para venda de fotos com marca d'água 📸
