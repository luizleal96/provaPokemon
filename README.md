# 🔴 PokeExplorer - Gerenciador de Cards Pokémon

> Aplicação Full Stack para gerenciamento de cards Pokémon com **Next.js**, **Prisma** e autenticação por **JWT**.

## ✨ Funcionalidades Principais

### 🔐 Autenticação e Segurança
- ✅ Cadastro de usuários
- ✅ Login com JWT
- ✅ Logout com limpeza de sessão
- ✅ Senhas criptografadas com bcrypt
- ✅ Rotas protegidas por middleware
- ✅ Cookies seguros (httpOnly, sameSite)
- ✅ Controle de sessão com expiração

### 🎴 Gerenciamento de Cards
- ✅ **Criar** cards com todos os detalhes
- ✅ **Listar** cards do usuário
- ✅ **Editar** cards existentes
- ✅ **Excluir** cards
- ✅ **Buscar** cards por nome

### 📋 Campos de Card Pokémon
- Nome do Pokémon
- Tipo
- HP (Pontos de Vida)
- Ataque Principal
- Descrição
- Imagem do Pokémon
- Raridade
- Data de Criação

### 🎨 Interface
- Dashboard intuitivo
- Formulários responsivos
- Layout mobile-friendly
- Temas personalizados

## 📋 Pré-requisitos

- **Node.js** 20+ 
- **npm** ou **yarn**
- **Conta NeonDB** (banco PostgreSQL gratuito)
- **Git**

## 🚀 Instalação Passo a Passo

### 1️⃣ Clone o Repositório
```bash
git clone https://github.com/seu-usuario/pokeexplorer.git
cd pokeexplorer
```

### 2️⃣ Instale as Dependências
```bash
npm install
```

### 3️⃣ Configure as Variáveis de Ambiente

**Copie o arquivo de exemplo:**
```bash
cp .env.example .env
```

**Abra o arquivo `.env` e configure:**

#### Opção A: Usar NeonDB (Recomendado)
1. Acesse [https://console.neon.tech](https://console.neon.tech)
2. Crie uma nova conta/projeto
3. Copie a connection string PostgreSQL
4. Cole em `DATABASE_URL` no `.env`:

```env
DATABASE_URL="postgresql://user:password@ep-xxxxx.region.neon.tech/dbname"
JWT_SECRET="generate-a-random-string-here-min-32-chars"
NODE_ENV="development"
```

#### Opção B: Usar PostgreSQL Local
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/pokeexplorer"
JWT_SECRET="sua-chave-secreta-super-segura"
NODE_ENV="development"
```

### 4️⃣ Configure o Banco de Dados

**Gere o cliente Prisma:**
```bash
npx prisma generate
```

**Crie as tabelas no banco:**
```bash
npx prisma db push
```

**Opcional - Visualize os dados com Prisma Studio:**
```bash
npx prisma studio
```

### 5️⃣ Inicie a Aplicação
```bash
npm run dev
```

A aplicação estará disponível em: **[http://localhost:3000](http://localhost:3000)**

## 📦 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Compila para produção |
| `npm start` | Executa aplicação em produção |
| `npm run lint` | Verifica erros com ESLint |

## 🏗️ Estrutura do Projeto

```
trabalho/
├── app/                          # Aplicação Next.js
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts     # POST - Login de usuário
│   │   │   ├── logout/route.ts    # POST - Logout
│   │   │   └── register/route.ts  # POST - Cadastro de usuário
│   │   └── cards/
│   │       ├── route.ts           # GET - Listar | POST - Criar card
│   │       └── [id]/route.ts      # GET - Card específico | PUT - Editar | DELETE - Excluir
│   ├── dashboard/page.tsx         # Dashboard principal com CRUD
│   ├── login/
│   │   ├── LoginForm.tsx          # Componente de formulário
│   │   └── page.tsx               # Página de login
│   ├── register/page.tsx          # Página de cadastro
│   ├── pokemon/[name]/page.tsx    # Página de detalhes do Pokémon
│   ├── sobre/page.tsx             # Página sobre
│   ├── layout.tsx                 # Layout principal
│   ├── page.tsx                   # Home
│   └── globals.css                # Estilos globais
├── components/
│   ├── Header.tsx                 # Cabeçalho da aplicação
│   ├── Footer.tsx                 # Rodapé
│   └── PokemonCard.tsx            # Componente do card
├── lib/
│   ├── auth.ts                    # Funções de autenticação
│   └── prisma.ts                  # Cliente Prisma
├── prisma/
│   └── schema.prisma              # Schema do banco de dados
├── public/                        # Arquivos estáticos
├── middleware.ts                  # Middleware de rotas protegidas
├── .env.example                   # Variáveis de ambiente exemplo
├── package.json                   # Dependências do projeto
├── tsconfig.json                  # Configuração TypeScript
└── README.md                      # Este arquivo
```

## 🔒 Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | URL de conexão PostgreSQL (NeonDB) | `postgresql://user:pass@host:5432/db` |
| `JWT_SECRET` | Chave secreta para assinar tokens JWT | `sua-chave-super-secreta-min-32-chars` |
| `NODE_ENV` | Ambiente de execução | `development` ou `production` |

## 🔐 Segurança Implementada

- ✅ Senhas hasheadas com **bcryptjs** (10 rounds)
- ✅ Tokens JWT com expiração de 7 dias
- ✅ Cookies **httpOnly** e **secure**
- ✅ Middleware verificando autenticação
- ✅ Validação de entrada em formulários
- ✅ Proteção de rotas no backend

## 📚 Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| Next.js | 16.2.1 | Framework React Full Stack |
| React | 19.2.4 | Biblioteca de UI |
| TypeScript | 5 | Tipagem estática |
| Prisma | 5.22.0 | ORM para banco de dados |
| PostgreSQL | 15+ | Banco de dados relacional |
| JWT | 9.0.3 | Autenticação stateless |
| Bcryptjs | 3.0.3 | Hash de senhas |
| Tailwind CSS | 4 | Framework de estilos |

## 📝 Fluxo de Autenticação

```
1. Usuário se registra/faz login
   ↓
2. Senha é hasheada com bcryptjs
   ↓
3. Usuário criado no banco de dados
   ↓
4. JWT é gerado e armazenado em cookie httpOnly
   ↓
5. Middleware valida token em rotas protegidas
   ↓
6. Usuário acessa dashboard com acesso garantido
```

## 🧪 Testando a API

### Registrar Usuário
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### Fazer Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### Criar Card (Requer autenticação)
```bash
curl -X POST http://localhost:3000/api/cards \
  -H "Content-Type: application/json" \
  -H "Cookie: token=seu_jwt_token_aqui" \
  -d '{
    "name": "Pikachu",
    "type": "Elétrico",
    "hp": 35,
    "attack": "Thunderbolt",
    "description": "Pokémon elétrico famoso",
    "imageUrl": "https://example.com/pikachu.png",
    "rarity": "Rara"
  }'
```

## 🐛 Solução de Problemas

### Erro: "NeonDB connection refused"
- Verificar se a connection string está correta
- Verificar se o IP está na whitelist do NeonDB
- Testar conexão: `psql postgresql://...`

### Erro: "Prisma migrations pending"
```bash
npx prisma migrate deploy
```

### Erro: "EADDRINUSE: port 3000 is already in use"
```bash
# Linux/Mac
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## 📦 Deploy

### Vercel (Recomendado)
1. Push seu código para GitHub
2. Acesse [https://vercel.com](https://vercel.com)
3. Conecte seu repositório
4. Configure variáveis de ambiente
5. Deploy automático

### Alternativas
- **Railway.app** - Suporte PostgreSQL nativo
- **Render.com** - Hospedagem com banco de dados
- **AWS/DigitalOcean** - Controle total

## 🤝 Contribuindo

1. Faça um fork
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

MIT License - veja LICENSE para detalhes

## 📧 Suporte

Para dúvidas ou problemas, abra uma issue no repositório GitHub.

---

**Desenvolvido com ❤️ usando Next.js e Prisma**
