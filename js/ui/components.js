/* ==========================================================================
   SEBA SETU — REUSABLE UI COMPONENT LIBRARY (Original Visual Style)
   ========================================================================== */

(function (global) {
  const { icon } = global.SebaIcons;

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function Button({
    label,
    variant = "primary",
    size = "md",
    iconName = "",
    trailingIcon = "",
    fullWidth = false,
    type = "button",
    id = "",
    attrs = ""
  }) {
    const classes = [
      "btn",
      variant !== "primary" ? `btn--${variant}` : "",
      size !== "md" ? `btn--${size}` : "",
      fullWidth ? "btn--full" : ""
    ].filter(Boolean).join(" ");
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const leading = iconName ? icon(iconName, size === "sm" ? 13 : 15) : "";
    const trailing = trailingIcon ? icon(trailingIcon, size === "sm" ? 13 : 15) : "";
    return `<button type="${escapeHtml(type)}" class="${classes}"${idAttr} ${attrs}>${leading}<span>${escapeHtml(label)}</span>${trailing}</button>`;
  }

  function IconButton({ iconName, label, badge = 0, id = "", attrs = "" }) {
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const badgeHtml = badge > 0 ? `<span class="icon-btn__badge">${escapeHtml(badge)}</span>` : "";
    return `<button type="button" class="icon-btn" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"${idAttr} ${attrs}>${icon(iconName, 17)}${badgeHtml}</button>`;
  }

  function SearchBar({ id = "", placeholder = "Search doctors, hospitals, medicines...", value = "", shortcut = "", attrs = "" }) {
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const kbd = shortcut ? `<span class="search-bar__kbd">${escapeHtml(shortcut)}</span>` : "";
    return `
      <label class="search-bar">
        <span class="search-bar__icon">${icon("search", 14)}</span>
        <input${idAttr} type="search" class="search-bar__input" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" aria-label="Search" autocomplete="off" ${attrs}>
        ${kbd}
      </label>
    `;
  }

  function TextInput({ id = "", label = "", type = "text", value = "", placeholder = "", helper = "", error = "", iconName = "", size = "md", attrs = "" }) {
    const cls = ["input", size === "sm" ? "input--sm" : "", error ? "input--error" : ""].filter(Boolean).join(" ");
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const labelHtml = label ? `<label class="field-label"${id ? ` for="${escapeHtml(id)}"` : ""}>${escapeHtml(label)}</label>` : "";
    const control = iconName
      ? `<div class="input-wrap input-wrap--icon"><span class="input-wrap__icon">${icon(iconName, 14)}</span><input${idAttr} type="${escapeHtml(type)}" class="${cls}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${attrs}></div>`
      : `<input${idAttr} type="${escapeHtml(type)}" class="${cls}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${attrs}>`;
    const msg = error ? `<span class="field-error">${escapeHtml(error)}</span>` : helper ? `<span class="field-helper">${escapeHtml(helper)}</span>` : "";
    return `<div class="field-group">${labelHtml}${control}${msg}</div>`;
  }

  function PasswordInput({ id = "", label = "Password", value = "", placeholder = "Enter password", helper = "", error = "", visible = false, attrs = "" }) {
    const cls = ["input", error ? "input--error" : ""].filter(Boolean).join(" ");
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const labelHtml = label ? `<label class="field-label"${id ? ` for="${escapeHtml(id)}"` : ""}>${escapeHtml(label)}</label>` : "";
    const msg = error ? `<span class="field-error">${escapeHtml(error)}</span>` : helper ? `<span class="field-helper">${escapeHtml(helper)}</span>` : "";
    return `
      <div class="field-group">
        ${labelHtml}
        <div class="input-wrap input-wrap--icon input-wrap--password">
          <span class="input-wrap__icon">${icon("lock", 14)}</span>
          <input${idAttr} type="${visible ? "text" : "password"}" class="${cls}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${attrs}>
          <button type="button" class="password-toggle" data-toggle-pw="${escapeHtml(id)}" aria-label="${visible ? "Hide password" : "Show password"}">
            ${icon(visible ? "eye-off" : "eye", 14)}
          </button>
        </div>
        ${msg}
      </div>
    `;
  }

  function SelectInput({ id = "", label = "", options = [], value = "", helper = "", size = "md", attrs = "" }) {
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const cls = size === "sm" ? "select select--sm" : "select";
    const labelHtml = label ? `<label class="field-label"${id ? ` for="${escapeHtml(id)}"` : ""}>${escapeHtml(label)}</label>` : "";
    const optsHtml = options.map((opt) => {
      const optVal = typeof opt === "object" ? opt.value : opt;
      const optLabel = typeof opt === "object" ? opt.label : opt;
      const selected = String(optVal) === String(value) ? " selected" : "";
      return `<option value="${escapeHtml(optVal)}"${selected}>${escapeHtml(optLabel)}</option>`;
    }).join("");
    const helperHtml = helper ? `<span class="field-helper">${escapeHtml(helper)}</span>` : "";
    return `
      <div class="field-group">
        ${labelHtml}
        <div class="select-wrap">
          <select${idAttr} class="${cls}" ${attrs}>${optsHtml}</select>
          <span class="select-wrap__chevron">${icon("chevron-down", 14)}</span>
        </div>
        ${helperHtml}
      </div>
    `;
  }

  function DatePicker({ id = "", label = "", value = "", min = "", max = "", helper = "", error = "", attrs = "" }) {
    const idAttr = id ? ` id="${escapeHtml(id)}"` : "";
    const minAttr = min ? ` min="${escapeHtml(min)}"` : "";
    const maxAttr = max ? ` max="${escapeHtml(max)}"` : "";
    const cls = ["input", error ? "input--error" : ""].filter(Boolean).join(" ");
    const labelHtml = label ? `<label class="field-label"${id ? ` for="${escapeHtml(id)}"` : ""}>${escapeHtml(label)}</label>` : "";
    const msg = error ? `<span class="field-error">${escapeHtml(error)}</span>` : helper ? `<span class="field-helper">${escapeHtml(helper)}</span>` : "";
    return `
      <div class="field-group">
        ${labelHtml}
        <div class="input-wrap input-wrap--icon">
          <span class="input-wrap__icon">${icon("calendar", 14)}</span>
          <input${idAttr} type="date" class="${cls}" value="${escapeHtml(value)}"${minAttr}${maxAttr} ${attrs}>
        </div>
        ${msg}
      </div>
    `;
  }

  // One local logo source for all brand placements; the compact emblem is
  // derived from the supplied artwork for small UI surfaces.
  function BrandMark({ compact = false } = {}) {
    return `<img class="brand__image" src="assets/${compact ? "sebasetu-icon.png" : "sebasetu-logo.png"}" alt="" aria-hidden="true" width="${compact ? 256 : 1024}" height="${compact ? 256 : 1024}">`;
  }

  function SidebarNav({ groups, activePage, activeProfile, role = "patient" }) {
    const sections = groups.map((group) => `
      <div class="nav-section">
        <p class="nav-section__label">${escapeHtml(group.label)}</p>
        ${group.items.map((item) => `
          <button type="button" class="nav-item ${item.id === activePage ? "is-active" : ""}" ${item.id === activePage ? 'aria-current="page"' : ""} data-page="${escapeHtml(item.id)}">
            <span class="nav-item__icon">${icon(item.icon, 15)}</span>
            <span>${escapeHtml(item.label)}</span>
            ${item.badge ? `<span class="nav-item__badge">${escapeHtml(item.badge)}</span>` : ""}
          </button>
        `).join("")}
      </div>
    `).join("");

    return `
      <a class="brand" href="#${role === "doctor" ? "doctor-portal" : "overview"}" data-page="${role === "doctor" ? "doctor-portal" : "overview"}">
        <span class="brand__mark">${BrandMark()}</span>
        <span class="brand__name">Seba Setu</span>
      </a>
      ${sections}
      <div class="sidebar__footer">
        <div class="sidebar-note">
          <strong>Demo workspace</strong>
          <p>Sample data · Not a live healthcare service.</p>
        </div>
        <button type="button" class="sidebar-profile" data-page="${role === "doctor" ? "doctor-portal" : "records"}">
          <span class="avatar">${escapeHtml(activeProfile.initials)}</span>
          <div>
            <strong>${escapeHtml(activeProfile.name)}</strong>
            <small>${escapeHtml(activeProfile.relation)}</small>
          </div>
        </button>
      </div>
    `;
  }

  function MobileBottomNav({ items, activePage }) {
    return items.map((item) => `
      <button type="button" class="mobile-nav__btn ${item.id === activePage ? "is-active" : ""}" data-page="${escapeHtml(item.id)}">
        ${icon(item.icon, 17)}
        <span>${escapeHtml(item.label)}</span>
      </button>
    `).join("") + `
      <button type="button" class="mobile-nav__btn" id="openMobileDrawer">
        ${icon("menu", 17)}
        <span>More</span>
      </button>
    `;
  }

  // Shared credit is rendered on both authentication and application screens.
  function DeveloperCredit() {
    return `<footer class="developer-credit"><span>Developed by</span> <strong data-no-translate>The Larpiest</strong></footer>`;
  }

  function PageHeader({ eyebrow = "", title, subtitle = "", actionsHtml = "" }) {
    return `
      <header class="page-head">
        <div>
          ${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ""}
          <h1>${escapeHtml(title)}</h1>
          ${subtitle ? `<p class="sub">${escapeHtml(subtitle)}</p>` : ""}
        </div>
        ${actionsHtml ? `<div class="page-head__actions">${actionsHtml}</div>` : ""}
      </header>
    `;
  }

  function ProfileMenu({ activeProfile, profiles, role = "patient", open = false }) {
    const popover = open ? `
      <div class="popover-panel popover-panel--narrow" role="menu" aria-label="Profile menu">
        <div class="popover-panel__head">
          <span class="popover-panel__title">My profile</span>
          ${StatusBadge({ label: role === "doctor" ? "Doctor" : "Patient", tone: "primary" })}
        </div>
        <div class="popover-panel__list">
          <div class="menu-item"><span class="avatar u-width-28px u-height-28px u-font-size-12">${escapeHtml(activeProfile.initials)}</span><span>${escapeHtml(activeProfile.name)}</span></div>
          <div class="menu-divider"></div>
          ${role === "patient" ? `<button type="button" class="menu-item" data-page="design-system">${icon("palette", 14)}<span>Appearance</span></button>` : ""}
          <div class="menu-divider"></div>
          <button type="button" class="menu-item u-color-error" id="logoutMenuBtn">
            ${icon("log-out", 14)}<span>Log out</span>
          </button>
        </div>
      </div>
    ` : "";

    return `
      <div class="menu-anchor">
        <button type="button" class="profile-trigger" id="profileMenuBtn" aria-expanded="${open}" aria-haspopup="menu">
          <span class="avatar">${escapeHtml(activeProfile.initials)}</span>
          <span class="profile-trigger__meta">
            <span class="profile-trigger__name">${escapeHtml(activeProfile.name)}</span>
            <span class="profile-trigger__role">${escapeHtml(activeProfile.relation.split("·")[0].trim())}</span>
          </span>
          ${icon("chevron-down", 13)}
        </button>
        ${popover}
      </div>
    `;
  }

  function NotificationMenu({ items, open = false }) {
    const unreadCount = items.filter((i) => i.unread).length;
    const popover = open ? `
      <div class="popover-panel" role="dialog" aria-label="Notifications">
        <div class="popover-panel__head">
          <span class="popover-panel__title">Notifications (${unreadCount})</span>
          <button type="button" class="btn btn--ghost btn--sm" id="markNotificationsRead">Mark read</button>
        </div>
        <div>
          ${items.length ? items.map((n) => `
            <div class="notification-item ${n.unread ? "is-unread" : ""}">
              <span class="notification-item__dot" style="opacity:${n.unread ? 1 : 0.25}"></span>
              <div>
                <div class="notification-item__title">${escapeHtml(n.title)}</div>
                <div class="notification-item__meta">${escapeHtml(n.meta)}</div>
              </div>
            </div>
          `).join("") : `<div class="u-padding-14px">${EmptyState({ iconName: "bell", title: "All caught up" })}</div>`}
        </div>
      </div>
    ` : "";

    return `
      <div class="menu-anchor">
        ${IconButton({ id: "notifMenuBtn", iconName: "bell", label: "Notifications", badge: unreadCount })}
        ${popover}
      </div>
    `;
  }

  const Modal = {
    open({ title, subtitle = "", bodyHtml, footerHtml = "", size = "md" }) {
      const root = document.getElementById("modal-root");
      if (!root) return;
      const cls = size === "lg" ? "modal modal--lg" : "modal";
      root.innerHTML = `
        <div class="modal-back" id="modalBackdrop" role="dialog" aria-modal="true">
          <div class="${cls}">
            <div class="row u-margin-bottom-14px">
              <div>
                <h2>${escapeHtml(title)}</h2>
                ${subtitle ? `<p class="sub">${escapeHtml(subtitle)}</p>` : ""}
              </div>
              ${IconButton({ id: "closeModalBtn", iconName: "x", label: "Close" })}
            </div>
            <div>${bodyHtml}</div>
            ${footerHtml ? `<div class="u-display-flex u-justify-content-flex-end u-gap-8px u-margin-top-18px u-padding-top-14px u-border-top-border-hairline">${footerHtml}</div>` : ""}
          </div>
        </div>
      `;
      document.getElementById("closeModalBtn").onclick = () => Modal.close();
      document.getElementById("modalBackdrop").onclick = (e) => {
        if (e.target.id === "modalBackdrop") Modal.close();
      };
    },
    close() {
      const root = document.getElementById("modal-root");
      if (root) root.innerHTML = "";
    }
  };

  const ConfirmDialog = {
    open({ title, message, confirmLabel = "Confirm", cancelLabel = "Cancel", tone = "warning", onConfirm }) {
      Modal.open({
        title,
        bodyHtml: `<p class="sub u-font-size-14">${escapeHtml(message)}</p>`,
        footerHtml: `
          ${Button({ id: "confirmCancelBtn", label: cancelLabel, variant: "secondary", size: "sm" })}
          ${Button({ id: "confirmOkBtn", label: confirmLabel, variant: tone === "error" ? "danger" : "primary", size: "sm" })}
        `
      });
      document.getElementById("confirmCancelBtn").onclick = () => Modal.close();
      document.getElementById("confirmOkBtn").onclick = () => {
        Modal.close();
        if (typeof onConfirm === "function") onConfirm();
      };
    }
  };

  function Tabs({ id = "", items = [], activeId = "", variant = "underline" }) {
    const cls = variant === "segmented" ? "tabs-segmented" : "tabs-underline";
    const btnCls = variant === "segmented" ? "tabs-segmented__btn" : "tabs-underline__btn";
    return `
      <div class="${cls}" ${id ? `id="${escapeHtml(id)}"` : ""} role="tablist">
        ${items.map((tab) => `
          <button type="button" role="tab" aria-selected="${tab.id === activeId}" class="${btnCls} ${tab.id === activeId ? "is-active" : ""}" data-tab-group="${escapeHtml(id)}" data-tab="${escapeHtml(tab.id)}">
            ${tab.icon ? icon(tab.icon, 14) : ""}
            <span>${escapeHtml(tab.label)}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function DoctorCard(doctor, index, { isCompared = false } = {}) {
    return `
      <article class="card">
        <div class="row">
          <div class="doctor">
            <span class="avatar avatar--lg">${escapeHtml(doctor.initials)}</span>
            <div>
              <button type="button" class="inline-link-btn u-text-decoration-none u-color-text u-font-size-14" data-view-doctor="${index}">
                <strong>${escapeHtml(doctor.name)}</strong>
              </button>
              <span class="doctor-detail">${escapeHtml(doctor.spec)} · ${escapeHtml(doctor.experience)} · ${escapeHtml(doctor.availability || "Today")}</span>
            </div>
          </div>
          ${StatusBadge({ label: `★ ${doctor.rating}`, tone: "success" })}
        </div>
        <p class="doctor-detail u-margin-10px-0-4px">${escapeHtml(doctor.degrees || "")}</p>
        <p class="doctor-detail u-margin-bottom-14px">
          <button type="button" class="inline-link-btn u-font-weight-weight-semibold" data-open-hospital-id="${escapeHtml(doctor.hospitalId || "")}">${escapeHtml(doctor.hospital)}</button>
          · ${escapeHtml(doctor.area)} · ${escapeHtml(doctor.mode.join(" / "))}
        </p>
        <div class="row u-flex-wrap-wrap">
          <div>
            <strong class="mono">${escapeHtml(doctor.feeText)}</strong>
            <span class="doctor-detail">Next slot: ${escapeHtml(doctor.nextSlot)}</span>
          </div>
          <div class="u-display-flex u-gap-6px u-align-items-center u-flex-wrap-wrap">
            ${Button({ label: "Profile", variant: "ghost", size: "sm", attrs: `data-view-doctor="${index}"` })}
            ${Button({
              label: isCompared ? "Added" : "Compare",
              variant: isCompared ? "soft" : "secondary",
              size: "sm",
              attrs: `data-compare-doc="${index}"`
            })}
            ${Button({ label: "Book", variant: "primary", size: "sm", attrs: `data-book="${index}"` })}
          </div>
        </div>
      </article>
    `;
  }

  function HospitalCard(hospital, index, { isCompared = false } = {}) {
    const bedPct = hospital.bedsTotal ? Math.round((hospital.beds / hospital.bedsTotal) * 100) : 0;
    return `
      <article class="card">
        <div class="row">
          <div>
            <strong class="doctor-name">${escapeHtml(hospital.name)}</strong>
            <span class="doctor-detail">${escapeHtml(hospital.area)}, Dhaka · ${escapeHtml((hospital.specialisations || []).slice(0, 3).join(", "))}</span>
          </div>
          ${StatusBadge({ label: "Listed", tone: "success" })}
        </div>
        <div class="capacity-bar" aria-label="General bed availability ratio"><div class="capacity-bar__fill" style="width:${bedPct}%"></div></div>
        <div class="hospital-metrics">
          <div class="hospital-metric">
            <div class="hospital-metric__num mono">${escapeHtml(hospital.beds)}<span class="u-font-size-13 u-color-text-muted">/${escapeHtml(hospital.bedsTotal || hospital.beds)}</span></div>
            <div class="hospital-metric__label">General beds</div>
          </div>
          <div class="hospital-metric">
            <div class="hospital-metric__num mono">${escapeHtml(hospital.icu)}<span class="u-font-size-13 u-color-text-muted">/${escapeHtml(hospital.icuTotal || hospital.icu)}</span></div>
            <div class="hospital-metric__label">ICU</div>
          </div>
          <div class="hospital-metric">
            <div class="hospital-metric__num mono">${escapeHtml(hospital.ccu)}<span class="u-font-size-13 u-color-text-muted">/${escapeHtml(hospital.ccuTotal || hospital.ccu)}</span></div>
            <div class="hospital-metric__label">CCU</div>
          </div>
        </div>
        <div class="row u-flex-wrap-wrap">
          <span class="doctor-detail">HDU ${escapeHtml(hospital.hdu)}/${escapeHtml(hospital.hduTotal || hospital.hdu)} · NICU ${escapeHtml(hospital.nicu)}/${escapeHtml(hospital.nicuTotal || hospital.nicu)}</span>
          <div class="u-display-flex u-gap-6px u-align-items-center">
            ${Button({ label: isCompared ? "Added" : "Compare", variant: isCompared ? "soft" : "secondary", size: "sm", attrs: `data-compare-hosp="${index}"` })}
            ${Button({ label: "Details", variant: "ghost", size: "sm", trailingIcon: "arrow-right", attrs: `data-hospital="${index}"` })}
          </div>
        </div>
      </article>
    `;
  }

  function MedicineCard(medicine, { mode = "schedule", index = 0, isCompared = false } = {}) {
    const taken = Boolean(medicine.taken);
    if (mode === "catalog") {
      return `
        <div class="card u-padding-14px-16px">
          <div class="row u-align-items-flex-start u-flex-wrap-wrap">
            <div>
              <strong class="doctor-name">${escapeHtml(medicine.name)}</strong>
              <span class="doctor-detail">${escapeHtml(medicine.generic)} · ${escapeHtml(medicine.strength || "")} ${escapeHtml(medicine.form || "")} · ${escapeHtml(medicine.manufacturer || "")}</span>
              <span class="doctor-detail">Pharmacies: ${escapeHtml((medicine.pharmacies || []).slice(0, 2).join(", ") || "Listed pharmacies")}</span>
              ${medicine.similarGenerics?.length ? `<span class="doctor-detail">Similar generics (info only): ${escapeHtml(medicine.similarGenerics.join(", "))}</span>` : ""}
            </div>
            <div class="u-display-flex u-flex-direction-column u-align-items-flex-end u-gap-6px">
              <strong class="mono u-font-size-14">${escapeHtml(medicine.price)}</strong>
              ${StatusBadge({ label: medicine.stock, tone: medicine.stock === "Limited" ? "warning" : "success" })}
            </div>
          </div>
          <div class="row u-margin-top-10px u-padding-top-10px u-border-top-border-hairline u-flex-wrap-wrap">
            <button type="button" class="inline-link-btn u-font-size-13" data-find-med-pharmacy="${escapeHtml(medicine.name)}">Check pharmacy availability →</button>
            <div class="u-display-flex u-gap-6px">
              ${Button({ label: isCompared ? "Added" : "Compare", variant: isCompared ? "soft" : "secondary", size: "sm", attrs: `data-compare-med="${index}"` })}
              ${Button({ label: "Track", variant: "primary", size: "sm", attrs: `data-track-catalog="${index}"` })}
            </div>
          </div>
        </div>
      `;
    }

    const qty = Number(medicine.availableQty ?? 10);
    const perDay = Math.max(1, Number(medicine.dosesPerDay || 1));
    const rem = Math.max(0, qty - (taken ? 1 : 0));
    const daysLeft = Math.ceil(rem / perDay);
    const runOut = new Date(Date.now() + daysLeft * 86400000).toISOString().slice(0, 10);

    return `
      <div class="card u-padding-14px-16px">
        <div class="row u-flex-wrap-wrap">
          <div class="doctor">
            <span class="action-icon">${icon("pill", 16)}</span>
            <div>
              <strong class="doctor-name">${escapeHtml(medicine.name)}</strong>
              <span class="doctor-detail">${escapeHtml(medicine.dose)} · ${escapeHtml(medicine.frequency || "Once daily")} · ${escapeHtml(medicine.timing)} (${escapeHtml(medicine.instruction || "As prescribed")})</span>
              <span class="doctor-detail mono">Est. remaining: ${rem} units · Run-out: ${runOut} (${daysLeft}d)</span>
            </div>
          </div>
          <div class="u-display-flex u-align-items-center u-gap-8px u-flex-wrap-wrap">
            ${daysLeft <= 3 ? StatusBadge({ label: "Low stock", tone: "error" }) : ""}
            ${StatusBadge({ label: taken ? "Taken" : "Due", tone: taken ? "success" : "warning" })}
            ${Button({
              label: taken ? "Undo" : "Mark taken",
              variant: taken ? "secondary" : "soft",
              size: "sm",
              attrs: `data-toggle-med="${index}"`
            })}
          </div>
        </div>
      </div>
    `;
  }

  function StatusBadge({ label, tone = "success", iconName = "" }) {
    const ic = iconName ? icon(iconName, 11) : "";
    const cls = tone === "success" ? "pill" : `pill pill--${escapeHtml(tone)}`;
    return `<span class="${cls}">${ic}<span>${escapeHtml(label)}</span></span>`;
  }

  function StatCard({ label, value, desc, iconName }) {
    return `
      <div class="card stat-card">
        <div class="stat-top">
          <span class="stat-label">${escapeHtml(label)}</span>
          <span class="stat-icon">${icon(iconName, 19)}</span>
        </div>
        <div class="stat-num">${escapeHtml(value)}</div>
        <div class="stat-label">${escapeHtml(desc)}</div>
      </div>
    `;
  }

  function DataTable({ columns = [], rows = [], emptyTitle = "No records" }) {
    if (!rows.length) return EmptyState({ iconName: "file-text", title: emptyTitle });
    return `
      <div class="card u-padding-0 u-overflow-hidden">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>${columns.map((c) => `<th>${escapeHtml(c.label)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${rows.map((r) => `
                <tr>${columns.map((c) => `<td${c.mono ? ' class="mono"' : ""}>${typeof c.render === "function" ? c.render(r) : escapeHtml(r[c.key])}</td>`).join("")}</tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function UploadDropzone({ id, title = "Choose a file", hint = "PDF, JPG or PNG", sampleLabel = "", sampleAttr = "" }) {
    return `
      <div class="upload-zone">
        <span class="action-icon">${icon("upload", 18)}</span>
        <strong class="u-font-size-14">${escapeHtml(title)}</strong>
        <span class="doctor-detail">${escapeHtml(hint)}</span>
        <input type="file" id="${escapeHtml(id)}" class="upload-zone__input" accept=".pdf,.jpg,.jpeg,.png">
        <div class="u-display-flex u-gap-8px u-flex-wrap-wrap u-justify-content-center u-margin-top-6px">
          <label for="${escapeHtml(id)}" class="btn btn--soft btn--sm">${icon("plus", 13)}<span>Choose file</span></label>
          ${sampleLabel ? Button({ label: sampleLabel, variant: "secondary", size: "sm", attrs: sampleAttr }) : ""}
        </div>
      </div>
    `;
  }

  function EmptyState({ iconName = "info", title, description = "", actionHtml = "" }) {
    return `
      <div class="empty">
        <span class="action-icon">${icon(iconName, 18)}</span>
        <strong class="u-color-text">${escapeHtml(title)}</strong>
        ${description ? `<span>${escapeHtml(description)}</span>` : ""}
        ${actionHtml ? `<div class="u-margin-top-6px">${actionHtml}</div>` : ""}
      </div>
    `;
  }

  function InfoPanel({ title, body, iconName = "info" }) {
    return `
      <div class="info-panel">
        <span class="info-panel__icon">${icon(iconName, 16)}</span>
        <div>
          <div class="info-panel__title">${escapeHtml(title)}</div>
          <p class="info-panel__body">${escapeHtml(body)}</p>
        </div>
      </div>
    `;
  }

  function Timeline(steps = []) {
    return `
      <div class="timeline">
        ${steps.map((s, i) => `
          <div class="timeline-item">
            <div class="timeline-rail">
              <div class="timeline-mark ${s.status === "done" ? "is-done" : s.status === "current" ? "is-current" : ""}">
                ${s.status === "done" ? icon("check", 12) : escapeHtml(s.step)}
              </div>
              ${i < steps.length - 1 ? '<div class="timeline-line"></div>' : ""}
            </div>
            <div class="timeline-copy">
              <strong class="doctor-name">${escapeHtml(s.title)}</strong>
              <span class="doctor-detail">${escapeHtml(s.desc)}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  const Toast = {
    show(message, iconName = "check-circle-2") {
      const root = document.getElementById("toast-root");
      if (!root) return;
      const el = document.createElement("div");
      el.className = "toast";
      el.innerHTML = `${icon(iconName, 14)}<span>${escapeHtml(message)}</span>`;
      root.appendChild(el);
      setTimeout(() => el.remove(), 2600);
    }
  };

  global.SebaUI = {
    DeveloperCredit,
    BrandMark,
    escapeHtml,
    Button,
    IconButton,
    SearchBar,
    TextInput,
    PasswordInput,
    SelectInput,
    DatePicker,
    SidebarNav,
    MobileBottomNav,
    PageHeader,
    ProfileMenu,
    NotificationMenu,
    Modal,
    ConfirmDialog,
    Tabs,
    DoctorCard,
    HospitalCard,
    MedicineCard,
    StatusBadge,
    StatCard,
    DataTable,
    UploadDropzone,
    EmptyState,
    InfoPanel,
    Timeline,
    Toast
  };
})(window);
