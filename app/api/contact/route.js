// Node.js backend route (runs on the server via Next.js API routes).
import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const name = (body?.name || "").trim();
  const email = (body?.email || "").trim();
  const message = (body?.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { message: "Please fill in your name, email and message." },
      { status: 400 }
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  // Persist the message to a local file so submissions aren't lost in dev.
  // (In production you'd send an email or write to a database instead.)
  try {
    const dir = path.join(process.cwd(), "data");
    fs.mkdirSync(dir, { recursive: true });
    const entry = {
      name,
      email,
      message,
      at: new Date().toISOString(),
    };
    fs.appendFileSync(path.join(dir, "messages.log"), JSON.stringify(entry) + "\n");
  } catch (err) {
    // Non-fatal: still acknowledge the user.
    console.error("Could not persist message:", err);
  }

  console.log(`📨 New contact message from ${name} <${email}>`);

  return NextResponse.json({
    message: `Thanks, ${name}! Your message has been received. I'll reply to ${email} soon.`,
  });
}

export async function GET() {
  return NextResponse.json({ status: "ok", endpoint: "contact", method: "POST" });
}
