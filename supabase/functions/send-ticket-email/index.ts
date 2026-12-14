// Supabase Edge Function: send-ticket-email
// Deploy: supabase functions deploy send-ticket-email --no-verify-jwt
// Auto-injected: SUPABASE_URL, SUPABASE_SECRET_KEYS, SUPABASE_SERVICE_ROLE_KEY
// Custom secrets: RESEND_API_KEY, RESEND_FROM

import { serve } from "https://deno.land/std@0.203.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SITE_URL = "https://ticketsresel.online";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const ticket_id = body?.ticket_id;
    console.log("=== RECEIVED ticket_id:", ticket_id);

    if (!ticket_id) throw new Error("Missing ticket_id");

    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const RESEND_KEY = Deno.env.get("RESEND_API_KEY")!;
    const FROM = Deno.env.get("RESEND_FROM") || "Ticket <noreply@send.ticketsresel.online>";

    console.log("=== SITE_URL (hardcoded):", SITE_URL);

    let SERVICE_KEY = "";

    const secretKeysEnv = Deno.env.get("SUPABASE_SECRET_KEYS");
    if (secretKeysEnv) {
      try {
        const parsed = JSON.parse(secretKeysEnv);
        SERVICE_KEY = parsed["default"] || Object.values(parsed)[0] || "";
        console.log("Using key from SUPABASE_SECRET_KEYS, start:", SERVICE_KEY.slice(0, 12));
      } catch (e) {
        console.error("Failed to parse SUPABASE_SECRET_KEYS:", e);
      }
    }

    if (!SERVICE_KEY) {
      SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
      console.log("Using key from SUPABASE_SERVICE_ROLE_KEY, start:", SERVICE_KEY.slice(0, 12));
    }

    if (!SERVICE_KEY) {
      throw new Error("No service key available");
    }

    const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { apikey: SERVICE_KEY } },
    });

    const { data: ticket, error } = await supabase
      .from("tickets")
      .select("*")
      .eq("id", ticket_id)
      .maybeSingle();

    console.log("=== QUERY RESULT:", ticket ? "FOUND id=" + ticket.id : "NOT FOUND");
    console.log("=== QUERY ERROR:", JSON.stringify(error));

    if (error || !ticket) {
      throw new Error(
        "Ticket not found. id=" + ticket_id +
        " | err=" + (error?.message || "none") +
        " | code=" + (error?.code || "none")
      );
    }

    const clientLink = `${SITE_URL}/t.html?token=${ticket.access_token}`;
    console.log("=== CLIENT LINK:", clientLink);
    console.log("=== SENDING TO:", ticket.client_email, "FROM:", FROM);

    const ticketType = `${ticket.ticket_tier || ticket.seat_type || "GENERAL ADMISSION"}${ticket.section ? ", SECTION " + ticket.section : ""}`;
    const eventLine = `${ticket.event_name} ${ticket.venue_name || ""} ${formatDate(ticket.event_date_start, ticket.event_time_start)}.`;

    const subject = `You have a ticket transfer to accept: ${eventLine}`;

    const textBody = [
      `You've been sent a ticket!`,
      ``,
      eventLine,
      ``,
      `Ticket Type: ${ticketType}`,
      ``,
      `Amount to Pay: ${formatMoney(ticket.price, ticket.currency)} ${ticket.quantity || ""}`,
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
    <p style="margin:0 0 16px;"><strong>Amount to Pay:</strong> ${escapeHtml(formatMoney(ticket.price, ticket.currency))} ${escapeHtml(ticket.quantity || "")}</p>
    <p style="margin:0 0 16px;">Click below to accept the transfer. After accepting, you will be prompted to pay to unlock your ticket.</p>
    <p style="margin:0 0 16px;text-align:center;">
      <a href="${clientLink}" style="display:inline-block;background:#026CDF;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:700;font-size:15px;">Accept Transfer</a>
    </p>
    <p style="margin:0;color:#555;font-size:13px;">If the button doesn't work, copy this link: ${escapeHtml(clientLink)}</p>
  </div>
</body>
</html>`;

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
    console.log("=== RESEND STATUS:", resendRes.status);
    console.log("=== RESEND BODY:", resendBody);

    if (!resendRes.ok) {
      throw new Error("Resend error (" + resendRes.status + "): " + resendBody);
    }

    await supabase
      .from("tickets")
      .update({ sent_at: new Date().toISOString() })
      .eq("id", ticket.id);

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
