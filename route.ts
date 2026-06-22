import { db } from "@/db";
import { leads } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const serviceInterest = String(formData.get("serviceInterest") || "").trim();

    if (!fullName || !email || !message || !serviceInterest) {
      return new Response("Missing required fields", { status: 400 });
    }

    await db.insert(leads).values({
      fullName,
      email,
      phone: String(formData.get("phone") || "").trim() || null,
      preferredChannel: "email",
      serviceInterest,
      language: String(formData.get("language") || "bg").slice(0, 8),
      budgetRange: String(formData.get("budgetRange") || "").trim() || null,
      message,
      sourcePage: String(formData.get("sourcePage") || "").trim() || null,
      acceptedPolicy: formData.get("acceptedPolicy") === "on",
      meta: {
        userAgent: request.headers.get("user-agent"),
      },
    });

    return new Response("OK", {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  } catch {
    return new Response("Internal error", { status: 500 });
  }
}
