import "server-only";
import { and, eq, ne } from "drizzle-orm";
import { db } from "./db";
import { inquiries } from "./db/schema";

export async function notifyAdvisor(inquiry: typeof inquiries.$inferSelect) {
  const { RESEND_API_KEY, INQUIRY_FROM_EMAIL, INQUIRY_TO_EMAIL } = process.env;
  if (inquiry.notification === "sent") return "sent";

  let notification: "unconfigured" | "sent" | "failed" = "unconfigured";
  if (RESEND_API_KEY && INQUIRY_FROM_EMAIL && INQUIRY_TO_EMAIL) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `pe8-inquiry-${inquiry.id}`,
        },
        signal: AbortSignal.timeout(7000),
        body: JSON.stringify({
          from: INQUIRY_FROM_EMAIL,
          to: [INQUIRY_TO_EMAIL],
          reply_to: inquiry.email,
          subject: inquiry.kind === "viewing" ? "New property viewing request" : "New private consultation request",
          text: [
            `Name: ${inquiry.name}`,
            `Email: ${inquiry.email}`,
            `Market: ${inquiry.country}`,
            `Meeting format: ${inquiry.format}`,
            ...(inquiry.mandate ? [`Mandate: ${inquiry.mandate}`] : []),
            ...(inquiry.propertyReference ? [`Property: ${inquiry.propertyReference}`] : []),
            "",
            inquiry.message,
          ].join("\n"),
        }),
      });
      notification = response.ok ? "sent" : "failed";
    } catch {
      notification = "failed";
    }
  }

  await db().update(inquiries).set({ notification })
    .where(and(eq(inquiries.id, inquiry.id), ne(inquiries.notification, "sent")));
  return notification;
}
