// // lib/prisma.ts
// import { PrismaClient } from "@prisma/client";
// import { withAccelerate } from "@prisma/extension-accelerate";

// declare global {
//   // allow global var in dev to avoid multiple instances
//   // eslint-disable-next-line no-var
//   var __prisma: PrismaClient | undefined;
// }

// const _client = new PrismaClient().$extends(withAccelerate());

// export const prisma = global.__prisma ?? _client;

// if (process.env.NODE_ENV !== "production") global.__prisma = prisma;

// export default prisma;

// lib/prisma.ts
import { PrismaClient } from "@prisma/client";
import { withAccelerate } from "@prisma/extension-accelerate";

// Create an extended client type
type ExtendedPrismaClient = ReturnType<typeof extendPrisma>

// helper to apply extension
function extendPrisma() {
  return new PrismaClient().$extends(withAccelerate())
}

// Declare global type for dev hot-reload
declare global {
  // eslint-disable-next-line no-var
  var __prisma: ExtendedPrismaClient | undefined
}

const _client = extendPrisma()

export const prisma = global.__prisma ?? _client

if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma
}

export default prisma
