// ============================================
// SUPABASE CONNECTION — backend/js/supabase.js
// ============================================
// NOTE: Resend email config lives in the Edge Function / admin files.
// Verified sending domain: send.ticketsresel.online
// Correct `from` format: "Ticket Transfer <noreply@send.ticketsresel.online>"
// Do NOT use onboarding@resend.dev (test-only, 403 on external recipients).
// ============================================

const SUPABASE_URL = "https://ufvwttgymcimgdrsgfrz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yH-_av80rvwK5uFLRMaXnw_KPMp_JJ6";

// Replace the CDN's library global with our initialized client
window.supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ---------- helpers ----------

function getTokenFromUrl() {
  return new URLSearchParams(window.location.search).get("token");
}

function formatMoney(amount, currency = "KES") {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr, timeStr) {
  if (!dateStr) return "TBA";
  const d = new Date(dateStr + (timeStr ? "T" + timeStr : ""));
  return d.toLocaleString("en-KE", {
    weekday: "short", year: "numeric", month: "short",
    day: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function toast(message, type = "info") {
  const el = document.createElement("div");
  el.className = "toast toast-" + type;
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add("show"), 10);
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

async function requireAuth() {
  const { data: { session } } = await window.supabase.auth.getSession();
  if (!session) {
    window.location.href = "login.html";
    return null;
  }
  return session;
}

async function logout() {
  await window.supabase.auth.signOut();
  window.location.href = "login.html";
}
