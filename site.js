(function(){
  const B = BUSINESS;
  const money = n => "$" + Number(n).toLocaleString();
  const digits = B.phone.replace(/\D/g,"");
  const telHref = "tel:+1" + digits;
  const $ = id => document.getElementById(id);
  const has = id => !!$(id);
  const PAGE = document.body.dataset.page || "notary";   // "notary" | "career" | "design"
  const NOTARYISH = PAGE === "notary" || PAGE === "extra";
  const inPage = s => PAGE === "notary" ? ((!s.career && s.group !== "extra") || s.cat === "notary" || s.id === "other")
                    : PAGE === "extra" ? (s.group === "extra" || s.id === "other")
                    : PAGE === "career" ? ((s.career && !s.group) || s.cat === "career")
                    : (s.group === "design" || s.cat === "design");

  // Old links like /#career or /#design now live on their own pages
  if (PAGE === "notary" && location.hash === "#career") location.replace("resumes/");
  if (PAGE === "notary" && location.hash === "#design") location.replace("design/");

  document.querySelectorAll("[data-b]").forEach(el => el.textContent = B[el.dataset.b] || "");
  document.querySelectorAll(".callLink").forEach(a => a.href = telHref);
  if (has("callBtn")) $("callBtn").href = telHref;
  $("phoneLink").href = telHref; $("phoneLink").textContent = B.phone;
  $("emailLink").href = "mailto:" + B.email; $("emailLink").textContent = B.email;
  $("footHours").innerHTML = B.hours.join("<br>");
  if (has("facilityCall")) $("facilityCall").href = telHref;
  if (has("facilityEmail")) $("facilityEmail").href = "mailto:" + B.email + "?subject=" + encodeURIComponent("Facility notary partnership")
    + "&body=" + encodeURIComponent("Facility name:\nYour name & role:\nPhone:\nAbout how many notarizations per month:\nQuestions:");
  const P = B.profiles || {};
  const plinks = [["snapdocs","Snapdocs profile"],["signingAgent","SigningAgent.com profile"],["mobileNotaryNet","MobileNotaryNet"],["notaryNearMe","NotaryNearMe"],["proof","Proof"]]
    .filter(([k]) => P[k]).map(([k,t]) => `<a href="${P[k]}" target="_blank" rel="noopener">${t} ↗</a>`);
  const rv = [["yelp","Yelp"],["thumbtack","Thumbtack"]].filter(([k]) => P[k]).map(([k,t]) => `<a href="${P[k]}" target="_blank" rel="noopener">${t} ↗</a>`);
  if (rv.length && has("footLinks")) $("footLinks").innerHTML = "Reviews: " + rv.join(" · ");
  if (P.googleReview && has("footLinks")) $("footLinks").innerHTML += `<br><a class="review-link" href="${P.googleReview}" target="_blank" rel="noopener">★ Leave a Google review</a>`;
  document.querySelectorAll("footer .wrap > div:first-child").forEach(d => { d.insertAdjacentHTML("beforeend", `<br><a href="/areas/">Service areas: Fort Lauderdale, Davie, Plantation, Dania Beach &amp; Hollywood</a>`); });
  if (B.instagram) document.querySelectorAll("footer .wrap > div:last-child").forEach(d => { d.insertAdjacentHTML("beforeend", `<br><a href="${B.instagram}" target="_blank" rel="noopener">Instagram @notarybyjudee</a>`); });
  if (plinks.length && has("profileLinks")) $("profileLinks").innerHTML = '<a href="#book">Send a signing order →</a><br>Verified on: ' + plinks.join(" · ");
  const D = B.deposit || {};
  const pays = [["square","Pay by card"],["paypal","PayPal"],["cashapp","Cash App"],["venmo","Venmo"]].filter(([k]) => D[k]);
  if ((pays.length || D.zelle) && has("deposit")) {
    $("deposit").classList.remove("hidden");
    const zbtn = D.zelle ? `<button type="button" class="btn" id="zelleCopy">Copy Zelle email</button>` : "";
    $("payButtons").innerHTML = zbtn + pays.map(([k,t],i) => k === "square"
      ? `<button type="button" class="btn${(i || D.zelle) ? " ghost" : ""}" id="cardOpen">${t}</button>`
      : `<a class="btn${(i || D.zelle) ? " ghost" : ""}" href="${D[k]}" target="_blank" rel="noopener">${k === "venmo" ? "Pay with Venmo" : t}</a>`).join("");
    if (D.square && has("cardForm")) {
      $("cardForm").innerHTML = `
        <form id="cardF" novalidate>
          <p class="reqnote sans">Tell me who the payment is from, then you'll go to Square's secure card page. <span class="req" aria-hidden="true">*</span> Required</p>
          <div class="row">
            <div><label for="cName">Full name <span class="req" aria-hidden="true">*</span></label><input id="cName" autocomplete="name" required></div>
            <div><label for="cPhone">Phone <span class="req" aria-hidden="true">*</span></label><input id="cPhone" type="tel" autocomplete="tel" required></div>
          </div>
          <div class="row">
            <div><label for="cEmail">Email for your receipt</label><input id="cEmail" type="email" autocomplete="email"></div>
            <div><label for="cDate">Appointment date</label><input id="cDate" type="date"></div>
          </div>
          <div class="row">
            <div><label for="cAmt">Amount you're paying <span class="req" aria-hidden="true">*</span></label><input id="cAmt" inputmode="decimal" placeholder="$25.00" required></div>
            <div><label for="cFor">What it's for</label><select id="cFor"><option>Deposit</option><option>Balance</option><option>Full payment</option><option>Other</option></select></div>
          </div>
          <div><label for="cNote">Note (optional)</label><textarea id="cNote" placeholder="Anything I should know, e.g. invoice number or who you're paying for"></textarea></div>
          <input type="text" id="cHoney" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
          <p class="note sans" id="cMsg" role="status"></p>
          <div class="sendrow"><button type="submit" class="btn" id="cGo">Continue to card payment</button><button type="button" class="btn ghost" id="cCancel">Cancel</button></div>
        </form>`;
      $("cardOpen").addEventListener("click", () => { $("cardForm").classList.remove("hidden"); $("cName").focus(); });
      $("cCancel").addEventListener("click", () => $("cardForm").classList.add("hidden"));
      $("cardF").addEventListener("submit", async (e) => {
        e.preventDefault();
        const miss = [["cName","your name"],["cPhone","your phone"],["cAmt","the amount"]].filter(([id]) => !$(id).value.trim());
        if (miss.length) { $("cMsg").textContent = "Please add " + miss.map(m => m[1]).join(", ") + "."; $(miss[0][0]).focus(); return; }
        if ($("cHoney").value) return;
        const win = window.open("about:blank", "_blank");
        $("cGo").disabled = true; $("cGo").textContent = "Opening card payment…";
        const f = { "Name": $("cName").value, "Phone": $("cPhone").value, "Email": $("cEmail").value || "(not given)",
          "Appointment date": $("cDate").value || "(not given)", "Amount": $("cAmt").value, "Paying for": $("cFor").value, "Note": $("cNote").value || "(none)" };
        try {
          if (B.web3formsKey) await fetch("https://api.web3forms.com/submit", { method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(Object.assign({ access_key: B.web3formsKey, subject: "Card payment coming: " + f.Name + " (" + f.Amount + ")",
              from_name: "Notary by Judee website", replyto: $("cEmail").value || undefined }, f)) });
        } catch (err) { console.warn("Card payment note not sent", err); }
        if (win) win.location.href = D.square; else location.href = D.square;
        $("cGo").disabled = false; $("cGo").textContent = "Continue to card payment";
        $("cMsg").textContent = "Thanks! Square's payment page opened in a new tab. Enter " + f.Amount + " there to finish.";
      });
    }
    $("payNote").innerHTML = `Suggested deposit: <strong>${money(D.amount)}</strong>.`
      + (D.zelle ? ` Pay with Zelle in your bank's app, sent to <strong>${D.zelle}</strong>.` : "")
      + (D.venmo ? ` Or use Venmo: <strong>@notarybyjudee</strong>.` : "")
      + " Put your name and appointment date in the payment note. Deposits are refunded if you cancel at least 2 hours ahead.";
    if (has("zelleCopy")) $("zelleCopy").addEventListener("click", () => {
      const done = () => { $("zelleCopy").textContent = "Copied ✓"; setTimeout(() => $("zelleCopy").textContent = "Copy Zelle email", 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(D.zelle).then(done, () => prompt("Zelle email:", D.zelle)); else prompt("Zelle email:", D.zelle);
    });
  }
  if (has("faqHours")) $("faqHours").textContent = B.hours.join(" · ") + ". Other times may be possible; just ask.";

  // Pricing cards
  if (has("priceGrid")) $("priceGrid").innerHTML = B.services.filter(s => !s.career && s.group !== "extra").map(s => `
    <div class="card${s.featured ? " featured" : ""}">
      <h3>${s.name}</h3>
      <div class="price">${s.quote ? (s.price ? "<small>from</small> " + money(s.price) : "<small>Price by quote</small>") : money(s.price) + " <small>" + s.per + "</small>"}</div>
      <p>${s.desc}</p>
      ${s.quote ? `<p style="margin-top:10px"><a href="#book" data-svc="${s.id}" class="pickSvc">Request a quote →</a></p>` : ""}
    </div>`).join("");

  if (has("extraGrid")) $("extraGrid").innerHTML = B.services.filter(s => s.group === "extra").map(s => `
    <div class="card${s.featured ? " featured" : ""}">
      <h3>${s.name}</h3>
      <div class="price">${s.quote ? "<small>from</small> " + money(s.price) : money(s.price) + " <small>" + s.per + "</small>"}</div>
      <p>${s.desc}</p>
      <p style="margin-top:10px"><a href="#book" data-svc="${s.id}" class="pickSvc">Request this →</a></p>
    </div>`).join("");

  if (has("careerGrid")) $("careerGrid").innerHTML = B.services.filter(s => s.career && !s.group).map(s => `
    <div class="card${s.featured ? " featured" : ""}">
      <h3>${s.name}</h3>
      <div class="price">${s.per === "starting at" ? "<small>from</small> " : ""}${money(s.price)} <small>${s.per === "starting at" ? "" : s.per}</small></div>
      <p>${s.desc}</p>
      <p style="margin-top:10px"><a href="#book" data-svc="${s.id}" class="pickSvc">Request this →</a></p>
    </div>`).join("");
  if (has("designGrid")) $("designGrid").innerHTML = B.services.filter(s => s.group === "design").map(s => `
    <div class="card${s.featured ? " featured" : ""}">
      <h3>${s.name}</h3>
      <div class="price">${s.per === "starting at" ? "<small>from</small> " : ""}${money(s.price)} <small>${s.per === "starting at" ? "" : s.per}</small></div>
      <p>${s.desc}</p>
      <p style="margin-top:10px"><a href="#book" data-svc="${s.id}" class="pickSvc">Request this →</a></p>
    </div>`).join("");
  const askCard = id => { const q = B.services.find(x => x.id === id); return `
    <div class="card ask">
      <h3>Something else?</h3>
      <div class="price"><small>Custom quote</small></div>
      <p>${q.desc}</p>
      <p style="margin-top:10px"><a href="#book" data-svc="${q.id}" class="pickSvc">Ask me about it →</a></p>
    </div>`; };
  if (has("priceGrid")) $("priceGrid").insertAdjacentHTML("beforeend", askCard("n-other"));
  if (has("careerGrid")) $("careerGrid").insertAdjacentHTML("beforeend", askCard("c-other"));
  if (has("designGrid")) $("designGrid").insertAdjacentHTML("beforeend", askCard("d-other"));
  if (has("zoneTable")) $("zoneTable").innerHTML = "<tr><th>Zone</th><th>Areas include</th><th>Fee</th></tr>" +
    B.zones.map(z => `<tr><td>${z.name}</td><td class="muted">${z.places}</td><td class="amt">${money(z.fee)}</td></tr>`).join("");

  if (has("extraTable")) $("extraTable").innerHTML = "<tr><th>Item</th><th>Details</th><th>Fee</th></tr>" +
    `<tr><td>Witness</td><td class="muted">I bring a witness for wills, deeds and other documents that need one.</td><td class="amt">${money(B.witnessFee)} each</td></tr>` +
    B.extras.map(x => `<tr><td>${x.name}</td><td class="muted">${x.desc}</td><td class="amt">${money(x.fee)}</td></tr>`).join("");

  // Request form
  $("bookingArea").innerHTML = `
    <form id="reqForm" novalidate>
      <p class="reqnote"><span class="req" aria-hidden="true">*</span> Required</p>
      <div class="row">
        <div><label for="fName">Full name <span class="req" aria-hidden="true">*</span></label><input id="fName" aria-required="true" autocomplete="name" required></div>
        <div><label for="fPhone">Phone <span class="req" aria-hidden="true">*</span></label><input id="fPhone" aria-required="true" type="tel" autocomplete="tel" required></div>
      </div>
      <div><label for="fEmail">Email <span style="font-weight:400;color:var(--muted)">(optional)</span></label><input id="fEmail" type="email" autocomplete="email"></div>
      <input type="text" id="fHoney" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <div class="row">
        <div><label for="fSvc">Service</label><select id="fSvc">${B.services.filter(inPage).map(s => `<option value="${s.id}">${s.name}</option>`).join("")}</select></div>
        <div id="stampsBox"><label for="fStamps">Number of notarized signatures</label><input id="fStamps" type="number" min="1" value="1"></div>
      </div>
      <div id="zoneBox" class="row">
        <div><label for="fZip">ZIP code where I'll meet you <span class="req" aria-hidden="true">*</span></label><input id="fZip" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="e.g. 33314"></div>
        <div><label for="fZone">Travel zone</label>
        <select id="fZone"><option value="">Enter your ZIP (or pick)</option>${B.zones.map((z,i) => `<option value="${i}">${z.name} (${money(z.fee)})</option>`).join("")}</select></div>
        <p id="zipNote" class="note" style="grid-column:1/-1;margin:-4px 0 0"></p>
      </div>
      <div id="whereBox"><label for="fWhere">Address or city</label><input id="fWhere" placeholder="Street address, or city if you're not sure yet"></div>
      <div class="row">
        <div><label for="fDate">${NOTARYISH ? "Preferred date" : "Best day for a call"} <span class="req" aria-hidden="true">*</span></label><input id="fDate" aria-required="true" type="date" required></div>
        <div><label for="fTime">Preferred time</label>
          <select id="fTime">
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Other time (I'll explain in notes)</option>
          </select></div>
      </div>
      <div id="notaryOnly" style="display:grid;gap:14px">
      <div class="row">
        <div><label for="fWit">Witnesses I should bring</label>
          <select id="fWit"><option value="0">None</option><option value="1">1 witness</option><option value="2">2 witnesses</option></select></div>
        <div></div>
      </div>
      <fieldset><legend>Extras</legend>
        ${B.extras.map(x => `<label class="check"><input type="checkbox" value="${x.id}" class="xtra"> ${x.name} (+${money(x.fee)})</label>`).join("")}
      </fieldset>
      </div>
      <div><label for="fNotes">${NOTARYISH ? "Document type &amp; notes" : PAGE === "career" ? "Tell me about your goals" : "Tell me about your event or project"} <span id="notesReq" class="hidden"><span class="req" aria-hidden="true">*</span></span></label><textarea id="fNotes" placeholder="e.g. Power of attorney, 2 signers, at a nursing home"></textarea></div>
      <div class="estimate">Estimated total: <strong id="est">$0</strong><ul id="estList"></ul></div>
      <div class="sendrow">
        <button class="btn" type="submit" id="sendBtn">Send my request</button>
      </div>
      <p class="note" id="sendRowNote" style="color:var(--coral)"></p>
      <p class="note">Your information is used only to schedule and complete your appointment. It is never sold or shared. Your request isn't booked until I confirm. Final price is confirmed before the appointment.</p>
    </form>`;

  let zipOutside = false;
  function zipLookup(){
    const zip = ($("fZip").value || "").replace(/\D/g,"").slice(0,5);
    const note = $("zipNote");
    zipOutside = false;
    if (zip.length < 5) { note.textContent = ""; return; }
    const hit = (window.ZIP_ZONES || {})[zip];
    if (hit) {
      $("fZone").value = String(hit[0]);
      const z = B.zones[hit[0]];
      note.textContent = `ZIP ${zip} is ${hit[1] < 1 ? "less than a mile" : "about " + hit[1] + " miles"} from me, so travel is ${z.name.split(":")[0]} (${money(z.fee)}).` + (hit[1] > 50 ? " Past 50 miles I'll confirm your travel price." : "");
    } else {
      $("fZone").value = "";
      zipOutside = true;
      note.textContent = `ZIP ${zip} is outside Broward & Palm Beach. Send your request anyway and I'll quote travel when I confirm.`;
    }
  }
  function calc(){
    const s = B.services.find(x => x.id === $("fSvc").value);
    const zi = $("fZone").value;
    const z = zi === "" ? null : B.zones[+zi];
    const zLabel = z ? z.name : (zipOutside ? "Outside my usual area (travel quoted)" : "Travel: enter your ZIP");
    const stamps = Math.max(1, parseInt($("fStamps").value) || 1);
    const wit = +$("fWit").value;
    const lines = [];

    const career = !!s.career;
    $("fNotes").placeholder = s.hint || "e.g. Power of attorney, 2 signers, at a nursing home";
    $("fNotes").required = !!s.quote;
    $("fNotes").setAttribute("aria-required", s.quote ? "true" : "false");
    $("notesReq").classList.toggle("hidden", !s.quote);
    $("notaryOnly").classList.toggle("hidden", career || s.group === "extra");
    if (career) {
      $("stampsBox").classList.add("hidden"); $("zoneBox").classList.add("hidden"); $("whereBox").classList.add("hidden");
      if (s.quote) {
        $("est").textContent = "Custom quote";
        $("estList").innerHTML = "<li>Tell me what you need in the notes and I'll send you a price.</li>";
        return { s, z, stamps, wit: 0, lines: [], total: 0, quote: true };
      }
      const cl = [[s.name + (s.per === "starting at" ? " (starting price)" : ""), s.price]];
      $("est").textContent = money(s.price);
      $("estList").innerHTML = cl.map(l => `<li>${l[0]}: ${money(l[1])}</li>`).join("");
      return { s, z, stamps, wit: 0, lines: cl, total: s.price };
    }
    $("whereBox").classList.remove("hidden");
    if (s.quote) {
      $("stampsBox").classList.add("hidden"); $("zoneBox").classList.add("hidden");
      $("est").textContent = s.price ? "From " + money(s.price) : "Custom quote";
      $("estList").innerHTML = "<li>" + (s.estNote || "Tell me what you need in the notes and I'll confirm your price.") + "</li>";
      return { s, z, stamps, wit, lines: [], total: 0, quote: true };
    }
    const needsStamps = ["meet","mobile","ron"].includes(s.id);
    $("stampsBox").classList.toggle("hidden", !needsStamps);
    $("zoneBox").classList.toggle("hidden", s.id === "meet" || s.id === "ron");

    if (s.id !== "mobile") lines.push([s.name, s.price]);
    if (s.id === "meet")   lines[0] = [`${stamps} notarized signature${stamps>1?"s":""} × ${money(B.stampFee)}`, B.stampFee * stamps];
    if (s.id === "mobile") {
      lines.push([z ? `Travel, ${z.name}` : zLabel, z ? z.fee : 0]);
      lines.push([`${stamps} notarized signature${stamps>1?"s":""} × ${money(B.stampFee)}`, B.stampFee * stamps]);
    }
    if (s.id === "ron")    lines[0] = [`${stamps} online notarization${stamps>1?"s":""} × ${money(B.ronFee)}`, B.ronFee * stamps];
    if (s.id === "wedding") lines.push([z ? `Travel, ${z.name}` : zLabel, z ? z.fee : 0]);
    if (s.id === "loan") { if (z && +zi >= 2) lines.push([`Travel, ${z.name}`, z.fee]); else if (!z) lines.push([zLabel, 0]); }
    if (wit) lines.push([`${wit} witness${wit>1?"es":""} × ${money(B.witnessFee)}`, B.witnessFee * wit]);
    document.querySelectorAll(".xtra:checked").forEach(c => {
      const x = B.extras.find(e => e.id === c.value);
      if (!(s.id === "loan" && x.id === "print")) lines.push([x.name, x.fee]);
    });

    const total = lines.reduce((t,l) => t + l[1], 0);
    $("est").textContent = money(total);
    $("estList").innerHTML = lines.map(l => `<li>${l[0]}${l[1] || !/Travel|Outside/.test(l[0]) ? ": " + money(l[1]) : ""}</li>`).join("");
    if (!z && !$("zoneBox").classList.contains("hidden")) $("est").textContent = money(total) + " + travel";
    return { s, z, zi, stamps, wit, lines, total };
  }
  document.querySelectorAll(".pickSvc").forEach(a => a.addEventListener("click", () => { $("fSvc").value = a.dataset.svc; calc(); }));
  $("fZip").addEventListener("input", zipLookup);
  $("reqForm").addEventListener("input", calc);
  $("reqForm").addEventListener("change", calc);
  calc();

  $("reqForm").addEventListener("submit", async e => {
    e.preventDefault();
    if ($("fHoney").value) return;               // spam bots fill hidden fields
    const r = calc();
    // Friendly check of required boxes (phones hide the built-in warning bubbles)
    const need = [["fName","your name"],["fPhone","your phone number"],["fDate","a date"]];
    if (r.s.quote) need.push(["fNotes","what you need (in the notes)"]);
    if (!$("zoneBox").classList.contains("hidden") && !r.z && !zipOutside) need.push(["fZip","your ZIP code (for travel)"]);
    document.querySelectorAll("#reqForm .missing").forEach(el => el.classList.remove("missing"));
    const missing = need.filter(([id]) => !$(id).value.trim());
    if (missing.length) {
      missing.forEach(([id]) => $(id).classList.add("missing"));
      $("sendRowNote").textContent = "Almost there! Please add " + missing.map(m => m[1]).join(", ") + ".";
      $(missing[0][0]).focus();
      $(missing[0][0]).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    $("sendRowNote").textContent = "";
    const extras = [...document.querySelectorAll(".xtra:checked")].map(c => B.extras.find(x => x.id === c.value).name);
    const fields = {
      "Name": $("fName").value,
      "Phone": $("fPhone").value,
      "Email": $("fEmail").value || "(not given)",
      "Service": r.s.name,
      "Notarized signatures": ["meet","mobile","ron"].includes(r.s.id) ? r.stamps : "n/a",
      "ZIP code": $("zoneBox").classList.contains("hidden") ? "n/a" : ($("fZip").value || "(not given)"),
      "Travel zone": $("zoneBox").classList.contains("hidden") ? "n/a" : (r.z ? r.z.name : "Outside usual area – quote travel"),
      "Address / city": r.s.career ? "n/a" : $("fWhere").value,
      "Preferred date": $("fDate").value,
      "From page": PAGE === "extra" ? "Weddings, apostille & I-9" : PAGE === "notary" ? "Notary" : PAGE === "career" ? "Resumes & career" : "Design",
      "Preferred time": $("fTime").value,
      "Witnesses": r.s.career ? "n/a" : r.wit,
      "Extras": r.s.career ? "none" : (extras.join(", ") || "none"),
      "Notes": $("fNotes").value,
      "Estimated total": r.quote ? "Custom quote needed" : money(r.total)
    };
    const textBody = "Hi Judee, I just sent an appointment request on your website.\n"
      + Object.entries(fields).filter(([k,v]) => v !== "n/a" && v !== "none" && v !== "").map(([k,v]) => k + ": " + v).join("\n");
    const smsHref = "sms:+1" + digits + "?&body=" + encodeURIComponent(textBody);

    const btn = $("sendBtn"); btn.disabled = true; btn.textContent = "Sending…";
    let ok = false, serverMsg = "";
    try {
      const subject = (NOTARYISH ? "New notary request: " : PAGE === "career" ? "New career services request: " : "New design request: ") + fields.Name + " (" + r.s.name + ", " + fields["Preferred date"] + ")";
      const res = B.web3formsKey
        ? await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(Object.assign({
              access_key: B.web3formsKey,
              subject: subject,
              from_name: "Notary by Judee website",
              replyto: $("fEmail").value || undefined
            }, fields))
          })
        : await fetch("https://formsubmit.co/ajax/" + B.email, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(Object.assign({
              _subject: subject,
              _template: "table",
              _replyto: $("fEmail").value || undefined
            }, fields))
          });
      const data = await res.json().catch(() => ({}));
      ok = res.ok && String(data.success) !== "false";
      serverMsg = data.message || ("HTTP " + res.status);
    } catch (err) { ok = false; serverMsg = String(err); }
    if (!ok) console.warn("Request form: not sent.", serverMsg);

    if (ok) {
      $("bookingArea").innerHTML = `
        <div class="card" style="max-width:640px">
          <span class="kicker">Got it, thank you!</span>
          <h3 style="font-size:1.4rem;margin:6px 0 10px">Your request was sent to Judee</h3>
          <p>I'll reach out as soon as I can to confirm your time and total. For the fastest reply, send me a quick text too. It's already written for you.</p>
          <div class="sendrow" style="margin-top:18px">
            <a class="btn" href="${smsHref}">Text Judee now</a>
            <a class="btn ghost" href="${telHref}">Call ${B.phone}</a>
          </div>
        </div>`;
    } else {
      btn.disabled = false; btn.textContent = "Send my request";
      const mailHref = "mailto:" + B.email + "?subject=" + encodeURIComponent("Appointment request – " + fields.Name) + "&body=" + encodeURIComponent(textBody);
      $("sendRowNote").innerHTML = `Sorry, your request couldn't be sent online just now. Please send it another way, it's already written for you:
        <small style="display:block;color:var(--muted);margin-top:6px">(Details: ${String(serverMsg).replace(/[<>&]/g,"")})</small>
        <span class="sendrow" style="margin-top:12px;display:flex"><a class="btn" href="${smsHref}">Text it to Judee</a><a class="btn ghost" href="${mailHref}">Email it instead</a></span>`;
    }
  });
})();
