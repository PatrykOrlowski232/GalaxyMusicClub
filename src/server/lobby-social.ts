import { randomInt } from "node:crypto";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  lobbyMembers,
  lobbyMessages,
  lobbySurveys,
  userBlocks,
  userReports,
  users,
} from "@/db/schema";
import { sendTransactionalEmail } from "@/lib/mail";
import { getAppUrl } from "@/lib/stripe";
import { assertLobbyUser, isBlockedBetween } from "@/server/lobby-access";

export async function getOwnProfile(userId: number) {
  const user = await assertLobbyUser(userId);
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    bio: user.bio,
    interests: user.interests,
    musicPrefs: user.musicPrefs,
    phone: user.phone,
    phoneVerified: Boolean(user.phoneVerified),
    emailVerified: Boolean(user.emailVerified),
    ageConfirmed: Boolean(user.ageConfirmed),
    avatarUrl: user.avatarUrl,
    isNewsletterMember: Boolean(user.isNewsletterMember),
  };
}

export async function updateOwnProfile(
  userId: number,
  data: {
    displayName?: string | null;
    bio?: string | null;
    interests?: string | null;
    musicPrefs?: string | null;
    avatarUrl?: string | null;
    ageConfirmed?: boolean;
  },
) {
  await assertLobbyUser(userId);
  await db
    .update(users)
    .set({
      displayName: data.displayName ?? undefined,
      bio: data.bio ?? undefined,
      interests: data.interests ?? undefined,
      musicPrefs: data.musicPrefs ?? undefined,
      avatarUrl: data.avatarUrl ?? undefined,
      ageConfirmed: data.ageConfirmed ?? undefined,
    })
    .where(eq(users.id, userId));
  return getOwnProfile(userId);
}

export async function startEmailVerification(userId: number) {
  const user = await assertLobbyUser(userId);
  const token = `${userId}.${randomInt(100000, 999999)}.${Date.now()}`;
  await db.update(users).set({ emailToken: token }).where(eq(users.id, userId));
  const url = `${getAppUrl()}/api/auth/verify-email?token=${encodeURIComponent(token)}`;
  await sendTransactionalEmail({
    to: user.email,
    subject: "Potwierdź e-mail w Galaxy",
    text: `Potwierdź adres e-mail: ${url}`,
  });
  return { ok: true, previewUrl: process.env.NODE_ENV === "production" ? undefined : url };
}

export async function confirmEmailToken(token: string) {
  const [user] = await db.select().from(users).where(eq(users.emailToken, token)).limit(1);
  if (!user) throw new Error("Link weryfikacyjny jest nieaktualny.");
  await db
    .update(users)
    .set({ emailVerified: true, emailToken: null })
    .where(eq(users.id, user.id));
  return { ok: true };
}

export async function startPhoneVerification(userId: number, phone: string) {
  await assertLobbyUser(userId);
  const code = String(randomInt(100000, 999999));
  await db
    .update(users)
    .set({ phone, phoneCode: code, phoneVerified: false })
    .where(eq(users.id, userId));
  console.info(`[phone verify] user=${userId} code=${code}`);
  return {
    ok: true,
    previewCode: process.env.NODE_ENV === "production" ? undefined : code,
  };
}

export async function confirmPhoneCode(userId: number, code: string) {
  const user = await assertLobbyUser(userId);
  if (!user.phoneCode || user.phoneCode !== code.trim()) {
    throw new Error("Nieprawidłowy kod telefonu.");
  }
  await db
    .update(users)
    .set({ phoneVerified: true, phoneCode: null })
    .where(eq(users.id, userId));
  return getOwnProfile(userId);
}

export async function deleteOwnAccount(userId: number) {
  await assertLobbyUser(userId);
  await db
    .update(users)
    .set({
      email: `deleted-${userId}@galaxy.invalid`,
      displayName: null,
      bio: null,
      interests: null,
      musicPrefs: null,
      phone: null,
      avatarUrl: null,
      password: null,
      googleId: null,
      isNewsletterMember: false,
      deletedAt: new Date(),
    })
    .where(eq(users.id, userId));
}

export async function blockUser(blockerId: number, blockedId: number) {
  if (blockerId === blockedId) throw new Error("Nie możesz zablokować siebie.");
  await db.insert(userBlocks).values({ blockerId, blockedId });
}

export async function reportUser(input: {
  reporterId: number;
  targetUserId?: number | null;
  lobbyId?: number | null;
  reason: string;
}) {
  await db.insert(userReports).values({
    reporterId: input.reporterId,
    targetUserId: input.targetUserId ?? null,
    lobbyId: input.lobbyId ?? null,
    reason: input.reason,
  });
}

export async function listLobbyMessages(lobbyId: number, userId: number) {
  await assertJoined(lobbyId, userId);
  const rows = await db
    .select({
      id: lobbyMessages.id,
      userId: lobbyMessages.userId,
      body: lobbyMessages.body,
      createdAt: lobbyMessages.createdAt,
      displayName: users.displayName,
      email: users.email,
    })
    .from(lobbyMessages)
    .innerJoin(users, eq(lobbyMessages.userId, users.id))
    .where(and(eq(lobbyMessages.lobbyId, lobbyId), eq(lobbyMessages.hidden, false)))
    .orderBy(asc(lobbyMessages.createdAt));

  const visible = [];
  for (const row of rows) {
    if (await isBlockedBetween(userId, row.userId)) continue;
    visible.push({
      id: row.id,
      userId: row.userId,
      body: row.body,
      createdAt: row.createdAt,
      author: row.displayName || row.email.split("@")[0],
    });
  }
  return visible;
}

export async function postLobbyMessage(lobbyId: number, userId: number, body: string) {
  await assertJoined(lobbyId, userId);
  const text = body.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error("Wiadomość musi mieć od 1 do 1000 znaków.");
  }
  await db.insert(lobbyMessages).values({ lobbyId, userId, body: text });
}

export async function hideLobbyMessage(messageId: number) {
  await db.update(lobbyMessages).set({ hidden: true }).where(eq(lobbyMessages.id, messageId));
}

export async function submitLobbySurvey(
  lobbyId: number,
  userId: number,
  rating: number,
  comment?: string,
) {
  await assertJoined(lobbyId, userId);
  if (rating < 1 || rating > 5) throw new Error("Ocena musi być od 1 do 5.");
  await db.insert(lobbySurveys).values({
    lobbyId,
    userId,
    rating,
    comment: comment?.trim() || null,
  });
}

export async function listOpenReports() {
  return db
    .select()
    .from(userReports)
    .where(eq(userReports.status, "open"))
    .orderBy(asc(userReports.createdAt));
}

export async function resolveReport(id: number) {
  await db.update(userReports).set({ status: "closed" }).where(eq(userReports.id, id));
}

export async function setUserBlocked(userId: number, blocked: boolean) {
  await db
    .update(users)
    .set({ blockedAt: blocked ? new Date() : null })
    .where(eq(users.id, userId));
}

async function assertJoined(lobbyId: number, userId: number) {
  await assertLobbyUser(userId);
  const [member] = await db
    .select()
    .from(lobbyMembers)
    .where(
      and(
        eq(lobbyMembers.lobbyId, lobbyId),
        eq(lobbyMembers.userId, userId),
        eq(lobbyMembers.status, "joined"),
      ),
    )
    .limit(1);
  if (!member) throw new Error("Czat jest dostępny dla uczestników lobby.");
}
