import { and, desc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { lobbyMembers, lobbyNotifications } from "@/db/schema";

export async function notifyUser(input: {
  userId: number;
  lobbyId?: number | null;
  kind: string;
  title: string;
  body: string;
}) {
  await db.insert(lobbyNotifications).values({
    userId: input.userId,
    lobbyId: input.lobbyId ?? null,
    kind: input.kind,
    title: input.title,
    body: input.body,
  });
}

export async function notifyLobbyMembers(
  lobbyId: number,
  input: { kind: string; title: string; body: string; exceptUserId?: number },
) {
  const members = await db
    .select({ userId: lobbyMembers.userId })
    .from(lobbyMembers)
    .where(and(eq(lobbyMembers.lobbyId, lobbyId), eq(lobbyMembers.status, "joined")));

  for (const member of members) {
    if (input.exceptUserId && member.userId === input.exceptUserId) continue;
    await notifyUser({
      userId: member.userId,
      lobbyId,
      kind: input.kind,
      title: input.title,
      body: input.body,
    });
  }
}

export async function listUserNotifications(userId: number) {
  return db
    .select()
    .from(lobbyNotifications)
    .where(eq(lobbyNotifications.userId, userId))
    .orderBy(desc(lobbyNotifications.createdAt))
    .limit(50);
}

export async function markNotificationsRead(userId: number) {
  await db
    .update(lobbyNotifications)
    .set({ readAt: new Date() })
    .where(and(eq(lobbyNotifications.userId, userId), isNull(lobbyNotifications.readAt)));
}
