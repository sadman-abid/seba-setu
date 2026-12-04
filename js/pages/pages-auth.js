/* ==========================================================================
   SEBA SETU — ROLE SELECTION & AUTHENTICATION VIEWS
   ========================================================================== */

(function (global) {
  const { icon } = global.SebaIcons;
  const UI = global.SebaUI;

  function renderAuthScreen(state) {
    const { authStep, authTab, authErrors, authForm, pwVisible } = state;

    const aside = `
      <aside class="auth-aside">
        <div>
          <div class="row u-align-items-center"><div class="brand u-padding-0">
            <span class="brand__mark">${UI.BrandMark()}</span>
            <span class="brand__name">Seba Setu</span>
          </div>${global.SebaI18n.switcher(state.language)}</div>
          <div class="auth-intro"><p class="eyebrow">Healthcare services in Bangladesh</p><h1>Manage your healthcare.</h1></div>
          <p class="sub u-font-size-14 u-margin-top-10px u-max-width-42ch">
            Find doctors, manage appointments and keep medical records in one place.
          </p>
        </div>

        <div class="card">
          <div class="auth-features">
            <div class="auth-feature">${icon("stethoscope",19)}<div><strong>Doctors and hospitals</strong><p>Compare specialists, fees and hospital capacity.</p></div></div>
            <div class="auth-feature">${icon("calendar",19)}<div><strong>Appointments</strong><p>Track your queue and share reports before a visit.</p></div></div>
            <div class="auth-feature">${icon("file-text",19)}<div><strong>Health records</strong><p>Manage prescriptions, recovery plans and medical records.</p></div></div>
          </div>
        </div>

        <div class="u-display-flex u-justify-content-space-between u-align-items-center u-gap-12px u-flex-wrap-wrap u-font-size-13 u-color-text-muted">
          <span>Frontend Prototype</span>
          <div class="u-display-flex u-gap-12px">
            <button type="button" class="inline-link-btn" data-open-legal="privacy">Privacy policy</button>
            <button type="button" class="inline-link-btn" data-open-legal="terms">Terms & conditions</button>
          </div>
        </div>
      </aside>
    `;

    let cardHtml = "";

    if (authStep === "role") {
      cardHtml = `
        <div>
          
          <h2 class="u-font-size-23 u-margin-top-6px">Choose an account</h2>
          <p class="sub u-margin-top-6px">Sign in, create an account or explore the demo.</p>
        </div>

        <div class="u-display-grid u-gap-12px">
          <button type="button" class="role-card" id="choosePatientRole">
            <div class="role-card__lead">
              <span class="action-icon">${icon("user", 18)}</span>
              <div>
                <strong class="doctor-name">Patient account</strong>
                <span class="doctor-detail">Appointments, medicines and health records.</span>
              </div>
            </div>
            ${icon("arrow-right", 16)}
          </button>

          <button type="button" class="role-card" id="chooseDoctorRole">
            <div class="role-card__lead">
              <span class="action-icon">${icon("stethoscope", 18)}</span>
              <div>
                <strong class="doctor-name">Doctor account</strong>
                <span class="doctor-detail">Patient queues, shared records and prescriptions.</span>
              </div>
            </div>
            ${icon("arrow-right", 16)}
          </button>
        </div>

        ${UI.InfoPanel({
          iconName: "shield-check",
          title: "About this demo",
          body: "This is a frontend prototype. Accounts and records are simulated and stored in this browser."
        })}
      `;
    } else if (authStep === "patient-auth") {
      const tabs = UI.Tabs({
        id: "authTabs",
        variant: "segmented",
        activeId: authTab,
        items: [
          { id: "signin", label: "Sign in" },
          { id: "signup", label: "Create account" }
        ]
      });

      const body = authTab === "signin"
        ? `
          <form id="patientSigninForm" novalidate class="u-display-grid u-gap-13px">
            ${UI.TextInput({
              id: "signinIdentifier",
              label: "Email or phone",
              value: authForm.signinIdentifier || "",
              placeholder: "e.g. sadman@sebasetu.bd or 01711000111",
              iconName: "user",
              error: authErrors.signinIdentifier || ""
            })}
            ${UI.PasswordInput({
              id: "signinPassword",
              label: "Password",
              value: authForm.signinPassword || "",
              placeholder: "Enter your password",
              visible: Boolean(pwVisible.signinPassword),
              error: authErrors.signinPassword || ""
            })}
            ${UI.Button({ type: "submit", label: "Sign in", variant: "primary", fullWidth: true, trailingIcon: "arrow-right" })}
          </form>
          <div class="menu-divider"></div>
          ${UI.Button({ id: "demoPatientBtn", label: "Explore patient demo", variant: "soft", fullWidth: true, iconName: "check-circle-2" })}
          <p class="sub u-text-align-center">
            <button type="button" class="inline-link-btn" data-open-legal="privacy">Privacy policy</button> ·
            <button type="button" class="inline-link-btn" data-open-legal="terms">Terms and conditions</button>
          </p>
        `
        : `
          <form id="patientSignupForm" novalidate class="u-display-grid u-gap-11px">
            ${UI.TextInput({
              id: "signupName",
              label: "Full name",
              value: authForm.fullName || "",
              placeholder: "e.g. Tasnim Rahman",
              error: authErrors.fullName || ""
            })}
            <div class="grid grid--2">
              ${UI.TextInput({
                id: "signupEmail",
                label: "Email",
                type: "email",
                value: authForm.email || "",
                placeholder: "name@example.com",
                error: authErrors.email || ""
              })}
              ${UI.TextInput({
                id: "signupPhone",
                label: "Phone number",
                type: "tel",
                value: authForm.phone || "",
                placeholder: "017XXXXXXXX",
                error: authErrors.phone || ""
              })}
            </div>
            <div class="grid grid--2">
              ${UI.DatePicker({
                id: "signupDob",
                label: "Date of birth",
                value: authForm.dob || "",
                max: "2026-12-02",
                error: authErrors.dob || ""
              })}
              ${UI.SelectInput({
                id: "signupGender",
                label: "Gender",
                value: authForm.gender || "",
                options: [
                  { value: "", label: "Select gender" },
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                  { value: "Other", label: "Other" }
                ]
              })}
            </div>
            ${authErrors.gender ? `<span class="field-error u-margin-top-negative-6px">${UI.escapeHtml(authErrors.gender)}</span>` : ""}

            <div class="grid grid--2">
              ${UI.PasswordInput({
                id: "signupPassword",
                label: "Password",
                value: authForm.password || "",
                placeholder: "Min 6 characters",
                visible: Boolean(pwVisible.signupPassword),
                error: authErrors.password || ""
              })}
              ${UI.PasswordInput({
                id: "signupConfirm",
                label: "Confirm password",
                value: authForm.confirmPassword || "",
                placeholder: "Confirm password",
                visible: Boolean(pwVisible.signupConfirm),
                error: authErrors.confirmPassword || ""
              })}
            </div>

            <label class="checkbox-field">
              <input type="checkbox" id="acceptTerms" ${authForm.acceptTerms ? "checked" : ""}>
              <span>I accept the <button type="button" class="inline-link-btn" data-open-legal="terms">Terms and conditions</button> and <button type="button" class="inline-link-btn" data-open-legal="privacy">Privacy policy</button>.</span>
            </label>
            ${authErrors.acceptTerms ? `<span class="field-error">${UI.escapeHtml(authErrors.acceptTerms)}</span>` : ""}

            <label class="checkbox-field">
              <input type="checkbox" id="acceptConsent" ${authForm.acceptConsent ? "checked" : ""}>
              <span>I provide <strong>medical data consent</strong> for Seba Setu to organise my reports, prescriptions, and medical records locally.</span>
            </label>
            ${authErrors.acceptConsent ? `<span class="field-error">${UI.escapeHtml(authErrors.acceptConsent)}</span>` : ""}

            ${UI.Button({ type: "submit", label: "Create account", variant: "primary", fullWidth: true, trailingIcon: "arrow-right" })}
          </form>
        `;

      cardHtml = `
        <div class="row">
          ${UI.Button({ id: "backToRoleBtn", label: "Back", variant: "ghost", size: "sm", iconName: "arrow-left" })}
          ${UI.StatusBadge({ label: "Patient access", tone: "primary" })}
        </div>
        <div>
          <h2 class="u-font-size-21">${authTab === "signin" ? "Patient sign in" : "Create patient account"}</h2>
          <p class="sub u-margin-top-4px">${authTab === "signin" ? "Sign in with your email or Bangladesh mobile number." : "Set up your connected Seba Setu profile."}</p>
        </div>
        <div>${tabs}</div>
        ${body}
      `;
    } else {
      // Doctor sign-in and registration share the existing segmented tab component.
      const tabs = UI.Tabs({ id: "authTabs", variant: "segmented", activeId: authTab,
        items: [{id:"signin",label:"Sign in"},{id:"signup",label:"Create account"}] });
      const signup = authTab === "signup";
      const body = signup ? `
        <form id="doctorSignupForm" novalidate class="u-display-grid u-gap-13px">
          ${UI.TextInput({id:"doctorSignupName",label:"Doctor's full name",value:authForm.doctorName || "",placeholder:"e.g. Dr. Tasnim Rahman",error:authErrors.doctorName,attrs:'autocomplete="name" required'})}
          ${UI.TextInput({id:"doctorSignupRegistration",label:"BM&DC registration number",value:authForm.doctorRegistration || "",placeholder:"e.g. A-12345",error:authErrors.doctorRegistration,attrs:'required'})}
          ${UI.SelectInput({id:"doctorSignupQualification",label:"Qualification",value:authForm.doctorQualification || "",options:[{value:"",label:"Select qualification"},{value:"MBBS",label:"MBBS"},{value:"BDS",label:"BDS"}],attrs:'required'})}
          ${authErrors.doctorQualification ? `<span class="field-error">${UI.escapeHtml(authErrors.doctorQualification)}</span>` : ""}
          ${UI.TextInput({id:"doctorSignupContact",label:"Phone number or email",value:authForm.doctorContact || "",placeholder:"017XXXXXXXX or name@example.com",error:authErrors.doctorContact,attrs:'autocomplete="username" required'})}
          ${UI.PasswordInput({id:"doctorSignupPassword",label:"Password",placeholder:"Min 8 characters",visible:Boolean(pwVisible.doctorSignupPassword),error:authErrors.doctorSignupPassword,attrs:'autocomplete="new-password" required'})}
          ${authErrors.doctorAccount ? `<span class="field-error" role="alert">${UI.escapeHtml(authErrors.doctorAccount)}</span>` : ""}
          ${UI.Button({type:"submit",label:"Create doctor account",variant:"primary",fullWidth:true,trailingIcon:"arrow-right"})}
        </form>
        <p class="sub">Registration is stored on this browser only. BM&DC credentials are not verified.</p>
      ` : `
        <form id="doctorSigninForm" novalidate class="u-display-grid u-gap-13px">
          ${UI.TextInput({id:"docRegInput",label:"BM&DC registration number, phone or email",value:authForm.docId || "",placeholder:"Enter your registration number or contact",iconName:"stethoscope",error:authErrors.docId,attrs:'autocomplete="username" required'})}
          ${UI.PasswordInput({id:"docPasswordInput",label:"Password",visible:Boolean(pwVisible.docPasswordInput),error:authErrors.docPassword,attrs:'autocomplete="current-password" required'})}
          ${UI.Button({type:"submit",label:"Sign in",variant:"primary",fullWidth:true,trailingIcon:"arrow-right"})}
        </form>
        ${UI.Button({id:"demoDoctorBtn",label:"Explore doctor demo",variant:"soft",fullWidth:true,iconName:"check-circle-2"})}
      `;
      cardHtml = `
        <div class="row">
          ${UI.Button({ id: "backToRoleBtn", label: "Back", variant: "ghost", size: "sm", iconName: "arrow-left" })}
          ${UI.StatusBadge({ label: "Doctor access", tone: "accent" })}
        </div>
        <div>
          <h2 class="u-font-size-21">${signup ? "Create doctor account" : "Doctor sign in"}</h2>
          <p class="sub u-margin-top-4px">${signup ? "Register your professional details to set up your doctor workspace." : "Access your consultation queue, patient records, and digital prescriptions."}</p>
        </div>
        <div>${tabs}</div>
        ${body}
      `;
    }

    return `
      <div class="auth-shell">
        ${aside}
        <main class="auth-main">
          <div class="auth-card">${cardHtml}</div>
        </main>
      </div>
      ${UI.DeveloperCredit()}
    `;
  }

  global.SebaAuthViews = { renderAuthScreen };
})(window);

