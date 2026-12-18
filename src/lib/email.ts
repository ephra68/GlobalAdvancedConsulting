import nodemailer from "nodemailer";

export type ContactEmailPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

function getMailerConfig() {
  const host = process.env.MAIL_HOST;
  const port = Number(process.env.MAIL_PORT ?? "587");
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  return {
    host,
    port,
    user,
    pass,
    from: process.env.MAIL_FROM || "GLOBAL AC <no-reply@global-ac.com>",
  };
}

async function sendMailWithFallback({
  to,
  replyTo,
  subject,
  text,
  html,
}: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}) {
  const { host, port, user, pass, from } = getMailerConfig();

  if (!host || !user || !pass) {
    console.info("[email] SMTP not configured. Skipping outbound email.", { to, subject });
    return { sent: false, reason: "missing-smtp-config" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const mail = await transporter.sendMail({
    from,
    to,
    replyTo,
    subject,
    text,
    html,
  });

  return { sent: true, messageId: mail.messageId };
}

export async function sendContactNotification(payload: ContactEmailPayload) {
  const to = process.env.MAIL_TO || process.env.ADMIN_EMAIL || "contact@global-ac.com";

  return sendMailWithFallback({
    to,
    replyTo: payload.email,
    subject: `[GLOBAL AC] ${payload.subject}`,
    text: `Nom: ${payload.name}\nEmail: ${payload.email}\nTéléphone: ${payload.phone || "Non renseigné"}\n\nMessage:\n${payload.message}`,
    html: `
      <h2>Nouvelle demande GLOBAL AC</h2>
      <p><strong>Nom:</strong> ${payload.name}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Téléphone:</strong> ${payload.phone || "Non renseigné"}</p>
      <p><strong>Objet:</strong> ${payload.subject}</p>
      <p><strong>Message:</strong></p>
      <div>${payload.message.replace(/\n/g, "<br />")}</div>
    `,
  });
}

export async function sendClientConfirmationEmail(payload: ContactEmailPayload) {
  return sendMailWithFallback({
    to: payload.email,
    subject: "Votre demande a bien été reçue – GLOBAL AC",
    text: `Bonjour ${payload.name},\n\nNous avons bien reçu votre demande concernant : ${payload.subject}.\n\nNotre équipe vous répondra rapidement.\n\nMerci pour votre confiance.\n\nGLOBAL AC`,
    html: `
      <h2>Merci pour votre message</h2>
      <p>Bonjour ${payload.name},</p>
      <p>Nous avons bien reçu votre demande concernant : <strong>${payload.subject}</strong>.</p>
      <p>Notre équipe vous répondra rapidement.</p>
      <p>Cordialement,<br />GLOBAL AC</p>
    `,
  });
}
