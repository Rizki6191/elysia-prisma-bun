# Elysia + Bun + Prisma 7 + PostgreSQL Template

Template:
- ElysiaJS
- Bun runtime (1.3+)
- Prisma 7 + @prisma/adapter-pg
- Swagger UI

## Quick Start

```bash
# 1. Clone repo
git clone https://github.com/namarepo/elysia-prisma-bun.git
cd elysia-prisma-bun

# 2. Install dependencies
bun install

# 3. Setup .env
mv .env.example .env
# Edit .env → DATABASE_URL

# 4. Migrate & generate
bunx prisma migrate dev --name init
bunx prisma generate

# 5. Jalankan
bun run dev