import { Prisma } from "../../prisma/generated/prisma";

export function isError(err: unknown): err is Error {
  return err instanceof Error;
}

export function isPrismaClientKnownRequestError(
  err: unknown,
): err is Prisma.PrismaClientKnownRequestError {
  return err instanceof Prisma.PrismaClientKnownRequestError;
}
