/* ==========================================================================
   SEBA SETU — PATIENT DASHBOARD & CORE HEALTHCARE MODULES
   ========================================================================== */

(function (global) {
  const { icon } = global.SebaIcons;
  const { DOCTORS, CONDITION_NEEDS, MEDICINES } = global.SebaData;
  const UI = global.SebaUI;

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }

  function renderQueueBlock(b, idx) {
    const serial = Number(b.serial || 14 + idx);
    const serving = Number(b.servingSerial ?? Math.max(1, serial - 3));
    const ahead = Math.max(0, serial - serving);
    const estWaitMin = ahead * 10;
    const estLabel = ahead === 0 ? "Your turn now" : `~${estWaitMin} min`;

    return `
      <div class="card">
        <div class="row u-flex-wrap-wrap">
          <div class="doctor">
            <span class="avatar avatar--lg">${UI.escapeHtml((b.name || "DR").slice(4, 6).toUpperCase())}</span>
            <div>
              <strong class="doctor-name">${UI.escapeHtml(b.name)}</strong>
              <span class="doctor-detail">${UI.escapeHtml(b.spec)} · ${UI.escapeHtml(b.hospital || "Dhaka Chamber")} · ${UI.escapeHtml(b.date)} at ${UI.escapeHtml(b.time)} (${UI.escapeHtml(b.type)})</span>
            </div>
          </div>
          <div class="u-display-flex u-align-items-center u-gap-8px u-flex-wrap-wrap">
            ${UI.StatusBadge({ label: b.status || "Waiting", tone: b.status === "Completed" ? "success" : "warning" })}
            ${UI.Button({ label: "Advance queue (Demo)", variant: "secondary", size: "sm", attrs: `data-advance-serial="${idx}"` })}
          </div>
        </div>
        <div class="queue-grid">
          <div class="queue-kv">
            <span class="queue-kv__label">Serial & Ref</span>
            <span class="queue-kv__val mono">#${serial} · ${UI.escapeHtml(b.ref || "SS-2026")}</span>
          </div>
          <div class="queue-kv">
            <span class="queue-kv__label">Now Serving</span>
            <span class="queue-kv__val mono">#${serving}</span>
          </div>
          <div class="queue-kv">
            <span class="queue-kv__label">Patients Ahead</span>
            <span class="queue-kv__val mono">${ahead}</span>
          </div>
          <div class="queue-kv">
            <span class="queue-kv__label">Estimated wait</span>
            <span class="queue-kv__val mono">${estLabel}</span>
          </div>
        </div>
        <p class="doctor-detail u-margin-top-8px">Demonstration queue data · Attached report: ${UI.escapeHtml(b.attachedReport || "None")}</p>
      </div>
    `;
  }

  /* 1. RESTORED ORIGINAL PATIENT OVERVIEW DASHBOARD */
  function renderOverview(state, activeProfile) {
    const firstName = activeProfile.name.split(" ")[0];
    const header = UI.PageHeader({
      eyebrow: "Patient overview",
      title: `${getGreeting()}, ${firstName}`,
      subtitle: `${activeProfile.name} · ${activeProfile.relation.split("·")[0].trim()} · Blood group ${activeProfile.bloodGroup}`,
      actionsHtml: `
        ${UI.Button({ label: "Emergency · 999", variant: "danger", size: "sm", iconName: "phone-call", attrs: 'data-page="emergency"' })}
      `
    });

    const hero = `
      <section class="hero dashboard-hero">
        <div class="hero-copy"><h2>Find healthcare services</h2>
        <p>Compare consultation fees and hospital services.</p></div>
        <div class="hero-actions">${UI.Button({ label: "Browse doctors", variant: "primary", trailingIcon: "arrow-right", attrs: 'data-page="doctors"' })}${UI.Button({ label: "Find hospitals", variant: "secondary", attrs: 'data-page="hospitals"' })}</div>
      </section>
    `;

    const stats = `
      <section class="stats" aria-label="Health summary statistics">
        ${UI.StatCard({ label: "Appointments", value: state.bookings.length, desc: "Booked consultations", iconName: "calendar" })}
        ${UI.StatCard({ label: "Saved reports", value: state.reports.length, desc: "Uploaded documents", iconName: "file-text" })}
        ${UI.StatCard({ label: "Medicines tracked", value: state.medicines.length, desc: "Daily reminders", iconName: "pill" })}
      </section>
    `;

    const quickActions = `
      <div class="section-head">
        <h2>Healthcare services</h2>
        
      </div>
      <div class="grid grid--3 service-grid">
        ${[
          { icon: "stethoscope", title: "Find a doctor", sub: "Compare specialists & book", page: "doctors" },
          { icon: "file-text", title: "Understand a report", sub: "Upload & analyse reports", page: "reports" },
          { icon: "building-2", title: "Find hospital beds", sub: "Check ICU & condition match", page: "hospitals" },
          { icon: "pill", title: "Medication tracking", sub: "Quantities & daily doses", page: "med-tracking" },
          { icon: "clipboard-list", title: "Recovery plan", sub: "After-discharge care", page: "recovery" },
          { icon: "droplet", title: "Blood bank", sub: "Dhaka donor & bank lookup", page: "blood-bank" },
          { icon: "store", title: "Find nearby pharmacy", sub: "Check pricing & availability", page: "pharmacies" },
          { icon: "message-square", title: "Sebu", sub: "Find care by symptoms, location & budget", page: "faq" }
        ].map((a) => `
          <button type="button" class="action-card" data-page="${a.page}">
            <span class="action-icon">${icon(a.icon, 17)}</span>
            <span>
              <strong>${UI.escapeHtml(a.title)}</strong>
              <small>${UI.escapeHtml(a.sub)}</small>
            </span>
            <span class="service-arrow">${icon("chevron-right", 16)}</span>
          </button>
        `).join("")}
      </div>
    `;

    const appointments = `
      <div class="section-head">
        <h2>Upcoming appointments</h2>
      </div>
      ${state.bookings.length
        ? `<div class="grid u-gap-10px">${state.bookings.map(renderQueueBlock).join("")}</div>`
        : UI.EmptyState({
            iconName: "calendar",
            title: "No appointments yet",
            description: "Your booked consultations and live serial numbers will appear here.",
            actionHtml: UI.Button({ label: "Book a doctor", variant: "primary", size: "sm", attrs: 'data-page="doctors"' })
          })}
    `;

    const lowerGrid = `
      <div class="grid grid--2 u-margin-top-26px">
        <div>
          <div class="section-head u-margin-top-0">
            <h2>Medicine reminders</h2>
            ${UI.Button({ label: "Track all", variant: "ghost", size: "sm", trailingIcon: "arrow-right", attrs: 'data-page="med-tracking"' })}
          </div>
          <div class="grid u-gap-10px">
            ${state.medicines.slice(0, 3).map((m, i) => UI.MedicineCard(m, { mode: "schedule", index: i })).join("")}
          </div>
        </div>
        <div>
          <div class="section-head u-margin-top-0">
            <h2>Health records</h2>
            ${UI.Button({ label: "Health records", variant: "ghost", size: "sm", trailingIcon: "arrow-right", attrs: 'data-page="records"' })}
          </div>
          <div class="card u-margin-bottom-12px">
            <div class="row u-margin-bottom-10px">
              <strong class="doctor-name">Health overview · ${UI.escapeHtml(activeProfile.name)}</strong>
              ${UI.StatusBadge({ label: `Blood ${activeProfile.bloodGroup}`, tone: "primary" })}
            </div>
            <p class="doctor-detail">Allergies: ${UI.escapeHtml(activeProfile.allergies)} · Conditions: ${UI.escapeHtml(activeProfile.conditions || "None")}</p>
            <p class="doctor-detail u-margin-top-4px">${UI.escapeHtml(activeProfile.lastCheckup || "Baseline record active")}</p>
          </div>
          <div class="card u-margin-bottom-12px">
            <div class="row u-margin-bottom-8px">
              <strong class="doctor-name">Recent reports (${state.reports.length})</strong>
              ${UI.Button({ label: "Upload", variant: "soft", size: "sm", attrs: 'data-page="reports"' })}
            </div>
            ${state.reports.slice(0, 2).map((r) => `
              <div class="row recent-report-row">
                <div class="recent-report-row__details">
                  <strong class="u-font-size-14">${UI.escapeHtml(r.name)}</strong>
                  <span class="doctor-detail">${UI.escapeHtml(r.type)} · ${UI.escapeHtml(r.date)}</span>
                </div>
                ${UI.Button({ label: "Preview", variant: "ghost", size: "sm", attrs: `data-preview-report="${UI.escapeHtml(r.id)}"` })}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    return `${header}${stats}${hero}${appointments}${quickActions}${lowerGrid}`;
  }

  /* 2. DOCTOR DISCOVERY, COMPARISON, PROFILE & BOOKING */
  function renderDoctors(state) {
    const f = state.doctorFilters || {
      query: "",
      spec: "All specialities",
      area: "All locations",
      fee: "All fees",
      availability: "Any availability",
      mode: "All types",
      sort: "Recommended"
    };

    const docsSource = state.doctors || DOCTORS;
    const q = (f.query || "").toLowerCase();
    const filtered = docsSource
      .map((d, i) => ({ ...d, idx: i }))
      .filter((d) => {
        const matchQ = !q || `${d.name} ${d.spec} ${d.degrees} ${d.hospital} ${d.area}`.toLowerCase().includes(q);
        const matchSpec = f.spec === "All specialities" || d.spec === f.spec;
        const matchArea = f.area === "All locations" || d.area === f.area;
        const matchMode = f.mode === "All types" || d.mode.includes(f.mode);
        const matchAvail = f.availability === "Any availability" || d.availability === f.availability;
        const matchFee =
          f.fee === "All fees" ||
          (f.fee === "Up to ৳900" && d.fee <= 900) ||
          (f.fee === "Up to ৳1,200" && d.fee <= 1200) ||
          (f.fee === "Above ৳1,200" && d.fee > 1200);
        return matchQ && matchSpec && matchArea && matchMode && matchAvail && matchFee;
      });

    if (f.sort === "Lowest fee") filtered.sort((a, b) => a.fee - b.fee);
    if (f.sort === "Highest rated") filtered.sort((a, b) => Number(b.rating) - Number(a.rating));

    const compareCount = state.compareDoctorIds.length;
    const compareBar = compareCount > 0 ? `
      <div class="info-panel u-margin-18px-0 u-justify-content-space-between u-align-items-center u-flex-wrap-wrap">
        <div class="u-display-flex u-align-items-center u-gap-10px">
          <span class="info-panel__icon">${icon("stethoscope", 16)}</span>
          <div>
            <div class="info-panel__title">${compareCount} doctor(s) selected for comparison</div>
            <p class="info-panel__body">Compare qualifications, consultation fees, hospitals, and next available slots side by side.</p>
          </div>
        </div>
        <div class="u-display-flex u-gap-8px">
          ${UI.Button({ id: "clearCompareBtn", label: "Clear", variant: "secondary", size: "sm" })}
          ${UI.Button({ id: "openCompareModalBtn", label: "Compare doctors", variant: "primary", size: "sm" })}
        </div>
      </div>
    ` : "";

    return `
      ${UI.PageHeader({
        eyebrow: "Care Directory",
        title: "Find doctors",
        subtitle: "Search Dhaka specialists, inspect full profiles, compare fees, and track demonstration queue numbers."
      })}
      <div class="card u-margin-20px-0 u-display-grid u-gap-12px">
        ${UI.TextInput({ id: "doctorSearchInput", label: "Search doctor, speciality, or hospital", value: f.query || "", placeholder: "e.g. Farhana, Cardiologist, Square...", iconName: "search" })}
        <div class="grid grid--3">
          ${UI.SelectInput({ id: "specFilter", label: "Specialisation", value: f.spec, options: ["All specialities", ...new Set(docsSource.map((d) => d.spec))] })}
          ${UI.SelectInput({ id: "locationFilter", label: "Location", value: f.area, options: ["All locations", ...new Set(docsSource.map((d) => d.area))] })}
          ${UI.SelectInput({ id: "feeFilter", label: "Consultation fee", value: f.fee, options: ["All fees", "Up to ৳900", "Up to ৳1,200", "Above ৳1,200"] })}
          ${UI.SelectInput({ id: "availFilter", label: "Availability", value: f.availability, options: ["Any availability", "Today", "Tomorrow", "Weekend"] })}
          ${UI.SelectInput({ id: "modeFilter", label: "Consultation type", value: f.mode, options: ["All types", "In-person", "Online"] })}
          ${UI.SelectInput({ id: "sortFilter", label: "Sort by", value: f.sort, options: ["Recommended", "Lowest fee", "Highest rated"] })}
        </div>
      </div>
      ${compareBar}
      <div class="section-head">
        <h2>Available specialists</h2>
        <span class="sub" id="doctorCount">${filtered.length} doctors</span>
      </div>
      <div class="grid grid--2" id="doctorList">
        ${filtered.length
          ? filtered.map((d) => UI.DoctorCard(d, d.idx, { isCompared: state.compareDoctorIds.includes(d.id) })).join("")
          : UI.EmptyState({ iconName: "stethoscope", title: "No doctors match these filters" })}
      </div>
      ${state.bookings.length ? `
        <div class="section-head"><h2>Active bookings & queue tracking</h2></div>
        <div class="grid u-gap-10px">${state.bookings.map(renderQueueBlock).join("")}</div>
      ` : ""}
    `;
  }

  /* 3. HOSPITAL FINDER & CONDITION-BASED MATCHING */
  function renderHospitals(state) {
    const f = state.hospitalFilters || {
      query: "",
      area: "All locations",
      spec: "All specialisations",
      facility: "All facilities",
      needId: ""
    };

    const q = (f.query || "").toLowerCase();
    const filtered = state.hospitals
      .map((h, i) => ({ ...h, idx: i }))
      .filter((h) => {
        const matchQ = !q || `${h.name} ${h.area} ${(h.facilities || []).join(" ")} ${(h.specialisations || []).join(" ")}`.toLowerCase().includes(q);
        const matchArea = f.area === "All locations" || h.area === f.area;
        const matchSpec = f.spec === "All specialisations" || (h.specialisations || []).includes(f.spec);
        const matchFac =
          f.facility === "All facilities" ||
          (f.facility === "ICU" && h.icu > 0) ||
          (f.facility === "CCU" && h.ccu > 0) ||
          (f.facility === "HDU" && h.hdu > 0) ||
          (f.facility === "NICU" && h.nicu > 0) ||
          (f.facility === "24/7 Emergency" && (h.facilities || []).includes("24/7 Emergency"));
        return matchQ && matchArea && matchSpec && matchFac;
      });

    const selectedNeed = CONDITION_NEEDS.find((n) => n.id === f.needId);
    const matchedHospitals = selectedNeed
      ? state.hospitals
          .map((h, idx) => ({ ...h, idx }))
          .filter((h) => (h.specialisations || []).includes(selectedNeed.requiredSpec) && (h.facilities || []).includes(selectedNeed.requiredFacility))
      : [];

    const compareBar = state.compareHospitalIds.length > 0 ? `
      <div class="info-panel u-margin-18px-0 u-justify-content-space-between u-align-items-center u-flex-wrap-wrap">
        <div class="u-display-flex u-align-items-center u-gap-10px">
          <span class="info-panel__icon">${icon("building-2", 16)}</span>
          <div>
            <div class="info-panel__title">${state.compareHospitalIds.length} hospital(s) selected for comparison</div>
            <p class="info-panel__body">Compare general beds, ICU, CCU, HDU, NICU, and emergency facilities side by side.</p>
          </div>
        </div>
        <div class="u-display-flex u-gap-8px">
          ${UI.Button({ id: "clearHospCompareBtn", label: "Clear", variant: "secondary", size: "sm" })}
          ${UI.Button({ id: "openHospCompareBtn", label: "Compare hospitals", variant: "primary", size: "sm" })}
        </div>
      </div>
    ` : "";

    return `
      ${UI.PageHeader({
        eyebrow: "Hospital Directory",
        title: "Find hospitals",
        subtitle: "Filter Dhaka hospitals by area, specialisation, and unit availability using sample demonstration data.",
        actionsHtml: ""
      })}

      <div class="card u-margin-20px-0 u-display-grid u-gap-12px">
        ${UI.TextInput({ id: "hospitalSearch", label: "Search hospital or facility", value: f.query || "", placeholder: "e.g. Evercare, Square, Panthapath, Cath Lab...", iconName: "search" })}
        <div class="grid grid--3">
          ${UI.SelectInput({ id: "hospAreaFilter", label: "Location", value: f.area, options: ["All locations", ...new Set(state.hospitals.map((h) => h.area))] })}
          ${UI.SelectInput({ id: "hospSpecFilter", label: "Specialisation", value: f.spec, options: ["All specialisations", "Cardiology", "Neurology", "Medicine", "Paediatrics", "Gynaecology", "Dermatology", "Trauma & Emergency"] })}
          ${UI.SelectInput({ id: "hospFacilityFilter", label: "Facility requirement", value: f.facility, options: ["All facilities", "ICU", "CCU", "HDU", "NICU", "24/7 Emergency"] })}
        </div>
      </div>

      <div class="card u-margin-bottom-20px">
        <div class="row u-margin-bottom-10px u-flex-wrap-wrap">
          <div>
            <p class="eyebrow">Condition-Based Matching (Demo)</p>
            <h2 class="u-margin-top-4px">Find suitable facilities by medical need</h2>
          </div>
          ${UI.StatusBadge({ label: "Informational guidance", tone: "neutral" })}
        </div>
        ${UI.SelectInput({
          id: "conditionNeedSelect",
          label: "Select medical need",
          value: f.needId || "",
          options: [{ value: "", label: "Choose a medical need to see matched hospitals..." }, ...CONDITION_NEEDS.map((n) => ({ value: n.id, label: n.label }))]
        })}
        ${selectedNeed ? `
          <div class="u-margin-top-14px u-display-grid u-gap-10px">
            ${matchedHospitals.map((h) => `
              <div class="info-panel u-justify-content-space-between u-align-items-center u-flex-wrap-wrap">
                <div>
                  <div class="info-panel__title">${UI.escapeHtml(h.name)} · ${UI.escapeHtml(h.area)}</div>
                  <p class="info-panel__body">${UI.escapeHtml(selectedNeed.reason)} (${h.icu} ICU, ${h.ccu} CCU, ${h.beds} General beds listed)</p>
                </div>
                ${UI.Button({ label: "View hospital", variant: "secondary", size: "sm", attrs: `data-hospital="${h.idx}"` })}
              </div>
            `).join("")}
            <p class="sub">Guidance only based on sample listed facilities. Seba Setu does not claim or guarantee that any hospital can definitely cure a condition.</p>
          </div>
        ` : ""}
      </div>

      ${compareBar}
      <div class="section-head">
        <h2>Hospitals (${filtered.length})</h2>
        <span class="sub">Available / total capacity shown in sample figures</span>
      </div>
      <div class="grid grid--2" id="hospitalList">
        ${filtered.length
          ? filtered.map((h) => UI.HospitalCard(h, h.idx, { isCompared: state.compareHospitalIds.includes(h.id) })).join("")
          : UI.EmptyState({ iconName: "building-2", title: "No hospitals match these filters" })}
      </div>
    `;
  }

  /* 4. MEDICINE INDEXING & IMAGE IDENTIFICATION */
  function renderMedicines(state) {
    const f = state.medicineFilters || { query: "", form: "All forms", stock: "All availability" };
    const q = (f.query || "").toLowerCase();
    const filtered = MEDICINES
      .map((m, idx) => ({ ...m, idx }))
      .filter((m) =>
        (!q || `${m.name} ${m.brand} ${m.generic} ${m.manufacturer} ${m.strength}`.toLowerCase().includes(q)) &&
        (f.form === "All forms" || m.form === f.form) &&
        (f.stock === "All availability" || m.stock === f.stock)
      );

    const compareBar = state.compareMedicineIds.length > 0 ? `
      <div class="info-panel u-margin-16px-0 u-justify-content-space-between u-align-items-center u-flex-wrap-wrap">
        <div>
          <div class="info-panel__title">${state.compareMedicineIds.length} medicine(s) selected for comparison</div>
          <p class="info-panel__body">Compare generic composition, strength, manufacturer, BDT price, and pharmacy stock.</p>
        </div>
        <div class="u-display-flex u-gap-8px">
          ${UI.Button({ id: "clearMedCompareBtn", label: "Clear", variant: "secondary", size: "sm" })}
          ${UI.Button({ id: "openMedCompareBtn", label: "Compare medicines", variant: "primary", size: "sm" })}
        </div>
      </div>
    ` : "";

    const idMed = state.identifiedMedicine;
    const previewHtml = state.medicinePreviewUrl
      ? `<img src="${state.medicinePreviewUrl}" alt="Uploaded medicine strip preview">`
      : state.medicineSamplePreview
        ? `<div class="u-text-align-center">
             ${icon("pill", 34)}
             <div class="doctor-name u-margin-top-6px">Sample Strip Preview: ${UI.escapeHtml(state.medicineSamplePreview)}</div>
             <span class="doctor-detail">Blister pack sample ready for simulated recognition</span>
           </div>`
        : `<span class="doctor-detail">Upload a medicine strip image or load a sample strip to preview.</span>`;

    return `
      ${UI.PageHeader({
        eyebrow: "Medicine Indexing & Identification",
        title: "Medicine catalogue",
        subtitle: "Search Bangladesh medicine prices, compare generics, and test simulated image identification.",
        actionsHtml: UI.Button({ label: "Medication tracking", variant: "secondary", size: "sm", attrs: 'data-page="med-tracking"' })
      })}

      <div class="grid grid--2 u-margin-top-20px u-align-items-start">
        <div class="u-display-grid u-gap-14px">
          <div class="card u-display-grid u-gap-12px">
            <h2>Medicine catalogue</h2>
            ${UI.TextInput({ id: "medicineSearch", value: f.query || "", placeholder: "Search brand, generic, strength, pharma...", iconName: "search" })}
            <div class="grid grid--2">
              ${UI.SelectInput({ id: "medFormFilter", label: "Dosage form", value: f.form, options: ["All forms", ...new Set(MEDICINES.map((m) => m.form))] })}
              ${UI.SelectInput({ id: "medStockFilter", label: "Availability", value: f.stock, options: ["All availability", "Available", "Limited"] })}
            </div>
            <p class="sub">Similar generic names are informational suggestions only — never an automatic prescription replacement.</p>
          </div>
          ${compareBar}
          <div class="grid u-gap-10px" id="medicineCatalogList">
            ${filtered.length
              ? filtered.map((m) => UI.MedicineCard(m, { mode: "catalog", index: m.idx, isCompared: state.compareMedicineIds.includes(m.id) })).join("")
              : UI.EmptyState({ iconName: "pill", title: "No matching medicines" })}
          </div>
        </div>

        <div class="card u-display-flex u-flex-direction-column u-gap-14px">
          <div class="row">
            <h2>Medicine image identification</h2>
            ${UI.StatusBadge({ label: "Simulation", tone: "accent" })}
          </div>
          ${UI.UploadDropzone({
            id: "medicinePhoto",
            title: "Upload medicine strip or box image",
            hint: "JPG or PNG · Local preview only",
            sampleLabel: "Sample Napa 500mg",
            sampleAttr: 'id="sampleMedPhotoBtn"'
          })}
          <div class="preview-frame">${previewHtml}</div>
          <div class="u-display-flex u-gap-8px u-flex-wrap-wrap">
            ${UI.Button({ id: "identifyMedicineBtn", label: "Run simulated identification", variant: "primary", fullWidth: true })}
          </div>
          ${idMed ? `
            <div class="info-panel u-flex-direction-column u-gap-8px">
              <div class="row u-width-100">
                <strong class="doctor-name">${UI.escapeHtml(idMed.name)} (${UI.escapeHtml(idMed.generic)})</strong>
                ${UI.StatusBadge({ label: "Sample match", tone: "warning" })}
              </div>
              <p class="info-panel__body"><strong>Strength & Form:</strong> ${UI.escapeHtml(idMed.strength)} ${UI.escapeHtml(idMed.form)} · ${UI.escapeHtml(idMed.manufacturer)}</p>
              <p class="info-panel__body"><strong>Common uses:</strong> ${UI.escapeHtml(idMed.uses)}</p>
              <p class="info-panel__body"><strong>Similar medicines (info only):</strong> ${UI.escapeHtml(idMed.similarGenerics.join(", "))}</p>
              <div class="u-display-flex u-gap-8px u-flex-wrap-wrap u-margin-top-4px">
                ${UI.Button({ label: "Add to Medication Tracking", variant: "soft", size: "sm", attrs: `data-track-med-id="${UI.escapeHtml(idMed.id)}"` })}
                ${UI.Button({ label: "Find in Pharmacies", variant: "secondary", size: "sm", attrs: `data-find-med-pharmacy="${UI.escapeHtml(idMed.name)}"` })}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  /* 5. REPORT INTERPRETER & PREVIEW */
  function renderReports(state) {
    const filterType = state.reportFilterType || "All";
    const list = state.reports.filter((r) => filterType === "All" || r.type === filterType);

    return `
      ${UI.PageHeader({
        eyebrow: "Medical Records & Report Interpreter",
        title: "Medical reports",
        subtitle: "Organise Blood reports, ECGs, X-rays, Prescriptions, and other documents with simulated AI summaries."
      })}
      <div class="grid grid--2 u-margin-top-20px">
        <div class="card u-display-flex u-flex-direction-column u-gap-13px">
          <h2>Upload medical document</h2>
          ${UI.UploadDropzone({
            id: "reportFile",
            title: "Choose Blood report, ECG, X-ray, or Prescription",
            hint: "PDF, JPG, or PNG · Previews stay local",
            sampleLabel: "Load sample Blood Report",
            sampleAttr: 'id="loadSampleReport"'
          })}
          ${UI.SelectInput({ id: "reportType", label: "Document category", options: ["Blood report", "ECG", "X-ray", "Prescription", "Other document"] })}
          ${UI.Button({ id: "addReport", label: "Upload & simulate analysis", variant: "primary", fullWidth: true })}
          <p class="sub">Simulated analysis demonstration only — not clinical diagnosis.</p>
        </div>

        <div class="card u-display-flex u-flex-direction-column u-gap-12px">
          <div class="row">
            <h2>Filter & preview saved documents</h2>
            ${UI.StatusBadge({ label: `${list.length} shown`, tone: "primary" })}
          </div>
          ${UI.SelectInput({ id: "reportTypeFilter", label: "Filter by type", value: filterType, options: ["All", "Blood report", "ECG", "X-ray", "Prescription", "Other document"] })}
          ${list.length ? list.map((r) => `
            <div class="row u-padding-10px-0 u-border-top-border-hairline u-flex-wrap-wrap">
              <div>
                <strong class="doctor-name">${UI.escapeHtml(r.name)}</strong>
                <span class="doctor-detail">${UI.escapeHtml(r.type)} · ${UI.escapeHtml(r.lab || "Patient upload")} · ${UI.escapeHtml(r.date)}</span>
              </div>
              <div class="u-display-flex u-gap-6px">
                ${UI.Button({ label: "Preview report", variant: "soft", size: "sm", attrs: `data-preview-report="${UI.escapeHtml(r.id)}"` })}
              </div>
            </div>
          `).join("") : UI.EmptyState({ iconName: "file-text", title: "No documents in this category" })}
        </div>
      </div>
    `;
  }

  /* 6. PORTABLE MEDICAL RECORDS & SIMULATED AI SUMMARY */
  function renderRecords(state, activeProfile) {
    const timelineFilter = state.timelineFilter || "All";
    const baseEvents = state.timeline || [];
    const dynamicReportEvents = state.reports.map((r) => ({
      id: `tl-${r.id}`,
      category: r.type === "Prescription" ? "Prescriptions" : "Medical Reports",
      date: r.date,
      title: r.name,
      detail: `${r.type} · ${r.lab || "Patient upload"}`,
      ownerId: r.ownerId || "self"
    }));
    const dynamicConsultEvents = state.bookings.map((b) => ({
      id: `tl-${b.id}`,
      category: "Consultations",
      date: b.date,
      title: `${b.name} (${b.spec})`,
      detail: `${b.hospital} · ${b.type} · Serial #${b.serial || 14}`,
      ownerId: b.patientId || "self"
    }));

    const seen = new Set();
    const combinedTimeline = [...dynamicConsultEvents, ...dynamicReportEvents, ...baseEvents].filter((item) => {
      const key = `${item.category}:${item.title}:${item.date}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return timelineFilter === "All" || item.category === timelineFilter;
    });

    const selectedIds = state.selectedShareRecordIds || state.reports.slice(0, 2).map((r) => r.id);
    const shareDoctor = state.shareDraft?.doctor || DOCTORS[0].name;
    const shareConsent = Boolean(state.shareDraft?.consent);
    const previewOpen = Boolean(state.shareDraft?.previewOpen);

    return `
      ${UI.PageHeader({
        eyebrow: "Portable Medical Records",
        title: "Health records",
        subtitle: `Structured health timeline and consent-based simulated sharing for ${activeProfile.name}.`
      })}

      <div class="section-head">
        <h2>Structured medical timeline</h2>
        <span class="sub">Consultations, prescriptions, reports, events & prior medications</span>
      </div>

      ${UI.Tabs({
        id: "timelineTabs",
        variant: "underline",
        activeId: timelineFilter,
        items: [
          { id: "All", label: "All" },
          { id: "Consultations", label: "Consultations" },
          { id: "Prescriptions", label: "Prescriptions" },
          { id: "Medical Reports", label: "Medical Reports" },
          { id: "Medical Events", label: "Medical Events" },
          { id: "Previous Medications", label: "Previous Medications" }
        ]
      })}

      <div class="grid grid--2 u-align-items-start">
        <div class="card">
          ${combinedTimeline.length
            ? UI.Timeline(combinedTimeline.map((ev, i) => ({
                step: String(i + 1).padStart(2, "0"),
                title: `${ev.title} (${ev.category})`,
                desc: `${ev.date} · ${ev.detail}`,
                status: i === 0 ? "current" : "done"
              })))
            : UI.EmptyState({ iconName: "folder-heart", title: "No entries in this timeline category" })}
        </div>

        <div class="card u-display-flex u-flex-direction-column u-gap-12px">
          <div class="row">
            <h2>Share a sample history summary</h2>
            ${UI.StatusBadge({ label: "Simulation", tone: "accent" })}
          </div>
          <p class="sub">Choose records to include, preview the simulated summary, confirm consent, and share locally.</p>

          <div>
            <p class="field-label u-margin-bottom-6px">1. Select records to share</p>
            ${state.reports.map((r) => `
              <label class="checkbox-field u-padding-6px-0 u-border-top-border-hairline">
                <input type="checkbox" data-share-record-chk="${UI.escapeHtml(r.id)}" ${selectedIds.includes(r.id) ? "checked" : ""}>
                <span><strong>${UI.escapeHtml(r.name)}</strong> (${UI.escapeHtml(r.type)} · ${UI.escapeHtml(r.date)})</span>
              </label>
            `).join("")}
          </div>

          ${UI.SelectInput({
            id: "shareDoctor",
            label: "2. Select recipient doctor",
            value: shareDoctor,
            options: DOCTORS.map((d) => ({ value: d.name, label: `${d.name} (${d.spec} · ${d.hospital})` }))
          })}

          ${UI.Button({ id: "previewSummaryBtn", label: previewOpen ? "Refresh summary preview" : "3. Preview summary", variant: "secondary", fullWidth: true })}

          ${previewOpen ? `
            <div class="info-panel u-flex-direction-column u-gap-6px">
              <strong class="doctor-name">Simulated AI Medical History Preview — ${UI.escapeHtml(activeProfile.name)}</strong>
              <p class="info-panel__body">Recipient: ${UI.escapeHtml(shareDoctor)} · Blood Group: ${UI.escapeHtml(activeProfile.bloodGroup)} · Allergies: ${UI.escapeHtml(activeProfile.allergies)}</p>
              <p class="info-panel__body">Conditions & History: ${UI.escapeHtml(activeProfile.historySummary || activeProfile.conditions || "None reported")}</p>
              <p class="info-panel__body">Selected Documents (${selectedIds.length}): ${UI.escapeHtml(state.reports.filter((r) => selectedIds.includes(r.id)).map((r) => r.name).join(", ") || "None selected")}</p>
              <p class="info-panel__body">Simulated AI output only — verify clinically before medical decisions.</p>
            </div>
          ` : ""}

          <label class="checkbox-field">
            <input type="checkbox" id="shareConsentCheck" ${shareConsent ? "checked" : ""}>
            <span>4. I confirm consent to simulate sharing the selected records with <strong>${UI.escapeHtml(shareDoctor)}</strong> (frontend prototype only).</span>
          </label>

          ${UI.Button({ id: "prepareSummary", label: "5. Confirm & simulate share", variant: "primary", fullWidth: true })}
        </div>
      </div>

      ${state.records.length ? `
        <div class="card u-margin-top-16px">
          <div class="row u-margin-bottom-6px">
            <p class="eyebrow">SIMULATED SHARING CONFIRMATION</p>
            ${UI.StatusBadge({ label: `Ref ${state.records[0].ref || "SS-SHARE"}`, tone: "success" })}
          </div>
          <h2 class="u-margin-bottom-4px">Shared with ${UI.escapeHtml(state.records[0].target)}</h2>
          <p class="sub">Patient: ${UI.escapeHtml(activeProfile.name)} · ${state.records[0].count} document(s) included · ${UI.escapeHtml(state.records[0].date)} (Local simulation — no external transmission occurred)</p>
        </div>
      ` : ""}
    `;
  }

  /* 7. MEDICATION TRACKING (MANUAL + PRESCRIPTION UPLOAD + RUN-OUT PROJECTION) */
  function renderMedTracking(state) {
    const takenCount = state.medicines.filter((m) => m.taken).length;
    const slots = ["Morning", "Afternoon", "Night"];
    return `
      ${UI.PageHeader({
        eyebrow: "Medication Tracking",
        title: "Medication tracking",
        subtitle: "Add medicines manually or via simulated prescription upload to track remaining stock and run-out dates.",
        actionsHtml: `
          ${UI.Button({ id: "uploadRxToMedBtn", label: "Upload prescription (Demo)", variant: "secondary", size: "sm", iconName: "upload" })}
          ${UI.Button({ id: "addMedicineBtn", label: "Add medicine", variant: "primary", size: "sm", iconName: "plus" })}
        `
      })}
      <div class="u-margin-top-18px">
        ${UI.InfoPanel({
          iconName: "bell",
          title: `Daily reminders: ${takenCount} of ${state.medicines.length} doses completed today`,
          body: "Remaining quantity and projected run-out dates are calculated from your available quantity and daily frequency."
        })}
      </div>
      ${slots.map((slot) => {
        const items = state.medicines.map((m, idx) => ({ ...m, idx })).filter((m) => (m.slot || "Morning") === slot);
        return `
          <div class="section-head"><h2>${slot} reminders</h2><span class="sub">${items.length} scheduled</span></div>
          <div class="grid u-gap-10px">
            ${items.length ? items.map((m) => UI.MedicineCard(m, { mode: "schedule", index: m.idx })).join("") : UI.EmptyState({ iconName: "pill", title: `No ${slot.toLowerCase()} medicines` })}
          </div>
        `;
      }).join("")}
    `;
  }

  /* 8. RECOVERY PLAN */
  function renderRecovery(state) {
    const done = state.recoverySteps.filter((s) => s.done).length;
    return `
      ${UI.PageHeader({
        eyebrow: "Post-Discharge Care",
        title: "Recovery plan",
        subtitle: "Structured checklist for your post-discharge instructions and follow-ups."
      })}
      <div class="grid grid--2 u-margin-top-20px">
        <div class="card">
          <div class="row u-margin-bottom-12px">
            <h2>Recovery checklist</h2>
            ${UI.StatusBadge({ label: `${done}/${state.recoverySteps.length} done`, tone: "primary" })}
          </div>
          ${state.recoverySteps.map((s, i) => `
            <div class="checklist-row ${s.done ? "is-done" : ""}">
              <label>
                <input type="checkbox" data-toggle-recovery="${i}" ${s.done ? "checked" : ""}>
                <span>${UI.escapeHtml(s.text)}</span>
              </label>
              ${UI.StatusBadge({ label: s.done ? "Done" : "Pending", tone: s.done ? "success" : "warning" })}
            </div>
          `).join("")}
        </div>
        <div class="card u-display-flex u-flex-direction-column u-gap-12px">
          <h2>Add discharge summary or task</h2>
          ${UI.UploadDropzone({ id: "dischargeFile", title: "Upload discharge summary", hint: "PDF, JPG or PNG", sampleLabel: "Load sample checklist", sampleAttr: 'id="loadSampleRecovery"' })}
          ${UI.TextInput({ id: "newRecoveryTask", label: "Custom recovery task", placeholder: "e.g. Check resting pulse before breakfast" })}
          ${UI.Button({ id: "addRecoveryTaskBtn", label: "Add task", variant: "secondary", fullWidth: true })}
        </div>
      </div>
    `;
  }

  /* 9. HEALTH JOURNEY */
  function renderJourney(state, activeProfile) {
    const steps = [
      { step: "01", title: "Find a suitable doctor", desc: "Compare Dhaka specialists, profiles, and fees.", status: "done" },
      { step: "02", title: "Check hospital facilities", desc: "Condition-based matching & ICU/CCU capacity.", status: "done" },
      { step: "03", title: "Book appointment & queue tracking", desc: state.bookings.length ? `${state.bookings.length} active consultation(s).` : "Schedule your visit.", status: state.bookings.length ? "done" : "current" },
      { step: "04", title: "Upload & preview medical reports", desc: `${state.reports.length} document(s) ready to share.`, status: state.reports.length ? "done" : "pending" },
      { step: "05", title: "Doctor consultation & prescription", desc: "Link prescription straight into Medication Tracking.", status: state.bookings.length ? "current" : "pending" },
      { step: "06", title: "Track prescribed medicines & quantities", desc: `${state.medicines.length} medicines with run-out projections.`, status: state.medicines.some((m) => m.taken) ? "done" : "pending" },
      { step: "07", title: "Maintain personal health history", desc: `Connected profile: ${activeProfile.name}.`, status: "done" }
    ];
    return `
      ${UI.PageHeader({
        eyebrow: "Care Coordination",
        title: "Care journey",
        subtitle: "Every doctor, hospital, report, prescription, and pharmacy connects across one flow."
      })}
      <div class="card u-margin-top-20px">${UI.Timeline(steps)}</div>
    `;
  }

  global.SebaPatientViews = {
    renderOverview,
    renderDoctors,
    renderHospitals,
    renderMedicines,
    renderReports,
    renderRecords,
    renderMedTracking,
    renderRecovery,
    renderJourney
  };
})(window);
