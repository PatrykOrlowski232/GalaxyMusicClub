import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { userBlocks, users } from "@/db/schema";

export async function assertLobbyUser(userId: number) {
  const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!user || user.deletedAt) {
    throw new Error("Konto jest niedostępne.");
  }
  if (user.blockedAt) {
    throw new Error("To konto jest zablokowane.");
  }
  return user;
}

export async function isBlockedBetween(a: number, b: number) {
  const rows = await db
    .select()
    .from(userBlocks)
    .where(
      and(
        eq(userBlocks.blockerId, a),
        eq(userBlocks.blockedId, b),
      ),
    )
    .limit(1);
  if (rows.length) return true;
  const reverse = await db
    .select()
    .from(userBlocks)
    .where(and(eq(userBlocks.blockerId, b), eq(userBlocks.blockedId, a)))
    .limit(1);
  return reverse.length > 0;
}
