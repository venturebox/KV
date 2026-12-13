import { mountHome } from "/kv/home.js";

const app = document.getElementById("kv-app");
if (app) mountHome(app);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { scope: "/pwa" }).catch(() => {
      // Service Worker registration optional on non-HTTPS origins
    });
  });
}

/* ---------- PWA Install Pop-up ---------- */

const INSTALL_DISMISS_KEY = "kv_pwa_install_dismissed_v1";
const SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>';
const PLUS_SQUARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';

let deferredInstallPrompt = null;
let installModalOpen = false;
let installShowingGuide = false;

function isInstalledStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.navigator.standalone === true
  );
}

function isIosBrowser() {
  const ua = navigator.userAgent || "";
  return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function wasInstallDismissed() {
  try {
    return localStorage.getItem(INSTALL_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function markInstallDismissed() {
  try {
    localStorage.setItem(INSTALL_DISMISS_KEY, "1");
  } catch { /* ignore */ }
}

function closeInstallPopup(persistDismiss = true) {
  const backdrop = document.getElementById("kv-pwa-install-modal");
  if (!backdrop) return;
  installModalOpen = false;
  if (persistDismiss) markInstallDismissed();
  backdrop.classList.remove("is-open");
  setTimeout(() => {
    if (!installModalOpen) backdrop.remove();
  }, 260);
}

function renderInstallPopupContent(backdrop) {
  const ios = isIosBrowser();
  const hasNativePrompt = Boolean(deferredInstallPrompt);
  const showManualSteps = ios || installShowingGuide;

  backdrop.innerHTML = `
    <div class="kv-pwa-install-sheet" role="document">
      <div class="kv-pwa-install__handle" aria-hidden="true"></div>
      <div class="kv-pwa-install__head">
        <img class="kv-pwa-install__icon" src="/pwa/icons/icon-192.png" alt="Ikona aplikacji Viking" />
        <div class="kv-pwa-install__meta">
          <h2>Zainstaluj aplikację Viking</h2>
          <p>Dodaj ikonę na ekran główny telefonu i korzystaj na pełnym ekranie.</p>
        </div>
        <button class="kv-pwa-install__close" type="button" data-pwa-action="dismiss" aria-label="Zamknij">×</button>
      </div>

      ${showManualSteps ? `
        <ol class="kv-pwa-install__steps">
          ${ios ? `
            <li>
              <span class="kv-pwa-install__step-num">1</span>
              <span>Naciśnij przycisk <b>Udostępnij</b> <span class="kv-pwa-install__inline-icon" aria-hidden="true">${SHARE_ICON}</span> na pasku Safari.</span>
            </li>
            <li>
              <span class="kv-pwa-install__step-num">2</span>
              <span>Wybierz <b>Do ekranu początkowego</b> <span class="kv-pwa-install__inline-icon" aria-hidden="true">${PLUS_SQUARE_ICON}</span> i potwierdź przyciskiem <b>Dodaj</b>.</span>
            </li>
          ` : `
            <li>
              <span class="kv-pwa-install__step-num">1</span>
              <span>Otwórz menu przeglądarki (ikona <b>⋮</b> lub pasek adresu).</span>
            </li>
            <li>
              <span class="kv-pwa-install__step-num">2</span>
              <span>Wybierz <b>Zainstaluj aplikację</b> lub <b>Dodaj do ekranu głównego</b>.</span>
            </li>
          `}
        </ol>
      ` : ""}

      <div class="kv-pwa-install__actions">
        ${ios ? `
          <button class="kv-btn-primary" type="button" data-pwa-action="dismiss">Rozumiem</button>
        ` : hasNativePrompt ? `
          <button class="kv-btn-primary" type="button" data-pwa-action="install">Zainstaluj aplikację</button>
          <button class="kv-pwa-install__later" type="button" data-pwa-action="dismiss">Nie teraz</button>
        ` : showManualSteps ? `
          <button class="kv-btn-primary" type="button" data-pwa-action="dismiss">Gotowe</button>
        ` : `
          <button class="kv-btn-primary" type="button" data-pwa-action="install">Zainstaluj na telefonie</button>
          <button class="kv-pwa-install__later" type="button" data-pwa-action="dismiss">Nie teraz</button>
        `}
      </div>
    </div>
  `;
}

function openInstallPopup() {
  if (isInstalledStandalone() || installModalOpen) return;

  let backdrop = document.getElementById("kv-pwa-install-modal");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "kv-pwa-install-modal";
    backdrop.className = "kv-pwa-install-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Instalacja aplikacji Viking");
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", async (e) => {
      if (e.target === backdrop) {
        closeInstallPopup(true);
        return;
      }
      const btn = e.target.closest("[data-pwa-action]");
      if (!btn) return;
      const action = btn.dataset.pwaAction;
      if (action === "dismiss") {
        closeInstallPopup(true);
        return;
      }
      if (action === "install") {
        if (deferredInstallPrompt) {
          const promptEvent = deferredInstallPrompt;
          deferredInstallPrompt = null;
          promptEvent.prompt();
          try {
            const choice = await promptEvent.userChoice;
            if (choice?.outcome === "accepted") {
              closeInstallPopup(true);
              return;
            }
          } catch { /* ignore */ }
          closeInstallPopup(true);
        } else {
          installShowingGuide = true;
          renderInstallPopupContent(backdrop);
        }
      }
    });
  }

  renderInstallPopupContent(backdrop);
  installModalOpen = true;
  void backdrop.offsetHeight;
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (installModalOpen) {
    const backdrop = document.getElementById("kv-pwa-install-modal");
    if (backdrop) renderInstallPopupContent(backdrop);
  } else if (!isInstalledStandalone() && !wasInstallDismissed()) {
    openInstallPopup();
  }
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  closeInstallPopup(true);
});

if (!isInstalledStandalone() && !wasInstallDismissed()) {
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (!installModalOpen && !isInstalledStandalone() && !wasInstallDismissed()) {
        openInstallPopup();
      }
    }, 650);
  });
}
