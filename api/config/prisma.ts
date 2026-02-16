import { PrismaClient } from "../../prisma/generated/prisma";

const prisma: PrismaClient = new PrismaClient();

process.on("beforeExit", async () => {
  await prisma.$disconnect();
});

export default prisma;
