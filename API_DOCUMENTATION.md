# 📚 Documentação da API - BRY Photos

## 🌐 Acesso à Documentação

Após iniciar o servidor, a documentação Swagger estará disponível em:

```
http://localhost:3001/api
```

## 🔐 Autenticação

A API utiliza **JWT Bearer Token** para autenticação. Para acessar endpoints protegidos:

1. **Faça login ou cadastro** para obter o token
2. **Use o token** no header: `Authorization: Bearer <seu-token>`
3. **No Swagger**: Clique no botão "Authorize" e insira `Bearer <seu-token>`

## 📋 Fluxo Completo de Uso

### 1️⃣ **Cadastro/Login**

```bash
# Cadastro
POST /auth/register
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "minhasenha123"
}

# Login
POST /auth/login
{
  "email": "joao@email.com",
  "password": "minhasenha123"
}
```

### 2️⃣ **Criar Pasta**

```bash
POST /folders
Authorization: Bearer <token>
{
  "name": "Casamento João e Maria",
  "description": "Fotos do casamento realizado em Janeiro"
}
```

### 3️⃣ **Upload de Foto**

```bash
POST /photos
Authorization: Bearer <token>
Content-Type: multipart/form-data

FormData:
- filename: "foto-casamento-001.jpg"
- price: 25.00
- folderId: "uuid-da-pasta"
- file: [arquivo de imagem]
```

### 4️⃣ **Visualizar Fotos**

```bash
# Listar fotos da pasta
GET /photos?folderId=uuid-da-pasta
Authorization: Bearer <token>

# Detalhes de uma foto específica
GET /photos/uuid-da-foto
Authorization: Bearer <token>
```

### 5️⃣ **Iniciar Pagamento**

```bash
POST /payments/create
Authorization: Bearer <token>
{
  "photoId": "uuid-da-foto",
  "price": 25.00,
  "description": "Compra da foto do casamento"
}
```

### 6️⃣ **Verificar Status de Pagamento**

```bash
GET /payments/status/uuid-da-foto
Authorization: Bearer <token>
```

## 📊 Grupos de Endpoints

### 🔐 **Auth** - Autenticação

- `POST /auth/register` - Cadastro de usuário
- `POST /auth/login` - Login

### 👤 **Users** - Usuários

- `GET /users/profile` - Perfil do usuário logado

### 📁 **Folders** - Pastas

- `GET /folders` - Listar pastas do usuário
- `POST /folders` - Criar nova pasta
- `GET /folders/:id` - Detalhes da pasta
- `PATCH /folders/:id` - Atualizar pasta
- `DELETE /folders/:id` - Deletar pasta

### 📷 **Photos** - Fotos

- `GET /photos?folderId=:id` - Listar fotos da pasta
- `POST /photos` - Upload de foto
- `GET /photos/:id` - Detalhes da foto
- `DELETE /photos/:id` - Deletar foto

### 💳 **Payments** - Pagamentos

- `POST /payments/create` - Criar preferência de pagamento
- `POST /payments/webhook` - Webhook do Mercado Pago (público)
- `GET /payments/status/:photoId` - Status do pagamento

## 🔒 Códigos de Status

### ✅ **Sucesso**

- `200` - OK
- `201` - Criado com sucesso

### ❌ **Erros do Cliente**

- `400` - Dados inválidos
- `401` - Não autorizado (token inválido/ausente)
- `403` - Acesso negado (recurso não pertence ao usuário)
- `404` - Recurso não encontrado
- `409` - Conflito (email já existe)

### ⚠️ **Erros do Servidor**

- `500` - Erro interno do servidor

## 📝 Exemplos de Respostas

### ✅ **Sucesso - Login**

```json
{
  "message": "Login realizado com sucesso",
  "user": {
    "id": "uuid-do-usuario",
    "name": "João Silva",
    "email": "joao@email.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### ✅ **Sucesso - Lista de Fotos**

```json
[
  {
    "id": "uuid-da-foto",
    "filename": "foto-casamento-001.jpg",
    "url": "https://cloudinary.com/marked-photo.jpg",
    "isPaid": false,
    "price": 25.0,
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
]
```

### ❌ **Erro - Validação**

```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 6 characters"
  ]
}
```

### ❌ **Erro - Não Autorizado**

```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

## 🎯 Observações Importantes

### 🔐 **Segurança**

- Todos os endpoints (exceto auth e webhook) requerem JWT
- Cada recurso é verificado se pertence ao usuário logado
- URLs originais só são liberadas após pagamento

### 📸 **Upload de Fotos**

- Formatos aceitos: JPG, PNG, GIF, etc.
- Marca d'água aplicada automaticamente no upload
- Tamanho máximo: configurável no servidor

### 💳 **Pagamentos**

- Integração com Mercado Pago
- Webhook processa pagamentos automaticamente
- Fotos liberadas instantaneamente após confirmação

### 🌐 **CORS**

- Configurado para aceitar requests do frontend
- Credenciais habilitadas para autenticação

## 🚀 **Testando com cURL**

### Cadastro

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "minhasenha123"
  }'
```

### Upload de Foto

```bash
curl -X POST http://localhost:3001/photos \
  -H "Authorization: Bearer <seu-token>" \
  -F "filename=foto001.jpg" \
  -F "price=25.00" \
  -F "folderId=uuid-da-pasta" \
  -F "file=@/caminho/para/sua/foto.jpg"
```

## 📞 **Suporte**

Para dúvidas sobre a API:

1. Consulte a documentação Swagger interativa
2. Verifique os exemplos neste arquivo
3. Teste os endpoints no Swagger UI

---

**BRY Photos API** - Sistema profissional para venda de fotos 📸
