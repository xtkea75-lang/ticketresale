// Supabase Edge Function: send-ticket-email
// Deploy: supabase functions deploy send-ticket-email
// Auto-injected: SUPABASE_URL, SUPABASE_SECRET_KEYS, SUPABASE_SERVICE_ROLE_KEY
// Custom secrets: RESEND_API_KEY, RESEND_FROM, SITE_URL

import { serve } from "https://deno.land/std@0.203.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const DEFAULT_SITE_URL = "https://ticketresale-production.up.railway.app";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // ---------- 1. Auth: require a logged-in user ----------
    const authHeader = req.headers.get("Authorization") || "";
    const jwt = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!jwt) throw new Error("Missing Authorization header");

    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const RESEND_KEY = Deno.env.get("RESEND_API_KEY")!;
    const FROM = Deno.env.get("RESEND_FROM") || "Ticket Transfer <noreply@send.ticketsresel.online>";
    const SITE_URL = Deno.env.get("SITE_URL") || DEFAULT_SITE_URL;

    let SERVICE_KEY = "";
    const secretKeysEnv = Deno.env.get("SUPABASE_SECRET_KEYS");
    if (secretKeysEnv) {
      try {
        const parsed = JSON.parse(secretKeysEnv);
        SERVICE_KEY = parsed["default"] || Object.values(parsed)[0] || "";
      } catch (e) {
        console.error("Failed to parse SUPABASE_SECRET_KEYS:", e);
      }
    }
    if (!SERVICE_KEY) {
      SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    }
    if (!SERVICE_KEY) throw new Error("No service key available");

    // ---------- 1a. User client: verify the caller's JWT ----------
    const userClient = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { apikey: SERVICE_KEY } },
    });

    const { data: userData, error: userErr } = await userClient.auth.getUser(jwt);
    if (userErr || !userData?.user) {
      throw new Error("Invalid or expired session");
    }

    // ---------- 1b. Admin client: service role ONLY, no user token ----------
    // This client's headers contain ONLY apikey (service key), never Authorization.
    // That's what makes the admin_users query bypass RLS as the service role.
    const adminClient = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { apikey: SERVICE_KEY } },
    });

    const { data: admin, error: adminErr } = await adminClient
      .from("admin_users")
      .select("user_id, role")
      .eq("user_id", userData.user.id)
      .maybeSingle();

    if (adminErr || !admin) {
      throw new Error(
        "Caller is not an admin | adminErr=" + (adminErr?.message || "none") +
        " | userId=" + userData.user.id
      );
    }

    // ---------- 2. Payload ----------
    const body = await req.json();
    const ticket_id = body?.ticket_id;
    if (!ticket_id) throw new Error("Missing ticket_id");

    // ---------- 3. Load ticket (uses adminClient — service role bypasses RLS) ----------
    const { data: ticket, error } = await adminClient
      .from("tickets")
      .select("*")
      .eq("id", ticket_id)
      .maybeSingle();

    if (error || !ticket) {
      throw new Error(
        "Ticket not found. id=" + ticket_id +
        " | err=" + (error?.message || "none") +
        " | code=" + (error?.code || "none")
      );
    }

    const clientLink = `${SITE_URL}/t.html?token=${ticket.access_token}`;

    const ticketType = `${ticket.ticket_tier || ticket.seat_type || "GENERAL ADMISSION"}${ticket.section ? ", SECTION " + ticket.section : ""}`;
    const eventLine = `${ticket.event_name} ${ticket.venue_name || ""} ${formatDate(ticket.event_date_start, ticket.event_time_start)}.`;

    const subject = `You have a ticket transfer to accept: ${eventLine}`;

    const qtySuffix = ticket.quantity && Number(ticket.quantity) > 1 ? ` × ${ticket.quantity}` : "";
    const moneyLine = `${formatMoney(ticket.price, ticket.currency)}${qtySuffix}`;

    const textBody = [
      `You've been sent a ticket!`,
      ``,
      eventLine,
      ``,
      `Ticket Type: ${ticketType}`,
      ``,
      `Amount to Pay: ${moneyLine}`,
      ``,
      `Click below to accept the transfer. After accepting, you will be prompted to pay to unlock your ticket.`,
      ``,
      `Accept Transfer: ${clientLink}`,
      ``,
      `If the button doesn't work, copy this link: ${clientLink}`,
    ].join("\n");

    const html = `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#222;line-height:1.5;">
  <div style="max-width:600px;margin:0 auto;padding:24px;">
    <p style="margin:0 0 16px;font-weight:700;font-size:16px;">You've been sent a ticket!</p>
    <p style="margin:0 0 16px;">${escapeHtml(eventLine)}</p>
    <p style="margin:0 0 16px;"><strong>Ticket Type:</strong> ${escapeHtml(ticketType)}</p>
    <p style="margin:0 0 16px;"><strong>Amount to Pay:</strong> ${escapeHtml(moneyLine)}</p>
    <p style="margin:0 0 16px;">Click below to accept the transfer. After accepting, you will be prompted to pay to unlock your ticket.</p>
    <p style="margin:0 0 16px;text-align:center;">
      <a href="${clientLink}" style="display:inline-block;background:#026CDF;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:700;font-size:15px;">Accept Transfer</a>
    </p>
    <p style="margin:0;color:#555;font-size:13px;">If the button doesn't work, copy this link: ${escapeHtml(clientLink)}</p>
  </div>
</body>
</html>`;

    // ---------- 4. Send via Resend ----------
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [ticket.client_email],
        subject,
        text: textBody,
        html,
      }),
    });

    const resendBody = await resendRes.text();
    if (!resendRes.ok) {
      throw new Error("Resend error (" + resendRes.status + "): " + resendBody);
    }

    // ---------- 5. Mark as sent ----------
    const updates: Record<string, unknown> = { sent_at: new Date().toISOString() };
    if (!ticket.transfer_status) updates.transfer_status = "SENT";
    await adminClient.from("tickets").update(updates).eq("id", ticket.id);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("=== FUNCTION ERROR:", String(err));
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

function escapeHtml(s: string | null | undefined): string {
  return String(s ?? "").replace(/[&<>"']/g, (m) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m] as string)
  );
}
function formatDate(dateStr: string | null, timeStr: string | null): string {
  if (!dateStr) return "TBA";
  const d = new Date(dateStr + (timeStr ? "T" + timeStr : ""));
  return d.toLocaleString("en-KE", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function formatMoney(n: number, c = "KES"): string {
  try {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: c,
      minimumFractionDigits: 0,
    }).format(n);
  } catch {
    return `${c} ${n}`;
  }
}
