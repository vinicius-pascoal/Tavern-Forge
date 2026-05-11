# Tavern Forge — MVP com Monorepo, Prisma e Docker

## 1. Visão geral

**Tavern Forge** é uma plataforma web para gerenciamento e execução de campanhas de RPG de mesa. O sistema permite que mestres criem campanhas, adicionem jogadores, organizem personagens, façam rolagens de dados, controlem combates e utilizem um mapa jogável simples com grid e tokens.

Nesta versão revisada do MVP, o projeto deixa de depender inicialmente do Supabase e passa a usar uma arquitetura própria baseada em:

- monorepo;
- frontend separado;
- backend separado;
- banco PostgreSQL;
- Prisma ORM;
- Docker para ambiente local;
- WebSocket para recursos em tempo real.

A proposta continua sendo entregar uma experiência jogável básica, mas com uma base técnica mais profissional e escalável.

---

## 2. Mudanças principais em relação à versão anterior

### Antes

A stack inicial era:

```txt
Next.js + TypeScript + Tailwind CSS + Supabase + React Konva
```

O Supabase resolveria autenticação, banco, storage e tempo real.

### Agora

A nova stack será:

```txt
Monorepo
Next.js
NestJS
Prisma
PostgreSQL
Docker
Socket.IO
React Konva
Tailwind CSS
```

Com isso, o Tavern Forge passa a ter backend próprio desde o início.

### O que foi removido

- Dependência inicial do Supabase;
- Supabase Auth;
- Supabase Storage;
- Supabase Realtime.

### O que foi adicionado

- Arquitetura monorepo;
- API própria;
- Prisma ORM;
- PostgreSQL via Docker;
- Docker Compose;
- Socket.IO para comunicação em tempo real;
- Storage local inicial para uploads;
- Estrutura mais preparada para deploy futuro.

---

## 3. Objetivo do MVP

Criar uma aplicação web onde um grupo consiga jogar uma sessão básica de RPG usando:

- campanhas;
- personagens;
- rolagens de dados;
- controle de combate;
- mapa com imagem, grid e tokens;
- painel simples para o mestre;
- anotações da campanha.

O MVP será considerado bem-sucedido quando um mestre conseguir criar uma campanha, adicionar jogadores, criar um mapa, posicionar tokens, conduzir rolagens de dados e controlar um combate simples.

---

## 4. Stack oficial do projeto

## 4.1 Frontend

```txt
Next.js
TypeScript
Tailwind CSS
React Hook Form
Zod
Zustand
React Konva
Socket.IO Client
TanStack Query
```

### Responsabilidades do frontend

- Interface do usuário;
- Dashboard;
- Telas de campanha;
- Ficha de personagem;
- Rolador de dados;
- Tela de combate;
- Tela do mapa jogável;
- Comunicação com a API;
- Comunicação em tempo real via Socket.IO.

---

## 4.2 Backend

```txt
NestJS
TypeScript
Prisma
PostgreSQL
Socket.IO
JWT
bcrypt
Multer
```

### Responsabilidades do backend

- Autenticação;
- Controle de permissões;
- CRUD de campanhas;
- CRUD de personagens;
- Rolagens de dados;
- Combate;
- Mapas;
- Tokens;
- Upload de imagens;
- WebSocket;
- Regras de negócio.

---

## 4.3 Banco de dados

```txt
PostgreSQL
Prisma ORM
Prisma Migrate
```

### Responsabilidades do banco

- Persistir usuários;
- Persistir campanhas;
- Persistir membros;
- Persistir personagens;
- Persistir mapas;
- Persistir tokens;
- Persistir rolagens;
- Persistir combates;
- Persistir anotações.

---

## 4.4 Ambiente local

```txt
Docker
Docker Compose
PostgreSQL container
API container
Web container
Volume para uploads locais
```

No desenvolvimento inicial, o Docker será usado principalmente para subir o banco de dados e padronizar o ambiente.

---

## 5. Arquitetura monorepo

O projeto será organizado como um monorepo.

### Estrutura geral

```txt
tavern-forge/
├── apps/
│   ├── web/
│   └── api/
│
├── packages/
│   ├── database/
│   ├── shared/
│   ├── ui/
│   └── config/
│
├── docker/
│   └── postgres/
│
├── uploads/
│
├── .env.example
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

---

## 5.1 apps/web

Aplicação frontend do Tavern Forge.

### Stack

```txt
Next.js
TypeScript
Tailwind CSS
React Konva
Zustand
TanStack Query
Socket.IO Client
```

### Responsabilidades

- Home;
- Login;
- Cadastro;
- Dashboard;
- Campanhas;
- Personagens;
- Rolador de dados;
- Combate;
- Mapa jogável;
- Interface do mestre;
- Interface do jogador.

### Estrutura sugerida

```txt
apps/web/
├── app/
│   ├── page.tsx
│   ├── login/
│   ├── register/
│   ├── dashboard/
│   ├── campaigns/
│   │   ├── page.tsx
│   │   ├── new/
│   │   └── [campaignId]/
│   │       ├── page.tsx
│   │       ├── characters/
│   │       ├── dice/
│   │       ├── combat/
│   │       ├── maps/
│   │       │   ├── page.tsx
│   │       │   ├── new/
│   │       │   └── [sceneId]/
│   │       ├── notes/
│   │       └── settings/
│   └── characters/
│       ├── page.tsx
│       ├── new/
│       └── [characterId]/
│
├── components/
│   ├── layout/
│   ├── campaign/
│   ├── character/
│   ├── dice/
│   ├── combat/
│   ├── map/
│   └── ui/
│
├── hooks/
├── lib/
├── services/
├── stores/
└── types/
```

---

## 5.2 apps/api

API backend do Tavern Forge.

### Stack

```txt
NestJS
Prisma
JWT
Socket.IO
Multer
bcrypt
```

### Responsabilidades

- Autenticação;
- Cadastro;
- Login;
- Refresh token;
- Perfil do usuário;
- Campanhas;
- Membros;
- Personagens;
- Dados;
- Combate;
- Mapas;
- Tokens;
- Upload;
- Anotações;
- WebSocket.

### Estrutura sugerida

```txt
apps/api/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── common/
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── pipes/
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── campaigns/
│   │   ├── campaign-members/
│   │   ├── characters/
│   │   ├── dice/
│   │   ├── encounters/
│   │   ├── combatants/
│   │   ├── maps/
│   │   ├── map-tokens/
│   │   ├── notes/
│   │   ├── uploads/
│   │   └── realtime/
│   │
│   └── prisma/
│       ├── prisma.module.ts
│       └── prisma.service.ts
│
├── test/
├── package.json
└── tsconfig.json
```

---

## 5.3 packages/database

Pacote responsável pelo Prisma.

### Responsabilidades

- Guardar o schema do Prisma;
- Gerar Prisma Client;
- Centralizar migrations;
- Servir como fonte dos modelos do banco.

### Estrutura sugerida

```txt
packages/database/
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
│
├── src/
│   └── index.ts
│
├── package.json
└── tsconfig.json
```

### Uso esperado

A API importa o Prisma Client a partir do pacote `@tavern-forge/database`.

---

## 5.4 packages/shared

Pacote para tipos e validações compartilhadas.

### Responsabilidades

- Tipos comuns;
- Schemas Zod;
- DTOs compartilhados;
- Enums;
- Constantes;
- Funções utilitárias.

### Estrutura sugerida

```txt
packages/shared/
├── src/
│   ├── enums/
│   ├── schemas/
│   ├── types/
│   ├── constants/
│   └── utils/
│
├── package.json
└── tsconfig.json
```

### Exemplos

```txt
CampaignRole
CampaignStatus
TokenType
EncounterStatus
DiceRollSchema
CreateCampaignSchema
CreateCharacterSchema
```

---

## 5.5 packages/ui

Pacote para componentes reutilizáveis.

### Responsabilidades

- Botões;
- Inputs;
- Modais;
- Cards;
- Layout base;
- Componentes visuais reaproveitáveis.

### Estrutura sugerida

```txt
packages/ui/
├── src/
│   ├── button.tsx
│   ├── input.tsx
│   ├── modal.tsx
│   ├── card.tsx
│   └── index.ts
│
├── package.json
└── tsconfig.json
```

No início, esse pacote pode ser simples. Caso o projeto ainda esteja pequeno, os componentes podem começar dentro de `apps/web/components/ui` e depois serem extraídos para `packages/ui`.

---

## 5.6 packages/config

Pacote para configurações compartilhadas.

### Responsabilidades

- Configuração do TypeScript;
- Configuração do ESLint;
- Configuração do Prettier;
- Configuração base do Tailwind, se necessário.

### Estrutura sugerida

```txt
packages/config/
├── eslint/
├── typescript/
├── prettier/
└── package.json
```

---

# 6. Gerenciador de pacotes e build system

## 6.1 pnpm

O projeto usará `pnpm` por ser eficiente para monorepos.

### Arquivo pnpm-workspace.yaml

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

---

## 6.2 Turborepo

O projeto pode usar Turborepo para orquestrar scripts do monorepo.

### turbo.json

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "dev": {
      "cache": false,
      "persistent": true
    },
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "dist/**"]
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "typecheck": {
      "dependsOn": ["^typecheck"]
    },
    "db:generate": {
      "cache": false
    },
    "db:migrate": {
      "cache": false
    }
  }
}
```

---

## 6.3 package.json raiz

```json
{
  "name": "tavern-forge",
  "private": true,
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "lint": "turbo lint",
    "typecheck": "turbo typecheck",
    "db:generate": "pnpm --filter @tavern-forge/database db:generate",
    "db:migrate": "pnpm --filter @tavern-forge/database db:migrate",
    "db:studio": "pnpm --filter @tavern-forge/database db:studio",
    "docker:up": "docker compose up -d",
    "docker:down": "docker compose down",
    "docker:logs": "docker compose logs -f"
  },
  "devDependencies": {
    "turbo": "latest",
    "typescript": "latest"
  },
  "packageManager": "pnpm@latest"
}
```

---

# 7. Docker

## 7.1 Objetivo do Docker no MVP

O Docker será usado para padronizar o ambiente local e evitar problemas de configuração entre máquinas.

No MVP, o Docker deve subir:

- PostgreSQL;
- API;
- Web;
- volume para uploads;
- opcionalmente Adminer ou pgAdmin.

---

## 7.2 docker-compose.yml inicial

```yaml
services:
  postgres:
    image: postgres:16
    container_name: tavern_forge_postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: tavern
      POSTGRES_PASSWORD: tavern
      POSTGRES_DB: tavern_forge
    ports:
      - "5432:5432"
    volumes:
      - tavern_forge_postgres_data:/var/lib/postgresql/data
    networks:
      - tavern_forge_network

  api:
    build:
      context: .
      dockerfile: apps/api/Dockerfile
    container_name: tavern_forge_api
    restart: unless-stopped
    depends_on:
      - postgres
    environment:
      NODE_ENV: development
      PORT: 3333
      DATABASE_URL: postgresql://tavern:tavern@postgres:5432/tavern_forge?schema=public
      JWT_SECRET: local-dev-secret
      JWT_REFRESH_SECRET: local-dev-refresh-secret
      UPLOAD_DIR: /app/uploads
    ports:
      - "3333:3333"
    volumes:
      - ./uploads:/app/uploads
      - .:/app
      - /app/node_modules
    networks:
      - tavern_forge_network

  web:
    build:
      context: .
      dockerfile: apps/web/Dockerfile
    container_name: tavern_forge_web
    restart: unless-stopped
    depends_on:
      - api
    environment:
      NODE_ENV: development
      NEXT_PUBLIC_API_URL: http://localhost:3333
      NEXT_PUBLIC_WS_URL: http://localhost:3333
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    networks:
      - tavern_forge_network

volumes:
  tavern_forge_postgres_data:

networks:
  tavern_forge_network:
    driver: bridge
```

---

## 7.3 Dockerfile da API

```dockerfile
FROM node:22-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages/database/package.json packages/database/package.json
COPY packages/shared/package.json packages/shared/package.json

RUN pnpm install

COPY . .

RUN pnpm db:generate

EXPOSE 3333

CMD ["pnpm", "--filter", "@tavern-forge/api", "dev"]
```

---

## 7.4 Dockerfile do Web

```dockerfile
FROM node:22-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/shared/package.json packages/shared/package.json
COPY packages/ui/package.json packages/ui/package.json

RUN pnpm install

COPY . .

EXPOSE 3000

CMD ["pnpm", "--filter", "@tavern-forge/web", "dev"]
```

---

## 7.5 Variáveis de ambiente

### .env.example

```env
# Database
DATABASE_URL="postgresql://tavern:tavern@localhost:5432/tavern_forge?schema=public"

# API
PORT=3333
API_URL="http://localhost:3333"

# Web
NEXT_PUBLIC_API_URL="http://localhost:3333"
NEXT_PUBLIC_WS_URL="http://localhost:3333"

# Auth
JWT_SECRET="change-me"
JWT_REFRESH_SECRET="change-me-too"
ACCESS_TOKEN_EXPIRES_IN="15m"
REFRESH_TOKEN_EXPIRES_IN="7d"

# Uploads
UPLOAD_DIR="./uploads"
PUBLIC_UPLOAD_URL="http://localhost:3333/uploads"
```

---

# 8. Prisma

## 8.1 Objetivo do Prisma

O Prisma será usado como camada de acesso ao banco, com migrations versionadas e modelos fortemente tipados.

## 8.2 Comandos principais

No pacote `packages/database`:

```json
{
  "name": "@tavern-forge/database",
  "scripts": {
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:deploy": "prisma migrate deploy",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts"
  },
  "dependencies": {
    "@prisma/client": "latest"
  },
  "devDependencies": {
    "prisma": "latest",
    "tsx": "latest"
  }
}
```

---

## 8.3 Schema Prisma inicial

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum CampaignRole {
  MASTER
  PLAYER
}

enum CampaignStatus {
  ACTIVE
  PAUSED
  FINISHED
}

enum TokenType {
  PLAYER
  MONSTER
  NPC
  OBJECT
}

enum EncounterStatus {
  ACTIVE
  FINISHED
}

enum NoteVisibility {
  PUBLIC
  PRIVATE
}

model User {
  id           String   @id @default(uuid())
  email        String   @unique
  passwordHash String
  displayName  String
  avatarUrl    String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  ownedCampaigns Campaign[]       @relation("CampaignOwner")
  memberships    CampaignMember[]
  characters     Character[]
  diceRolls      DiceRoll[]
  notes          CampaignNote[]
  uploadedFiles  UploadedFile[]
}

model Campaign {
  id            String         @id @default(uuid())
  name          String
  description   String?
  coverImageUrl String?
  systemName    String?
  ownerId       String
  status        CampaignStatus @default(ACTIVE)
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  owner      User             @relation("CampaignOwner", fields: [ownerId], references: [id], onDelete: Cascade)
  members    CampaignMember[]
  characters Character[]
  diceRolls  DiceRoll[]
  encounters Encounter[]
  mapScenes  MapScene[]
  notes      CampaignNote[]
}

model CampaignMember {
  id         String       @id @default(uuid())
  campaignId String
  userId     String
  role       CampaignRole @default(PLAYER)
  createdAt  DateTime     @default(now())

  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  user     User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([campaignId, userId])
}

model Character {
  id               String   @id @default(uuid())
  userId           String
  campaignId        String?
  name             String
  avatarUrl         String?
  raceName          String?
  className         String?
  level             Int      @default(1)
  background        String?
  currentHp         Int      @default(0)
  maxHp             Int      @default(0)
  armorClass        Int      @default(10)
  speed             Int      @default(30)
  initiativeBonus   Int      @default(0)
  proficiencyBonus  Int      @default(2)
  strength          Int      @default(10)
  dexterity         Int      @default(10)
  constitution      Int      @default(10)
  intelligence      Int      @default(10)
  wisdom            Int      @default(10)
  charisma          Int      @default(10)
  skillsJson        Json?
  inventoryJson     Json?
  spellsJson        Json?
  featuresJson      Json?
  notes             String?
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  user       User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  campaign   Campaign?   @relation(fields: [campaignId], references: [id], onDelete: SetNull)
  diceRolls  DiceRoll[]
  mapTokens  MapToken[]
  combatants Combatant[]
}

model DiceRoll {
  id          String   @id @default(uuid())
  campaignId  String
  userId      String
  characterId String?
  formula     String
  rollsJson   Json
  modifier    Int      @default(0)
  total       Int
  createdAt   DateTime @default(now())

  campaign  Campaign  @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  character Character? @relation(fields: [characterId], references: [id], onDelete: SetNull)
}

model Encounter {
  id               String          @id @default(uuid())
  campaignId       String
  name             String
  status           EncounterStatus @default(ACTIVE)
  currentTurnIndex Int             @default(0)
  createdBy        String
  createdAt        DateTime        @default(now())
  updatedAt        DateTime        @updatedAt

  campaign   Campaign    @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  combatants Combatant[]
}

model Combatant {
  id             String    @id @default(uuid())
  encounterId    String
  characterId    String?
  mapTokenId     String?
  name           String
  type           TokenType
  initiative     Int       @default(0)
  currentHp      Int       @default(0)
  maxHp          Int       @default(0)
  armorClass     Int       @default(10)
  conditionsJson Json?
  turnOrder      Int       @default(0)
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt

  encounter Encounter  @relation(fields: [encounterId], references: [id], onDelete: Cascade)
  character Character? @relation(fields: [characterId], references: [id], onDelete: SetNull)
  mapToken  MapToken?  @relation(fields: [mapTokenId], references: [id], onDelete: SetNull)
}

model MapScene {
  id                 String   @id @default(uuid())
  campaignId          String
  name               String
  backgroundImageUrl String?
  width              Int      @default(1920)
  height             Int      @default(1080)
  gridSize           Int      @default(70)
  gridOffsetX        Int      @default(0)
  gridOffsetY        Int      @default(0)
  gridVisible        Boolean  @default(true)
  isActive           Boolean  @default(false)
  createdBy          String
  createdAt          DateTime @default(now())
  updatedAt          DateTime @updatedAt

  campaign Campaign  @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  tokens   MapToken[]
}

model MapToken {
  id           String   @id @default(uuid())
  sceneId      String
  characterId  String?
  ownerId      String?
  name         String
  type         TokenType
  imageUrl     String?
  x            Int      @default(0)
  y            Int      @default(0)
  size         Int      @default(1)
  currentHp    Int?
  maxHp        Int?
  armorClass   Int?
  hidden       Boolean  @default(false)
  locked       Boolean  @default(false)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  scene      MapScene    @relation(fields: [sceneId], references: [id], onDelete: Cascade)
  character  Character?  @relation(fields: [characterId], references: [id], onDelete: SetNull)
  combatants Combatant[]
}

model CampaignNote {
  id         String         @id @default(uuid())
  campaignId String
  authorId   String
  title      String
  content    String
  visibility NoteVisibility @default(PRIVATE)
  createdAt  DateTime       @default(now())
  updatedAt  DateTime       @updatedAt

  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  author   User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
}

model UploadedFile {
  id           String   @id @default(uuid())
  uploadedById String
  fileName     String
  originalName String
  mimeType     String
  size         Int
  url          String
  createdAt    DateTime @default(now())

  uploadedBy User @relation(fields: [uploadedById], references: [id], onDelete: Cascade)
}
```

---

# 9. Autenticação sem Supabase

## 9.1 Estratégia inicial

A autenticação será feita pelo backend usando:

- cadastro com e-mail e senha;
- hash de senha com bcrypt;
- login com JWT;
- access token;
- refresh token;
- guards no backend;
- armazenamento do token no frontend.

## 9.2 Fluxo de cadastro

```txt
Usuário informa nome, e-mail e senha
↓
Backend valida os dados
↓
Backend verifica se e-mail já existe
↓
Backend gera hash da senha
↓
Backend cria usuário
↓
Backend retorna dados básicos do usuário
```

## 9.3 Fluxo de login

```txt
Usuário informa e-mail e senha
↓
Backend busca usuário pelo e-mail
↓
Backend compara senha com o hash
↓
Backend gera access token e refresh token
↓
Frontend salva sessão
↓
Usuário entra no dashboard
```

## 9.4 Endpoints de autenticação

```txt
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout
GET  /auth/me
```

---

# 10. Uploads sem Supabase Storage

## 10.1 Estratégia inicial

No MVP, os uploads serão salvos localmente pelo backend em uma pasta montada via Docker.

Exemplo:

```txt
uploads/
├── maps/
├── tokens/
├── avatars/
└── campaigns/
```

## 10.2 Tipos de upload

- Avatar do usuário;
- Imagem do personagem;
- Capa da campanha;
- Imagem de fundo do mapa;
- Imagem do token.

## 10.3 Endpoint inicial

```txt
POST /uploads
```

## 10.4 Futuro

Em produção, o storage local pode ser substituído por:

- Cloudflare R2;
- Amazon S3;
- MinIO;
- outro storage compatível com S3.

---

# 11. Tempo real sem Supabase Realtime

## 11.1 Estratégia inicial

O tempo real será implementado pelo backend usando Socket.IO.

## 11.2 Eventos principais

```txt
campaign:join
campaign:leave

dice:rolled

map:scene-updated
map:token-created
map:token-moved
map:token-updated
map:token-deleted

combat:started
combat:updated
combat:turn-changed
combat:finished
```

## 11.3 Fluxo de movimento de token

```txt
Jogador move token
↓
Frontend aplica movimento local
↓
Frontend envia evento map:token-moved
↓
Backend valida permissão
↓
Backend salva nova posição
↓
Backend emite atualização para a sala da campanha
↓
Outros jogadores veem o token atualizado
```

## 11.4 Salas do Socket.IO

Cada campanha terá uma sala própria.

Exemplo:

```txt
campaign:{campaignId}
```

Cada cena de mapa pode ter uma sala específica se necessário.

Exemplo:

```txt
scene:{sceneId}
```

---

# 12. Rotas do frontend

Usando Next.js App Router:

```txt
/apps/web/app
├── page.tsx
├── login/
├── register/
├── dashboard/
├── campaigns/
│   ├── page.tsx
│   ├── new/
│   └── [campaignId]/
│       ├── page.tsx
│       ├── characters/
│       ├── dice/
│       ├── combat/
│       ├── maps/
│       │   ├── page.tsx
│       │   ├── new/
│       │   └── [sceneId]/
│       ├── notes/
│       └── settings/
└── characters/
    ├── page.tsx
    ├── new/
    └── [characterId]/
```

---

# 13. Endpoints principais da API

## 13.1 Auth

```txt
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout
GET  /auth/me
```

## 13.2 Users

```txt
GET   /users/me
PATCH /users/me
```

## 13.3 Campaigns

```txt
GET    /campaigns
POST   /campaigns
GET    /campaigns/:id
PATCH  /campaigns/:id
DELETE /campaigns/:id
```

## 13.4 Campaign Members

```txt
GET    /campaigns/:campaignId/members
POST   /campaigns/:campaignId/members
PATCH  /campaigns/:campaignId/members/:memberId
DELETE /campaigns/:campaignId/members/:memberId
```

## 13.5 Characters

```txt
GET    /characters
POST   /characters
GET    /characters/:id
PATCH  /characters/:id
DELETE /characters/:id
```

## 13.6 Dice

```txt
POST /campaigns/:campaignId/dice/roll
GET  /campaigns/:campaignId/dice/history
```

## 13.7 Encounters

```txt
GET    /campaigns/:campaignId/encounters
POST   /campaigns/:campaignId/encounters
GET    /encounters/:id
PATCH  /encounters/:id
DELETE /encounters/:id
POST   /encounters/:id/next-turn
POST   /encounters/:id/finish
```

## 13.8 Combatants

```txt
POST   /encounters/:encounterId/combatants
PATCH  /combatants/:id
DELETE /combatants/:id
```

## 13.9 Maps

```txt
GET    /campaigns/:campaignId/maps
POST   /campaigns/:campaignId/maps
GET    /maps/:sceneId
PATCH  /maps/:sceneId
DELETE /maps/:sceneId
```

## 13.10 Map Tokens

```txt
POST   /maps/:sceneId/tokens
PATCH  /map-tokens/:id
DELETE /map-tokens/:id
```

## 13.11 Notes

```txt
GET    /campaigns/:campaignId/notes
POST   /campaigns/:campaignId/notes
PATCH  /notes/:id
DELETE /notes/:id
```

## 13.12 Uploads

```txt
POST /uploads
GET  /uploads/:fileName
```

---

# 14. Módulos do MVP

## 14.1 Autenticação

### Funcionalidades

- Cadastro com e-mail e senha;
- Login;
- Logout;
- Refresh token;
- Perfil básico do usuário.

### Critério de aceite

O usuário precisa conseguir criar conta, fazer login, manter sessão e acessar o dashboard.

---

## 14.2 Dashboard

### Funcionalidades

- Listar campanhas do usuário;
- Criar nova campanha;
- Listar personagens do usuário;
- Acessar campanha;
- Acessar personagem.

### Critério de aceite

O usuário precisa conseguir visualizar suas campanhas e personagens a partir de uma tela inicial clara.

---

## 14.3 Campanhas

### Funcionalidades

- Criar campanha;
- Editar campanha;
- Excluir campanha;
- Visualizar detalhes da campanha;
- Definir sistema usado;
- Definir status da campanha.

### Campos

- Nome;
- Descrição;
- Imagem de capa;
- Sistema usado;
- Mestre responsável;
- Status;
- Data de criação;
- Data de atualização.

### Status possíveis

- Ativa;
- Pausada;
- Finalizada.

---

## 14.4 Membros da campanha

### Funcionalidades

- Adicionar jogador por e-mail;
- Listar membros da campanha;
- Definir papel do membro;
- Remover membro.

### Papéis

- `MASTER`;
- `PLAYER`.

### Regras

- Apenas o mestre pode convidar/remover membros;
- Um jogador só acessa campanhas das quais participa;
- O criador da campanha é automaticamente o mestre.

---

## 14.5 Personagens

### Funcionalidades

- Criar personagem;
- Editar personagem;
- Vincular personagem a uma campanha;
- Visualizar ficha simples;
- Atualizar vida atual;
- Usar personagem como token no mapa.

### Campos básicos

- Nome;
- Imagem/avatar;
- Raça/Linhagem;
- Classe;
- Nível;
- Antecedente;
- Pontos de vida atuais;
- Pontos de vida máximos;
- Classe de armadura;
- Deslocamento;
- Iniciativa;
- Bônus de proficiência;
- Atributos;
- Perícias;
- Inventário;
- Magias;
- Características;
- Anotações.

---

## 14.6 Rolador de dados

### Funcionalidades

- Rolar dados comuns;
- Informar fórmula manual;
- Salvar resultado no histórico;
- Associar rolagem à campanha;
- Exibir rolagens para os membros da campanha.

### Fórmulas aceitas

```txt
1d20
1d20+5
2d6+3
4d6
1d8+2
1d100
```

### Resultado salvo

```json
{
  "formula": "2d6+3",
  "rolls": [4, 2],
  "modifier": 3,
  "total": 9
}
```

---

## 14.7 Combate simples

### Funcionalidades

- Criar combate dentro da campanha;
- Adicionar personagens ao combate;
- Adicionar inimigos manualmente;
- Definir iniciativa;
- Ordenar participantes por iniciativa;
- Avançar turno;
- Alterar pontos de vida;
- Finalizar combate.

---

## 14.8 Mapa jogável

### Objetivo

Permitir que o mestre crie uma cena com imagem de fundo, grid e tokens, para que jogadores consigam visualizar e mover seus personagens durante a sessão.

### Funcionalidades do mapa no MVP

- Criar cena de mapa dentro da campanha;
- Fazer upload de imagem de fundo;
- Exibir imagem em tela;
- Ativar/desativar grid quadrado;
- Configurar tamanho do grid;
- Ajustar offset do grid;
- Aplicar zoom;
- Arrastar o mapa;
- Adicionar tokens;
- Mover tokens;
- Snap do token no grid;
- Salvar posição dos tokens;
- Mestre move qualquer token;
- Jogador move apenas tokens próprios.

### Fora do escopo do mapa MVP

- Fog of war;
- Iluminação dinâmica;
- Linha de visão;
- Paredes;
- Portas;
- Hex grid;
- Efeitos animados;
- Áudio ambiente;
- Medição avançada;
- Automação de magia.

---

## 14.9 Painel do mestre

### Funcionalidades

- Ver personagens da campanha;
- Ver combates ativos;
- Ver mapas da campanha;
- Criar inimigos simples;
- Criar anotações privadas;
- Acessar rolagens recentes.

---

## 14.10 Anotações

### Funcionalidades

- Criar anotação;
- Editar anotação;
- Excluir anotação;
- Definir anotação como pública ou privada.

### Tipos

- Pública: jogadores podem ver;
- Privada: apenas mestre vê.

---

# 15. Regras de permissão

## 15.1 Campanha

- Apenas membros podem acessar a campanha;
- Apenas o mestre pode editar configurações da campanha;
- Apenas o mestre pode remover membros.

## 15.2 Personagem

- Jogador pode editar seus próprios personagens;
- Mestre pode visualizar personagens da campanha;
- Mestre pode alterar dados de combate quando necessário.

## 15.3 Dados

- Qualquer membro pode rolar dados;
- Rolagens ficam visíveis para membros da campanha.

## 15.4 Combate

- Apenas o mestre cria/finaliza combate;
- Apenas o mestre altera vida de inimigos;
- Mestre pode alterar qualquer participante.

## 15.5 Mapa

- Apenas mestre cria cenas;
- Apenas mestre adiciona/remove tokens;
- Mestre move qualquer token;
- Jogador move apenas tokens vinculados a ele;
- Tokens ocultos são visíveis apenas para o mestre.

## 15.6 Anotações

- Notas públicas são vistas por todos;
- Notas privadas são vistas apenas pelo autor e pelo mestre.

---

# 16. Ordem de desenvolvimento

## Etapa 1 — Base do monorepo

- Criar repositório;
- Configurar pnpm workspace;
- Configurar Turborepo;
- Criar `apps/web`;
- Criar `apps/api`;
- Criar `packages/database`;
- Criar `packages/shared`;
- Criar `packages/ui`;
- Criar `docker-compose.yml`.

## Etapa 2 — Banco, Prisma e Docker

- Subir PostgreSQL com Docker;
- Configurar Prisma;
- Criar schema inicial;
- Rodar primeira migration;
- Configurar seed inicial;
- Criar PrismaService no NestJS.

## Etapa 3 — Autenticação

- Criar cadastro;
- Criar login;
- Criar hash de senha;
- Criar JWT;
- Criar refresh token;
- Criar guard de autenticação;
- Criar tela de login e cadastro no frontend.

## Etapa 4 — Campanhas

- Criar CRUD de campanhas;
- Criar membros de campanha;
- Criar permissões de mestre e jogador;
- Criar dashboard.

## Etapa 5 — Personagens

- Criar CRUD de personagens;
- Criar ficha simples;
- Vincular personagem à campanha.

## Etapa 6 — Dados

- Criar parser de rolagens;
- Criar endpoint de rolagem;
- Criar histórico;
- Adicionar evento em tempo real para rolagens.

## Etapa 7 — Combate

- Criar encontros;
- Criar participantes;
- Ordenar iniciativa;
- Avançar turno;
- Alterar vida;
- Finalizar combate.

## Etapa 8 — Uploads

- Criar endpoint de upload;
- Salvar imagens localmente;
- Usar upload em avatar, campanha, mapa e token.

## Etapa 9 — Mapa jogável

- Criar cenas de mapa;
- Renderizar imagem com React Konva;
- Renderizar grid;
- Criar tokens;
- Arrastar tokens;
- Aplicar snap no grid;
- Salvar posição;
- Sincronizar movimento via Socket.IO.

## Etapa 10 — Integração mapa + combate

- Vincular token a personagem;
- Vincular token a combatente;
- Destacar token do turno atual;
- Atualizar vida no token pelo combate.

## Etapa 11 — Polimento

- Melhorar UI;
- Melhorar responsividade;
- Criar loading states;
- Criar mensagens de erro;
- Ajustar permissões;
- Revisar fluxo completo.

---

# 17. Requisitos funcionais

## RF01 — Cadastro de usuário

O sistema deve permitir que um usuário crie uma conta com e-mail e senha.

## RF02 — Login

O sistema deve permitir que o usuário faça login.

## RF03 — Criar campanha

O sistema deve permitir que um usuário autenticado crie uma campanha.

## RF04 — Gerenciar membros

O mestre deve poder adicionar e remover jogadores da campanha.

## RF05 — Criar personagem

O usuário deve poder criar personagens.

## RF06 — Vincular personagem à campanha

O jogador deve poder vincular um personagem a uma campanha da qual participa.

## RF07 — Rolar dados

O sistema deve permitir rolagens como `1d20`, `1d20+5` e `2d6+3`.

## RF08 — Registrar histórico

O sistema deve salvar o histórico de rolagens da campanha.

## RF09 — Criar combate

O mestre deve poder criar um combate dentro da campanha.

## RF10 — Controlar turnos

O mestre deve poder avançar os turnos do combate.

## RF11 — Criar mapa

O mestre deve poder criar uma cena de mapa dentro da campanha.

## RF12 — Upload de mapa

O mestre deve poder enviar uma imagem para ser usada como fundo da cena.

## RF13 — Adicionar tokens

O mestre deve poder adicionar tokens ao mapa.

## RF14 — Mover tokens

Usuários autorizados devem poder mover tokens no mapa.

## RF15 — Salvar posição

O sistema deve salvar a posição dos tokens após movimentação.

## RF16 — Anotações

Usuários devem poder criar anotações públicas ou privadas dentro da campanha.

## RF17 — Tempo real

O sistema deve sincronizar rolagens, movimentos de token e alterações de combate entre membros da campanha.

---

# 18. Requisitos não funcionais

## RNF01 — Interface responsiva

A aplicação deve funcionar bem em desktop. Mobile pode ser suportado parcialmente no MVP, mas o mapa será priorizado para desktop.

## RNF02 — Segurança

Usuários só podem acessar campanhas das quais são membros.

## RNF03 — Performance do mapa

O mapa deve suportar pelo menos:

- 1 imagem de fundo;
- 1 grid;
- 30 tokens simultâneos;
- zoom e pan sem travamentos graves.

## RNF04 — Persistência

Dados importantes precisam ser salvos no PostgreSQL:

- usuários;
- campanhas;
- personagens;
- rolagens;
- combates;
- mapas;
- tokens;
- anotações;
- uploads.

## RNF05 — Organização

O módulo de mapa deve ser isolado em componentes próprios para não misturar regra visual com regra de campanha.

## RNF06 — Ambiente local reproduzível

O projeto deve poder ser executado localmente com Docker e comandos documentados.

---

# 19. Fora do escopo do MVP

Estas funcionalidades não entram na primeira versão:

- Marketplace;
- Biblioteca completa de livros;
- Conteúdo oficial protegido;
- Sistema completo de magias automatizadas;
- Criação avançada de personagem com regras automáticas;
- Fog of war;
- Iluminação dinâmica;
- Linha de visão;
- Paredes e portas;
- Áudio ambiente;
- Chat de voz;
- Upload de músicas;
- Sistema de assinatura;
- App mobile;
- Hex grid;
- Automação completa de combate;
- Integração com IA.

---

# 20. Versões futuras

## Versão 1.1

- Ping no mapa;
- Medidor de distância;
- Barra de vida visual no token;
- Melhor integração entre ficha e combate.

## Versão 1.2

- Fog of war manual;
- Áreas de magia;
- Templates circulares, cones e linhas;
- Condições visuais no token.

## Versão 1.3

- Biblioteca de monstros personalizados;
- Biblioteca de itens;
- Biblioteca de magias personalizadas;
- Exportação de personagem em PDF.

## Versão 2.0

- Iluminação;
- Linha de visão;
- Paredes;
- Portas;
- Sistema de permissões avançado no mapa.

## Versão 3.0

- Storage S3/R2;
- Deploy com containers;
- Redis para eventos em tempo real escaláveis;
- Observabilidade;
- Testes automatizados mais completos;
- Sistema de assinatura, se o projeto evoluir comercialmente.

---

# 21. Critério geral de sucesso do MVP

O MVP será considerado pronto quando for possível realizar este fluxo completo:

1. Um mestre cria uma conta;
2. O mestre cria uma campanha;
3. O mestre adiciona jogadores;
4. Um jogador cria um personagem;
5. O jogador vincula o personagem à campanha;
6. O mestre cria uma cena de mapa;
7. O mestre adiciona uma imagem de fundo;
8. O mestre adiciona tokens ao mapa;
9. O jogador move seu token;
10. O grupo realiza rolagens de dados;
11. O mestre inicia um combate;
12. O mestre controla iniciativa e pontos de vida;
13. O mapa reflete movimentações e alterações importantes;
14. A sessão pode ser jogada usando o Tavern Forge.

---

# 22. Resumo final

O MVP do Tavern Forge será uma plataforma web full-stack com:

- monorepo;
- Next.js;
- NestJS;
- Prisma;
- PostgreSQL;
- Docker;
- autenticação própria;
- upload próprio;
- Socket.IO;
- campanhas;
- personagens;
- rolagens de dados;
- combate simples;
- mapa jogável com imagem, grid e tokens;
- anotações da campanha;
- painel básico do mestre.

A frase que melhor define esta versão é:

> **Tavern Forge MVP é uma mesa digital full-stack para RPG de mesa, construída em monorepo, com campanhas, personagens, dados, combate e mapa jogável integrado em uma única aplicação.**
