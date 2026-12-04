/* Seba Setu — Modal workflows
   This factory receives shared state and callbacks from app.js. It returns functions
   that build dialogs and connect form actions to the central application state. */
(function (global) {
  function createModalActions({ state, UI, icon, DOCTORS, MEDICINES, HOSPITALS, CommunityViews, getActiveProfile, saveState, render, go }) {
  /* ========================================================================
     MODALS FOR ALL 8 CORE MODULES
     ======================================================================== */

  function openLegalModal(type) {
    const isPrivacy = type === "privacy";
    UI.Modal.open({
      title: isPrivacy ? "Privacy policy & medical data consent" : "Terms and conditions",
      bodyHtml: isPrivacy
        ? `<p class="sub u-font-size-14 u-line-height-1-7">Your diagnostic reports, prescriptions, and medical records are stored locally in your browser during this prototype. No personal health information is transmitted to external servers.</p>`
        : `<p class="sub u-font-size-14 u-line-height-1-7">Seba Setu provides healthcare coordination tools and illustrative Bangladesh demo data. Always consult a qualified doctor and dial 999 for medical emergencies.</p>`,
      footerHtml: UI.Button({ id: "closeLegalModal", label: "Close", variant: "primary", size: "sm" })
    });
    document.getElementById("closeLegalModal").onclick = () => UI.Modal.close();
  }

  function openDoctorProfileModal(index) {
    const d = (state.doctors || DOCTORS)[index];
    if (!d) return;
    UI.Modal.open({
      title: d.name,
      subtitle: `${d.spec} · ${d.degrees}`,
      size: "lg",
      bodyHtml: `
        <div class="u-display-grid u-gap-14px">
          <div class="row u-align-items-flex-start u-flex-wrap-wrap">
            <div class="doctor">
              <span class="avatar avatar--lg u-width-54px u-height-54px u-font-size-16">${UI.escapeHtml(d.initials)}</span>
              <div>
                <strong class="doctor-name">${UI.escapeHtml(d.experience)} clinical experience</strong>
                <span class="doctor-detail">
                  Affiliated with:
                  <button type="button" class="inline-link-btn" id="profileOpenHospBtn">${UI.escapeHtml(d.hospital)}</button>
                  (${UI.escapeHtml(d.area)})
                </span>
                <span class="doctor-detail">Fees: In-person <strong class="mono">${UI.escapeHtml(d.feeText)}</strong> · Online <strong class="mono">৳${d.onlineFee}</strong></span>
              </div>
            </div>
            ${UI.StatusBadge({ label: `★ ${d.rating}`, tone: "success" })}
          </div>
          <p class="sub">${UI.escapeHtml(d.bio)}</p>
          <div>
            <p class="field-label">Available dates</p>
            <div class="u-display-flex u-gap-6px u-flex-wrap-wrap u-margin-top-4px">
              ${(d.availableDates || []).map((dt) => UI.StatusBadge({ label: dt, tone: "neutral" })).join("")}
            </div>
          </div>
          <div>
            <p class="field-label">Quick-book available slots</p>
            <div class="u-display-flex u-gap-8px u-flex-wrap-wrap u-margin-top-6px">
              ${(d.slots || [d.nextSlot]).map((slot) => UI.Button({
                label: slot,
                variant: "soft",
                size: "sm",
                attrs: `data-quick-slot="${UI.escapeHtml(slot)}"`
              })).join("")}
            </div>
          </div>
        </div>
      `,
      footerHtml: `
        ${UI.Button({ id: "closeDocProfileBtn", label: "Close", variant: "secondary", size: "sm" })}
        ${UI.Button({ id: "bookFromProfileBtn", label: "Book appointment", variant: "primary", size: "sm" })}
      `
    });
    document.getElementById("closeDocProfileBtn").onclick = () => UI.Modal.close();
    document.getElementById("bookFromProfileBtn").onclick = () => openBookingModal(index);
    document.getElementById("profileOpenHospBtn")?.addEventListener("click", () => {
      const hIdx = state.hospitals.findIndex((h) => h.id === d.hospitalId);
      if (hIdx >= 0) openHospitalModal(hIdx);
    });
    document.querySelectorAll("[data-quick-slot]").forEach((btn) => {
      btn.onclick = () => openBookingModal(index, btn.dataset.quickSlot);
    });
  }

  function openBookingModal(index, preselectedSlot = "") {
    const d = (state.doctors || DOCTORS)[index];
    if (!d) return;
    const dates = d.availableDates || [new Date(Date.now() + 86400000).toISOString().slice(0, 10)];
    const slots = d.slots || [d.nextSlot, "03:30 PM", "05:00 PM"];
    UI.Modal.open({
      title: "Book appointment",
      subtitle: `${d.name} · ${d.spec} · ${d.feeText}`,
      bodyHtml: `
        <div class="u-display-grid u-gap-12px">
          ${UI.SelectInput({ id: "bookPatient", label: "Patient profile", options: state.profiles.map((p) => ({ value: p.name, label: `${p.name} (${p.relation.split("·")[0].trim()})` })) })}
          ${UI.SelectInput({ id: "bookType", label: "Consultation type", options: d.mode })}
          ${UI.SelectInput({ id: "bookDate", label: "Available date", options: dates })}
          ${UI.SelectInput({ id: "bookTime", label: "Available slot", value: preselectedSlot || slots[0], options: slots })}
          ${UI.SelectInput({ id: "bookReport", label: "Attach saved report", options: ["None", ...state.reports.map((r) => r.name)] })}
        </div>
      `,
      footerHtml: `
        ${UI.Button({ id: "cancelBookBtn", label: "Cancel", variant: "secondary", size: "sm" })}
        ${UI.Button({ id: "confirmBookBtn", label: "Confirm booking", variant: "primary", size: "sm" })}
      `
    });
    document.getElementById("cancelBookBtn").onclick = () => UI.Modal.close();
    document.getElementById("confirmBookBtn").onclick = () => {
      const serialNum = 15 + state.bookings.length;
      const servingSerial = serialNum - 3;
      const refCode = `SS-2026-${Math.floor(1000 + Math.random() * 8999)}`;
      const attached = document.getElementById("bookReport").value;
      const booking = {
        id: `bk-${Date.now()}`,
        ref: refCode,
        doctorId: d.id,
        name: d.name,
        spec: d.spec,
        hospitalId: d.hospitalId,
        hospital: d.hospital,
        date: document.getElementById("bookDate").value,
        time: document.getElementById("bookTime").value,
        type: document.getElementById("bookType").value,
        patientName: document.getElementById("bookPatient").value,
        attachedReport: attached === "None" ? "" : attached,
        serial: serialNum,
        servingSerial,
        status: "Waiting"
      };
      state.bookings.unshift(booking);
      saveState();
      render();
      openQueueConfirmationModal(booking);
    };
  }

  function openQueueConfirmationModal(booking) {
    const ahead = Math.max(0, booking.serial - booking.servingSerial);
    UI.Modal.open({
      title: "Booking confirmed",
      subtitle: `${booking.name} · ${booking.date} at ${booking.time}`,
      bodyHtml: `
        <div class="queue-grid u-grid-columns-2 u-margin-top-0">
          <div class="queue-kv"><span class="queue-kv__label">Serial Number</span><span class="queue-kv__val mono">#${booking.serial}</span></div>
          <div class="queue-kv"><span class="queue-kv__label">Appointment Ref</span><span class="queue-kv__val mono">${UI.escapeHtml(booking.ref)}</span></div>
          <div class="queue-kv"><span class="queue-kv__label">Currently Serving</span><span class="queue-kv__val mono">#${booking.servingSerial}</span></div>
          <div class="queue-kv"><span class="queue-kv__label">Est. Arrival (${ahead} ahead)</span><span class="queue-kv__val mono">~${ahead * 10} min</span></div>
        </div>
        <div class="u-margin-top-12px">
          ${UI.InfoPanel({ iconName: "info", title: "Demonstration Queue Data", body: "Use Advance queue (Demo) on Overview or Find doctors to simulate real-time serial progression." })}
        </div>
      `,
      footerHtml: UI.Button({ id: "closeConfirmQueue", label: "Done", variant: "primary", size: "sm" })
    });
    document.getElementById("closeConfirmQueue").onclick = () => UI.Modal.close();
  }

  function openHospitalModal(index) {
    const h = state.hospitals[index];
    if (!h) return;
    const affiliatedDoctors = (state.doctors || DOCTORS).map((d, idx) => ({ ...d, idx })).filter((d) => d.hospitalId === h.id);
    UI.Modal.open({
      title: h.name,
      subtitle: `${h.area}, Dhaka · Hotline ${h.phone || "10600"}`,
      size: "lg",
      bodyHtml: `
        <div class="u-display-grid u-gap-14px">
          <div class="hospital-metrics u-margin-0">
            <div class="hospital-metric"><div class="hospital-metric__num mono">${h.beds}/${h.bedsTotal || h.beds}</div><div class="hospital-metric__label">General beds</div></div>
            <div class="hospital-metric"><div class="hospital-metric__num mono">${h.icu}/${h.icuTotal || h.icu}</div><div class="hospital-metric__label">ICU beds</div></div>
            <div class="hospital-metric"><div class="hospital-metric__num mono">${h.ccu}/${h.ccuTotal || h.ccu}</div><div class="hospital-metric__label">CCU beds</div></div>
          </div>
          <p class="doctor-detail">HDU: <strong class="mono">${h.hdu}/${h.hduTotal || h.hdu}</strong> · NICU: <strong class="mono">${h.nicu}/${h.nicuTotal || h.nicu}</strong> · Facilities: ${UI.escapeHtml((h.facilities || []).join(", "))}</p>
          ${UI.InfoPanel({ title: h.emergency, body: "Capacity figures are illustrative demonstration data. Confirm directly with the hospital desk before travelling." })}
          <div>
            <p class="field-label">Specialists practicing at ${UI.escapeHtml(h.name)}</p>
            ${affiliatedDoctors.length ? affiliatedDoctors.map((d) => `
              <div class="row u-padding-8px-0 u-border-top-border-hairline">
                <div>
                  <strong class="u-font-size-14">${UI.escapeHtml(d.name)}</strong>
                  <span class="doctor-detail">${UI.escapeHtml(d.spec)} · ${UI.escapeHtml(d.feeText)}</span>
                </div>
                ${UI.Button({ label: "View & book", variant: "soft", size: "sm", attrs: `data-modal-doc="${d.idx}"` })}
              </div>
            `).join("") : `<p class="sub">No sample specialists listed for this hospital.</p>`}
          </div>
        </div>
      `,
      footerHtml: UI.Button({ id: "closeHospModal", label: "Close", variant: "secondary", size: "sm" })
    });
    document.getElementById("closeHospModal").onclick = () => UI.Modal.close();
    document.querySelectorAll("[data-modal-doc]").forEach((btn) => {
      btn.onclick = () => openDoctorProfileModal(Number(btn.dataset.modalDoc));
    });
  }

  function openCompareDoctorsModal() {
    const selected = (state.doctors || DOCTORS).filter((d) => state.compareDoctorIds.includes(d.id));
    if (selected.length < 2) return UI.Toast.show("Select at least 2 doctors to compare", "info");
    UI.Modal.open({
      title: "Doctor comparison",
      size: "lg",
      bodyHtml: UI.DataTable({
        columns: [
          { key: "name", label: "Doctor" },
          { key: "spec", label: "Speciality" },
          { key: "hospital", label: "Hospital" },
          { key: "feeText", label: "Fee", mono: true },
          { key: "rating", label: "Rating", mono: true },
          { key: "nextSlot", label: "Next Slot", mono: true }
        ],
        rows: selected
      }),
      footerHtml: UI.Button({ id: "closeCompareModal", label: "Close", variant: "primary", size: "sm" })
    });
    document.getElementById("closeCompareModal").onclick = () => UI.Modal.close();
  }

  function openCompareHospitalsModal() {
    const selected = state.hospitals.filter((h) => state.compareHospitalIds.includes(h.id));
    if (selected.length < 2) return UI.Toast.show("Select at least 2 hospitals to compare", "info");
    UI.Modal.open({
      title: "Hospital capacity comparison",
      size: "lg",
      bodyHtml: UI.DataTable({
        columns: [
          { key: "name", label: "Hospital" },
          { key: "area", label: "Area" },
          { key: "beds", label: "General", mono: true, render: (h) => `${h.beds}/${h.bedsTotal || h.beds}` },
          { key: "icu", label: "ICU", mono: true, render: (h) => `${h.icu}/${h.icuTotal || h.icu}` },
          { key: "ccu", label: "CCU", mono: true, render: (h) => `${h.ccu}/${h.ccuTotal || h.ccu}` },
          { key: "nicu", label: "NICU", mono: true, render: (h) => `${h.nicu}/${h.nicuTotal || h.nicu}` }
        ],
        rows: selected
      }),
      footerHtml: UI.Button({ id: "closeHospCompareModal", label: "Close", variant: "primary", size: "sm" })
    });
    document.getElementById("closeHospCompareModal").onclick = () => UI.Modal.close();
  }

  function openCompareMedicinesModal() {
    const selected = MEDICINES.filter((m) => state.compareMedicineIds.includes(m.id));
    if (selected.length < 2) return UI.Toast.show("Select at least 2 medicines to compare", "info");
    UI.Modal.open({
      title: "Medicine comparison",
      size: "lg",
      bodyHtml: UI.DataTable({
        columns: [
          { key: "name", label: "Brand" },
          { key: "generic", label: "Generic" },
          { key: "strength", label: "Strength", mono: true },
          { key: "form", label: "Form" },
          { key: "manufacturer", label: "Manufacturer" },
          { key: "price", label: "Sample Price", mono: true }
        ],
        rows: selected
      }),
      footerHtml: UI.Button({ id: "closeMedCompareModal", label: "Close", variant: "primary", size: "sm" })
    });
    document.getElementById("closeMedCompareModal").onclick = () => UI.Modal.close();
  }

  function openAddMedicineModal() {
    const today = new Date().toISOString().slice(0, 10);
    const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    UI.Modal.open({
      title: "Add medicine to schedule",
      bodyHtml: `
        <div class="u-display-grid u-gap-11px">
          ${UI.TextInput({ id: "medNameInput", label: "Medicine name", placeholder: "e.g. Napa 500mg" })}
          <div class="grid grid--2">
            ${UI.TextInput({ id: "medDoseInput", label: "Dosage", placeholder: "e.g. 1 tablet" })}
            ${UI.SelectInput({ id: "medFreqInput", label: "Frequency", options: ["Once daily (1+0+0)", "Twice daily (1+0+1)", "Thrice daily (1+1+1)"] })}
          </div>
          <div class="grid grid--2">
            ${UI.DatePicker({ id: "medStartInput", label: "Start date", value: today })}
            ${UI.DatePicker({ id: "medEndInput", label: "End date", value: nextWeek })}
          </div>
          <div class="grid grid--3">
            ${UI.TextInput({ id: "medQtyInput", label: "Available qty", type: "number", value: "14" })}
            ${UI.SelectInput({ id: "medSlotInput", label: "Reminder slot", options: ["Morning", "Afternoon", "Night"] })}
            ${UI.TextInput({ id: "medTimeInput", label: "Time", type: "time", value: "09:00" })}
          </div>
        </div>
      `,
      footerHtml: `
        ${UI.Button({ id: "cancelMedModal", label: "Cancel", variant: "secondary", size: "sm" })}
        ${UI.Button({ id: "saveMedModal", label: "Save medicine", variant: "primary", size: "sm" })}
      `
    });
    document.getElementById("cancelMedModal").onclick = () => UI.Modal.close();
    document.getElementById("saveMedModal").onclick = () => {
      const name = document.getElementById("medNameInput").value.trim();
      if (!name) return UI.Toast.show("Enter a medicine name", "alert-triangle");
      const freq = document.getElementById("medFreqInput").value;
      const dosesPerDay = freq.includes("Thrice") ? 3 : freq.includes("Twice") ? 2 : 1;
      state.medicines.unshift({
        id: `med-${Date.now()}`,
        name,
        generic: "Prescribed",
        dose: document.getElementById("medDoseInput").value.trim() || "1 tablet",
        frequency: freq,
        dosesPerDay,
        startDate: document.getElementById("medStartInput").value || today,
        endDate: document.getElementById("medEndInput").value || nextWeek,
        availableQty: Math.max(1, Number(document.getElementById("medQtyInput").value || 14)),
        slot: document.getElementById("medSlotInput").value,
        timing: document.getElementById("medTimeInput").value || "09:00",
        instruction: "As prescribed",
        taken: false
      });
      saveState();
      UI.Modal.close();
      UI.Toast.show("Medicine added to schedule");
      render();
    };
  }

  function openUploadRxModal() {
    UI.Modal.open({
      title: "Upload prescription (Simulated)",
      subtitle: "Extract sample medicines directly into Medication Tracking.",
      bodyHtml: `
        <div class="u-display-grid u-gap-12px">
          ${UI.UploadDropzone({ id: "rxFileModal", title: "Select prescription image or PDF", hint: "Simulated extraction demo" })}
          ${UI.InfoPanel({ iconName: "pill", title: "Sample Rx Ready", body: "Confirming adds Atova 10mg (Night · 30 tabs) and Maxpro 20mg (Morning · 14 caps) to your schedule." })}
        </div>
      `,
      footerHtml: `
        ${UI.Button({ id: "cancelRxModal", label: "Cancel", variant: "secondary", size: "sm" })}
        ${UI.Button({ id: "confirmRxModal", label: "Extract & add to tracker", variant: "primary", size: "sm" })}
      `
    });
    document.getElementById("cancelRxModal").onclick = () => UI.Modal.close();
    document.getElementById("confirmRxModal").onclick = () => {
      const today = new Date().toISOString().slice(0, 10);
      state.medicines.unshift(
        { id: `med-${Date.now()}-1`, name: "Atova 10mg", generic: "Atorvastatin", dose: "1 tablet", frequency: "Once daily (0+0+1)", dosesPerDay: 1, startDate: today, availableQty: 30, slot: "Night", timing: "10:00 PM", instruction: "After dinner", taken: false },
        { id: `med-${Date.now()}-2`, name: "Maxpro 20mg", generic: "Esomeprazole", dose: "1 capsule", frequency: "Once daily (1+0+0)", dosesPerDay: 1, startDate: today, availableQty: 14, slot: "Morning", timing: "07:30 AM", instruction: "Before breakfast", taken: false }
      );
      saveState();
      UI.Modal.close();
      UI.Toast.show("2 medicines extracted to tracking");
      render();
    };
  }

  function openReportPreviewModal(reportId) {
    const r = state.reports.find((item) => item.id === reportId);
    if (!r) return;
    const findings = r.findings || [
      { test: "Document Status", result: "Uploaded locally", range: "Ready for review", status: "Saved", tone: "success" }
    ];
    UI.Modal.open({
      title: r.name,
      subtitle: `${r.type} · ${r.lab || "Patient upload"} · ${r.date}`,
      size: "lg",
      bodyHtml: `
        <div class="u-display-grid u-gap-14px">
          ${r.previewUrl ? `<div class="preview-frame"><img src="${r.previewUrl}" alt="Uploaded medical document preview"></div>` : ""}
          <div>
            <p class="field-label u-margin-bottom-6px">Simulated Analysis Results</p>
            ${UI.DataTable({
              columns: [
                { key: "test", label: "Finding" },
                { key: "result", label: "Observed", mono: true },
                { key: "range", label: "Reference", mono: true },
                { key: "status", label: "Status", render: (row) => UI.StatusBadge({ label: row.status, tone: row.tone }) }
              ],
              rows: findings
            })}
          </div>
          ${UI.InfoPanel({
            iconName: "info",
            title: "Simulated AI Summary (Demonstration Only)",
            body: r.aiSummary || "Document stored locally for discussion with your doctor. No live AI diagnosis was generated."
          })}
          ${r.type === "Prescription" ? UI.Button({ id: "syncRxFromReportBtn", label: "Sync prescription medicines to Medication Tracking", variant: "soft", fullWidth: true }) : ""}
        </div>
      `,
      footerHtml: `
        ${UI.Button({ id: "shareReportDoctorBtn", label: "Share with Doctor", variant: "secondary", size: "sm" })}
        ${UI.Button({ id: "closeReportPreview", label: "Close", variant: "primary", size: "sm" })}
      `
    });
    document.getElementById("closeReportPreview").onclick = () => UI.Modal.close();
    document.getElementById("shareReportDoctorBtn").onclick = () => {
      UI.Modal.close();
      go("records");
      UI.Toast.show(`Select a doctor to share ${r.name}`);
    };
    document.getElementById("syncRxFromReportBtn")?.addEventListener("click", () => {
      const medsToSync = r.extractedMeds?.length ? r.extractedMeds : ["Napa 500mg", "Seclo 20mg"];
      let added = 0;
      medsToSync.forEach((medName) => {
        const exists = state.medicines.some((m) => m.name.toLowerCase() === medName.toLowerCase());
        if (!exists) {
          const catalogMatch = MEDICINES.find((m) => m.name.toLowerCase() === medName.toLowerCase());
          state.medicines.unshift(
            catalogMatch
              ? { ...catalogMatch, id: `med-${Date.now()}-${added}`, taken: false }
              : { id: `med-${Date.now()}-${added}`, name: medName, generic: "From prescription", dose: "1 tablet", frequency: "Once daily", dosesPerDay: 1, availableQty: 14, slot: "Morning", timing: "08:00 AM", instruction: "As prescribed", taken: false }
          );
          added += 1;
        }
      });
      saveState();
      UI.Modal.close();
      go("med-tracking");
      UI.Toast.show(added ? `Synced ${added} medicine(s) to Medication Tracking` : "Prescription medicines already active in tracker");
    });
  }



  return { openLegalModal, openDoctorProfileModal, openBookingModal, openQueueConfirmationModal, openHospitalModal, openCompareDoctorsModal, openCompareHospitalsModal, openCompareMedicinesModal, openAddMedicineModal, openUploadRxModal, openReportPreviewModal };
  }
  global.SebaModals = { createModalActions };
})(window);
