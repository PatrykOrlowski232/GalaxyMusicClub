import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { isLobbyCategory, normalizeLobbyCategory } from "@/lib/lobbies";
import { createUserLobby, listPublishedLobbies } from "@/server/lobbies";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryRaw = searchParams.get("category") ?? "all";
    const category =
      categoryRaw === "all"
        ? "all"
        : isLobbyCategory(categoryRaw)
          ? normalizeLobbyCategory(categoryRaw)
          : null;
    if (!category) return jsonError("Nieprawidłowa kategoria.", 400);

    const ageRaw = searchParams.get("age");
    const age = ageRaw ? Number(ageRaw) : null;
    const user = await getSessionUser();
    const lobbies = await listPublishedLobbies({
      category,
      userId: user?.id ?? null,
      date: searchParams.get("date"),
      language: searchParams.get("language"),
      age: age && Number.isFinite(age) ? age : null,
      invite: searchParams.get("invite"),
    });
    return jsonOk({ lobbies });
  } catch (error) {
    if (isDbUnavailable(error)) {
      return jsonError("Baza danych niedostępna.", 503);
    }
    console.error(error);
    return jsonError("Nie udało się pobrać lobby.", 500);
  }
}

const createSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(2000).optional(),
  criteria: z.string().max(2000).optional(),
  category: z.string().refine(isLobbyCategory, "Nieprawidłowy rodzaj lobby."),
  startsAt: z.string().min(1),
  drinkName: z.string().min(1).max(100),
  drinkPrice: z.number().positive(),
  capacity: z.number().int().min(2).max(10),
  minCapacity: z.number().int().min(2).max(10).optional(),
  ageMin: z.number().int().min(18).max(99).nullable().optional(),
  ageMax: z.number().int().min(18).max(99).nullable().optional(),
  language: z.string().max(40).nullable().optional(),
  musicPrefs: z.string().max(200).nullable().optional(),
  budget: z.string().max(80).nullable().optional(),
  tags: z.string().max(300).nullable().optional(),
  visibility: z.enum(["public", "private"]).optional(),
  joinMode: z.enum(["auto", "approval"]).optional(),
});

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Zaloguj się, aby utworzyć lobby.", 401);
    const body = createSchema.parse(await request.json());
    const category = normalizeLobbyCategory(body.category);
    if (!category) return jsonError("Nieprawidłowy rodzaj lobby.", 400);
    const id = await createUserLobby(user.id, { ...body, category });
    return jsonOk({ id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError(error.issues[0]?.message ?? "Nieprawidłowe dane.");
    }
    if (isDbUnavailable(error)) return jsonError("Baza danych niedostępna.", 503);
    const msg = error instanceof Error ? error.message : "Nie utworzono lobby.";
    console.error(error);
    return jsonError(msg, 400);
  }
}
