# 🚀 Como executar o BRY Photos Backend

## Pré-requisitos

1. **Node.js 18+**
2. **PostgreSQL 12+**
3. **Conta no Cloudinary**
4. **Conta no Mercado Pago (opcional para desenvolvimento)**

## Passo a passo

### 1. Configure o PostgreSQL

```sql
-- Entre no PostgreSQL como superuser
psql -U postgres

-- Crie o banco de dados
CREATE DATABASE bryphotos;

-- Saia e conecte ao novo banco
\q
psql -U postgres -d bryphotos

-- Execute o script SQL (copie e cole o conteúdo de database.sql)
-- Ou execute: \i database.sql
```

### 2. Configure as variáveis de ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o .env com suas configurações reais
```

### 3. Inicie o servidor

```bash
# Instalar dependências (se ainda não fez)
npm install

# Desenvolvimento com watch
npm run start:dev

# O servidor estará rodando em http://localhost:3001
```

## 🧪 Testando a API

### 1. Registro de usuário

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "123456"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "password": "123456"
  }'
```

**Salve o token JWT retornado!**

### 3. Criar uma pasta

```bash
curl -X POST http://localhost:3001/folders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_JWT_TOKEN" \
  -d '{
    "name": "Casamento Silva",
    "description": "Fotos do casamento"
  }'
```

### 4. Upload de foto

```bash
curl -X POST http://localhost:3001/photos \
  -H "Authorization: Bearer SEU_JWT_TOKEN" \
  -F "file=@caminho/para/sua/foto.jpg" \
  -F "filename=foto1.jpg" \
  -F "price=10.50" \
  -F "folderId=ID_DA_PASTA"
```

### 5. Listar fotos da pasta

```bash
curl -X GET "http://localhost:3001/photos?folderId=ID_DA_PASTA" \
  -H "Authorization: Bearer SEU_JWT_TOKEN"
```

## 📱 Usando com frontend

O backend está pronto para receber requisições do frontend React/Next.js na porta 3000.

### Headers necessários:

```javascript
headers: {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

### Para upload de arquivos:

```javascript
const formData = new FormData();
formData.append('file', file);
formData.append('filename', filename);
formData.append('price', price);
formData.append('folderId', folderId);

fetch('/photos', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
  },
  body: formData,
});
```

## 🔧 Configurações importantes

### Cloudinary

1. Crie conta em cloudinary.com
2. Pegue as credenciais no Dashboard
3. Configure no .env

### Mercado Pago

1. Crie conta de desenvolvedor
2. Pegue o Access Token no painel
3. Configure webhook em produção

### PostgreSQL

- Em produção, use um banco gerenciado
- Configure SSL
- Altere `synchronize: false` no app.module.ts

## 🐛 Troubleshooting

### Erro de conexão com banco

- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no .env
- Teste conexão: `psql -U postgres -d bryphotos`

### Erro de upload

- Verifique credenciais do Cloudinary
- Confirme se o arquivo é uma imagem válida

### Erro de JWT

- Verifique se o token não expirou
- Confirme se está enviando no header correto

---

✅ **Backend funcionando!** Agora você pode desenvolver o frontend que consome esta API.
