import fs from "node:fs";
import { randomInt } from "node:crypto";
import { and, eq, isNull } from "drizzle-orm";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { db } from "@/db";
import {
  eventTicketLevels,
  events,
  ticketTypes,
  tickets,
} from "@/db/schema";
import { formatEventDateTimePl, toEventIso } from "@/lib/datetime";

function eventTitle(
  title: string | null,
  description: string | null,
  eventId: number,
) {
  return (
    title?.trim() ||
    description?.trim().slice(0, 80) ||
    `Event #${eventId}`
  );
}

export type TicketView = {
  id: number;
  number: string;
  price: string;
  ticketType: string;
  eventId: number;
  eventTitle: string;
  eventStartsAt: string;
  isRealized: boolean;
  cancelledAt: string | null;
};

function resolveFontPath() {
  const candidates = [
    "C:\\Windows\\Fonts\\arial.ttf",
    "C:\\Windows\\Fonts\\segoeui.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

export async function getTicketForOwner(
  ticketId: number,
  ownerId: number,
): Promise<TicketView | null> {
  const [row] = await db
    .select({
      id: tickets.id,
      number: tickets.number,
      price: tickets.price,
      isRealized: tickets.isRealized,
      cancelledAt: tickets.cancelledAt,
      eventId: events.id,
      eventStartsAt: events.startsAt,
      eventTitle: events.title,
      eventDescription: events.description,
      ticketType: ticketTypes.name,
    })
    .from(tickets)
    .innerJoin(events, eq(tickets.eventId, events.id))
    .innerJoin(eventTicketLevels, eq(tickets.ticketLevelId, eventTicketLevels.id))
    .innerJoin(ticketTypes, eq(eventTicketLevels.ticketTypeId, ticketTypes.id))
    .where(and(eq(tickets.id, ticketId), eq(tickets.ownerId, ownerId)))
    .limit(1);

  if (!row) return null;

  return {
    id: row.id,
    number: row.number,
    price: String(row.price),
    ticketType: row.ticketType,
    eventId: row.eventId,
    eventTitle: eventTitle(
      row.eventTitle,
      row.eventDescription,
      row.eventId,
    ),
    eventStartsAt: toEventIso(row.eventStartsAt) ?? "",
    isRealized: row.isRealized,
    cancelledAt:
      row.cancelledAt instanceof Date
        ? row.cancelledAt.toISOString()
        : row.cancelledAt
          ? String(row.cancelledAt)
          : null,
  };
}

const TICKET_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateTicketNumber(eventId: number) {
  let rand = "";
  for (let i = 0; i < 10; i++) {
    rand += TICKET_ALPHABET[randomInt(TICKET_ALPHABET.length)];
  }
  return `GLX-${eventId}-${rand}`;
}

export async function renderTicketPdf(ticket: TicketView): Promise<Buffer> {
  const fontPath = resolveFontPath();
  const qrPng = await QRCode.toBuffer(ticket.number, {
    type: "png",
    width: 280,
    margin: 1,
    errorCorrectionLevel: "M",
  });

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 48, size: "A4" });
    const chunks: Buffer[] = [];
    doc.on("data", (c) => chunks.push(c as Buffer));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    if (fontPath) {
      doc.registerFont("Body", fontPath);
      doc.font("Body");
    }

    const when = ticket.eventStartsAt
      ? formatEventDateTimePl(ticket.eventStartsAt)
      : "—";

    doc.rect(0, 0, doc.page.width, 90).fill("#0a0614");
    doc.fillColor("#ffffff").fontSize(22).text("GALAXY MUSIC CLUB", 48, 32, {
      width: doc.page.width - 96,
      align: "center",
    });
    doc.fontSize(10).fillColor("#e91e8c").text("Gdańsk · Tkacka 9/10", {
      align: "center",
    });

    doc.fillColor("#000000").moveDown(3);
    doc.fontSize(16).text("Bilet wstępu", { align: "center" });
    doc.moveDown(0.8);
    doc.fontSize(20).text(ticket.eventTitle, { align: "center" });
    doc.moveDown(0.4);
    doc.fontSize(12).fillColor("#333").text(when, { align: "center" });
    doc.moveDown(0.3);
    doc.text(`${ticket.ticketType} · ${ticket.price} zł`, { align: "center" });

    const qrX = (doc.page.width - 180) / 2;
    doc.image(qrPng, qrX, doc.y + 24, { width: 180, height: 180 });
    doc.y += 210;

    doc.fillColor("#000").fontSize(14).text(ticket.number, { align: "center" });
    doc.moveDown(0.6);
    doc.fontSize(9).fillColor("#666").text(
      "Pokaż ten kod przy wejściu. Bilet jest jednorazowy i przypisany do konta właściciela.",
      { align: "center", width: doc.page.width - 96 },
    );

    if (ticket.isRealized) {
      doc.moveDown(1);
      doc.fillColor("#b91c1c").fontSize(12).text("BILET ZREALIZOWANY", {
        align: "center",
      });
    }
    if (ticket.cancelledAt) {
      doc.moveDown(1);
      doc.fillColor("#b91c1c").fontSize(12).text("BILET ANULOWANY", {
        align: "center",
      });
    }

    doc.end();
  });
}

/** Sprawdza, czy bilet jest aktywny (do pokazywania / PDF). */
export function assertTicketAccessible(ticket: TicketView) {
  if (ticket.cancelledAt) throw new Error("Bilet został anulowany.");
}
