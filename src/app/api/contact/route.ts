import { NextResponse } from "next/server";

import { makeId, readStore, writeStore } from "@/lib/admin-store";
import { sendClientConfirmationEmail, sendContactNotification } from "@/lib/email";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 2000;

function sanitizeText(value: unknown, maxLength: number) {
  return String(value ?? "").replace(/[<>]/g, "").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const clientId = getClientIdentifier(request);
    const limit = checkRateLimit(`contact:${clientId}`, 5, 10 * 60 * 1000);

    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Trop de demandes envoyées. Veuillez réessayer plus tard." },
        { status: 429 },
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, MAX_MESSAGE_LENGTH);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Nom, email, objet et message sont requis." },
        { status: 400 },
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Le message doit contenir au moins 10 caractères." },
        { status: 400 },
      );
    }

    const store = await readStore();
    const messages = Array.isArray(store.messages) ? store.messages : [];
    const newMessage = {
      id: makeId("msg"),
      name,
      email,
      phone,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    messages.push(newMessage);
    store.messages = messages;
    await writeStore(store);

    const adminEmailResult = await sendContactNotification({
      name,
      email,
      phone,
      subject,
      message,
    });
    const clientEmailResult = await sendClientConfirmationEmail({
      name,
      email,
      phone,
      subject,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Votre demande a bien été enregistrée. Nous vous répondrons rapidement.",
        emailSent: adminEmailResult.sent || clientEmailResult.sent,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Impossible d'envoyer votre demande pour le moment." },
      { status: 500 },
    );
  }
}
