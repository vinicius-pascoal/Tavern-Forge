# Tavern Forge

Monorepo do MVP do Tavern Forge, seguindo a etapa 1 do plano em `tavern-forge-mvp.md`.

## Etapa 1

- pnpm workspace configurado.
- Turborepo configurado.
- `apps/web` criado com Next.js.
- `apps/api` criado com NestJS.
- `packages/database`, `packages/shared`, `packages/ui` e `packages/config` criados.
- `docker-compose.yml` criado para PostgreSQL, API e Web.

## Comandos

```bash
pnpm install
pnpm dev
```

Para subir o ambiente local com Docker:

```bash
pnpm docker:up
```

Copie `.env.example` para `.env` antes de rodar Prisma ou a API localmente fora do Docker.
