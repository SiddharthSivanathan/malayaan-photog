import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.name || !body?.phone) {
    return NextResponse.json({ error: "Name and phone required" }, { status: 400 });
  }

  try {
    const sb = createServiceClient();
    if (sb) {
      await sb.from("enquiries").insert({
        name: body.name,
        email: body.email ?? null,
        phone: body.phone,
        service: body.service ?? null,
        event_date: body.date || null,
        message: body.message ?? null,
      });
    } else {
      console.log("[enquiry]", body);
    }
  } catch (err) {
    console.error("Enquiry save failed", err);
  }

  return NextResponse.json({ ok: true });
}
