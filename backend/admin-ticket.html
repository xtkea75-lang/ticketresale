<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Create Ticket — Ticket</title>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<style>
  :root {
    --tm-blue: #026CDF; --tm-blue-dark: #0152a8;
    --tm-black: #1F262D; --tm-gray: #6b7280;
    --tm-light: #f5f7fa; --tm-border: #e2e8f0;
    --radius: 10px; --shadow: 0 4px 14px rgba(31,38,45,0.06);
  }
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    background:var(--tm-light); color:var(--tm-black);
  }
  header {
    background:#fff; border-bottom:1px solid var(--tm-border);
    padding:0 24px; display:flex; align-items:center; justify-content:space-between;
    height:64px; position:sticky; top:0; z-index:100;
  }
  .brand { display:flex; align-items:center; gap:10px; text-decoration:none; color:var(--tm-black); }
  .brand svg { width:30px; height:30px; }
  .brand-name { font-size:18px; font-weight:800; letter-spacing:-0.4px; }
  .btn-outline {
    padding:8px 16px; font-size:13px; font-weight:600; background:#fff;
    border:1px solid var(--tm-border); border-radius:8px; cursor:pointer; color:var(--tm-black);
  }
  .btn-outline:hover { border-color:var(--tm-blue); color:var(--tm-blue); }

  main { max-width:820px; margin:0 auto; padding:32px 24px 80px; }
  .page-head { margin-bottom:24px; }
  .page-head h1 { font-size:24px; font-weight:800; }
  .page-head p { font-size:14px; color:var(--tm-gray); margin-top:4px; }

  .card {
    background:#fff; border:1px solid var(--tm-border);
    border-radius:var(--radius); box-shadow:var(--shadow);
    padding:24px; margin-bottom:20px;
  }
  .card h2 {
    font-size:13px; font-weight:700; text-transform:uppercase;
    letter-spacing:0.6px; color:var(--tm-blue); margin-bottom:18px;
  }
  .grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .grid-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; }
  .full { grid-column:1 / -1; }
  .field label { display:block; font-size:12px; font-weight:700; margin-bottom:6px; }
  .field label .req { color:#dc2626; }
  .field input, .field select, .field textarea {
    width:100%; padding:10px 12px; font-size:14px;
    border:1px solid var(--tm-border); border-radius:8px;
    outline:none; font-family:inherit; transition:border-color 0.2s, box-shadow 0.2s;
  }
  .field input:focus, .field select:focus, .field textarea:focus {
    border-color:var(--tm-blue); box-shadow:0 0 0 3px rgba(2,108,223,0.12);
  }
  .field textarea { resize:vertical; min-height:70px; }

  .actions { display:flex; gap:12px; margin-top:8px; }
  .btn-primary {
    padding:12px 24px; font-size:14px; font-weight:700; color:#fff;
    background:var(--tm-blue); border:none; border-radius:8px; cursor:pointer;
  }
  .btn-primary:hover { background:var(--tm-blue-dark); }
  .btn-primary:disabled { opacity:0.6; cursor:not-allowed; }
  .btn-ghost {
    padding:12px 24px; font-size:14px; font-weight:600; background:#fff;
    border:1px solid var(--tm-border); border-radius:8px; cursor:pointer; color:var(--tm-black);
    text-decoration:none; display:inline-block;
  }
  .btn-ghost:hover { border-color:var(--tm-blue); color:var(--tm-blue); }

  .msg { margin-top:16px; padding:12px 14px; border-radius:8px; font-size:13px; display:none; }
  .msg.show { display:block; }
  .msg.error { background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; }
  .msg.success { background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; }

  .toast {
    position:fixed; bottom:24px; left:50%; transform:translateX(-50%) translateY(20px);
    background:var(--tm-black); color:#fff; padding:12px 20px;
    border-radius:8px; font-size:14px; opacity:0; transition:all 0.3s; z-index:9999;
  }
  .toast.show { opacity:1; transform:translateX(-50%) translateY(0); }

  @media (max-width:640px) { .grid, .grid-3 { grid-template-columns:1fr; } }
</style>
</head>
<body>

<header>
  <a href="admin.html" class="brand">
    <svg viewBox="0 0 24 24" fill="none"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a2 2 0 0 0 0 4v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1a2 2 0 0 0 0-4V8Z" stroke="#026CDF" stroke-width="2" stroke-linejoin="round"/><path d="M12 7v10" stroke="#026CDF" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 3"/></svg>
    <div class="brand-name">Ticket</div>
  </a>
  <a href="admin.html" class="btn-outline" style="text-decoration:none;">← Back to Dashboard</a>
</header>

<main>
  <div class="page-head">
    <h1>Create New Ticket</h1>
    <p>Fill in event details and send the transfer to your client.</p>
  </div>

  <form id="ticketForm">
    <div class="card">
      <h2>Event Information</h2>
      <div class="grid">
        <div class="field full">
          <label>Event Name <span class="req">*</span></label>
          <input type="text" name="event_name" required placeholder="e.g. BTS World Tour" />
        </div>
        <div class="field">
          <label>Category</label>
          <select name="event_category">
            <option value="">— Select —</option>
            <option>Concert</option><option>Sports</option>
            <option>Theater</option><option>Festival</option><option>Other</option>
          </select>
        </div>
        <div class="field">
          <label>Event Image URL (optional)</label>
          <input type="url" name="event_image_url" placeholder="https://..." />
        </div>
        <div class="field full">
          <label>Description</label>
          <textarea name="event_description" placeholder="Short description of the event..."></textarea>
        </div>
        <div class="field"><label>Start Date</label><input type="date" name="event_date_start" /></div>
        <div class="field"><label>Start Time</label><input type="time" name="event_time_start" /></div>
        <div class="field"><label>End Date</label><input type="date" name="event_date_end" /></div>
        <div class="field"><label>End Time</label><input type="time" name="event_time_end" /></div>
        <div class="field"><label>Doors Open</label><input type="time" name="doors_open_time" /></div>
        <div class="field"><label>Age Restriction</label><input type="text" name="age_restriction" placeholder="e.g. 18+" /></div>
      </div>
    </div>

    <div class="card">
      <h2>Venue</h2>
      <div class="grid">
        <div class="field full"><label>Venue Name</label><input type="text" name="venue_name" placeholder="e.g. Kasarani Stadium" /></div>
        <div class="field full"><label>Address</label><input type="text" name="venue_address" /></div>
        <div class="field"><label>City</label><input type="text" name="venue_city" /></div>
        <div class="field"><label>Country</label><input type="text" name="venue_country" /></div>
        <div class="field full"><label>Map URL (optional)</label><input type="url" name="venue_map_url" placeholder="https://maps.google.com/..." /></div>
      </div>
    </div>

    <div class="card">
      <h2>Ticket &amp; Seat Details</h2>
      <div class="grid-3">
        <div class="field">
          <label>Tier</label>
          <select name="ticket_tier">
            <option value="">— Select —</option>
            <option>VIP</option><option>Platinum</option><option>Gold</option>
            <option>Silver</option><option>General Admission</option>
          </select>
        </div>
        <div class="field"><label>Section</label><input type="text" name="section" placeholder="e.g. Floor A" /></div>
        <div class="field"><label>Row</label><input type="text" name="row_label" placeholder="e.g. 12" /></div>
        <div class="field"><label>Seat Number</label><input type="text" name="seat_number" placeholder="e.g. 5" /></div>
        <div class="field">
          <label>Seat Type</label>
          <select name="seat_type">
            <option value="">— Select —</option>
            <option>Reserved</option><option>Standing</option><option>General Admission</option>
          </select>
        </div>
        <div class="field"><label>Quantity <span class="req">*</span></label><input type="number" name="quantity" value="1" min="1" required /></div>
        <div class="field"><label>Entry Gate</label><input type="text" name="entry_gate" placeholder="e.g. Gate 3" /></div>
        <div class="field"><label>Ticket Number</label><input type="text" name="ticket_number" placeholder="auto if empty" /></div>
        <div class="field full"><label>Terms &amp; Conditions</label><textarea name="terms_and_conditions" placeholder="Per-ticket terms..."></textarea></div>
      </div>
    </div>

    <div class="card">
      <h2>Client (Recipient)</h2>
      <div class="grid">
        <div class="field"><label>Client Name <span class="req">*</span></label><input type="text" name="client_name" required /></div>
        <div class="field"><label>Client Email <span class="req">*</span></label><input type="email" name="client_email" required /></div>
        <div class="field full"><label>Client Phone (optional)</label><input type="text" name="client_phone" /></div>
      </div>
    </div>

    <div class="card">
      <h2>Payment</h2>
      <div class="grid">
        <div class="field"><label>Price <span class="req">*</span></label><input type="number" name="price" step="0.01" min="0" required placeholder="0.00" /></div>
        <div class="field">
          <label>Currency</label>
          <select name="currency">
            <option value="AED">AED — UAE Dirham</option>
            <option value="AFN">AFN — Afghan Afghani</option>
            <option value="ALL">ALL — Albanian Lek</option>
            <option value="AMD">AMD — Armenian Dram</option>
            <option value="ANG">ANG — Netherlands Antillean Guilder</option>
            <option value="AOA">AOA — Angolan Kwanza</option>
            <option value="ARS">ARS — Argentine Peso</option>
            <option value="AUD">AUD — Australian Dollar</option>
            <option value="AWG">AWG — Aruban Florin</option>
            <option value="AZN">AZN — Azerbaijani Manat</option>
            <option value="BAM">BAM — Bosnia-Herzegovina Convertible Mark</option>
            <option value="BBD">BBD — Barbadian Dollar</option>
            <option value="BDT">BDT — Bangladeshi Taka</option>
            <option value="BGN">BGN — Bulgarian Lev</option>
            <option value="BHD">BHD — Bahraini Dinar</option>
            <option value="BIF">BIF — Burundian Franc</option>
            <option value="BMD">BMD — Bermudan Dollar</option>
            <option value="BND">BND — Brunei Dollar</option>
            <option value="BOB">BOB — Bolivian Boliviano</option>
            <option value="BRL">BRL — Brazilian Real</option>
            <option value="BSD">BSD — Bahamian Dollar</option>
            <option value="BTN">BTN — Bhutanese Ngultrum</option>
            <option value="BWP">BWP — Botswanan Pula</option>
            <option value="BYN">BYN — Belarusian Ruble</option>
            <option value="BZD">BZD — Belize Dollar</option>
            <option value="CAD">CAD — Canadian Dollar</option>
            <option value="CDF">CDF — Congolese Franc</option>
            <option value="CHF">CHF — Swiss Franc</option>
            <option value="CLP">CLP — Chilean Peso</option>
            <option value="CNY">CNY — Chinese Yuan</option>
            <option value="COP">COP — Colombian Peso</option>
            <option value="CRC">CRC — Costa Rican Colón</option>
            <option value="CUP">CUP — Cuban Peso</option>
            <option value="CVE">CVE — Cape Verdean Escudo</option>
            <option value="CZK">CZK — Czech Koruna</option>
            <option value="DJF">DJF — Djiboutian Franc</option>
            <option value="DKK">DKK — Danish Krone</option>
            <option value="DOP">DOP — Dominican Peso</option>
            <option value="DZD">DZD — Algerian Dinar</option>
            <option value="EGP">EGP — Egyptian Pound</option>
            <option value="ERN">ERN — Eritrean Nakfa</option>
            <option value="ETB">ETB — Ethiopian Birr</option>
            <option value="EUR">EUR — Euro</option>
            <option value="FJD">FJD — Fijian Dollar</option>
            <option value="FKP">FKP — Falkland Islands Pound</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="GEL">GEL — Georgian Lari</option>
            <option value="GHS">GHS — Ghanaian Cedi</option>
            <option value="GIP">GIP — Gibraltar Pound</option>
            <option value="GMD">GMD — Gambian Dalasi</option>
            <option value="GNF">GNF — Guinean Franc</option>
            <option value="GTQ">GTQ — Guatemalan Quetzal</option>
            <option value="GYD">GYD — Guyanaese Dollar</option>
            <option value="HKD">HKD — Hong Kong Dollar</option>
            <option value="HNL">HNL — Honduran Lempira</option>
            <option value="HRK">HRK — Croatian Kuna</option>
            <option value="HTG">HTG — Haitian Gourde</option>
            <option value="HUF">HUF — Hungarian Forint</option>
            <option value="IDR">IDR — Indonesian Rupiah</option>
            <option value="ILS">ILS — Israeli New Shekel</option>
            <option value="INR">INR — Indian Rupee</option>
            <option value="IQD">IQD — Iraqi Dinar</option>
            <option value="IRR">IRR — Iranian Rial</option>
            <option value="ISK">ISK — Icelandic Króna</option>
            <option value="JMD">JMD — Jamaican Dollar</option>
            <option value="JOD">JOD — Jordanian Dinar</option>
            <option value="JPY">JPY — Japanese Yen</option>
            <option value="KES">KES — Kenyan Shilling</option>
            <option value="KGS">KGS — Kyrgyzstani Som</option>
            <option value="KHR">KHR — Cambodian Riel</option>
            <option value="KMF">KMF — Comorian Franc</option>
            <option value="KPW">KPW — North Korean Won</option>
            <option value="KRW">KRW — South Korean Won</option>
            <option value="KWD">KWD — Kuwaiti Dinar</option>
            <option value="KYD">KYD — Cayman Islands Dollar</option>
            <option value="KZT">KZT — Kazakhstani Tenge</option>
            <option value="LAK">LAK — Laotian Kip</option>
            <option value="LBP">LBP — Lebanese Pound</option>
            <option value="LKR">LKR — Sri Lankan Rupee</option>
            <option value="LRD">LRD — Liberian Dollar</option>
            <option value="LSL">LSL — Lesotho Loti</option>
            <option value="LYD">LYD — Libyan Dinar</option>
            <option value="MAD">MAD — Moroccan Dirham</option>
            <option value="MDL">MDL — Moldovan Leu</option>
            <option value="MGA">MGA — Malagasy Ariary</option>
            <option value="MKD">MKD — Macedonian Denar</option>
            <option value="MMK">MMK — Myanmar Kyat</option>
            <option value="MNT">MNT — Mongolian Tögrög</option>
            <option value="MOP">MOP — Macanese Pataca</option>
            <option value="MRU">MRU — Mauritanian Ouguiya</option>
            <option value="MUR">MUR — Mauritian Rupee</option>
            <option value="MVR">MVR — Maldivian Rufiyaa</option>
            <option value="MWK">MWK — Malawian Kwacha</option>
            <option value="MXN">MXN — Mexican Peso</option>
            <option value="MYR">MYR — Malaysian Ringgit</option>
            <option value="MZN">MZN — Mozambican Metical</option>
            <option value="NAD">NAD — Namibian Dollar</option>
            <option value="NGN">NGN — Nigerian Naira</option>
            <option value="NIO">NIO — Nicaraguan Córdoba</option>
            <option value="NOK">NOK — Norwegian Krone</option>
            <option value="NPR">NPR — Nepalese Rupee</option>
            <option value="NZD">NZD — New Zealand Dollar</option>
            <option value="OMR">OMR — Omani Rial</option>
            <option value="PAB">PAB — Panamanian Balboa</option>
            <option value="PEN">PEN — Peruvian Sol</option>
            <option value="PGK">PGK — Papua New Guinean Kina</option>
            <option value="PHP">PHP — Philippine Peso</option>
            <option value="PKR">PKR — Pakistani Rupee</option>
            <option value="PLN">PLN — Polish Złoty</option>
            <option value="PYG">PYG — Paraguayan Guarani</option>
            <option value="QAR">QAR — Qatari Riyal</option>
            <option value="RON">RON — Romanian Leu</option>
            <option value="RSD">RSD — Serbian Dinar</option>
            <option value="RUB">RUB — Russian Ruble</option>
            <option value="RWF">RWF — Rwandan Franc</option>
            <option value="SAR">SAR — Saudi Riyal</option>
            <option value="SBD">SBD — Solomon Islands Dollar</option>
            <option value="SCR">SCR — Seychellois Rupee</option>
            <option value="SDG">SDG — Sudanese Pound</option>
            <option value="SEK">SEK — Swedish Krona</option>
            <option value="SGD">SGD — Singapore Dollar</option>
            <option value="SHP">SHP — Saint Helena Pound</option>
            <option value="SLE">SLE — Sierra Leonean Leone</option>
            <option value="SOS">SOS — Somali Shilling</option>
            <option value="SRD">SRD — Surinamese Dollar</option>
            <option value="SSP">SSP — South Sudanese Pound</option>
            <option value="STN">STN — São Tomé and Príncipe Dobra</option>
            <option value="SYP">SYP — Syrian Pound</option>
            <option value="SZL">SZL — Swazi Lilangeni</option>
            <option value="THB">THB — Thai Baht</option>
            <option value="TJS">TJS — Tajikistani Somoni</option>
            <option value="TMT">TMT — Turkmenistani Manat</option>
            <option value="TND">TND — Tunisian Dinar</option>
            <option value="TOP">TOP — Tongan Paʻanga</option>
            <option value="TRY">TRY — Turkish Lira</option>
            <option value="TTD">TTD — Trinidad and Tobago Dollar</option>
            <option value="TWD">TWD — New Taiwan Dollar</option>
            <option value="TZS">TZS — Tanzanian Shilling</option>
            <option value="UAH">UAH — Ukrainian Hryvnia</option>
            <option value="UGX">UGX — Ugandan Shilling</option>
            <option value="USD">USD — US Dollar</option>
            <option value="UYU">UYU — Uruguayan Peso</option>
            <option value="UZS">UZS — Uzbekistani Som</option>
            <option value="VES">VES — Venezuelan Bolívar</option>
            <option value="VND">VND — Vietnamese Đồng</option>
            <option value="VUV">VUV — Vanuatu Vatu</option>
            <option value="WST">WST — Samoan Tala</option>
            <option value="XAF">XAF — Central African CFA Franc</option>
            <option value="XCD">XCD — East Caribbean Dollar</option>
            <option value="XOF">XOF — West African CFA Franc</option>
            <option value="XPF">XPF — CFP Franc</option>
            <option value="YER">YER — Yemeni Rial</option>
            <option value="ZAR">ZAR — South African Rand</option>
            <option value="ZMW">ZMW — Zambian Kwacha</option>
            <option value="ZWL">ZWL — Zimbabwean Dollar</option>
          </select>
        </div>
        <div class="field">
          <label>Payment Method</label>
          <select name="payment_method">
            <option value="both">Bank + M-Pesa</option>
            <option value="bank">Bank only</option>
            <option value="mpesa">M-Pesa only</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div class="field"><label>Payment Deadline (optional)</label><input type="datetime-local" name="payment_deadline" /></div>
        <div class="field full"><label>Payment Instructions</label><textarea name="payment_instructions" placeholder="e.g. Pay via M-Pesa to 0712... or Bank Acc ..."></textarea></div>
      </div>
    </div>

    <div class="actions">
      <button type="submit" class="btn-primary" id="submitBtn">Create &amp; Send Ticket</button>
      <a href="admin.html" class="btn-ghost">Cancel</a>
    </div>
    <div class="msg" id="msg"></div>
  </form>
</main>

<script src="js/supabase.js"></script>
<script>
  const form = document.getElementById("ticketForm");
  const msg = document.getElementById("msg");
  const btn = document.getElementById("submitBtn");

  function showMsg(t, type) { msg.textContent = t; msg.className = "msg show " + type; }

  (async () => {
    const session = await requireAuth();
    if (!session) return;
  })();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.className = "msg";
    btn.disabled = true; btn.textContent = "Creating...";

    const fd = new FormData(form);
    const payload = {};
    for (const [k, v] of fd.entries()) {
      if (v !== "") payload[k] = v;
    }
    if (payload.quantity) payload.quantity = parseInt(payload.quantity, 10);
    if (payload.price) payload.price = parseFloat(payload.price);

    if (!payload.ticket_number) {
      payload.ticket_number = "TKT-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    }

    if (payload.payment_deadline) {
      payload.payment_deadline = new Date(payload.payment_deadline).toISOString();
    }

    const { data: { session } } = await window.supabase.auth.getSession();
    payload.created_by = session.user.id;

    const { data, error } = await window.supabase
      .from("tickets")
      .insert([payload])
      .select("id")
      .single();

    btn.disabled = false; btn.textContent = "Create & Send Ticket";

    if (error) { showMsg(error.message, "error"); return; }

    showMsg("Ticket created. Opening ticket page to send email...", "success");
    setTimeout(() => {
      window.location.href = "admin-ticket.html?id=" + data.id;
    }, 800);
  });
</script>
</body>
</html>
