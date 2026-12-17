"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import getDb from "@/lib/db";
import {
  ADMIN_COOKIE_MAX_AGE,
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/auth";

export interface FormActionState {
  success: boolean;
  message: string;
}

export async function submitContactForm(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  // Simple honeypot against automated spam bots
  const honeypot = String(formData.get("website") || "").trim();
  if (honeypot) {
    return {
      success: true,
      message: "Thanks! Your enquiry has been received.",
    };
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const suburb = String(formData.get("suburb") || "").trim();
  const service = String(formData.get("service") || "").trim();
  const propertyType = String(formData.get("propertyType") || "").trim();
  const scope = String(formData.get("scope") || "").trim();
  const estimateRange = String(formData.get("estimateRange") || "").trim();
  const source = String(formData.get("source") || "contact-form").trim();
  const message = String(formData.get("message") || "").trim();

  if (name.length > 100)
    return { success: false, message: "Name is too long (max 100 chars)." };
  if (email.length > 120)
    return { success: false, message: "Email is too long (max 120 chars)." };
  if (phone.length > 25)
    return { success: false, message: "Phone number is too long (max 25 chars)." };
  if (suburb.length > 80)
    return { success: false, message: "Suburb is too long (max 80 chars)." };
  if (message.length > 1500)
    return { success: false, message: "Message is too long (max 1500 chars)." };

  if (!email && !phone) {
    return {
      success: false,
      message: "Please provide a phone number or email so we can send your quote.",
    };
  }

  const finalMessage =
    message ||
    (propertyType || scope
      ? `Quote request: ${propertyType || "Property"} — ${scope || "Painting"}${suburb ? ` in ${suburb}` : ""}.`
      : "");

  if (!finalMessage) {
    return {
      success: false,
      message: "Please add a short note about your painting project.",
    };
  }

  try {
    const db = getDb();
    const stmt = db.prepare(`
      INSERT INTO messages (
        name, email, phone, suburb, service, message,
        property_type, scope, estimate_range, source, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      name || "Website Enquiry",
      email,
      phone,
      suburb,
      service || scope || "General",
      finalMessage,
      propertyType || null,
      scope || null,
      estimateRange || null,
      source || "contact-form",
      new Date().toISOString()
    );

    revalidatePath("/admin/dashboard");
    return {
      success: true,
      message:
        "Quote request received! We'll call or email within 24 hours to arrange your free on-site quote.",
    };
  } catch (error) {
    console.error("Database Error:", error);
    return {
      success: false,
      message:
        "Something went wrong saving your request. Please call 0493 332 288 directly.",
    };
  }
}

export async function loginAction(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  if (!isAdminAuthConfigured()) {
    return {
      success: false,
      message:
        "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in environment variables.",
    };
  }

  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");

  if (!verifyAdminCredentials(username, password)) {
    return { success: false, message: "Invalid username or password." };
  }

  const token = createSessionToken(username);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ADMIN_COOKIE_MAX_AGE,
    path: "/",
  });

  return { success: true, message: "" };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  redirect("/admin");
}
