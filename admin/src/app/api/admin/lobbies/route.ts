import { z } from "zod";
import { requireStaff } from "@/lib/staff";
import { isDbUnavailable, jsonError, jsonOk } from "@/lib/api";
import { isLobbyCategory, normalizeLobbyCategory } from "@/lib/lobbies";
import { writeAudit } from "@/server/admin";
import {
  adminCreateLobby,
  adminDeleteLobby,
  adminListLobbies,
  adminListLobbyMembers,
  adminUpdateLobby,
} from "@/server/lobbies";
import { listOpenReports, resolveReport, setUserBlocked } from "@/server/lobby-social";

export async function GET(request: Request) {
  try {
    const { error } = await requireStaff();
    if (error) return error;
    const lobbyId = Number(new URL(request.url).searchParams.get("members"));
    if (lobbyId) {
      return jsonOk({ members: await adminListLobbyMembers(lobbyId) });
    }
    return jsonOk({
      lobbies: await adminListLobbies(),
      reports: await listOpenReports(),
    });
  } catch (err) {
    if (isDbUnavailable(err)) return jsonError("Baza niedostępna.", 503);
    console.error(err);
    return jsonError("Błąd lobby.", 500);
  }
}

const createSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  criteria: z.string().max(2000).optional(),
  category: z.string().refine(isLobbyCategory, "Nieprawidłowy rodzaj lobby."),
  startsAt: z.string().min(1),
  drinkName: z.string().min(1).max(100),
  drinkPrice: z.number().positive(),
  capacity: z.number().int().min(2).max(10),
  minCapacity: z.number().int().min(2).max(10).optional(),
  freeEntry: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  language: z.string().max(40).nullable().optional(),
  tableLabel: z.string().max(40).nullable().optional(),
  hostUserId: z.number().int().positive().nullable().optional(),
});

export async function POST(request: Request) {
  try {
    const { user, error } = await requireStaff();
    if (error || !user) return error;
    const body = createSchema.parse(await request.json());
    const category = normalizeLobbyCategory(body.category);
    if (!category) return jsonError("Nieprawidłowy rodzaj lobby.");
    const id = await adminCreateLobby({ ...body, category });
    await writeAudit({
      userId: user.id,
      action: "CREATE",
      entityType: "lobbies",
      entityId: id,
      newValue: body,
    });
    return jsonOk({ id }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) return jsonError(err.issues[0]?.message ?? "Dane.");
    if (isDbUnavailable(err)) return jsonError("Baza niedostępna.", 503);
    console.error(err);
    return jsonError(err instanceof Error ? err.message : "Nie utworzono lobby.", 500);
  }
}

const updateSchema = createSchema.partial().extend({
  id: z.number().int().positive(),
  status: z.string().optional(),
  reportId: z.number().int().positive().optional(),
  blockUserId: z.number().int().positive().optional(),
  blocked: z.boolean().optional(),
});

export async function PATCH(request: Request) {
  try {
    const { user, error } = await requireStaff();
    if (error || !user) return error;
    const body = updateSchema.parse(await request.json());
    if (body.reportId) {
      await resolveReport(body.reportId);
      return jsonOk({ ok: true });
    }
    if (body.blockUserId != null && body.blocked != null) {
      await setUserBlocked(body.blockUserId, body.blocked);
      return jsonOk({ ok: true });
    }
    const { id, reportId: _r, blockUserId: _b, blocked: _bl, category, ...data } = body;
    await adminUpdateLobby(id, {
      ...data,
      category: category ? normalizeLobbyCategory(category) ?? undefined : undefined,
    });
    await writeAudit({
      userId: user.id,
      action: "UPDATE",
      entityType: "lobbies",
      entityId: id,
      newValue: data,
    });
    return jsonOk({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) return jsonError(err.issues[0]?.message ?? "Dane.");
    if (isDbUnavailable(err)) return jsonError("Baza niedostępna.", 503);
    console.error(err);
    return jsonError("Nie zaktualizowano lobby.", 500);
  }
}

const deleteSchema = z.object({ id: z.number().int().positive() });

export async function DELETE(request: Request) {
  try {
    const { user, error } = await requireStaff();
    if (error || !user) return error;
    const body = deleteSchema.parse(await request.json());
    await adminDeleteLobby(body.id);
    await writeAudit({
      userId: user.id,
      action: "DELETE",
      entityType: "lobbies",
      entityId: body.id,
    });
    return jsonOk({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) return jsonError(err.issues[0]?.message ?? "Dane.");
    if (isDbUnavailable(err)) return jsonError("Baza niedostępna.", 503);
    console.error(err);
    return jsonError("Nie anulowano lobby.", 500);
  }
}
