function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (!(toggle instanceof HTMLButtonElement)) return;
  if (!(nav instanceof HTMLElement)) return;

  const setOpen = (isOpen) => {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  setOpen(false);

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  nav.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.closest(".nav-dropdown-toggle")) return;
    const link = t.closest("a");
    if (link) setOpen(false);
  });
}

function initNavDropdown() {
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  if (!dropdowns.length) return;

  const isTouchNav = () =>
    window.matchMedia("(hover: none), (pointer: coarse)").matches;

  dropdowns.forEach((dropdown) => {
    if (!(dropdown instanceof HTMLDetailsElement)) return;
    const summary = dropdown.querySelector("summary");
    if (!(summary instanceof HTMLElement)) return;

    // Sur tactile, le 1er tap active souvent :hover sans ouvrir <details>.
    // On force l’ouverture/fermeture au premier appui.
    summary.addEventListener("click", (e) => {
      if (!isTouchNav()) return;
      e.preventDefault();
      const willOpen = !dropdown.open;
      dropdowns.forEach((other) => {
        if (other instanceof HTMLDetailsElement && other !== dropdown) {
          other.open = false;
        }
      });
      dropdown.open = willOpen;
    });
  });

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t instanceof HTMLElement && t.closest(".nav-dropdown")) return;
    dropdowns.forEach((dropdown) => {
      if (dropdown instanceof HTMLDetailsElement) dropdown.open = false;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    dropdowns.forEach((dropdown) => {
      if (dropdown instanceof HTMLDetailsElement) dropdown.open = false;
    });
  });
}

function initFooterYear() {
  const year = document.getElementById("year");
  if (!year) return;
  year.textContent = String(new Date().getFullYear());
}

function initFooterSocialLinks() {
  const footer = document.querySelector(".site-footer .footer-inner");
  if (!footer) return;

  const nav = document.createElement("nav");
  nav.className = "footer-social";
  nav.setAttribute("aria-label", "Réseaux sociaux");
  nav.innerHTML = `
    <a href="https://www.facebook.com/profile.php?id=61594043147163"
       target="_blank" rel="noopener noreferrer" aria-label="Institut Delta sur Facebook (nouvel onglet)">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M14 23V13h3.4l.6-4h-4V6.5C14 5.3 14.5 5 15.9 5H18V1.3A25 25 0 0 0 14.6 1C11.3 1 9 3 9 6.5V9H6v4h3v10Z"/>
      </svg>
    </a>
    <a href="https://www.instagram.com/institut.delta?knvt=N3ZubjE5bW8zdTQ="
       target="_blank" rel="noopener noreferrer" aria-label="Institut Delta sur Instagram (nouvel onglet)">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="2" y="2" width="20" height="20" rx="6"/>
        <circle cx="12" cy="12" r="4.6"/>
        <circle cx="18" cy="6" r="1.3" fill="currentColor" stroke="none"/>
      </svg>
    </a>
    <a href="https://www.linkedin.com/in/thibault-weber-5564a429a/?lipi=urn%3Ali%3Apage%3Ap_mwlite_feed%3BSE7bYWquSCOtvM8NI%2FwTmQ%3D%3D"
       target="_blank" rel="noopener noreferrer" aria-label="Thibault Weber sur LinkedIn (nouvel onglet)">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <circle cx="4.5" cy="4.5" r="2.4"/>
        <path d="M2.4 8.5h4.2V22H2.4zM9.3 8.5h4v1.85a4.5 4.5 0 0 1 4.1-2.2c4.2 0 4.9 2.7 4.9 6.3V22h-4.2v-6.7c0-1.6 0-3.7-2.25-3.7s-2.35 1.8-2.35 3.6V22H9.3z"/>
      </svg>
    </a>`;
  footer.append(nav);
}

function initBillingToggle() {
  const group = document.querySelector(".billing-toggle");
  if (!(group instanceof HTMLElement)) return;

  const buttons = [...group.querySelectorAll("[data-billing]")].filter(
    (el) => el instanceof HTMLButtonElement
  );
  const cards = document.querySelectorAll("[data-price-monthly]");
  if (!buttons.length || !cards.length) return;

  const formatEuro = (value) =>
    `${value.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} €`;

  const setBilling = (mode) => {
    const yearly = mode === "yearly";

    buttons.forEach((btn) => {
      const active = btn.getAttribute("data-billing") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
      btn.tabIndex = active ? 0 : -1;
    });

    cards.forEach((card) => {
      if (!(card instanceof HTMLElement)) return;
      const monthly = Number(card.getAttribute("data-price-monthly"));
      if (!Number.isFinite(monthly)) return;

      const amount = card.querySelector("[data-price-amount]");
      const period = card.querySelector("[data-price-period]");
      const note = card.querySelector("[data-price-note]");
      if (!(amount instanceof HTMLElement)) return;
      if (!(period instanceof HTMLElement)) return;
      if (!(note instanceof HTMLElement)) return;

      if (yearly) {
        const yearlyPrice = monthly * 10;
        const equiv = (yearlyPrice / 12).toLocaleString("fr-FR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
        amount.textContent = formatEuro(yearlyPrice);
        period.textContent = " / an";
        note.textContent = `soit ${equiv} € / mois · paiement en une fois`;
      } else {
        amount.textContent = formatEuro(monthly);
        period.textContent = " / mois";
        note.textContent = "Sans engagement";
      }
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-billing");
      if (mode === "monthly" || mode === "yearly") setBilling(mode);
    });
  });

  group.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const current = buttons.findIndex((btn) => btn.getAttribute("aria-checked") === "true");
    const delta = e.key === "ArrowRight" ? 1 : -1;
    const next = buttons[(current + delta + buttons.length) % buttons.length];
    const mode = next.getAttribute("data-billing");
    if (mode === "monthly" || mode === "yearly") {
      setBilling(mode);
      next.focus();
    }
  });

  setBilling("monthly");
}

function initCookieChoices() {
  const key = "delta.consent.v1";
  const lifetime = 180 * 86400000;
  const id = window.DELTA_ANALYTICS?.ga4MeasurementId;
  const footer = document.querySelector(".footer-legal");
  const privacy = footer.querySelector('a[href$="politique-confidentialite.html"]');
  const manage = document.createElement("button");
  manage.type = "button";
  manage.className = "cookie-manage";
  manage.textContent = "Gérer mes cookies";
  footer.append(manage);

  const panel = document.createElement("section");
  panel.className = "cookie-panel";
  panel.hidden = true;
  panel.setAttribute("aria-labelledby", "cookie-title");
  panel.innerHTML = `
    <h2 id="cookie-title">Vos choix de cookies</h2>
    <p>Avec votre accord, Google Analytics mesure les visites et les demandes de contact,
    et YouTube affiche les vidéos. Ces services peuvent déposer des cookies.
    Vous pouvez modifier vos choix en bas de page. <a href="${privacy.href}#cookies">En savoir plus</a></p>
    <div id="cookie-options" hidden>
      <label><input type="checkbox" name="analytics"> Mesure d’audience · Google Analytics</label>
      <label><input type="checkbox" name="videos"> Vidéos · YouTube</label>
    </div>
    <div class="cookie-actions">
      <button type="button" aria-controls="cookie-options" aria-expanded="false">Personnaliser</button>
      <button type="button">Tout refuser</button>
      <button type="button">Tout accepter</button>
    </div>`;
  document.body.append(panel);
  const [custom, refuse, accept] = panel.querySelectorAll("button");
  const [analytics, videos] = panel.querySelectorAll("input");
  const options = panel.querySelector("#cookie-options");
  const frames = document.querySelectorAll("iframe[data-video]");
  let choice;
  let opener;
  let expiry;

  function checkExpiry() {
    if (!choice) return;
    const remaining = choice.until - Date.now();
    if (remaining <= 0) restore();
    else expiry = setTimeout(checkExpiry, Math.min(2147483647, remaining));
  }

  function show(trigger) {
    opener = trigger;
    analytics.checked = !!choice?.analytics;
    videos.checked = !!choice?.videos;
    options.hidden = !trigger;
    custom.setAttribute("aria-expanded", String(!options.hidden));
    custom.textContent = trigger ? "Enregistrer mes choix" : "Personnaliser";
    panel.hidden = false;
    if (trigger) analytics.focus({ preventScroll: true });
  }

  function apply(next) {
    choice = next;
    clearTimeout(expiry);
    checkExpiry();
    panel.hidden = true;
    if (id) {
      window["ga-disable-" + id] = !next?.analytics;
      if (next?.analytics) {
        if (window.gtag) window.gtag("consent", "update", { analytics_storage: "granted" });
        else initAnalytics();
      }
      else {
        if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
        for (const name of ["_ga", "_ga_" + id.slice(2)]) {
          for (const scope of ["", "; Domain=institutdelta.fr"]) {
            try { document.cookie = name + "=; Max-Age=0; Path=/" + scope; } catch {}
          }
        }
      }
    }
    for (const frame of frames) {
      const placeholder = frame.nextElementSibling;
      placeholder.hidden = !!next?.videos;
      frame.hidden = !next?.videos;
      if (!next?.videos) frame.removeAttribute("src");
      else if (!frame.hasAttribute("src")) frame.src = frame.dataset.video;
    }
    if (!next) show(null);
  }

  function restore() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
    apply(saved?.until > Date.now() && saved.until <= Date.now() + lifetime &&
      typeof saved.analytics === "boolean" && typeof saved.videos === "boolean" ? saved : null);
  }

  function save(stats, media) {
    const next = { analytics: stats, videos: media, until: Date.now() + lifetime };
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Choix limité à cette page. */ }
    apply(next);
    if (opener && !opener.hidden) opener.focus({ preventScroll: true });
  }
  manage.onclick = () => show(manage);
  for (const frame of frames) {
    const button = document.createElement("button");
    button.className = "video-consent";
    button.type = "button";
    button.textContent = frame.title;
    const action = document.createElement("span");
    action.textContent = "Gérer les cookies YouTube";
    button.append(action);
    button.onclick = () => show(button);
    frame.after(button);
  }
  custom.onclick = () => options.hidden ? show(custom) : save(analytics.checked, videos.checked);
  refuse.onclick = () => save(false, false);
  accept.onclick = () => save(true, true);
  panel.onkeydown = (event) => {
    if (event.key === "Escape") {
      panel.hidden = true;
      opener?.focus({ preventScroll: true });
    }
  };
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener("pageshow", (event) => { if (event.persisted) restore(); });
  restore();
}

function initAnalytics() {
  if (!["www.institutdelta.fr", "institutdelta.fr"].includes(location.hostname)) return;
  const cfg = window.DELTA_ANALYTICS;
  if (!cfg?.consentRequired || window.gtag) return;

  const measurementId = cfg.ga4MeasurementId;
  if (!measurementId || measurementId === "G-XXXXXXXXXX") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  window.gtag("config", measurementId, {
    allow_google_signals: false, allow_ad_personalization_signals: false,
    cookie_expires: 180 * 86400, cookie_update: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

function trackLeadConversion() {
  if (typeof window.gtag !== "function" || window["ga-disable-" + window.DELTA_ANALYTICS.ga4MeasurementId]) return;
  window.gtag("event", "generate_lead", { method: "contact_form" });
}

function initFaqAccordion() {
  const root = document.querySelector("[data-accordion]");
  if (!root) return;

  root.addEventListener("toggle", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLDetailsElement)) return;
    if (!target.open) return;

    const items = root.querySelectorAll("details");
    items.forEach((d) => {
      if (d !== target) d.open = false;
    });
  });
}

/** @type {Promise<void> | null} */
let recaptchaReadyPromise = null;

/**
 * reCAPTCHA v2 checkbox est chargé via `contact.html` (api.js).
 * @returns {Promise<void>}
 */
function ensureRecaptchaV2() {
  if (window.grecaptcha && typeof window.grecaptcha.getResponse === "function") {
    return Promise.resolve();
  }
  if (!recaptchaReadyPromise) {
    recaptchaReadyPromise = new Promise((resolve, reject) => {
      const startedAt = Date.now();
      const tick = () => {
        if (window.grecaptcha && typeof window.grecaptcha.getResponse === "function") {
          resolve();
          return;
        }
        if (Date.now() - startedAt > 8000) {
          reject(new Error("reCAPTCHA n’est pas prêt. Vérifiez le chargement de l’API reCAPTCHA v2."));
          return;
        }
        window.setTimeout(tick, 50);
      };
      tick();
    });
  }
  return recaptchaReadyPromise;
}

/** @type {boolean} */
let emailJsInitialized = false;

/**
 * @param {string} publicKey
 */
function ensureEmailJs(publicKey) {
  if (typeof emailjs === "undefined") {
    throw new Error("EmailJS n’est pas chargé. Vérifiez l’inclusion du script sur la page contact.");
  }
  if (!emailJsInitialized) {
    emailjs.init(publicKey);
    emailJsInitialized = true;
  }
}

/**
 * @param {unknown} cfg
 * @returns {cfg is { enabled: boolean; publicKey: string; serviceId: string; templateId: string; recaptchaSiteKey: string; toEmail?: string }}
 */
function isEmailJsConfigReady(cfg) {
  if (!cfg || typeof cfg !== "object") return false;
  const c = /** @type {Record<string, unknown>} */ (cfg);
  if (c.enabled !== true) return false;
  const keys = ["publicKey", "serviceId", "templateId", "recaptchaSiteKey"];
  for (const k of keys) {
    const v = c[k];
    if (typeof v !== "string" || !v.trim()) return false;
    if (v.includes("REMPLACER")) return false;
  }
  return true;
}

/**
 * @param {unknown} cfg
 */
function isEmailJsEnabledWithoutRecaptcha(cfg) {
  if (!cfg || typeof cfg !== "object") return false;
  const c = /** @type {Record<string, unknown>} */ (cfg);
  if (c.enabled !== true) return false;
  const keys = ["publicKey", "serviceId", "templateId"];
  for (const k of keys) {
    const v = c[k];
    if (typeof v !== "string" || !v.trim()) return false;
    if (v.includes("REMPLACER")) return false;
  }
  const rk = c.recaptchaSiteKey;
  if (typeof rk !== "string" || !rk.trim() || rk.includes("REMPLACER")) return true;
  return false;
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const recaptchaWidget = document.getElementById("recaptchaWidget");
  /** @type {number | null} */
  let recaptchaWidgetId = null;
  if (!(form instanceof HTMLFormElement)) return;
  if (!(status instanceof HTMLElement)) return;

  const get = (id) => document.getElementById(id);
  const nom = get("nom");
  const email = get("email");
  const parcours = get("parcours");
  const message = get("message");

  const cfgAtInit = window.DELTA_EMAILJS;
  if (recaptchaWidget instanceof HTMLElement && isEmailJsConfigReady(cfgAtInit)) {
    const activate = document.createElement("button");
    activate.type = "button";
    activate.className = "btn btn-ghost";
    activate.textContent = "Activer la vérification anti-spam Google reCAPTCHA";
    recaptchaWidget.before(activate);
    activate.onclick = () => {
      activate.disabled = true;
      activate.textContent = "Chargement de la vérification…";
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
      document.head.appendChild(script);
      ensureRecaptchaV2()
      .then(() => {
        if (!window.grecaptcha || typeof window.grecaptcha.render !== "function") return;
        if (recaptchaWidgetId !== null) return;
        recaptchaWidgetId = window.grecaptcha.render(recaptchaWidget, {
          sitekey: cfgAtInit.recaptchaSiteKey,
        });
        activate.remove();
      })
      .catch(() => {
        recaptchaReadyPromise = null;
        script.remove();
        activate.disabled = false;
        activate.textContent = "Réessayer de charger Google reCAPTCHA";
      });
    };
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultSubmitLabel =
    submitBtn instanceof HTMLButtonElement ? submitBtn.textContent || "Envoyer" : "Envoyer";

  const setSubmitting = (isSubmitting) => {
    if (!(submitBtn instanceof HTMLButtonElement)) return;
    submitBtn.disabled = isSubmitting;
    submitBtn.textContent = isSubmitting ? "Envoi en cours…" : defaultSubmitLabel;
  };

  const setStatus = (kind, text) => {
    status.classList.remove("is-error", "is-success");
    if (kind) status.classList.add(kind === "error" ? "is-error" : "is-success");
    status.textContent = text || "";
  };

  const isEmailValid = (value) => {
    const v = String(value || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  };

  const setInvalid = (el, isInvalid) => {
    if (!(el instanceof HTMLElement)) return;
    el.setAttribute("aria-invalid", String(isInvalid));
  };

  const PARCOURS_LABELS = {
    maths: "Parcours Terminale – Spécialité Mathématiques",
    physique: "Parcours Terminale – Spécialité Physique-Chimie",
    bac: "Parcours Terminale – Réussite Bac",
    concours: "Parcours Ingénieur – Préparation Concours",
  };

  const prefillFromQuery = () => {
    const params = new URLSearchParams(location.search);
    const p = params.get("parcours");
    if (!p) return;
    if (parcours instanceof HTMLSelectElement && Object.hasOwn(PARCOURS_LABELS, p)) {
      parcours.value = p;
    }
  };

  prefillFromQuery();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    setStatus(null, "");

    const nomV = nom instanceof HTMLInputElement ? nom.value.trim() : "";
    const emailV = email instanceof HTMLInputElement ? email.value.trim() : "";
    const parcoursV = parcours instanceof HTMLSelectElement ? parcours.value : "";
    const messageV = message instanceof HTMLTextAreaElement ? message.value.trim() : "";

    const ok = Boolean(nomV) && Boolean(messageV) && Boolean(emailV && isEmailValid(emailV));

    setInvalid(nom, !nomV);
    setInvalid(email, !(emailV && isEmailValid(emailV)));
    setInvalid(message, !messageV);

    if (!ok) {
      setStatus("error", "Merci de compléter les champs requis (email valide).");
      return;
    }

    const cfg = window.DELTA_EMAILJS;

    const parcoursLabel = PARCOURS_LABELS[parcoursV] || "";

    const subject = parcoursV
      ? `Institut Delta — Demande d'information (${parcoursV})`
      : "Institut Delta — Demande d'information";

    const sendWithMailto = () => {
      const body = [
        `Nom : ${nomV}`,
        `Email : ${emailV}`,
        parcoursV ? `Parcours : ${parcoursV}` : null,
        "",
        "Message :",
        messageV,
      ]
        .filter(Boolean)
        .join("\n");

      const mailto = `mailto:contact@institutdelta.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatus("success", "Votre messagerie s’ouvre pour envoyer votre message.");
    };

    if (isEmailJsEnabledWithoutRecaptcha(cfg)) {
      setStatus(
        "error",
        "EmailJS est activé, mais reCAPTCHA n’est pas configuré : renseignez recaptchaSiteKey dans js/emailjs-config.js."
      );
      return;
    }

    if (!isEmailJsConfigReady(cfg)) {
      sendWithMailto();
      return;
    }

    if (recaptchaWidgetId === null) {
      setStatus("error", "Activez la vérification Google reCAPTCHA ci-dessus avant l’envoi.");
      return;
    }
    setSubmitting(true);

    const sendAt = new Date().toLocaleString("fr-FR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    Promise.resolve()
      .then(() => ensureRecaptchaV2())
      .then(() => {
        if (!window.grecaptcha) throw new Error("reCAPTCHA indisponible.");
        const token =
          recaptchaWidgetId !== null ? window.grecaptcha.getResponse(recaptchaWidgetId) : window.grecaptcha.getResponse();
        if (!token) throw new Error("Merci de valider le reCAPTCHA.");
        return token;
      })
      .then((token) => {
        ensureEmailJs(cfg.publicKey);
        const toEmail =
          typeof cfg.toEmail === "string" && cfg.toEmail.trim() ? cfg.toEmail.trim() : "contact@institutdelta.fr";

        /** @type {Record<string, string>} */
        const templateParams = {
          from_name: nomV,
          from_email: emailV,
          subject,
          message: messageV,
          parcours: parcoursV || "",
          parcours_label: parcoursLabel,
          send_at: sendAt,
          "g-recaptcha-response": token,
          to_email: toEmail,
        };

        return emailjs.send(cfg.serviceId, cfg.templateId, templateParams);
      })
      .then(() => {
        setStatus("success", "Message envoyé. Nous vous répondrons dès que possible.");
        trackLeadConversion();
        form.reset();
        setInvalid(nom, false);
        setInvalid(email, false);
        setInvalid(message, false);
        if (window.grecaptcha && typeof window.grecaptcha.reset === "function") {
          if (recaptchaWidgetId !== null) window.grecaptcha.reset(recaptchaWidgetId);
          else window.grecaptcha.reset();
        }
      })
      .catch((err) => {
        const msg =
          err && typeof err === "object" && "text" in err && typeof err.text === "string"
            ? err.text
            : err instanceof Error
              ? err.message
              : "Une erreur est survenue lors de l’envoi.";
        setStatus("error", msg);
        if (window.grecaptcha && typeof window.grecaptcha.reset === "function") {
          if (recaptchaWidgetId !== null) window.grecaptcha.reset(recaptchaWidgetId);
          else window.grecaptcha.reset();
        }
      })
      .finally(() => {
        setSubmitting(false);
      });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCookieChoices();
  initMobileNav();
  initNavDropdown();
  initFooterYear();
  initFooterSocialLinks();
  initBillingToggle();
  initFaqAccordion();
  initContactForm();
});
