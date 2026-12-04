/* ==========================================================================
   SEBA SETU — DOCTOR PORTAL & THEME INSPECTOR
   ========================================================================== */

(function (global) {
  const { icon } = global.SebaIcons;
  const { DESIGN_TOKENS_META } = global.SebaData;
  const UI = global.SebaUI;

  /* ========================================================================
     1. DOCTOR PORTAL
     ======================================================================== */
  function renderDoctorPortal(state, activeProfile) {
    const doctors = state.doctors || [];
    const activeDoc = state.registeredDoctors.find(a => a.profile.id === state.activeDoctorId)?.profile
      || doctors.find((d) => d.id === state.activeDoctorId) || doctors[0];
    const tab = state.doctorPortalTab || "queue";
    const statusFilter = state.doctorQueueFilter || "All";

    const docBookings = state.bookings
      .map((b, idx) => ({ ...b, idx }))
      .filter((b) => b.doctorId === activeDoc.id);

    const filteredBookings = docBookings.filter(
      (b) => statusFilter === "All" || (b.status || "Waiting") === statusFilter
    );

    const waitingCount = docBookings.filter((b) => (b.status || "Waiting") === "Waiting").length;
    const currentServing = docBookings.length
      ? Math.max(...docBookings.map((b) => Number(b.servingSerial || 11)))
      : 0;

    const header = UI.PageHeader({
      eyebrow: `Doctor Portal · ${activeDoc.bmdcId || "BM&DC Demo"}`,
      title: `${activeDoc.name} — Doctor dashboard`,
      subtitle: `${activeDoc.spec} · ${activeDoc.hospital} · Demonstration workspace synced with patient bookings.`,
      actionsHtml: activeDoc.registered ? UI.StatusBadge({label:"BM&DC verification pending",tone:"warning"}) : ""
    });

    const stats = `
      <section class="stats" aria-label="Doctor portal statistics">
        ${UI.StatCard({ label: "Appointments", value: docBookings.length, desc: "In clinic schedule", iconName: "calendar" })}
        ${UI.StatCard({ label: "Now serving", value: `#${currentServing}`, desc: "Simulated serial", iconName: "activity" })}
        ${UI.StatCard({ label: "Waiting patients", value: waitingCount, desc: "Pending consultation", iconName: "clock" })}
        ${UI.StatCard({ label: "Accepting bookings", value: activeDoc.acceptingBookings !== false ? "Open" : "Paused", desc: `${(activeDoc.slots || []).length} active slots`, iconName: "stethoscope" })}
      </section>
    `;

    const tabs = UI.Tabs({
      id: "doctorPortalTabs",
      variant: "underline",
      activeId: tab,
      items: [
        { id: "queue", label: "Appointments & Queue", icon: "calendar" },
        { id: "schedule", label: "Availability & Schedule", icon: "clock" },
        { id: "profile", label: "Doctor Profile & Credentials", icon: "user" }
      ]
    });

    let bodyHtml = "";

    if (tab === "queue") {
      bodyHtml = `
        <div class="info-panel u-margin-bottom-18px u-justify-content-space-between u-align-items-center u-flex-wrap-wrap">
          <div>
            <div class="info-panel__title">Simulated Patient Queue Control · Serving Serial #${currentServing}</div>
            <p class="info-panel__body">All queue progressions and patient records below are local demonstration data.</p>
          </div>
          <div class="u-display-flex u-gap-8px u-flex-wrap-wrap">
            ${UI.Button({ id: "docCallNextBtn", label: "Call next patient (Demo)", variant: "primary", size: "sm", iconName: "arrow-right" })}
          </div>
        </div>

        <div class="grid grid--2 u-align-items-start">
          <div class="card">
            <div class="row u-margin-bottom-12px u-flex-wrap-wrap">
              <h2>Appointment management</h2>
              ${UI.SelectInput({
                id: "docQueueFilterSelect",
                value: statusFilter,
                size: "sm",
                options: ["All", "Waiting", "In Consultation", "Completed", "Cancelled"]
              })}
            </div>

            ${filteredBookings.length ? filteredBookings.map((b) => `
              <div class="u-padding-12px-0 u-border-top-border-hairline">
                <div class="row u-flex-wrap-wrap u-align-items-flex-start">
                  <div>
                    <strong class="doctor-name">${UI.escapeHtml(b.patientName || activeProfile.name)}</strong>
                    <span class="doctor-detail mono">Serial #${b.serial || 14} · Ref ${UI.escapeHtml(b.ref || "SS-2026")} · ${UI.escapeHtml(b.date)} ${UI.escapeHtml(b.time)}</span>
                    <span class="doctor-detail">${UI.escapeHtml(b.type)} · Report: ${UI.escapeHtml(b.attachedReport || "None attached")}</span>
                  </div>
                  <div class="u-display-flex u-gap-6px u-align-items-center u-flex-wrap-wrap">
                    ${UI.StatusBadge({
                      label: b.status || "Waiting",
                      tone: b.status === "Completed" ? "success" : b.status === "Cancelled" ? "error" : b.status === "In Consultation" ? "primary" : "warning"
                    })}
                    ${UI.Button({ label: "Patient details", variant: "secondary", size: "sm", attrs: `data-doc-patient-detail="${b.idx}"` })}
                    ${UI.Button({ label: "Next stage", variant: "soft", size: "sm", attrs: `data-advance-serial="${b.idx}"` })}
                  </div>
                </div>
              </div>
            `).join("") : UI.EmptyState({ iconName: "calendar", title: "No appointments match this status" })}
          </div>

          ${activeDoc.registered ? `<div class="card">${UI.EmptyState({iconName:"file-text",title:"No linked patients",body:"Prescriptions require a linked patient and a verified backend."})}</div>` : `
          <div class="card u-display-flex u-flex-direction-column u-gap-12px">
            <div class="row">
              <h2>Digital Prescription Composer</h2>
              ${UI.StatusBadge({ label: "Syncs to patient", tone: "primary" })}
            </div>
            <p class="sub">Issued medicines sync immediately to the active patient's Medication Tracking schedule.</p>
            ${UI.TextInput({ id: "rxMedName", label: "Medicine name", placeholder: "e.g. Atova 10mg" })}
            <div class="grid grid--2">
              ${UI.TextInput({ id: "rxDose", label: "Dosage", placeholder: "e.g. 1 tablet" })}
              ${UI.SelectInput({ id: "rxSlot", label: "Schedule slot", options: ["Morning", "Afternoon", "Night"] })}
            </div>
            ${UI.TextInput({ id: "rxInstruction", label: "Instructions", placeholder: "e.g. After dinner for 30 days" })}
            ${UI.Button({ id: "issueRxBtn", label: "Issue prescription to patient", variant: "primary", fullWidth: true })}
          </div>`}
        </div>
      `;
    } else if (tab === "schedule") {
      const days = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
      const activeDays = activeDoc.scheduleDays || ["Sat", "Sun", "Tue", "Thu"];
      const slots = activeDoc.slots || [];

      bodyHtml = `
        <div class="grid grid--2 u-align-items-start">
          <div class="card u-display-grid u-gap-14px">
            <div class="row">
              <h2>Chamber & Online Availability</h2>
              ${UI.StatusBadge({ label: activeDoc.acceptingBookings !== false ? "Accepting Bookings" : "Paused", tone: activeDoc.acceptingBookings !== false ? "success" : "warning" })}
            </div>

            <label class="checkbox-field">
              <input type="checkbox" id="docAcceptingToggle" ${activeDoc.acceptingBookings !== false ? "checked" : ""}>
              <span>Accept new patient appointments on Seba Setu</span>
            </label>

            <div>
              <p class="field-label u-margin-bottom-6px">Consultation modes offered</p>
              <div class="u-display-flex u-gap-16px u-flex-wrap-wrap">
                <label class="checkbox-field">
                  <input type="checkbox" data-doc-mode-toggle="In-person" ${(activeDoc.mode || []).includes("In-person") ? "checked" : ""}>
                  <span>In-person (${UI.escapeHtml(activeDoc.hospital)})</span>
                </label>
                <label class="checkbox-field">
                  <input type="checkbox" data-doc-mode-toggle="Online" ${(activeDoc.mode || []).includes("Online") ? "checked" : ""}>
                  <span>Online consultation</span>
                </label>
              </div>
            </div>

            <div>
              <p class="field-label u-margin-bottom-6px">Weekly chamber days</p>
              <div class="u-display-flex u-gap-6px u-flex-wrap-wrap">
                ${days.map((day) => {
                  const on = activeDays.includes(day);
                  return UI.Button({
                    label: day,
                    variant: on ? "primary" : "secondary",
                    size: "sm",
                    attrs: `data-doc-day-toggle="${day}"`
                  });
                }).join("")}
              </div>
            </div>

            ${UI.SelectInput({
              id: "docAvailLabelSelect",
              label: "Next available window shown to patients",
              value: activeDoc.availability || "Today",
              options: ["Today", "Tomorrow", "Weekend"]
            })}
          </div>

          <div class="card u-display-grid u-gap-12px">
            <h2>Consultation Time Slots (${slots.length})</h2>
            <p class="sub">Changes reflect immediately inside the Patient Find Doctors booking modal.</p>
            <div class="u-display-flex u-gap-8px u-flex-wrap-wrap">
              ${slots.length ? slots.map((slot, sIdx) => `
                <div class="pill pill--primary u-gap-8px u-padding-6px-10px">
                  <span class="mono">${UI.escapeHtml(slot)}</span>
                  <button type="button" class="inline-link-btn u-text-decoration-none u-font-size-14" data-remove-doc-slot="${sIdx}" aria-label="Remove slot">×</button>
                </div>
              `).join("") : `<span class="sub">No slots configured yet.</span>`}
            </div>
            <form id="addDocSlotForm" class="u-display-flex u-gap-8px u-margin-top-6px">
              <div class="u-flex-1">${UI.TextInput({ id: "newDocSlotInput", placeholder: "e.g. 06:30 PM", size: "sm" })}</div>
              ${UI.Button({ type: "submit", label: "Add slot", variant: "primary", size: "sm", iconName: "plus" })}
            </form>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="grid grid--2 u-align-items-start">
          <div class="card u-display-grid u-gap-12px">
            <div class="row">
              <div class="doctor">
                <span class="avatar avatar--lg u-width-52px u-height-52px u-font-size-15">${UI.escapeHtml(activeDoc.initials)}</span>
                <div>
                  <strong class="doctor-name u-font-size-16" data-no-translate>${UI.escapeHtml(activeDoc.name)}</strong>
                  <span class="doctor-detail">${UI.escapeHtml(activeDoc.degrees)}</span>
                  <span class="doctor-detail">${UI.escapeHtml(activeDoc.spec)} · ${UI.escapeHtml(activeDoc.experience)}</span>
                </div>
              </div>
              ${UI.StatusBadge({ label: activeDoc.bmdcId || "BM&DC Demo", tone: activeDoc.registered ? "warning" : "success" })}
            </div>
            <p class="sub">${UI.escapeHtml(activeDoc.bio)}</p>
            ${activeDoc.registered ? `<div><strong>Phone number or email:</strong> <span data-no-translate>${UI.escapeHtml(activeDoc.contact)}</span></div>` : ""}
            <div class="u-border-top-border-hairline u-padding-top-10px u-display-grid u-gap-6px u-font-size-14">
              <div><strong>Hospital affiliation:</strong> ${UI.escapeHtml(activeDoc.hospital)} (${UI.escapeHtml(activeDoc.area)})</div>
              <div><strong>Consultation fees:</strong> In-person <span class="mono">${UI.escapeHtml(activeDoc.feeText)}</span> · Online <span class="mono">৳${activeDoc.onlineFee}</span></div>
              <div><strong>Chamber days:</strong> ${UI.escapeHtml((activeDoc.scheduleDays || []).join(", "))}</div>
            </div>
          </div>

          <form id="doctorProfileForm" class="card u-display-grid u-gap-12px">
            <h2>Update professional information (Demo)</h2>
            ${UI.TextInput({ id: "editDocDegrees", label: "Qualifications", value: activeDoc.degrees })}
            <div class="grid grid--2">
              ${UI.TextInput({ id: "editDocExp", label: "Experience", value: activeDoc.experience })}
              ${UI.TextInput({ id: "editDocBmdc", label: "BM&DC Reg No.", value: activeDoc.bmdcId || "BM&DC A-48219", attrs:activeDoc.registered ? "readonly" : "" })}
            </div>
            <div class="grid grid--2">
              ${UI.TextInput({ id: "editDocFee", label: "In-person fee (BDT)", type: "number", value: String(activeDoc.fee) })}
              ${UI.TextInput({ id: "editDocOnlineFee", label: "Online fee (BDT)", type: "number", value: String(activeDoc.onlineFee) })}
            </div>
            ${UI.TextInput({ id: "editDocBio", label: "Clinical summary", value: activeDoc.bio })}
            ${UI.Button({ type: "submit", label: "Save professional profile", variant: "primary", fullWidth: true })}
          </form>
        </div>
      `;
    }

    return `${header}${stats}${tabs}${bodyHtml}`;
  }

  /* ========================================================================
     2. DESIGN SYSTEM & CENTRALIZED THEME TOKENS
     ======================================================================== */
  function renderDesignSystem(state) {
    return `
      ${UI.PageHeader({
        eyebrow: "Settings",
        title: "Appearance",
        subtitle: "Choose a colour palette for your workspace.",
        actionsHtml: `
          <div class="tabs-segmented" id="themePaletteTabs" role="group" aria-label="Switch palette">
            ${[
              { id: "original", label: "Slate teal" },
              { id: "terracotta", label: "Terracotta" },
              { id: "plum", label: "Deep Plum" },
              { id: "obsidian", label: "Obsidian" }
            ].map((t) => `
              <button type="button" class="tabs-segmented__btn ${state.theme === t.id ? "is-active" : ""}" data-theme-pick="${t.id}">
                ${UI.escapeHtml(t.label)}
              </button>
            `).join("")}
          </div>
        `
      })}
      <div class="swatch-grid u-margin-top-22px">
        ${DESIGN_TOKENS_META.swatches.map((s) => `
          <div class="swatch">
            <div class="swatch__chip" style="background-color:var(${s.token})"></div>
            <div class="swatch__info">
              <strong>${UI.escapeHtml(s.name)}</strong>
              <div class="mono u-color-text-muted">${UI.escapeHtml(s.token)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  global.SebaPortalViews = {
    renderDoctorPortal,
    renderDesignSystem
  };
})(window);
