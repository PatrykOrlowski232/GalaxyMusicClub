import { clearSession, getSessionUser } from "@/lib/auth";
import { jsonError, jsonOk } from "@/lib/api";
import {
  confirmPhoneCode,
  deleteOwnAccount,
  getOwnProfile,
  startEmailVerification,
  startPhoneVerification,
  updateOwnProfile,
} from "@/server/lobby-social";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return jsonError("Wymagane logowanie.", 401);
  try {
    return jsonOk({ profile: await getOwnProfile(user.id) });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Nie pobrano profilu.";
    return jsonError(msg, 400);
  }
}

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) return jsonError("Wymagane logowanie.", 401);
  try {
    const body = (await request.json()) as Record<string, unknown>;
    if (body.action === "verify-email") {
      return jsonOk(await startEmailVerification(user.id));
    }
    if (body.action === "verify-phone") {
      return jsonOk(await startPhoneVerification(user.id, String(body.phone ?? "")));
    }
    if (body.action === "confirm-phone") {
      return jsonOk({ profile: await confirmPhoneCode(user.id, String(body.code ?? "")) });
    }
    const profile = await updateOwnProfile(user.id, {
      displayName: typeof body.displayName === "string" ? body.displayName : undefined,
      bio: typeof body.bio === "string" ? body.bio : undefined,
      interests: typeof body.interests === "string" ? body.interests : undefined,
      musicPrefs: typeof body.musicPrefs === "string" ? body.musicPrefs : undefined,
      avatarUrl: typeof body.avatarUrl === "string" ? body.avatarUrl : undefined,
      ageConfirmed: typeof body.ageConfirmed === "boolean" ? body.ageConfirmed : undefined,
    });
    return jsonOk({ profile });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Nie zapisano profilu.";
    return jsonError(msg, 400);
  }
}

export async function DELETE() {
  const user = await getSessionUser();
  if (!user) return jsonError("Wymagane logowanie.", 401);
  try {
    await deleteOwnAccount(user.id);
    await clearSession();
    return jsonOk({ ok: true });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Nie usunięto konta.";
    return jsonError(msg, 400);
  }
}
