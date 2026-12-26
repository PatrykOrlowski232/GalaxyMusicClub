import { NextResponse } from "next/server";
import { getAppUrl } from "@/lib/stripe";
import { confirmEmailToken } from "@/server/lobby-social";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  try {
    await confirmEmailToken(token);
    return NextResponse.redirect(new URL("/konto?verified=1", getAppUrl()));
  } catch {
    return NextResponse.redirect(new URL("/konto?verified=0", getAppUrl()));
  }
}
