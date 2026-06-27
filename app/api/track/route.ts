import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { DEMO_BOOKINGS, type Booking } from "@/lib/types";

function normalizePhone(p: string) {
  return p.replace(/[\s\-()+]/g, "");
}

export async function POST(req: Request) {
  const { tracking_number, phone } = await req.json().catch(() => ({}));
  if (!tracking_number || !phone) {
    return NextResponse.json(
      { error: "Both Tracking ID and Phone Number are required." },
      { status: 400 }
    );
  }

  const sb = createServiceClient();
  if (sb) {
    const { data, error } = await sb.rpc("lookup_booking_by_phone", {
      p_tracking_number: tracking_number.trim(),
      p_phone: normalizePhone(phone),
    });
    if (error) {
      console.error(error);
      return NextResponse.json({ error: "Lookup failed." }, { status: 500 });
    }
    const row = Array.isArray(data) ? data[0] : data;
    if (!row) {
      return NextResponse.json({ error: "No matching booking found." }, { status: 404 });
    }
    const booking: Booking = {
      id: row.booking_id,
      booking_id: row.booking_id,
      tracking_number: row.tracking_number,
      client_name: row.client_name,
      client_email: row.client_email,
      client_phone: row.client_phone,
      event_type: row.event_type,
      shoot_date: row.shoot_date,
      booking_date: row.booking_date,
      expected_delivery_date: row.expected_delivery_date,
      current_stage: row.current_stage,
      edited_photos: row.edited_photos,
      total_photos: row.total_photos,
      album_progress: row.album_progress,
      video_progress: row.video_progress,
      deliverables: row.deliverables,
      download_url: row.download_url,
      updates: (row.updates ?? []).map((u: { date: string; note: string }) => ({
        date: u.date,
        note: u.note,
      })),
    };
    return NextResponse.json({ booking });
  }

  // Demo fallback
  const normPhone = normalizePhone(phone);
  const match = DEMO_BOOKINGS.find(
    (b) =>
      b.tracking_number.toLowerCase() === tracking_number.trim().toLowerCase() &&
      normalizePhone(b.client_phone ?? "") === normPhone
  );
  if (!match) {
    return NextResponse.json(
      { error: "No matching booking found. Try demo: TRK-A7K9D2 / +91 98765 43210" },
      { status: 404 }
    );
  }
  return NextResponse.json({ booking: match });
}
