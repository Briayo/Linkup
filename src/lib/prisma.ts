// src/lib/prisma.ts
import { PrismaClient } from "@/generated/prisma"; // 🔑 Point directly to where it's being generated

const prismaClientSingleton = () => {
  return new PrismaClient();
};
// ... rest of your file stays the same

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;