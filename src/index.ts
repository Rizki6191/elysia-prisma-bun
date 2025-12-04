import { Elysia, t } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { cors } from "@elysiajs/cors";
import { PrismaClient } from "../generated/prisma";  // Default import, no custom path!
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// Connection pool dari .env
const connectionString = process.env.DATABASE_URL!;
if (!connectionString) {
  throw new Error("DATABASE_URL not set in .env");
}
const pool = new Pool({ connectionString });

// Adapter untuk direct connect (Prisma 7 required)
const adapter = new PrismaPg(pool);

// PrismaClient dengan adapter (no custom output needed)
const prisma = new PrismaClient({ adapter });

const app = new Elysia()
  .use(cors({ origin: true, credentials: true }))
  .use(swagger({
    path: "/docs",
    documentation: {
      info: { title: "Elysia + Prisma 7 API", version: "1.0" },
      tags: [{ name: "Users", description: "User endpoints" }],
    },
  }))
  .get("/", () => "Hello Elysia + Prisma 7 + PostgreSQL! 🚀")

  // Test route: Get all users
  .get("/users", async () => await prisma.user.findMany(), {
    detail: { tags: ["Users"], summary: "List all users" },
  })

  .post("/users", async ({ body }) => {
    return await prisma.user.create({
      data: body,                   
    });
  }, {
    body: t.Object({
      name: t.Optional(t.String()),
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 6 }),
    }),
    detail: {
      tags: ["Users"],
      summary: "Create new user",
    },
  })

  .listen(3000);

console.log(`🦊 Elysia at http://${app.server?.hostname}:${app.server?.port}`);
console.log(`📚 Swagger: http://${app.server?.hostname}:${app.server?.port}/docs`);