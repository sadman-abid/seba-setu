/* ==========================================================================
   SEBA SETU — APPLICATION STATE, ROUTER & MODULE CONTROLLER
   ========================================================================== */

(function (global) {
  const { icon } = global.SebaIcons;
  const {
    DOCTORS,
    HOSPITALS,
    MEDICINES,
    PATIENT_PROFILES,
    INITIAL_BOOKINGS,
    INITIAL_REPORTS,
    INITIAL_RECOVERY_STEPS,
    MEDICAL_TIMELINE,
    BLOOD_DONORS,
    BLOOD_BANK_LIST,
    PHARMACIES,
    FAQ_TOPICS,
    NOTIFICATIONS
  } = global.SebaData;

  const UI = global.SebaUI;
  const AuthViews = global.SebaAuthViews;
  const DoctorAuth = global.SebaDoctorAuth;
  const PatientViews = global.SebaPatientViews;
  const CommunityViews = global.SebaCommunityViews;
  const PortalViews = global.SebaPortalViews;

  const STORAGE_KEY = "sebaSetuAppV4";

  const defaultState = {
    loggedIn: false,
    role: "patient",
    authStep: "role",
    authTab: "signin",
    authErrors: {},
    authForm: {},
    pwVisible: {},
    page: "overview",
    theme: "original",
    activeProfileId: "self",
    language: "en",
    sebuContext: {},
    profileMenuOpen: false,
    notifMenuOpen: false,
    mobileDrawerOpen: false,
    searchQuery: "",
    doctorFilters: {
      query: "",
      spec: "All specialities",
      area: "All locations",
      fee: "All fees",
      availability: "Any availability",
      mode: "All types",
      sort: "Recommended"
    },
    hospitalFilters: {
      query: "",
      area: "All locations",
      spec: "All specialisations",
      facility: "All facilities",
      needId: ""
    },
    medicineFilters: {
      query: "",
      form: "All forms",
      stock: "All availability"
    },
    pharmacyFilters: {
      query: "",
      area: "All locations",
      hours: "All hours",
      medicine: "All medicines"
    },
    reportFilterType: "All",
    timelineFilter: "All",
    selectedShareRecordIds: ["rep-1", "rep-4"],
    shareDraft: { doctor: DOCTORS[0].name, consent: false, previewOpen: false },
    bloodTab: "find",
    bloodFilters: { group: "All groups", location: "All locations", availability: "All availability", eligibility: "Any date" },
    floatingChatOpen: false,
    consents: { localStorage: true, simulatedAi: true, termsAccepted: true },
    compareDoctorIds: [],
    compareHospitalIds: [],
    compareMedicineIds: [],
    identifiedMedicine: null,
    medicinePreviewUrl: "",
    medicineSamplePreview: "",
    registeredUsers: [
      { id: "self", name: "Sadman Abid", email: "sadman@sebasetu.bd", phone: "01711000111", password: "demo1234" }
    ],
    bloodRequests: [
      { group: "B+", hospital: "Dhaka Medical College Hospital", location: "Bakshibazar, Dhaka", units: "2 bags", urgency: "Critical (Within 2 hrs)", phone: "01711-223344", date: "Today" }
    ],
    bloodDonors: BLOOD_DONORS.map((d) => ({ ...d })),
    timeline: MEDICAL_TIMELINE.filter(t => t.ownerId === "self").map((t) => ({ ...t })),
    profiles: PATIENT_PROFILES.map((p) => ({ ...p })),
    doctors: DOCTORS.map((d) => ({ ...d, slots: [...(d.slots || [])], scheduleDays: [...(d.scheduleDays || [])], mode: [...(d.mode || [])] })),
    // Registered doctors are separate from fictional public directory entries.
    registeredDoctors: [],
    activeDoctorId: "doc-1",
    doctorPortalTab: "queue",
    doctorQueueFilter: "All",
    hospitals: HOSPITALS.map((h) => ({ ...h, specialisations: [...(h.specialisations || [])], facilities: [...(h.facilities || [])], serviceStatuses: { ...(h.serviceStatuses || {}) } })),
    bookings: INITIAL_BOOKINGS.filter(b => b.patientId === "self").map((b) => ({ ...b })),
    reports: INITIAL_REPORTS.filter(r => r.ownerId === "self").map((r) => ({ ...r })),
    medicines: MEDICINES.map((m) => ({ ...m })),
    recoverySteps: INITIAL_RECOVERY_STEPS.map((s) => ({ ...s })),
    notifications: NOTIFICATIONS.map((n) => ({ ...n })),
    records: [],
    chatMessages: [
      { sender: "bot", text: "Hello! I’m Sebu. Tell me your symptoms, preferred location and consultation budget in taka." }
    ]
  };

  let state = { ...defaultState };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") {
      state = {
        ...defaultState,
        ...saved,
        authErrors: {},
        authForm: {},
        pwVisible: {},
        profileMenuOpen: false,
        notifMenuOpen: false,
        mobileDrawerOpen: false,
        medicinePreviewUrl: ""
      };
    }
  } catch (err) {
    // Ignore storage errors
  }

  // Remove obsolete household profiles and their records from previous versions.
  state.profiles = [state.profiles.find(p => p.id === "self") || {...PATIENT_PROFILES[0]}];
  state.activeProfileId = "self";
  // Start each new app load at the authenticated role’s home, not the last route.
  state.page = state.role === "doctor" ? "doctor-portal" : "overview";
  state.floatingChatOpen = false;
  state.bookings = state.bookings.filter(b => !b.patientId || b.patientId === "self");
  state.reports = state.reports.filter(r => !r.ownerId || r.ownerId === "self");
  state.timeline = state.timeline.filter(r => !r.ownerId || r.ownerId === "self");
  state.registeredUsers = state.registeredUsers.filter(u => u.id === "self");
  if (!state.chatMessages.some(m => m.sender === "user")) state.chatMessages = [{sender:"bot", text: global.SebaCare.greeting}];
  // Transient chat UI state is not written to browser storage.
  state.chatTyping = false;
  state.chatAnimatedIndex = -1;
  let chatTimer;
  let pharmacyLocation = null;
  let locationStatus = "";
  function saveState() {
    try {
      const { page, floatingChatOpen, authErrors, authForm, pwVisible, profileMenuOpen, notifMenuOpen, mobileDrawerOpen, searchQuery, medicinePreviewUrl, chatTyping, chatAnimatedIndex, ...persist } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persist));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function applyTheme(theme) {
    state.theme = theme || "original";
    if (state.theme === "original") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", state.theme);
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const val = getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim();
      if (val) meta.setAttribute("content", val);
    }
    saveState();
  }

  function getActiveProfile() {
    return state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
  }

  // A registered doctor's own profile is never interchangeable with demo profiles.
  function getActiveDoctor() {
    return state.registeredDoctors.find(a => a.profile.id === state.activeDoctorId)?.profile
      || state.doctors.find(d => d.id === state.activeDoctorId) || state.doctors[0];
  }
  function isOwnBooking(booking) {
    return booking && booking.doctorId === state.activeDoctorId;
  }
  function enterDoctorWorkspace(id) {
    Object.assign(state, {loggedIn:true, role:"doctor", activeDoctorId:id,
      doctorPortalTab:"queue", doctorQueueFilter:"All", page:"doctor-portal", authErrors:{}, authForm:{}, pwVisible:{}});
    saveState(); render();
  }

  function getNavGroups() {
    // The authenticated role controls which navigation entries are available.
    if (state.role === "doctor") return [{ label: "Workspace", items: [
      { id: "doctor-portal", label: "Doctor Portal", icon: "activity" }
    ] }];
    const patientGroups = [
      {
        label: "Workspace",
        items: [
          { id: "overview", label: "Overview", icon: "layout-dashboard" },
          { id: "doctors", label: "Find Doctors", icon: "stethoscope" },
          { id: "hospitals", label: "Hospitals", icon: "building-2" },
          { id: "medicines", label: "Medicines", icon: "pill" },
          { id: "reports", label: "Report Interpreter", icon: "file-text" }
        ]
      },
      {
        label: "Personal Health",
        items: [
          { id: "records", label: "Health Records", icon: "folder-heart" },
          { id: "med-tracking", label: "Medication Tracking", icon: "clock" },
          { id: "recovery", label: "Recovery Plan", icon: "clipboard-list" },
          { id: "journey", label: "Health Journey", icon: "route" }
        ]
      },
      {
        label: "Community",
        items: [
          { id: "blood-bank", label: "Blood Bank", icon: "droplet" },
          { id: "pharmacies", label: "Find Nearby Pharmacy", icon: "store" },
          { id: "emergency", label: "Emergency", icon: "phone-call" }
        ]
      },
      {
        label: "Support",
        items: [
          { id: "faq", label: "Sebu", icon: "message-square" },
          { id: "privacy", label: "Privacy Policy", icon: "shield-check" },
          { id: "terms", label: "Terms and Conditions", icon: "scroll-text" }
        ]
      }
    ];
    return patientGroups;
  }

  // Frontend route guard: UI isolation only, not server-side authorization.
  function allowedPage(pageId) {
    if (state.role === "doctor") return "doctor-portal";
    const allowed = getNavGroups().flatMap(group => group.items.map(item => item.id));
    return allowed.includes(pageId) || pageId === "design-system" ? pageId : "overview";
  }

  function go(pageId) {
    pageId = allowedPage(pageId);
    state.page = pageId;
    if (pageId === "faq") state.floatingChatOpen = false;
    state.profileMenuOpen = false;
    state.notifMenuOpen = false;
    state.mobileDrawerOpen = false;
    state.searchQuery = "";
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function logout() {
    UI.Modal.close();
    clearTimeout(chatTimer);
    state.chatTyping = false;
    state.chatAnimatedIndex = -1;
    state.floatingChatOpen = false;
    state.loggedIn = false;
    state.authStep = "role";
    state.authTab = "signin";
    state.authForm = {};
    state.pwVisible = {};
    state.authErrors = {};
    state.profileMenuOpen = false;
    state.notifMenuOpen = false;
    state.mobileDrawerOpen = false;
    saveState();
    render();
    UI.Toast.show("Signed out");
  }

  function buildSearchResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    DOCTORS.forEach((d) => {
      if (`${d.name} ${d.spec} ${d.area}`.toLowerCase().includes(q)) {
        results.push({ title: d.name, sub: `${d.spec} · ${d.hospital}`, tag: "Doctor", page: "doctors" });
      }
    });
    state.hospitals.forEach((h) => {
      if (`${h.name} ${h.area} icu ccu`.toLowerCase().includes(q)) {
        results.push({ title: h.name, sub: `${h.area} · ${h.icu} ICU`, tag: "Hospital", page: "hospitals" });
      }
    });
    MEDICINES.forEach((m) => {
      if (`${m.name} ${m.generic}`.toLowerCase().includes(q)) {
        results.push({ title: m.name, sub: `${m.generic} · ${m.price}`, tag: "Medicine", page: "medicines" });
      }
    });
    PHARMACIES.forEach((p) => {
      if (`${p.name} ${p.area}`.toLowerCase().includes(q)) {
        results.push({ title: p.name, sub: p.address, tag: "Pharmacy", page: "pharmacies" });
      }
    });
    BLOOD_BANK_LIST.forEach((b) => {
      if (`${b.name} ${b.area} ${b.groups.join(" ")}`.toLowerCase().includes(q)) {
        results.push({ title: b.name, sub: b.area, tag: "Blood", page: "blood-bank" });
      }
    });
    return results.slice(0, 7);
  }

  function renderGlobalSearchPopover() {
    const container = document.getElementById("globalSearchResults");
    if (!container) return;
    const matches = buildSearchResults(state.searchQuery);
    if (!state.searchQuery.trim()) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = `
      <div class="search-popover" role="listbox">
        ${matches.length
          ? matches.map((m) => `
              <button type="button" class="search-result-item" data-search-go="${UI.escapeHtml(m.page)}">
                <div>
                  <strong class="u-font-size-14">${UI.escapeHtml(m.title)}</strong>
                  <span class="doctor-detail u-margin-top-1px">${UI.escapeHtml(m.sub)}</span>
                </div>
                ${UI.StatusBadge({ label: m.tag, tone: "primary" })}
              </button>
            `).join("")
          : `<div class="u-padding-14px u-font-size-14 u-color-text-muted">No matches found. Try doctor, ICU, Napa, or blood.</div>`}
      </div>
    `;
    container.querySelectorAll("[data-search-go]").forEach((btn) => {
      btn.onclick = () => go(btn.dataset.searchGo);
    });
  }

  function renderAppShell() {
    const activeProfile = getActiveProfile();
    const isDoctor = state.role === "doctor";
    const clinician = getActiveDoctor();
    const shellProfile = isDoctor ? {...clinician, relation: "Doctor"} : activeProfile;
    const homePage = isDoctor ? "doctor-portal" : "overview";
    const firstName = shellProfile.name.replace(/^Dr\.\s*/, "").split(" ")[0];
    const h = new Date().getHours();
    const greeting = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";

    return `
      <div class="app-shell">
        <aside class="sidebar" id="sidebar" aria-label="Primary navigation">
          ${UI.SidebarNav({ groups: getNavGroups(), activePage: state.page, activeProfile: shellProfile, role: state.role })}
        </aside>
        <div class="main-area">
          <header class="topbar" id="topbar">
            <div class="topbar__left">
              <button type="button" class="mobile-brand" data-page="${homePage}" aria-label="Seba Setu">
                <span class="brand__mark">${UI.BrandMark({compact:true})}</span>
                <span>Seba Setu</span>
              </button>
              ${!isDoctor ? `<div class="search-anchor">
                ${UI.SearchBar({
                  id: "globalSearch",
                  placeholder: "Search doctors, hospitals, medicines...",
                  value: state.searchQuery
                })}
                <div id="globalSearchResults"></div>
              </div>` : ""}
            </div>
            <div class="topbar__right">
              <span class="top-greeting">${greeting}, ${UI.escapeHtml(firstName)}</span>
              ${global.SebaI18n.switcher(state.language)}
              ${!isDoctor ? UI.NotificationMenu({ items: state.notifications, open: state.notifMenuOpen }) : ""}
              ${UI.ProfileMenu({ activeProfile: shellProfile, profiles: state.profiles, role: state.role, open: state.profileMenuOpen })}
            </div>
          </header>
          <main id="page" class="page-content" aria-live="polite"></main>
          ${UI.DeveloperCredit()}
        </div>
      </div>
      <nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
        ${UI.MobileBottomNav({
          items: isDoctor ? [{ id: "doctor-portal", label: "Doctor Portal", icon: "activity" }] : [
            { id: "overview", label: "Home", icon: "layout-dashboard" },
            { id: "doctors", label: "Doctors", icon: "stethoscope" },
            { id: "med-tracking", label: "Meds", icon: "pill" },
            { id: "emergency", label: "Emergency", icon: "phone-call" }
          ],
          activePage: state.page
        })}
      </nav>
      <div id="floating-chat-root">${!isDoctor ? CommunityViews.renderFloatingChatbot(state) : ""}</div>
      <div id="drawer-root">
        ${state.mobileDrawerOpen ? `
          <div class="mobile-drawer-backdrop" id="mobileDrawerBackdrop">
            <div class="mobile-drawer" role="dialog" aria-label="Navigation menu">
              <div class="row u-margin-bottom-12px">
                <div class="brand drawer-brand"><span class="brand__mark">${UI.BrandMark()}</span><span class="brand__name">Seba Setu</span></div>
                ${UI.IconButton({ id: "closeMobileDrawer", iconName: "x", label: "Close" })}
              </div>
              ${getNavGroups().map((g) => `
                <div class="nav-section u-margin-bottom-12px">
                  <p class="nav-section__label">${UI.escapeHtml(g.label)}</p>
                  ${g.items.map((item) => `
                    <button type="button" class="nav-item ${item.id === state.page ? "is-active" : ""}" data-page="${UI.escapeHtml(item.id)}">
                      <span class="nav-item__icon">${icon(item.icon, 15)}</span>
                      <span>${UI.escapeHtml(item.label)}</span>
                    </button>
                  `).join("")}
                </div>
              `).join("")}
              ${UI.Button({ id: "mobileLogoutBtn", label: "Log out", variant: "danger", fullWidth: true, iconName: "log-out" })}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  // Modal actions share the same state and rendering callbacks; their HTML lives in modals.js.
  const { openLegalModal, openDoctorProfileModal, openBookingModal, openQueueConfirmationModal, openHospitalModal, openCompareDoctorsModal, openCompareHospitalsModal, openCompareMedicinesModal, openAddMedicineModal, openUploadRxModal, openReportPreviewModal } = global.SebaModals.createModalActions({
    state, UI, icon, DOCTORS, MEDICINES, HOSPITALS, CommunityViews, getActiveProfile, saveState, render, go
  });

  /* ========================================================================
     EVENT BINDINGS (AUTH + WORKSPACE)
     ======================================================================== */

  function bindAuthEvents() {
    document.getElementById("choosePatientRole")?.addEventListener("click", () => {
      state.authStep = "patient-auth";
      state.authTab = "signin";
      state.authForm = {};
      state.authErrors = {};
      render();
    });

    document.getElementById("chooseDoctorRole")?.addEventListener("click", () => {
      state.authStep = "doctor-auth";
      state.authTab = "signin";
      state.authForm = {};
      state.authErrors = {};
      render();
    });

    document.getElementById("backToRoleBtn")?.addEventListener("click", () => {
      state.authStep = "role";
      state.authForm = {};
      state.pwVisible = {};
      state.authErrors = {};
      render();
    });

    document.querySelectorAll("[data-tab-group='authTabs']").forEach((btn) => {
      btn.onclick = () => {
        state.authTab = btn.dataset.tab;
        state.pwVisible = {};
        state.authErrors = {};
        render();
      };
    });

    document.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.togglePw;
        const input = document.getElementById(key);
        if (!input) return;
        const nextVisible = input.type === "password";
        state.pwVisible[key] = nextVisible;
        input.type = nextVisible ? "text" : "password";
        btn.setAttribute("aria-label", nextVisible ? "Hide password" : "Show password");
        btn.innerHTML = icon(nextVisible ? "eye-off" : "eye", 14);
      };
    });

    document.querySelectorAll("[data-open-legal]").forEach((btn) => {
      btn.onclick = () => openLegalModal(btn.dataset.openLegal);
    });

    document.getElementById("demoPatientBtn")?.addEventListener("click", () => {
      state.loggedIn = true;
      state.role = "patient";
      state.activeProfileId = "self";
      state.page = "overview";
      saveState();
      render();
      UI.Toast.show("Signed in as Sadman Abid");
    });

    document.getElementById("demoDoctorBtn")?.addEventListener("click", () => {
      enterDoctorWorkspace("doc-1");
      UI.Toast.show("Signed in as Dr. Farhana Rahman");
    });

    document.getElementById("patientSigninForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("signinIdentifier").value.trim();
      const pw = document.getElementById("signinPassword").value;
      const errors = {};
      if (!id) errors.signinIdentifier = "Enter your email or mobile number.";
      if (!pw || pw.length < 4) errors.signinPassword = "Password must be at least 4 characters.";

      const normalized = id.replace(/[\s-]/g, "").toLowerCase();
      const matchedUser = (state.registeredUsers || []).find(
        (u) => u.email.toLowerCase() === normalized || u.phone.replace(/[\s-]/g, "") === normalized
      );
      if (!errors.signinPassword && matchedUser && matchedUser.password !== pw) {
        errors.signinPassword = "Incorrect password for this demo account.";
      }

      state.authForm.signinIdentifier = id;
      state.authForm.signinPassword = pw;
      state.authErrors = errors;
      if (Object.keys(errors).length) return render();

      if (matchedUser) state.activeProfileId = matchedUser.id || "self";
      state.loggedIn = true;
      state.role = "patient";
      state.page = "overview";
      state.authErrors = {};
      saveState();
      render();
      UI.Toast.show(`Signed in as ${getActiveProfile().name}`);
    });

    document.getElementById("patientSignupForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const phone = document.getElementById("signupPhone").value.trim();
      const dob = document.getElementById("signupDob").value;
      const gender = document.getElementById("signupGender").value;
      const password = document.getElementById("signupPassword").value;
      const confirmPassword = document.getElementById("signupConfirm").value;
      const acceptTerms = document.getElementById("acceptTerms").checked;
      const acceptConsent = document.getElementById("acceptConsent").checked;

      state.authForm = { fullName, email, phone, dob, gender, password, confirmPassword, acceptTerms, acceptConsent };

      const errors = {};
      if (!fullName) errors.fullName = "Full name is required.";
      if (!email || !email.includes("@")) errors.email = "Enter a valid email address.";
      if (!/^(\+?880)?0?1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) errors.phone = "Enter a valid Bangladesh phone (e.g. 017XXXXXXXX).";
      if (!dob) errors.dob = "Date of birth is required.";
      if (!gender) errors.gender = "Please select a gender.";
      if (!password || password.length < 6) errors.password = "Minimum 6 characters required.";
      if (confirmPassword !== password) errors.confirmPassword = "Passwords do not match.";
      if (!acceptTerms) errors.acceptTerms = "You must accept Terms & Privacy Policy.";
      if (!acceptConsent) errors.acceptConsent = "Medical data consent is required to create records.";

      state.authErrors = errors;
      if (Object.keys(errors).length) return render();

      const initials = fullName.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      state.profiles[0] = { ...state.profiles[0], initials, name: fullName, email, phone, dob, gender };
      state.registeredUsers = [
        ...(state.registeredUsers || []).filter((u) => u.email.toLowerCase() !== email.toLowerCase()),
        { id: state.profiles[0].id, name: fullName, email, phone, password }
      ];
      state.loggedIn = true;
      state.role = "patient";
      state.activeProfileId = state.profiles[0].id;
      state.page = "overview";
      state.authErrors = {};
      saveState();
      render();
      UI.Toast.show(`Account created for ${fullName}`);
    });

    // Save non-secret form values while typing, so language changes preserve them.
    const doctorFields = {doctorSignupName:"doctorName", doctorSignupRegistration:"doctorRegistration",
      doctorSignupQualification:"doctorQualification", doctorSignupContact:"doctorContact", docRegInput:"docId"};
    for (const [id, key] of Object.entries(doctorFields)) {
      const field = document.getElementById(id);
      field?.addEventListener("input", () => {state.authForm[key] = field.value;});
      field?.addEventListener("change", () => {state.authForm[key] = field.value;});
    }

    document.getElementById("doctorSignupForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const name = form.querySelector("#doctorSignupName").value.trim();
      const registration = form.querySelector("#doctorSignupRegistration").value.trim();
      const qualification = form.querySelector("#doctorSignupQualification").value;
      const contact = DoctorAuth.normalizeContact(form.querySelector("#doctorSignupContact").value);
      const password = form.querySelector("#doctorSignupPassword").value;
      const registrationKey = DoctorAuth.normalizeRegistration(registration);
      const errors = {};
      Object.assign(state.authForm, {doctorName:name, doctorRegistration:registration, doctorQualification:qualification, doctorContact:contact});
      if (!name) errors.doctorName = "Full name is required.";
      if (!/^[A-Z]*\d+$/.test(registrationKey)) errors.doctorRegistration = "Enter a valid registration number.";
      if (!["MBBS", "BDS"].includes(qualification)) errors.doctorQualification = "Please select MBBS or BDS.";
      if (!DoctorAuth.validContact(contact)) errors.doctorContact = "Enter a valid Bangladesh mobile number or email address.";
      if (password.length < 8) errors.doctorSignupPassword = "Minimum 8 characters required.";
      if (state.registeredDoctors.some(a => a.registrationKey === registrationKey) || state.doctors.some(d => DoctorAuth.normalizeRegistration(d.bmdcId || "") === registrationKey)) errors.doctorRegistration = "This registration number is already in use.";
      if (state.registeredDoctors.some(a => a.contact === contact) || contact === "dr.farhana@sebasetu.bd") errors.doctorContact = "This contact is already in use.";
      state.authErrors = errors;
      if (Object.keys(errors).length) return render();
      const submit = form.querySelector('button[type="submit"]'); submit.disabled = true;
      try {
        const credential = await DoctorAuth.createCredential(password);
        if (!form.isConnected) return;
        // New profiles begin empty; no fictional ratings, appointments or affiliation.
        const id = `registered-doctor-${crypto.randomUUID()}`;
        const profile = {id, name, initials:name.replace(/^Dr\.\s*/i, "").split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase(),
          bmdcId:registration, degrees:qualification, spec:qualification, hospital:"Not set", area:"Not set", fee:0, onlineFee:0,
          feeText:"৳0", nextSlot:"", availability:"Today", acceptingBookings:false, scheduleDays:[], availableDates:[], slots:[], mode:["In-person"],
          experience:"Not set", bio:"Professional profile not completed.", registered:true, contact};
        state.registeredDoctors.push({registrationKey, contact, ...credential, profile});
        enterDoctorWorkspace(id);
        UI.Toast.show("Doctor account created");
      } catch (error) {
        state.authErrors = {doctorAccount:"Unable to create a local account. Use localhost or HTTPS."}; render();
      }
    });

    document.getElementById("doctorSigninForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const docId = form.querySelector("#docRegInput").value.trim();
      const password = form.querySelector("#docPasswordInput").value;
      state.authForm.docId = docId;
      const errors = {};
      if (!docId) errors.docId = "Enter your registration number, phone or email.";
      if (!password) errors.docPassword = "Password is required.";
      state.authErrors = errors;
      if (Object.keys(errors).length) return render();
      const account = state.registeredDoctors.find(a => a.registrationKey === DoctorAuth.normalizeRegistration(docId) || a.contact === DoctorAuth.normalizeContact(docId));
      const submit = form.querySelector('button[type="submit"]'); submit.disabled = true;
      try {
        if (account && await DoctorAuth.matches(account, password)) {
          if (form.isConnected) {enterDoctorWorkspace(account.profile.id); UI.Toast.show("Signed in to Doctor Dashboard");}
          return;
        }
        // Explicit credentials for the fictional sample account only.
        if (!account && password === "demo1234" && (docId.toLowerCase() === "dr.farhana@sebasetu.bd" || DoctorAuth.normalizeRegistration(docId) === DoctorAuth.normalizeRegistration("BM&DC A-48219"))) {
          if (form.isConnected) enterDoctorWorkspace("doc-1"); return;
        }
        state.authErrors = {docPassword:"Incorrect doctor credentials."};
      } catch (error) { state.authErrors = {docPassword:"Unable to sign in. Use localhost or HTTPS."}; }
      if (form.isConnected) render();
    });
  }

  function bindAppEvents() {
    document.querySelectorAll("[data-page]").forEach((el) => {
      el.onclick = (e) => {
        e.preventDefault();
        go(el.dataset.page);
      };
    });

    document.getElementById("profileMenuBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.profileMenuOpen = !state.profileMenuOpen;
      state.notifMenuOpen = false;
      renderShellOnly();
    });

    document.getElementById("notifMenuBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.notifMenuOpen = !state.notifMenuOpen;
      state.profileMenuOpen = false;
      renderShellOnly();
    });

    document.getElementById("openMobileDrawer")?.addEventListener("click", () => {
      state.mobileDrawerOpen = true;
      render();
    });

    document.getElementById("closeMobileDrawer")?.addEventListener("click", () => {
      state.mobileDrawerOpen = false;
      render();
    });

    document.getElementById("mobileDrawerBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "mobileDrawerBackdrop") {
        state.mobileDrawerOpen = false;
        render();
      }
    });

    document.getElementById("logoutMenuBtn")?.addEventListener("click", logout);
    document.getElementById("mobileLogoutBtn")?.addEventListener("click", logout);


    document.getElementById("markNotificationsRead")?.addEventListener("click", () => {
      state.notifications = state.notifications.map((n) => ({ ...n, unread: false }));
      state.notifMenuOpen = false;
      saveState();
      renderShellOnly();
      UI.Toast.show("Notifications marked read");
    });

    const searchInput = document.getElementById("globalSearch");
    searchInput?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderGlobalSearchPopover();
    });
    searchInput?.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const matches = buildSearchResults(e.target.value);
      if (matches.length) go(matches[0].page);
      else UI.Toast.show("Try doctors, hospitals, medicines, or blood", "info");
    });

    /* Doctor Discovery, Profile, Comparison & Queue Progression */
    document.querySelectorAll("[data-view-doctor]").forEach((btn) => {
      btn.onclick = () => openDoctorProfileModal(Number(btn.dataset.viewDoctor));
    });
    document.querySelectorAll("[data-book]").forEach((btn) => {
      btn.onclick = () => openBookingModal(Number(btn.dataset.book));
    });
    document.querySelectorAll("[data-open-hospital-id]").forEach((btn) => {
      btn.onclick = () => {
        const idx = state.hospitals.findIndex((h) => h.id === btn.dataset.openHospitalId);
        if (idx >= 0) openHospitalModal(idx);
      };
    });
    document.querySelectorAll("[data-compare-doc]").forEach((btn) => {
      btn.onclick = () => {
        const doc = (state.doctors || DOCTORS)[Number(btn.dataset.compareDoc)];
        if (!doc) return;
        const exists = state.compareDoctorIds.includes(doc.id);
        if (exists) state.compareDoctorIds = state.compareDoctorIds.filter((id) => id !== doc.id);
        else if (state.compareDoctorIds.length >= 3) return UI.Toast.show("Compare up to 3 doctors at a time", "info");
        else state.compareDoctorIds.push(doc.id);
        render();
      };
    });
    document.getElementById("clearCompareBtn")?.addEventListener("click", () => {
      state.compareDoctorIds = [];
      render();
    });
    document.getElementById("openCompareModalBtn")?.addEventListener("click", openCompareDoctorsModal);

    document.querySelectorAll("[data-advance-serial]").forEach((btn) => {
      btn.onclick = () => {
        const b = state.bookings[Number(btn.dataset.advanceSerial)];
        if (!b || (state.role === "doctor" && !isOwnBooking(b))) return;
        const serial = Number(b.serial || 14);
        const cur = Number(b.servingSerial ?? Math.max(1, serial - 3));
        if (cur < serial - 1) {
          b.servingSerial = cur + 1;
          b.status = "Waiting";
        } else if (cur === serial - 1) {
          b.servingSerial = serial;
          b.status = "In Consultation";
        } else if (b.status !== "Completed") {
          b.status = "Completed";
        } else {
          b.servingSerial = Math.max(1, serial - 3);
          b.status = "Waiting";
        }
        saveState();
        render();
        UI.Toast.show(`Queue updated: Serving #${b.servingSerial} (${b.status})`);
      };
    });

    const updateDoctorFilters = () => {
      state.doctorFilters = {
        query: document.getElementById("doctorSearchInput")?.value || "",
        spec: document.getElementById("specFilter")?.value || "All specialities",
        area: document.getElementById("locationFilter")?.value || "All locations",
        fee: document.getElementById("feeFilter")?.value || "All fees",
        availability: document.getElementById("availFilter")?.value || "Any availability",
        mode: document.getElementById("modeFilter")?.value || "All types",
        sort: document.getElementById("sortFilter")?.value || "Recommended"
      };
      render();
    };
    document.getElementById("doctorSearchInput")?.addEventListener("input", () => {
      const val = document.getElementById("doctorSearchInput").value;
      state.doctorFilters.query = val;
      render();
      const el = document.getElementById("doctorSearchInput");
      if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
    });
    ["specFilter", "locationFilter", "feeFilter", "availFilter", "modeFilter", "sortFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateDoctorFilters);
    });

    /* Hospitals, Filters, Comparison & Condition Matching */
    document.querySelectorAll("[data-hospital]").forEach((btn) => {
      btn.onclick = () => openHospitalModal(Number(btn.dataset.hospital));
    });
    document.querySelectorAll("[data-compare-hosp]").forEach((btn) => {
      btn.onclick = () => {
        const h = state.hospitals[Number(btn.dataset.compareHosp)];
        if (!h) return;
        const exists = state.compareHospitalIds.includes(h.id);
        if (exists) state.compareHospitalIds = state.compareHospitalIds.filter((id) => id !== h.id);
        else if (state.compareHospitalIds.length >= 3) return UI.Toast.show("Compare up to 3 hospitals", "info");
        else state.compareHospitalIds.push(h.id);
        render();
      };
    });
    document.getElementById("clearHospCompareBtn")?.addEventListener("click", () => {
      state.compareHospitalIds = [];
      render();
    });
    document.getElementById("openHospCompareBtn")?.addEventListener("click", openCompareHospitalsModal);

    const updateHospitalFilters = () => {
      state.hospitalFilters = {
        query: document.getElementById("hospitalSearch")?.value || "",
        area: document.getElementById("hospAreaFilter")?.value || "All locations",
        spec: document.getElementById("hospSpecFilter")?.value || "All specialisations",
        facility: document.getElementById("hospFacilityFilter")?.value || "All facilities",
        needId: document.getElementById("conditionNeedSelect")?.value || ""
      };
      render();
    };
    document.getElementById("hospitalSearch")?.addEventListener("input", () => {
      const val = document.getElementById("hospitalSearch").value;
      state.hospitalFilters.query = val;
      render();
      const el = document.getElementById("hospitalSearch");
      if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
    });
    ["hospAreaFilter", "hospSpecFilter", "hospFacilityFilter", "conditionNeedSelect"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateHospitalFilters);
    });

    /* Medicine Indexing, Comparison, Identification & Pharmacy Cross-links */
    const updateMedicineFilters = () => {
      state.medicineFilters = {
        query: document.getElementById("medicineSearch")?.value || "",
        form: document.getElementById("medFormFilter")?.value || "All forms",
        stock: document.getElementById("medStockFilter")?.value || "All availability"
      };
      render();
    };
    document.getElementById("medicineSearch")?.addEventListener("input", () => {
      const val = document.getElementById("medicineSearch").value;
      state.medicineFilters.query = val;
      render();
      const el = document.getElementById("medicineSearch");
      if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
    });
    ["medFormFilter", "medStockFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateMedicineFilters);
    });

    document.querySelectorAll("[data-compare-med]").forEach((btn) => {
      btn.onclick = () => {
        const m = MEDICINES[Number(btn.dataset.compareMed)];
        if (!m) return;
        const exists = state.compareMedicineIds.includes(m.id);
        if (exists) state.compareMedicineIds = state.compareMedicineIds.filter((id) => id !== m.id);
        else if (state.compareMedicineIds.length >= 3) return UI.Toast.show("Compare up to 3 medicines", "info");
        else state.compareMedicineIds.push(m.id);
        render();
      };
    });
    document.getElementById("clearMedCompareBtn")?.addEventListener("click", () => {
      state.compareMedicineIds = [];
      render();
    });
    document.getElementById("openMedCompareBtn")?.addEventListener("click", openCompareMedicinesModal);

    document.querySelectorAll("[data-track-catalog]").forEach((btn) => {
      btn.onclick = () => {
        const item = MEDICINES[Number(btn.dataset.trackCatalog)];
        if (!item) return;
        state.medicines.unshift({ ...item, id: `med-${Date.now()}`, taken: false });
        saveState();
        UI.Toast.show(`${item.name} added to Medication Tracking`);
      };
    });
    document.querySelectorAll("[data-track-med-id]").forEach((btn) => {
      btn.onclick = () => {
        const item = MEDICINES.find((m) => m.id === btn.dataset.trackMedId);
        if (!item) return;
        state.medicines.unshift({ ...item, id: `med-${Date.now()}`, taken: false });
        saveState();
        UI.Toast.show(`${item.name} added to Medication Tracking`);
      };
    });
    document.querySelectorAll("[data-find-med-pharmacy]").forEach((btn) => {
      btn.onclick = () => {
        state.pharmacyFilters.medicine = btn.dataset.findMedPharmacy;
        go("pharmacies");
      };
    });

    document.getElementById("medicinePhoto")?.addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.medicinePreviewUrl = String(reader.result || "");
        state.medicineSamplePreview = "";
        render();
      };
      reader.readAsDataURL(f);
    });
    document.getElementById("sampleMedPhotoBtn")?.addEventListener("click", () => {
      state.medicinePreviewUrl = "";
      state.medicineSamplePreview = "Napa 500mg Blister Strip";
      state.identifiedMedicine = MEDICINES[0];
      saveState();
      render();
      UI.Toast.show("Sample strip loaded & simulated match ready");
    });
    document.getElementById("identifyMedicineBtn")?.addEventListener("click", () => {
      if (!state.medicinePreviewUrl && !state.medicineSamplePreview) {
        return UI.Toast.show("Upload an image or load the sample strip first", "info");
      }
      state.identifiedMedicine = state.medicineSamplePreview.includes("Seclo") ? MEDICINES[1] : MEDICINES[0];
      saveState();
      render();
      UI.Toast.show("Simulated AI identification complete");
    });

    /* Medication Tracking */
    document.querySelectorAll("[data-toggle-med]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.toggleMed);
        if (state.medicines[idx]) {
          state.medicines[idx].taken = !state.medicines[idx].taken;
          saveState();
          render();
        }
      };
    });
    document.getElementById("addMedicineBtn")?.addEventListener("click", openAddMedicineModal);
    document.getElementById("uploadRxToMedBtn")?.addEventListener("click", openUploadRxModal);

    /* Reports, Preview & Records AI Summary */
    document.getElementById("reportTypeFilter")?.addEventListener("change", (e) => {
      state.reportFilterType = e.target.value;
      render();
    });
    document.querySelectorAll("[data-preview-report]").forEach((btn) => {
      btn.onclick = () => openReportPreviewModal(btn.dataset.previewReport);
    });
    document.getElementById("loadSampleReport")?.addEventListener("click", () => {
      state.reports.unshift({
        id: `rep-${Date.now()}`,
        name: "Sample_CBC_Lipid_Panel.pdf",
        type: "Blood report",
        lab: "Popular Diagnostic Centre",
        date: new Date().toISOString().slice(0, 10),
        ownerId: state.activeProfileId,
        findings: INITIAL_REPORTS[0].findings,
        aiSummary: INITIAL_REPORTS[0].aiSummary
      });
      saveState();
      UI.Toast.show("Sample report added");
      render();
    });
    document.getElementById("addReport")?.addEventListener("click", () => {
      const f = document.getElementById("reportFile")?.files?.[0];
      if (!f) return UI.Toast.show("Choose a report file or load the sample first", "info");
      const type = document.getElementById("reportType")?.value || "Blood report";
      const finalizeUpload = (previewUrl = "") => {
        state.reports.unshift({
          id: `rep-${Date.now()}`,
          name: f.name,
          type,
          lab: "Patient upload",
          date: new Date().toISOString().slice(0, 10),
          ownerId: state.activeProfileId,
          previewUrl,
          findings: INITIAL_REPORTS[0].findings,
          aiSummary: `Simulated AI analysis for ${f.name} (${type}). Saved locally for consultation sharing.`
        });
        saveState();
        UI.Toast.show("Report uploaded & analysed (Demo)");
        render();
      };
      if (f.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => finalizeUpload(String(reader.result || ""));
        reader.readAsDataURL(f);
      } else {
        finalizeUpload("");
      }
    });

    /* Portable Records Timeline & Consent-Based Simulated Sharing */
    document.querySelectorAll("[data-tab-group='timelineTabs']").forEach((btn) => {
      btn.onclick = () => {
        state.timelineFilter = btn.dataset.tab;
        render();
      };
    });
    document.querySelectorAll("[data-share-record-chk]").forEach((chk) => {
      chk.onchange = () => {
        const id = chk.dataset.shareRecordChk;
        const set = new Set(state.selectedShareRecordIds || []);
        if (chk.checked) set.add(id);
        else set.delete(id);
        state.selectedShareRecordIds = [...set];
      };
    });
    document.getElementById("shareDoctor")?.addEventListener("change", (e) => {
      state.shareDraft.doctor = e.target.value;
    });
    document.getElementById("shareConsentCheck")?.addEventListener("change", (e) => {
      state.shareDraft.consent = e.target.checked;
    });
    document.getElementById("previewSummaryBtn")?.addEventListener("click", () => {
      state.shareDraft.doctor = document.getElementById("shareDoctor")?.value || DOCTORS[0].name;
      state.shareDraft.previewOpen = true;
      render();
    });
    document.getElementById("prepareSummary")?.addEventListener("click", () => {
      const target = document.getElementById("shareDoctor")?.value || DOCTORS[0].name;
      const consent = document.getElementById("shareConsentCheck")?.checked;
      const count = (state.selectedShareRecordIds || []).length;
      if (!count) return UI.Toast.show("Select at least one record to share", "alert-triangle");
      if (!consent) return UI.Toast.show("Please confirm consent before simulated sharing", "alert-triangle");
      const ref = `SS-SHARE-${Math.floor(1000 + Math.random() * 8999)}`;
      state.records.unshift({ target, count, ref, date: new Date().toLocaleDateString() });
      state.shareDraft.consent = false;
      saveState();
      UI.Toast.show(`Simulated share confirmed (${ref})`);
      render();
    });

    /* Recovery Plan */
    document.querySelectorAll("[data-toggle-recovery]").forEach((chk) => {
      chk.onchange = () => {
        const idx = Number(chk.dataset.toggleRecovery);
        if (state.recoverySteps[idx]) {
          state.recoverySteps[idx].done = chk.checked;
          saveState();
          render();
        }
      };
    });
    document.getElementById("loadSampleRecovery")?.addEventListener("click", () => {
      state.recoverySteps.push({ id: `rec-${Date.now()}`, text: "Limit dietary sodium and log weight every morning", done: false });
      saveState();
      render();
      UI.Toast.show("Sample discharge task added");
    });
    document.getElementById("addRecoveryTaskBtn")?.addEventListener("click", () => {
      const txt = document.getElementById("newRecoveryTask")?.value.trim();
      if (!txt) return UI.Toast.show("Enter a task description", "info");
      state.recoverySteps.push({ id: `rec-${Date.now()}`, text: txt, done: false });
      saveState();
      render();
      UI.Toast.show("Recovery task added");
    });

    /* Community: Blood Bank Two Workflows */
    document.querySelectorAll("[data-tab-group='bloodTabs']").forEach((btn) => {
      btn.onclick = () => {
        state.bloodTab = btn.dataset.tab;
        render();
      };
    });
    document.querySelectorAll("[data-blood-tab-switch]").forEach((btn) => {
      btn.onclick = () => {
        state.bloodTab = btn.dataset.bloodTabSwitch;
        render();
      };
    });
    const updateBloodFilters = () => {
      state.bloodFilters = {
        group: document.getElementById("bloodGroupFilter")?.value || "All groups",
        location: document.getElementById("bloodLocFilter")?.value || "All locations",
        availability: document.getElementById("bloodAvailFilter")?.value || "All availability",
        eligibility: document.getElementById("bloodEligFilter")?.value || "Any date"
      };
      render();
    };
    ["bloodGroupFilter", "bloodLocFilter", "bloodAvailFilter", "bloodEligFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateBloodFilters);
    });
    document.querySelectorAll("[data-contact-donor]").forEach((btn) => {
      btn.onclick = () => {
        const d = state.bloodDonors[Number(btn.dataset.contactDonor)];
        if (!d) return;
        UI.ConfirmDialog.open({
          title: `Contact ${d.name}?`,
          message: `Demonstration donor profile (${d.group} · ${d.location} · ${d.phone}). Confirming logs a simulated contact notice locally.`,
          confirmLabel: "Simulate contact",
          tone: "warning",
          onConfirm: () => UI.Toast.show(`Simulated contact logged for ${d.name}`)
        });
      };
    });
    document.getElementById("donorRegForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("donorFullName")?.value.trim();
      const group = document.getElementById("donorBloodGroup")?.value || "O+";
      const location = document.getElementById("donorLocation")?.value.trim();
      const phone = document.getElementById("donorContact")?.value.trim();
      const lastDonation = document.getElementById("donorLastDate")?.value || "2026-07-01";
      const availability = document.getElementById("donorAvail")?.value || "Available Now";
      if (!name || !location || !phone) return UI.Toast.show("Fill in name, location, and contact number", "alert-triangle");
      state.bloodDonors.unshift({ id: `dn-${Date.now()}`, name: `${name} (Demo)`, group, location, lastDonation, availability, phone });
      state.bloodTab = "find";
      saveState();
      UI.Toast.show(`Registered ${name} (${group}) in demo donor directory`);
      render();
    });
    document.getElementById("bloodRequestForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const group = document.getElementById("reqGroup")?.value || "O+";
      const units = document.getElementById("reqUnits")?.value || "1 bag";
      const hospital = document.getElementById("reqHospitalName")?.value.trim();
      const location = document.getElementById("reqLocation")?.value.trim() || "Dhaka";
      const urgency = document.getElementById("reqUrgency")?.value || "Urgent";
      const phone = document.getElementById("reqContactInfo")?.value.trim();
      if (!hospital || !phone) return UI.Toast.show("Enter hospital name and contact details", "alert-triangle");
      state.bloodRequests.unshift({ group, units, hospital, location, urgency, phone, date: "Just now" });
      state.bloodTab = "find";
      saveState();
      UI.Toast.show(`Blood request (${group} · ${units}) posted locally`);
      render();
    });

    /* Emergency Assistance Confirmation Dialogs & Shortcuts */
    document.querySelectorAll("[data-sim-call]").forEach((btn) => {
      btn.onclick = () => {
        const [label, num] = btn.dataset.simCall.split(":");
        UI.ConfirmDialog.open({
          title: `Simulate call to ${label} (${num})?`,
          message: `This prototype simulates the call dialog only and does NOT contact any actual emergency or phone service. In a real emergency in Bangladesh, dial ${num} directly from your phone.`,
          confirmLabel: "Acknowledge simulation",
          tone: "error",
          onConfirm: () => UI.Toast.show(`Simulated call dialog acknowledged (${num})`)
        });
      };
    });
    document.getElementById("shortcutNearbyHospBtn")?.addEventListener("click", () => {
      state.hospitalFilters.facility = "24/7 Emergency";
      go("hospitals");
    });
    document.getElementById("shortcutBloodReqBtn")?.addEventListener("click", () => {
      state.bloodTab = "donate";
      go("blood-bank");
    });

    /* Privacy & Terms Consent Checkboxes */
    document.querySelectorAll("[data-consent-toggle]").forEach((chk) => {
      chk.onchange = () => {
        state.consents = state.consents || {};
        state.consents[chk.dataset.consentToggle] = chk.checked;
        saveState();
        UI.Toast.show("Prototype consent preference updated");
      };
    });

    const updatePharmacyFilters = () => {
      state.pharmacyFilters = {
        query: document.getElementById("pharmacySearch")?.value || "",
        area: document.getElementById("pharmAreaFilter")?.value || "All locations",
        hours: document.getElementById("pharmHoursFilter")?.value || "All hours",
        medicine: document.getElementById("pharmMedFilter")?.value || "All medicines"
      };
      render();
    };
    document.getElementById("pharmacySearch")?.addEventListener("input", () => {
      const val = document.getElementById("pharmacySearch").value;
      state.pharmacyFilters.query = val;
      render();
      const el = document.getElementById("pharmacySearch");
      if (el) { el.focus(); el.setSelectionRange(val.length, val.length); }
    });
    ["pharmAreaFilter", "pharmHoursFilter", "pharmMedFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updatePharmacyFilters);
    });

    document.getElementById("usePharmacyLocation")?.addEventListener("click", () => {
      if (!navigator.geolocation) { locationStatus = "Location is unavailable on this browser. Search manually by area."; render(); return; }
      locationStatus = "Requesting location permission…"; render();
      navigator.geolocation.getCurrentPosition(pos => {
        pharmacyLocation = {lat: pos.coords.latitude, lon: pos.coords.longitude};
        locationStatus = "Location detected. Open the map for real nearby pharmacies. Demo entries are ordered by approximate area distance.";
        if (state.page === "pharmacies") render();
      }, () => {
        locationStatus = "Location access denied or unavailable. You can still search by area.";
        if (state.page === "pharmacies") render();
      }, {enableHighAccuracy:false, timeout:12000, maximumAge:60000});
    });
    document.getElementById("clearPharmacyLocation")?.addEventListener("click", () => {pharmacyLocation = null; locationStatus = ""; render();});
    /* Sebu Chatbot — a shared transcript, composer and short simulated typing cue. */
    function sendFaqMessage(raw, suggestion = false) {
      const text = raw.trim();
      if (!text || state.chatTyping) return;
      const at = new Date().toISOString();
      state.chatMessages.push({sender:"user", text, suggestion, at});
      const translatedState = {...state, language:"bn", sebuContext:{...state.sebuContext}};
      const replyBn = global.SebaCare.reply(text, translatedState, FAQ_TOPICS);
      const englishState = {...state, language:"en", sebuContext:{...state.sebuContext}};
      const reply = global.SebaCare.reply(text, englishState, FAQ_TOPICS);
      state.sebuContext = englishState.sebuContext;
      state.chatMessages.push({sender:"bot", text:reply, textBn:replyBn, at:new Date().toISOString()});
      // Persist complete pairs: refreshing during animation cannot lose a response.
      state.chatTyping = true;
      state.chatAnimatedIndex = state.chatMessages.length - 2;
      saveState(); refreshChatThreads();
      document.querySelectorAll(".chat-suggestions").forEach(el => el.remove());
      chatTimer = setTimeout(() => {
        state.chatTyping = false;
        state.chatAnimatedIndex = state.chatMessages.length - 1;
        refreshChatThreads();
        state.chatAnimatedIndex = -1;
      }, motionReduced() ? 0 : 750);
    }
    document.getElementById("toggleFloatingChat")?.addEventListener("click", () => {
      state.floatingChatOpen = !state.floatingChatOpen;
      renderShellOnly();
      document.getElementById(state.floatingChatOpen ? "floatingFaqInput" : "toggleFloatingChat")?.focus({preventScroll:true});
    });
    document.querySelectorAll("[data-faq-chip]").forEach(btn => {
      btn.onclick = () => { const topic = FAQ_TOPICS[Number(btn.dataset.faqChip)]; if (topic) sendFaqMessage(topic.q, true); };
    });
    for (const formId of ["faqChatForm", "floatingFaqForm"]) {
      const form = document.getElementById(formId);
      if (!form) continue;
      const input = form.querySelector("textarea");
      input.addEventListener("input", () => resizeChatInput(input));
      input.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); form.requestSubmit(); }
      });
      form.addEventListener("submit", e => {
        e.preventDefault();
        if (!input.value.trim() || state.chatTyping) return;
        const message = input.value;
        input.value = ""; resizeChatInput(input);
        sendFaqMessage(message); input.focus({preventScroll:true});
      });
    }

    /* Doctor Portal Controls */
    function openDocPatientDetailModal(idx) {
      const b = state.bookings[idx];
      if (!isOwnBooking(b)) return;
      const patient = state.profiles.find((p) => p.name === b.patientName || p.id === b.patientId) || getActiveProfile();
      const attachedRep = state.reports.find((r) => r.name === b.attachedReport);
      UI.Modal.open({
        title: `Patient Appointment · ${b.patientName || patient.name}`,
        subtitle: `Ref ${b.ref || "SS-2026"} · Serial #${b.serial || 14} · ${b.date} at ${b.time} (${b.type})`,
        size: "lg",
        bodyHtml: `
          <div class="u-display-grid u-gap-12px">
            <div class="card u-background-bg-subtle">
              <p class="doctor-detail"><strong>Demographics:</strong> ${UI.escapeHtml(patient.age)} · Blood Group <strong class="mono">${UI.escapeHtml(patient.bloodGroup)}</strong></p>
              <p class="doctor-detail"><strong>Allergies:</strong> ${UI.escapeHtml(patient.allergies)} · <strong>Conditions:</strong> ${UI.escapeHtml(patient.conditions || "None")}</p>
              <p class="doctor-detail"><strong>History:</strong> ${UI.escapeHtml(patient.historySummary || "No notes recorded")}</p>
            </div>
            <div class="row u-padding-10px-0 u-border-top-border-hairline u-border-bottom-border-hairline">
              <div>
                <strong class="doctor-name">Attached Report</strong>
                <span class="doctor-detail">${UI.escapeHtml(b.attachedReport || "No report attached")}</span>
              </div>
              ${attachedRep ? UI.Button({ id: "docPreviewAttachedRep", label: "Open report", variant: "soft", size: "sm" }) : ""}
            </div>
            <div class="u-display-flex u-gap-8px u-flex-wrap-wrap">
              ${UI.Button({ label: "Start Consultation", variant: "primary", size: "sm", attrs: `data-set-appt-status="${idx}:In Consultation"` })}
              ${UI.Button({ label: "Mark Completed", variant: "soft", size: "sm", attrs: `data-set-appt-status="${idx}:Completed"` })}
              ${UI.Button({ label: "Cancel Appointment", variant: "danger", size: "sm", attrs: `data-set-appt-status="${idx}:Cancelled"` })}
            </div>
          </div>
        `,
        footerHtml: UI.Button({ id: "closeDocPatientModal", label: "Close", variant: "secondary", size: "sm" })
      });
      document.getElementById("closeDocPatientModal").onclick = () => UI.Modal.close();
      document.getElementById("docPreviewAttachedRep")?.addEventListener("click", () => {
        if (attachedRep) openReportPreviewModal(attachedRep.id);
      });
      document.querySelectorAll("[data-set-appt-status]").forEach((btn) => {
        btn.onclick = () => {
          const [bIdx, nextStatus] = btn.dataset.setApptStatus.split(":");
          const item = state.bookings[Number(bIdx)];
          if (!item) return;
          item.status = nextStatus;
          if (nextStatus === "In Consultation") item.servingSerial = item.serial;
          saveState();
          UI.Modal.close();
          UI.Toast.show(`Appointment updated → ${nextStatus}`);
          render();
        };
      });
    }

    document.querySelectorAll("[data-tab-group='doctorPortalTabs']").forEach((btn) => {
      btn.onclick = () => {
        state.doctorPortalTab = btn.dataset.tab;
        render();
      };
    });
    document.getElementById("docQueueFilterSelect")?.addEventListener("change", (e) => {
      state.doctorQueueFilter = e.target.value;
      render();
    });
    document.getElementById("docCallNextBtn")?.addEventListener("click", () => {
      const nextIdx = state.bookings.findIndex((b) => isOwnBooking(b) && (b.status || "Waiting") === "Waiting");
      if (nextIdx >= 0) {
        const b = state.bookings[nextIdx];
        b.servingSerial = b.serial;
        b.status = "In Consultation";
        saveState();
        UI.Toast.show(`Now serving #${b.serial} · ${b.patientName || "Patient"}`);
        render();
      } else {
        UI.Toast.show("No waiting patients remaining in demo queue", "info");
      }
    });
    document.querySelectorAll("[data-doc-patient-detail]").forEach((btn) => {
      btn.onclick = () => openDocPatientDetailModal(Number(btn.dataset.docPatientDetail));
    });


    document.getElementById("docAcceptingToggle")?.addEventListener("change", (e) => {
      const doc = getActiveDoctor();
      if (!doc) return;
      doc.acceptingBookings = e.target.checked;
      saveState();
      UI.Toast.show(doc.acceptingBookings ? "Bookings opened" : "Bookings paused");
      render();
    });
    document.querySelectorAll("[data-doc-mode-toggle]").forEach((chk) => {
      chk.onchange = () => {
        const doc = getActiveDoctor();
        if (!doc) return;
        const mode = chk.dataset.docModeToggle;
        const set = new Set(doc.mode || []);
        if (chk.checked) set.add(mode);
        else if (set.size > 1) set.delete(mode);
        else { chk.checked = true; return UI.Toast.show("Keep at least one consultation mode", "info"); }
        doc.mode = [...set];
        saveState();
        render();
      };
    });
    document.querySelectorAll("[data-doc-day-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const doc = getActiveDoctor();
        if (!doc) return;
        const day = btn.dataset.docDayToggle;
        const set = new Set(doc.scheduleDays || []);
        if (set.has(day)) set.delete(day);
        else set.add(day);
        doc.scheduleDays = [...set];
        saveState();
        render();
      };
    });
    document.getElementById("docAvailLabelSelect")?.addEventListener("change", (e) => {
      const doc = getActiveDoctor();
      if (!doc) return;
      doc.availability = e.target.value;
      saveState();
      UI.Toast.show(`Availability updated to ${doc.availability}`);
      render();
    });
    document.querySelectorAll("[data-remove-doc-slot]").forEach((btn) => {
      btn.onclick = () => {
        const doc = getActiveDoctor();
        if (!doc) return;
        doc.slots.splice(Number(btn.dataset.removeDocSlot), 1);
        if (doc.slots.length) doc.nextSlot = doc.slots[0];
        saveState();
        render();
      };
    });
    document.getElementById("addDocSlotForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const doc = getActiveDoctor();
      const val = document.getElementById("newDocSlotInput")?.value.trim();
      if (!doc || !val) return;
      if (!doc.slots.includes(val)) doc.slots.push(val);
      doc.nextSlot = doc.slots[0];
      saveState();
      UI.Toast.show(`Added slot ${val}`);
      render();
    });
    document.getElementById("doctorProfileForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const doc = getActiveDoctor();
      if (!doc) return;
      doc.degrees = document.getElementById("editDocDegrees")?.value.trim() || doc.degrees;
      doc.experience = document.getElementById("editDocExp")?.value.trim() || doc.experience;
      // Keep the registration number used as a sign-in identifier stable.
      if (!doc.registered) doc.bmdcId = document.getElementById("editDocBmdc")?.value.trim() || doc.bmdcId;
      const feeNum = Number(document.getElementById("editDocFee")?.value || doc.fee);
      doc.fee = feeNum;
      doc.feeText = `৳${feeNum.toLocaleString()}`;
      doc.onlineFee = Number(document.getElementById("editDocOnlineFee")?.value || doc.onlineFee);
      doc.bio = document.getElementById("editDocBio")?.value.trim() || doc.bio;
      saveState();
      UI.Toast.show("Doctor profile updated");
      render();
    });

    document.getElementById("issueRxBtn")?.addEventListener("click", () => {
      const name = document.getElementById("rxMedName")?.value.trim();
      const doc = getActiveDoctor();
      if (doc.registered) return; // No patient is linked to this local registered workspace.
      if (!name) return UI.Toast.show("Enter medicine name", "alert-triangle");
      state.medicines.unshift({
        id: `med-${Date.now()}`,
        name,
        generic: `Prescribed by ${doc ? doc.name : "Doctor"}`,
        dose: document.getElementById("rxDose")?.value.trim() || "1 tablet",
        frequency: "Once daily",
        dosesPerDay: 1,
        availableQty: 14,
        slot: document.getElementById("rxSlot")?.value || "Morning",
        timing: "08:00 AM",
        days: 14,
        instruction: document.getElementById("rxInstruction")?.value.trim() || "After meal",
        price: "—",
        stock: "Available",
        taken: false
      });
      state.notifications.unshift({
        id: `notif-${Date.now()}`,
        title: `New prescription added: ${name}`,
        meta: `Issued by ${doc ? doc.name : "Doctor"}`,
        unread: true
      });
      saveState();
      UI.Toast.show(`Prescription (${name}) synced to patient`);
      render();
    });

    /* Theme Switcher */
    document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      btn.onclick = () => {
        applyTheme(btn.dataset.themePick);
        render();
        UI.Toast.show(`Palette switched to ${btn.textContent.trim()}`);
      };
    });
  }

  // Only update the transcript on chat events: do not interrupt other page forms.
  function resizeChatInput(input) {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 110) + "px";
  }
  function scrollChatThreads() {
    document.querySelectorAll(".sebu-thread").forEach(el => { el.scrollTop = el.scrollHeight; });
  }
  function refreshChatThreads() {
    document.querySelectorAll(".sebu-thread").forEach(el => {
      el.innerHTML = CommunityViews.renderChatMessages(state, el.id === "floatingChatThread");
      global.SebaI18n.translate(el);
    });
    document.querySelectorAll(".sebu-composer__send").forEach(el => { el.disabled = state.chatTyping; });
    scrollChatThreads();
  }
  function captureChatDrafts() {
    return Array.from(document.querySelectorAll(".sebu-composer__input"), el => ({id:el.id, value:el.value, focused:document.activeElement===el}));
  }
  function restoreChatDrafts(drafts) {
    drafts.forEach(d => {const el=document.getElementById(d.id); if(el){el.value=d.value;resizeChatInput(el);if(d.focused)el.focus({preventScroll:true});}});
    scrollChatThreads();
  }

  const motionReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function captureMotion(root) {
    const nav = root.querySelector(".sidebar .nav-item.is-active");
    const tabs = new Map([...root.querySelectorAll(".tabs-segmented[id],.tabs-underline[id]")].map(group => {
      const item = group.querySelector(".is-active");
      return [group.id, item ? {id:item.dataset.tab || item.dataset.themePick, rect:item.getBoundingClientRect()} : null];
    }));
    return {sidebarScroll:root.querySelector(".sidebar")?.scrollTop || 0,
      language:root.querySelector(".language-pill")?.dataset.language,
      nav:nav ? {id:nav.dataset.page,rect:nav.getBoundingClientRect()} : null,tabs};
  }
  function restoreMotion(root, previous) {
    const sidebar = root.querySelector(".sidebar");
    if (sidebar) sidebar.scrollTop = previous.sidebarScroll;
    if (motionReduced()) return;
    const easing = "cubic-bezier(.22,.8,.25,1)";
    const lang = root.querySelector(".language-pill");
    if (lang && previous.language && lang.dataset.language !== previous.language) {
      lang.querySelector(".language-pill__thumb").animate([
        {transform:previous.language === "bn" ? "translateX(100%)" : "translateX(0)"},
        {transform:lang.dataset.language === "bn" ? "translateX(100%)" : "translateX(0)"}
      ],{duration:340,easing});
    }
    const nav = root.querySelector(".sidebar .nav-item.is-active");
    if (nav && previous.nav && previous.nav.id !== nav.dataset.page && sidebar?.offsetWidth) {
      const rect = nav.getBoundingClientRect(), dy = previous.nav.rect.top - rect.top;
      nav.animate([{backgroundColor:"transparent",opacity:.8},{opacity:1}],{duration:280,easing});
      if (Math.abs(dy) < 180) {
        const bar = document.createElement("span");bar.className="motion-nav-highlight";bar.setAttribute("aria-hidden","true");
        nav.classList.add("motion-nav-moving");nav.append(bar);
        const a=bar.animate([{transform:`translateY(${dy}px)`,opacity:.5},{transform:"translateY(0)",opacity:1}],{duration:320,easing});
        a.onfinish=()=>{bar.remove();nav.classList.remove("motion-nav-moving");};
      } else {nav.querySelector(".nav-item__icon")?.animate([{transform:"translateX(-3px)"},{transform:"translateX(1px)"}],{duration:280,easing});}
    }
    for (const group of root.querySelectorAll(".tabs-segmented[id],.tabs-underline[id]")) {
      const old=previous.tabs.get(group.id), btn=group.querySelector(".is-active");
      if (!old || !btn || old.id===(btn.dataset.tab || btn.dataset.themePick)) continue;
      const rect=btn.getBoundingClientRect();
      if (group.classList.contains("tabs-segmented") && rect.width>0) {
        const highlight=document.createElement("span");highlight.className="motion-tab-highlight";highlight.setAttribute("aria-hidden","true");
        btn.classList.add("motion-tab-moving");btn.prepend(highlight);
        const a=highlight.animate([{transformOrigin:"left center",transform:`translateX(${old.rect.left-rect.left}px) scaleX(${old.rect.width/rect.width})`},{transformOrigin:"left center",transform:"translateX(0) scaleX(1)"}],{duration:320,easing});
        a.onfinish=()=>{highlight.remove();btn.classList.remove("motion-tab-moving");};
      } else btn.animate([{opacity:.65},{opacity:1}],{duration:260,easing});
    }
  }
  function renderShellOnly() {
    const appRoot = document.getElementById("app-root");
    if (!appRoot) return;
    const previous = captureMotion(appRoot);
    const drafts = captureChatDrafts();
    const activePage = state.page;
    const savedHtml = document.getElementById("page")?.innerHTML || "";
    state.page = allowedPage(state.page);
    appRoot.innerHTML = renderAppShell();
    const pageEl = document.getElementById("page");
    if (pageEl && state.page === activePage) {
      pageEl.innerHTML = savedHtml; pageEl.dataset.view = state.page;
      pageEl.querySelectorAll(".motion-tab-highlight,.motion-nav-highlight").forEach(el=>el.remove());
      pageEl.querySelectorAll(".motion-tab-moving,.motion-nav-moving,.section-enter").forEach(el=>el.classList.remove("motion-tab-moving","motion-nav-moving","section-enter"));
    }
    bindAppEvents();
    global.SebaI18n.translate(appRoot);
    restoreMotion(appRoot,previous);
    restoreChatDrafts(drafts);
  }

  let lastRenderedView = "", lastSection = "";
  function render() {
    const appRoot = document.getElementById("app-root");
    if (!appRoot) return;

    const previous = captureMotion(appRoot);
    const drafts = captureChatDrafts();
    global.SebaI18n.setLanguage(state.language);
    if (!state.loggedIn) {
      appRoot.innerHTML = AuthViews.renderAuthScreen(state);
      const authView = `auth:${state.authStep}:${state.authTab}`;
      if (lastRenderedView !== authView) appRoot.querySelector(".auth-card")?.classList.add("view-enter");
      lastRenderedView = authView;
      bindAuthEvents();
      global.SebaI18n.translate(appRoot);
      restoreMotion(appRoot,previous);
      return;
    }

    state.page = allowedPage(state.page);
    appRoot.innerHTML = renderAppShell();
    const pageEl = document.getElementById("page");
    const activeProfile = getActiveProfile();

    const routes = {
      "overview": () => PatientViews.renderOverview(state, activeProfile),
      "doctors": () => PatientViews.renderDoctors(state),
      "hospitals": () => PatientViews.renderHospitals(state),
      "medicines": () => PatientViews.renderMedicines(state),
      "reports": () => PatientViews.renderReports(state),
      "records": () => PatientViews.renderRecords(state, activeProfile),
      "med-tracking": () => PatientViews.renderMedTracking(state),
      "recovery": () => PatientViews.renderRecovery(state),
      "journey": () => PatientViews.renderJourney(state, activeProfile),
      "blood-bank": () => CommunityViews.renderBloodBank(state),
      "pharmacies": () => CommunityViews.renderPharmacies(state, pharmacyLocation, locationStatus),
      "emergency": () => CommunityViews.renderEmergency(state, activeProfile),
      "faq": () => CommunityViews.renderFaqChatbot(state),
      "privacy": () => CommunityViews.renderPrivacyPolicy(state),
      "terms": () => CommunityViews.renderTerms(state),
      "doctor-portal": () => PortalViews.renderDoctorPortal(state, activeProfile),
      "design-system": () => PortalViews.renderDesignSystem(state)
    };

    const viewFn = routes[state.page] || routes["overview"];
    pageEl.innerHTML = viewFn();
    pageEl.dataset.view = state.page;
    const section = ({"blood-bank":state.bloodTab,"doctor-portal":state.doctorPortalTab,"records":state.timelineFilter})[state.page] || "";
    if (lastRenderedView !== state.page || (previous.language && previous.language !== state.language)) {
      pageEl.classList.add("view-enter");
      if (lastRenderedView !== state.page) window.scrollTo({ top: 0, behavior: "instant" });
    } else if (lastSection !== section) {
      // Animate content after the section selector, leaving its sliding thumb stable.
      const tabs = pageEl.querySelector("[role=tablist]");
      const sectionStart = tabs && (tabs.parentElement === pageEl ? tabs : tabs.parentElement.parentElement === pageEl ? tabs.parentElement : null);
      if (sectionStart) {
        for (let item=sectionStart.nextElementSibling;item;item=item.nextElementSibling) item.classList.add("section-enter");
      } else pageEl.classList.add("view-enter");
    }
    lastRenderedView = state.page;
    lastSection = section;
    bindAppEvents();
    global.SebaI18n.translate(appRoot);
    restoreMotion(appRoot,previous);
    restoreChatDrafts(drafts);
  }

  document.addEventListener("click", e => {
    const choice=e.target.closest("[data-language-choice]");
    if (!choice || state.language===choice.dataset.languageChoice) return;
    e.stopImmediatePropagation();
    const hadFocus=document.activeElement===choice;
    state.language=choice.dataset.languageChoice;saveState();render();
    if(hadFocus) document.querySelector(`[data-language-choice="${state.language}"]`)?.focus({preventScroll:true});
  });
  document.addEventListener("click", (e) => {
    if ((state.profileMenuOpen || state.notifMenuOpen) && !e.target.closest(".menu-anchor")) {
      state.profileMenuOpen = false;
      state.notifMenuOpen = false;
      renderShellOnly();
    }
    if (state.searchQuery && !e.target.closest(".search-anchor")) {
      state.searchQuery = "";
      renderGlobalSearchPopover();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      UI.Modal.close();
      state.profileMenuOpen = false;
      state.notifMenuOpen = false;
      state.mobileDrawerOpen = false;
      state.searchQuery = "";
      if (state.loggedIn) renderShellOnly();
    }
  });

  applyTheme(state.theme || "original");
  render();
})(window);
