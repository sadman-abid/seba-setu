/* ==========================================================================
   SEBA SETU — COMMUNITY, BLOOD BANK, EMERGENCY, FAQ & TRUST VIEWS
   ========================================================================== */

(function (global) {
  const { icon } = global.SebaIcons;
  const { BLOOD_BANK_LIST, PHARMACIES, MEDICINES, FAQ_TOPICS } = global.SebaData;
  const UI = global.SebaUI;

  function daysSince(dateStr) {
    if (!dateStr) return 999;
    const ms = Date.now() - new Date(dateStr).getTime();
    return Math.max(0, Math.floor(ms / 86400000));
  }

  /* 3. BLOOD BANK (TWO SEPARATE WORKFLOWS: FIND BLOOD | BECOME A DONOR & REQUEST) */
  function renderBloodBank(state) {
    const tab = state.bloodTab || "find";
    const f = state.bloodFilters || { group: "All groups", location: "All locations", availability: "All availability", eligibility: "Any date" };
    const donors = state.bloodDonors || [];
    const requests = state.bloodRequests || [];

    const filteredDonors = donors.filter((d) => {
      const matchGrp = f.group === "All groups" || d.group === f.group;
      const matchLoc = f.location === "All locations" || d.location === f.location;
      const matchAvail = f.availability === "All availability" || d.availability === f.availability;
      const days = daysSince(d.lastDonation);
      const matchElig =
        f.eligibility === "Any date" ||
        (f.eligibility === "Eligible (90+ days ago)" && days >= 90) ||
        (f.eligibility === "Recent (< 90 days)" && days < 90);
      return matchGrp && matchLoc && matchAvail && matchElig;
    });

    const tabsHtml = UI.Tabs({
      id: "bloodTabs",
      variant: "segmented",
      activeId: tab,
      items: [
        { id: "find", label: "Find Blood & Donors", icon: "droplet" },
        { id: "donate", label: "Become a Donor & Request Blood", icon: "heart-pulse" }
      ]
    });

    const content = tab === "find"
      ? `
        <div class="card u-margin-18px-0">
          <div class="grid grid--2">
            ${UI.SelectInput({ id: "bloodGroupFilter", label: "Blood group", value: f.group, options: ["All groups", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"] })}
            ${UI.SelectInput({ id: "bloodLocFilter", label: "Location", value: f.location, options: ["All locations", ...new Set(donors.map((d) => d.location))] })}
            ${UI.SelectInput({ id: "bloodAvailFilter", label: "Availability", value: f.availability, options: ["All availability", "Available Now", "On Call", "Recovering"] })}
            ${UI.SelectInput({ id: "bloodEligFilter", label: "Last donation date", value: f.eligibility, options: ["Any date", "Eligible (90+ days ago)", "Recent (< 90 days)"] })}
          </div>
          <p class="sub u-margin-top-10px">All donor profiles below are fictional demonstration entries for Aethermind 2026 Round 1.</p>
        </div>

        <div class="section-head">
          <h2>Demonstration donor profiles (${filteredDonors.length})</h2>
          ${UI.Button({ label: "Register as donor", variant: "secondary", size: "sm", attrs: 'data-blood-tab-switch="donate"' })}
        </div>
        <div class="grid grid--2">
          ${filteredDonors.length
            ? filteredDonors.map((d, idx) => `
                <div class="card">
                  <div class="row">
                    <div>
                      <strong class="doctor-name">${UI.escapeHtml(d.name)}</strong>
                      <span class="doctor-detail">${UI.escapeHtml(d.location)}, Dhaka · Last donated: <span class="mono">${UI.escapeHtml(d.lastDonation)}</span></span>
                    </div>
                    ${UI.StatusBadge({ label: d.group, tone: "primary" })}
                  </div>
                  <div class="row u-margin-top-14px">
                    ${UI.StatusBadge({ label: d.availability, tone: d.availability === "Available Now" ? "success" : d.availability === "On Call" ? "warning" : "neutral" })}
                    ${UI.Button({ label: "Contact donor (Demo)", variant: "secondary", size: "sm", iconName: "phone-call", attrs: `data-contact-donor="${idx}"` })}
                  </div>
                </div>
              `).join("")
            : UI.EmptyState({ iconName: "droplet", title: "No matching demonstration donors" })}
        </div>

        <div class="section-head"><h2>Active blood requests (${requests.length})</h2></div>
        <div class="grid grid--2">
          ${requests.map((r) => `
            <div class="card">
              <div class="row">
                <div>
                  <strong class="doctor-name">${UI.escapeHtml(r.hospital)}</strong>
                  <span class="doctor-detail">${UI.escapeHtml(r.location || "Dhaka")} · ${UI.escapeHtml(r.units || "1 unit")} · ${UI.escapeHtml(r.phone)}</span>
                </div>
                <div class="u-display-flex u-gap-6px">
                  ${UI.StatusBadge({ label: r.group, tone: "error" })}
                  ${UI.StatusBadge({ label: r.urgency || "Urgent", tone: "warning" })}
                </div>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="section-head"><h2>Dhaka blood bank centers</h2></div>
        <div class="grid grid--2">${renderBloodCards(BLOOD_BANK_LIST)}</div>
      `
      : `
        <div class="grid grid--2 u-margin-top-18px u-align-items-start">
          <form id="donorRegForm" class="card u-display-grid u-gap-12px">
            <div class="row">
              <h2>Become a voluntary donor</h2>
              ${UI.StatusBadge({ label: "Demo Form", tone: "success" })}
            </div>
            ${UI.TextInput({ id: "donorFullName", label: "Full name", placeholder: "e.g. Tariqul Islam" })}
            <div class="grid grid--2">
              ${UI.SelectInput({ id: "donorBloodGroup", label: "Blood group", options: ["O+", "A+", "B+", "AB+", "O-", "A-", "B-", "AB-"] })}
              ${UI.TextInput({ id: "donorLocation", label: "Location", placeholder: "e.g. Dhanmondi" })}
            </div>
            <div class="grid grid--2">
              ${UI.TextInput({ id: "donorContact", label: "Contact number", placeholder: "017XXXXXXXX" })}
              ${UI.DatePicker({ id: "donorLastDate", label: "Last donation date", value: "2026-07-01" })}
            </div>
            ${UI.SelectInput({ id: "donorAvail", label: "Availability", options: ["Available Now", "On Call", "Recovering"] })}
            ${UI.Button({ type: "submit", label: "Register demonstration donor", variant: "primary", fullWidth: true })}
          </form>

          <form id="bloodRequestForm" class="card u-display-grid u-gap-12px">
            <div class="row">
              <h2>Post a blood request</h2>
              ${UI.StatusBadge({ label: "Demo Request", tone: "warning" })}
            </div>
            <div class="grid grid--2">
              ${UI.SelectInput({ id: "reqGroup", label: "Blood group needed", options: ["O+", "A+", "B+", "AB+", "O-", "A-", "B-", "AB-"] })}
              ${UI.SelectInput({ id: "reqUnits", label: "Required units", options: ["1 bag", "2 bags", "3 bags", "4+ bags"] })}
            </div>
            ${UI.TextInput({ id: "reqHospitalName", label: "Hospital name", placeholder: "e.g. Dhaka Medical College Hospital" })}
            <div class="grid grid--2">
              ${UI.TextInput({ id: "reqLocation", label: "Location", placeholder: "e.g. Bakshibazar, Dhaka" })}
              ${UI.SelectInput({ id: "reqUrgency", label: "Urgency", options: ["Critical (Within 2 hrs)", "Urgent (Today)", "Scheduled"] })}
            </div>
            ${UI.TextInput({ id: "reqContactInfo", label: "Contact details", placeholder: "Attendant name & phone (017XXXXXXXX)" })}
            ${UI.Button({ type: "submit", label: "Submit blood request (Demo)", variant: "primary", fullWidth: true })}
          </form>
        </div>
      `;

    return `
      ${UI.PageHeader({
        eyebrow: "Community Care · Fictional Demo Data",
        title: "Blood bank and donors",
        subtitle: "Find demonstration donors, register as a voluntary donor, or post a blood request."
      })}
      <div class="u-margin-top-16px">${tabsHtml}</div>
      ${content}
    `;
  }

  function renderBloodCards(list) {
    if (!list.length) return UI.EmptyState({ iconName: "droplet", title: "No matching blood banks" });
    return list.map((b) => `
      <div class="card">
        <div class="row">
          <div>
            <strong class="doctor-name">${UI.escapeHtml(b.name)}</strong>
            <span class="doctor-detail">${UI.escapeHtml(b.area)}</span>
          </div>
          ${UI.StatusBadge({ label: b.status, tone: "success" })}
        </div>
        <p class="doctor-detail u-margin-10px-0">${UI.escapeHtml(b.note)}</p>
        <div class="u-display-flex u-flex-wrap-wrap u-gap-6px u-margin-bottom-14px">
          ${b.groups.map((g) => UI.StatusBadge({ label: g, tone: "primary" })).join("")}
        </div>
        <div class="row">
          <span class="mono u-font-size-14 u-font-weight-700">${UI.escapeHtml(b.phone)}</span>
          ${UI.Button({ label: "Call desk (Demo)", variant: "secondary", size: "sm", iconName: "phone-call", attrs: `data-sim-call="${UI.escapeHtml(b.name)}:${UI.escapeHtml(b.phone)}"` })}
        </div>
      </div>
    `).join("");
  }

  function renderPharmacies(state, location, locationStatus = "") {
    const f = state?.pharmacyFilters || { query: "", area: "All locations", hours: "All hours", medicine: "All medicines" };
    const q = (f.query || "").toLowerCase();
    let filtered = PHARMACIES.filter((p) => {
      const matchQ = !q || `${p.name} ${p.area} ${p.address} ${p.inventory.map((i) => i.name).join(" ")}`.toLowerCase().includes(q);
      const matchArea = f.area === "All locations" || p.area === f.area;
      const matchHours = f.hours === "All hours" || p.is24h;
      const matchMed = f.medicine === "All medicines" || p.inventory.some((i) => i.name === f.medicine);
      return matchQ && matchArea && matchHours && matchMed;
    });

    if (location) filtered = filtered.map(p => ({...p, distance: global.SebaCare.distance(location,p.area)})).sort((a,b) => a.distance-b.distance);
    return `
      ${UI.PageHeader({
        eyebrow: "Pharmacy Finder",
        title: "Find nearby pharmacy",
        subtitle: "Allow location access or search demo pharmacies by area, hours and medicine stock.",
        actionsHtml: UI.Button({id:"usePharmacyLocation", label:"Use my location", iconName:"map-pin", variant:"primary"})
      })}
      <div class="card u-margin-20px-0 u-display-grid u-gap-12px">
        ${locationStatus ? `<p class="sub" role="status">${UI.escapeHtml(locationStatus)}</p>` : ""}
        ${location ? `<div class="row u-flex-wrap-wrap u-gap-8px"><a class="btn btn--primary" href="https://www.google.com/maps/search/?api=1&query=pharmacies%20near%20${location.lat}%2C${location.lon}" target="_blank" rel="noopener noreferrer">${icon("map-pin",15)}<span>Open nearby pharmacies on map</span></a>${UI.Button({id:"clearPharmacyLocation",label:"Clear location",variant:"secondary",size:"sm"})}</div>` : ""}
        ${UI.TextInput({ id: "pharmacySearch", label: "Search pharmacy or medicine", value: f.query || "", placeholder: "e.g. Lazz Pharma, Kalabagan, Napa...", iconName: "search" })}
        <div class="grid grid--3">
          ${UI.SelectInput({ id: "pharmAreaFilter", label: "Location", value: f.area, options: ["All locations", ...new Set(PHARMACIES.map((p) => p.area))] })}
          ${UI.SelectInput({ id: "pharmHoursFilter", label: "Opening hours", value: f.hours, options: ["All hours", "Open 24 Hours"] })}
          ${UI.SelectInput({ id: "pharmMedFilter", label: "Medicine availability", value: f.medicine, options: ["All medicines", ...MEDICINES.map((m) => m.name)] })}
        </div>
      </div>
      <div class="grid grid--2" id="pharmacyList">
        ${renderPharmacyCards(filtered)}
      </div>
    `;
  }

  function renderPharmacyCards(list) {
    if (!list.length) return UI.EmptyState({ iconName: "store", title: "No matching pharmacies" });
    return list.map((p) => `
      <div class="card u-display-flex u-flex-direction-column u-gap-10px">
        <div class="row">
          <div>
            <strong class="doctor-name">${UI.escapeHtml(p.name)}</strong>
            <span class="doctor-detail">${UI.escapeHtml(p.address)}</span>
            ${Number.isFinite(p.distance) ? `<span class="doctor-detail">${p.distance.toFixed(1)} km · Approximate area distance (demo)</span>` : ""}
          </div>
          ${UI.StatusBadge({ label: p.hours, tone: p.is24h ? "success" : "neutral" })}
        </div>
        <div>
          ${(p.inventory || []).map((item) => `
            <div class="row u-padding-6px-0 u-border-top-border-hairline">
              <span class="u-font-size-14">${UI.escapeHtml(item.name)}</span>
              <div class="u-display-flex u-gap-8px u-align-items-center">
                <strong class="mono u-font-size-14">${UI.escapeHtml(item.price)}</strong>
                ${UI.StatusBadge({ label: item.status, tone: item.status === "Limited" ? "warning" : "success" })}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="row u-padding-top-6px u-border-top-border-hairline">
          <span class="doctor-detail">${UI.escapeHtml(p.delivery)}</span>
          <a href="tel:${UI.escapeHtml(p.phone)}" class="btn btn--secondary btn--sm">${icon("phone-call", 13)}<span>${UI.escapeHtml(p.phone)}</span></a>
        </div>
      </div>
    `).join("");
  }

  /* 4. DEDICATED EMERGENCY ASSISTANCE INTERFACE */
  function renderEmergency(state, activeProfile) {
    return `
      ${UI.PageHeader({
        eyebrow: "Emergency Assistance",
        title: "Emergency assistance",
        subtitle: "Prototype emergency shortcuts, contact info, and hospital ER directories. Calls are simulated with confirmation."
      })}

      <div class="card u-margin-20px-0 u-border-color-error-border">
        <div class="row u-flex-wrap-wrap">
          <div>
            <p class="eyebrow u-color-error">Bangladesh Emergency Simulation</p>
            <h2 class="u-font-size-22 u-margin-6px-0">Need immediate help?</h2>
            <p class="sub u-max-width-60ch">This prototype cannot dial or dispatch emergency services. In a real emergency in Bangladesh, dial <strong>999</strong> directly from your phone.</p>
          </div>
          ${UI.StatusBadge({ label: "Simulated UI Only", tone: "error" })}
        </div>
        <div class="u-display-flex u-gap-10px u-margin-top-16px u-flex-wrap-wrap">
          ${UI.Button({ label: "Simulate 999 call", variant: "danger", iconName: "phone-call", attrs: 'data-sim-call="Bangladesh National Emergency:999"' })}
          ${UI.Button({ label: "Simulate 16263 (Shastho Batayon)", variant: "secondary", iconName: "phone-call", attrs: 'data-sim-call="Shastho Batayon Health Line:16263"' })}
          ${UI.Button({ id: "shortcutNearbyHospBtn", label: "Nearby ER hospitals", variant: "soft", iconName: "building-2" })}
          ${UI.Button({ id: "shortcutBloodReqBtn", label: "Request blood urgently", variant: "secondary", iconName: "droplet" })}
        </div>
      </div>

      <div class="grid grid--2">
        <div class="card u-display-grid u-gap-10px">
          <div class="row">
            <h2>Emergency contact & medical card</h2>
            ${UI.StatusBadge({ label: `Blood ${activeProfile.bloodGroup}`, tone: "error" })}
          </div>
          <p class="doctor-detail">Patient: <strong>${UI.escapeHtml(activeProfile.name)}</strong> (${UI.escapeHtml(activeProfile.age)})</p>
          <p class="doctor-detail">Known allergies: <strong>${UI.escapeHtml(activeProfile.allergies)}</strong></p>
          <p class="doctor-detail">Active conditions: <strong>${UI.escapeHtml(activeProfile.conditions || "None")}</strong></p>
          <div class="row u-padding-top-10px u-border-top-border-hairline">
            <div>
              <strong class="doctor-name">Primary Emergency Contact</strong>
              <span class="doctor-detail mono">${UI.escapeHtml(activeProfile.emergencyContact)}</span>
            </div>
            ${UI.Button({ label: "Simulate call", variant: "secondary", size: "sm", iconName: "phone-call", attrs: `data-sim-call="Emergency Contact:${UI.escapeHtml(activeProfile.emergencyContact)}"` })}
          </div>
        </div>

        <div>
          ${UI.DataTable({
            columns: [
              { key: "name", label: "Hospital ER" },
              { key: "icu", label: "ICU", mono: true },
              { key: "phone", label: "Hotline", render: (r) => UI.Button({ label: r.phone, variant: "ghost", size: "sm", attrs: `data-sim-call="${UI.escapeHtml(r.name)}:${UI.escapeHtml(r.phone)}"` }) }
            ],
            rows: state.hospitals
          })}
        </div>
      </div>
    `;
  }

  /* 5. SEBU CHAT — shared presentation for full page and floating widget.
     Both views use the same messages and composer behavior in core/app.js. */
  function chatAvatar() {
    return `<span class="sebu-avatar" aria-hidden="true">${icon("message-square", 19)}</span>`;
  }
  function renderChatMessages(state, floating = false) {
    // A prepared response is saved immediately, but revealed after the typing cue.
    const messages = state.chatTyping ? state.chatMessages.slice(0, -1) : state.chatMessages;
    return messages.map((m, i) => {
      const bot = m.sender === "bot";
      const time = m.at ? new Intl.DateTimeFormat(state.language === "bn" ? "bn-BD" : "en-GB", {hour:"numeric", minute:"2-digit"}).format(new Date(m.at)) : "";
      const fresh = state.chatAnimatedIndex === i ? " sebu-message--new" : "";
      return `<div class="sebu-message sebu-message--${bot ? "bot" : "user"}${fresh}">
        ${bot ? chatAvatar() : ""}<div class="sebu-message__content">
          <div class="sebu-message__meta"><span>${bot ? "Sebu" : "You"}</span>${time ? `<time data-no-translate datetime="${UI.escapeHtml(m.at)}">${UI.escapeHtml(time)}</time>` : ""}</div>
          <div class="chat-bubble chat-bubble--${bot ? "bot" : "user"}" ${m.suggestion ? 'data-translate-suggestion' : ''}>${UI.escapeHtml(state.language === "bn" && m.textBn ? m.textBn : m.text)}</div>
        </div></div>`;
    }).join("") + (state.chatTyping ? `<div class="sebu-message sebu-message--bot sebu-message--new">${chatAvatar()}<div class="sebu-message__content"><div class="sebu-message__meta">Sebu</div><div class="chat-bubble chat-bubble--bot sebu-typing" role="status" aria-label="Sebu is typing"><span></span><span></span><span></span><small>Sebu is typing</small></div></div></div>` : "");
  }
  function chatHeader(close = false) {
    return `<div class="sebu-chat__head"><div class="sebu-chat__identity">${chatAvatar()}<div><strong>Sebu</strong><span>Care Assistant · Demo</span></div></div>${close ? `<button type="button" class="icon-btn sebu-close" id="toggleFloatingChat" aria-label="Minimize Sebu">${icon("x", 19)}</button>` : `<span class="sebu-chat__status"><i></i> Ready to help</span>`}</div>`;
  }
  function chatBody(state, floating = false) {
    const inputId = floating ? "floatingFaqInput" : "faqInput";
    return `<div class="chat-thread sebu-thread" id="${floating ? "floatingChatThread" : "chatThread"}" role="log" aria-label="Sebu conversation" aria-live="polite" tabindex="0">${renderChatMessages(state, floating)}</div>
      <div class="sebu-chat__bottom">
        ${!state.chatMessages.some(m => m.sender === "user") ? `<div class="chat-suggestions sebu-suggestions"><span>Try asking Sebu</span><div>${FAQ_TOPICS.map((f, idx) => UI.Button({label:f.tag,variant:"secondary",size:"sm",attrs:`data-faq-chip="${idx}"`})).join("")}</div></div>` : ""}
        <form id="${floating ? "floatingFaqForm" : "faqChatForm"}" class="sebu-composer">
          <textarea id="${inputId}" class="sebu-composer__input" rows="1" maxlength="2000" placeholder="Message Sebu…" aria-label="Message Sebu"></textarea>
          <button type="submit" class="sebu-composer__send" aria-label="Send message" ${state.chatTyping ? "disabled" : ""}>${icon("send", 19)}</button>
        </form>
        <div class="sebu-composer__hint">${floating ? "Demo assistant · Not medical advice" : "Enter to send · Shift + Enter for a new line"}</div>
      </div>`;
  }
  function renderFaqChatbot(state) {
    return `${UI.PageHeader({eyebrow:"Sebu · Care Assistant",title:"Sebu",subtitle:"Tell Sebu your health problem, location and consultation budget. Get matched demo doctors and hospitals."})}
      <div class="sebu-layout"><section class="sebu-chat sebu-chat--page">${chatHeader()}${chatBody(state)}</section>
      <aside>${UI.InfoPanel({iconName:"info",title:"About Sebu",body:"Sebu matches your needs to the sample directory, not a diagnosis or live medical recommendation. Hospital treatment costs are not available."})}</aside></div>`;
  }
  function renderFloatingChatbot(state) {
    if (!state.loggedIn || state.role !== "patient" || state.page === "faq") return "";
    if (!state.floatingChatOpen) return `<div class="floating-chat"><button type="button" class="floating-chat__launcher sebu-launcher" id="toggleFloatingChat" aria-label="Open Sebu">${icon("message-square", 20)}<span>Sebu</span></button></div>`;
    return `<div class="floating-chat"><div class="floating-chat__panel sebu-chat sebu-chat--floating" role="dialog" aria-label="Sebu care assistant">${chatHeader(true)}${chatBody(state,true)}</div></div>`;
  }

  /* 6. PRIVACY POLICY & TERMS AND CONDITIONS */
  function renderPrivacyPolicy(state) {
    const c = state?.consents || {};
    return `
      ${UI.PageHeader({
        eyebrow: "Trust & Transparency · Frontend Prototype",
        title: "Privacy policy",
        subtitle: "Clear prototype documentation on how Seba Setu handles local browser data without misleading security claims."
      })}
      <div class="grid u-margin-top-20px u-gap-16px">
        <div class="card u-display-grid u-gap-14px">
          <div><h2>1. Personal Information Collection</h2><p class="sub u-margin-top-4px">Profile fields entered during sign-up (name, email, phone, date of birth, gender) are stored only inside your current browser's <code>localStorage</code> for prototype demonstration.</p></div>
          <div><h2>2. Medical Document Handling</h2><p class="sub u-margin-top-4px">Uploaded Blood reports, ECGs, X-rays, and images remain strictly on your device in memory or browser storage. No external server upload occurs.</p></div>
          <div><h2>3. Prescription Privacy</h2><p class="sub u-margin-top-4px">Medication lists, dosages, and reminder schedules are managed locally to simulate connected adherence tracking.</p></div>
          <div><h2>4. Medical Record Sharing</h2><p class="sub u-margin-top-4px">Sharing a summary with a doctor inside Portable Health Records is a frontend-only simulation that requires explicit checkbox confirmation before generating a local receipt.</p></div>
          <div><h2>5. User Consent, Data Access & Rights</h2><p class="sub u-margin-top-4px">You control which documents are selected for simulated sharing, and you may clear your browser storage or log out at any time. This prototype makes no claims of HIPAA, GDPR, ISO, or clinical-grade encryption certification.</p></div>
        </div>

        <div class="card u-display-grid u-gap-10px">
          <h2>Manage your prototype privacy consents</h2>
          <label class="checkbox-field">
            <input type="checkbox" data-consent-toggle="localStorage" ${c.localStorage !== false ? "checked" : ""}>
            <span>I consent to storing my demonstration profile and medical documents locally in browser storage.</span>
          </label>
          <label class="checkbox-field">
            <input type="checkbox" data-consent-toggle="simulatedAi" ${c.simulatedAi !== false ? "checked" : ""}>
            <span>I understand that report summaries, medicine strip matching, and FAQ replies are simulated frontend demonstrations.</span>
          </label>
        </div>
      </div>
    `;
  }

  function renderTerms(state) {
    const c = state?.consents || {};
    return `
      ${UI.PageHeader({
        eyebrow: "Trust & Transparency · Frontend Prototype",
        title: "Terms and conditions",
        subtitle: "Scope, limitations, and emergency disclaimers for Seba Setu."
      })}
      <div class="grid u-margin-top-20px u-gap-16px">
        <div class="card u-display-grid u-gap-14px">
          <div><h2>1. Prototype Care Coordination Only</h2><p class="sub u-margin-top-4px">Seba Setu is a Round 1 frontend prototype for Aethermind 2026. Doctor fees, hospital bed counts, pharmacy prices, blood donors, and queue serials are fictional demonstration data.</p></div>
          <div><h2>2. Limitations of Simulated AI Features</h2><p class="sub u-margin-top-4px">No real AI or machine learning models are connected. Simulated AI report summaries, medicine image recognition, and the rule-based FAQ assistant must never be relied upon for diagnosis or treatment changes.</p></div>
          <div><h2>3. Emergency Disclaimer</h2><p class="sub u-margin-top-4px">Seba Setu does not contact emergency services or dispatch ambulances. In any medical emergency in Bangladesh, dial <strong>999</strong> directly from your telephone or go to the nearest emergency room.</p></div>
          <div><h2>4. User Rights & Consent</h2><p class="sub u-margin-top-4px">Use of simulated record sharing and donor registration features requires explicit frontend consent and may be revoked or cleared locally at any time.</p></div>
        </div>

        <div class="card u-display-grid u-gap-10px">
          <h2>Acknowledge prototype terms</h2>
          <label class="checkbox-field">
            <input type="checkbox" data-consent-toggle="termsAccepted" ${c.termsAccepted !== false ? "checked" : ""}>
            <span>I acknowledge that Seba Setu is a frontend prototype, simulated AI outputs are not medical advice, and 999 must be dialled directly in emergencies.</span>
          </label>
        </div>
      </div>
    `;
  }

  global.SebaCommunityViews = {
    renderBloodBank,
    renderBloodCards,
    renderPharmacies,
    renderPharmacyCards,
    renderEmergency,
    renderFaqChatbot,
    renderChatMessages,
    renderFloatingChatbot,
    renderPrivacyPolicy,
    renderTerms
  };
})(window);
