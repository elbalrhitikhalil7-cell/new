function goTo(pageClass) {
  closePage8Overlay();
  closePage8NotifOverlay();
  closePage14Overlay();
  closePage14NotifOverlay();
  closePage15Overlay();
  closePage15NotifOverlay();
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });

  const target = document.querySelector("." + pageClass);
  if (target) {
    target.classList.add("active");
    window.scrollTo(0, 0);
    fitScreen(target);
  }
}

function fitScreen(screen) {
  if (!screen) return;
  const content = screen.firstElementChild;
  if (!content) return;

  if (screen.classList.contains("no-scale")) {
    content.style.transform = "none";
    return;
  }

  content.style.transform = "scale(1)";
  const availableHeight = screen.clientHeight;
  const availableWidth = screen.clientWidth;
  const contentHeight = content.scrollHeight;
  const contentWidth = content.scrollWidth;

  if (!availableHeight || !availableWidth || !contentHeight || !contentWidth) return;

  const scaleByHeight = availableHeight / contentHeight;
  const scale = Math.min(1, scaleByHeight);

  content.style.transform = `scale(${scale})`;
}

function fitActiveScreen() {
  const activeScreen = document.querySelector(".screen.active");
  if (activeScreen) {
    fitScreen(activeScreen);
  }
}

function getPageClassFromElement(element) {
  if (!element) return null;
  return Array.from(element.classList).find((className) => /^page\d+$/.test(className)) || null;
}

let previousPageClass = "page8";
const API_BASE_URL = window.PROXY_API_BASE_URL || "http://localhost:4000/api";
const AUTH_STORAGE_KEY = "proxy_auth";

const toFrame2Btn = document.getElementById("to-frame-2-btn");
const toFrame3Btn = document.getElementById("to-frame-3-btn");
const toFrame4Btn = document.getElementById("to-frame-4-btn");
const loginBtn = document.getElementById("login-btn");
const loginEmailInput = document.getElementById("login-email");
const loginPasswordInput = document.getElementById("login-password");
const loginErrorMsg = document.getElementById("login-error-msg");
const backTo4From28Btn = document.getElementById("back-to-4-from-28-btn");
const adminTabButtons = document.querySelectorAll(".admin-tab[data-admin-tab]");
const adminPanels = document.querySelectorAll(".admin-panel[data-admin-panel]");
const adminStatUsers = document.getElementById("admin-stat-users");
const adminStatProviders = document.getElementById("admin-stat-providers");
const adminStatPending = document.getElementById("admin-stat-pending");
const adminStatActive = document.getElementById("admin-stat-active");
const adminStatReservations = document.getElementById("admin-stat-reservations");
const adminStatRevenue = document.getElementById("admin-stat-revenue");
const adminSummaryPending = document.getElementById("admin-summary-pending");
const adminSummaryActive = document.getElementById("admin-summary-active");
const adminSummaryClients = document.getElementById("admin-summary-clients");
const adminSummaryReservations = document.getElementById("admin-summary-reservations");
const adminProvidersTitle = document.getElementById("admin-providers-title");
const adminProvidersSubtitle = document.getElementById("admin-providers-subtitle");
const adminUsersClients = document.getElementById("admin-users-clients");
const adminUsersProviders = document.getElementById("admin-users-providers");
const adminDocsTitle = document.getElementById("admin-docs-title");
const adminDocsSubtitle = document.getElementById("admin-docs-subtitle");
const overlayProfileNameNodes = document.querySelectorAll(".p8o-name");
const overlayProfileMailNodes = document.querySelectorAll(".p8o-mail");
const logoutButtons = document.querySelectorAll(".p8o-logout");
const profileNameInput = document.getElementById("profile-name-input");
const profileEmailInput = document.getElementById("profile-email-input");
const profilePhoneInput = document.getElementById("profile-phone-input");
const toFrame5Btn = document.getElementById("to-frame-5-btn");
const backTo4Btn = document.getElementById("back-to-4-btn");
const signupSubmitBtn = document.getElementById("signup-submit-btn");
const backTo5Btn = document.getElementById("back-to-5-btn");
const toFrame7Btn = document.getElementById("to-frame-7-btn");
const backTo6Btn = document.getElementById("back-to-6-btn");
const fingerprintContinueBtn = document.getElementById("fingerprint-continue-btn");
const backTo7From25Btn = document.getElementById("back-to-7-from-25-btn");
const openPage26Btn = document.getElementById("open-page26-btn");
const openPage27Btn = document.getElementById("open-page27-btn");
const backTo25From26Btn = document.getElementById("back-to-25-from-26-btn");
const backTo25From27Btn = document.getElementById("back-to-25-from-27-btn");
const providerRecordUpload = document.getElementById("provider-record-upload");
const providerIdUpload = document.getElementById("provider-id-upload");
const providerDomainInput = document.getElementById("provider-domain-input");
const submitProviderVerificationBtn = document.getElementById("submit-provider-verification-btn");
const commerceDescriptionInput = document.getElementById("commerce-description-input");
const commercePhotosUpload = document.getElementById("commerce-photos-upload");
const submitCommerceVerificationBtn = document.getElementById("submit-commerce-verification-btn");
const toFrame8Btn = document.getElementById("to-frame-8-btn");
const openPage8OverlayBtn = document.getElementById("open-page8-overlay-btn");
const closePage8OverlayBtn = document.getElementById("close-page8-overlay-btn");
const closePage8OverlayArrowBtn = document.getElementById("close-page8-overlay-arrow-btn");
const openPage8NotifOverlayBtn = document.getElementById("open-page8-notif-overlay-btn");
const closePage8NotifOverlayBtn = document.getElementById("close-page8-notif-overlay-btn");
const closePage8NotifHeaderBtn = document.getElementById("close-page8-notif-header-btn");
const openPage9Btn = document.getElementById("open-page9-btn");
const backTo8From9Btn = document.getElementById("back-to-8-from-9-btn");
const openPage10Btn = document.getElementById("open-page10-btn");
const openPage10HomeBottomBtn = document.getElementById("open-page10-home-bottom-btn");
const backTo8From10Btn = document.getElementById("back-to-8-from-10-btn");
const openPage14Btn = document.getElementById("open-page14-btn");
const openPage14LabelBtn = document.getElementById("open-page14-label-btn");
const openPage15From14Btn = document.getElementById("open-page15-from-14-btn");
const openPage14From15Btn = document.getElementById("open-page14-from-15-btn");
const openPage15Btn = document.getElementById("open-page15-btn");
const openPage15LabelBtn = document.getElementById("open-page15-label-btn");
const backToPreviousFrom15Btn = document.getElementById("back-to-previous-from-15-btn");
const openPage15OverlayBtn = document.getElementById("open-page15-overlay-btn");
const closePage15OverlayBtn = document.getElementById("close-page15-overlay-btn");
const openPage15NotifOverlayBtn = document.getElementById("open-page15-notif-overlay-btn");
const closePage15NotifOverlayBtn = document.getElementById("close-page15-notif-overlay-btn");
const openPage14OverlayBtn = document.getElementById("open-page14-overlay-btn");
const closePage14OverlayBtn = document.getElementById("close-page14-overlay-btn");
const closePage14OverlayArrowBtn = document.getElementById("close-page14-overlay-arrow-btn");
const openPage14NotifOverlayBtn = document.getElementById("open-page14-notif-overlay-btn");
const closePage14NotifOverlayBtn = document.getElementById("close-page14-notif-overlay-btn");
const closePage14NotifHeaderBtn = document.getElementById("close-page14-notif-header-btn");
const page14OpenPage9Btn = document.getElementById("page14-open-page9-btn");
const page14OpenPage10Btn = document.getElementById("page14-open-page10-btn");
const openPage10From14BottomBtn = document.getElementById("open-page10-from-14-bottom-btn");
const openPage17Btn = document.getElementById("open-page17-btn");
const openPage17NameBtn = document.getElementById("open-page17-name-btn");
const backTo14From17Btn = document.getElementById("back-to-14-from-17-btn");
const openPage18Btn = document.getElementById("open-page18-btn");
const backTo17From18Btn = document.getElementById("back-to-17-from-18-btn");
const openPage19Btn = document.getElementById("open-page19-btn");
const backTo18From19Btn = document.getElementById("back-to-18-from-19-btn");
const openPage20Btn = document.getElementById("open-page20-btn");
const backTo19From20Btn = document.getElementById("back-to-19-from-20-btn");
const openPage22Btn = document.getElementById("open-page22-btn");
const backTo10From22Btn = document.getElementById("back-to-10-from-22-btn");
const backTo10TabBtn = document.getElementById("back-to-10-tab-btn");
const openPage21Btns = document.querySelectorAll(".open-page21-btn");
const backTo22From21Btn = document.getElementById("back-to-22-from-21-btn");
const cancelPage21Btn = document.getElementById("cancel-page21-btn");
const submitPage21Btn = document.getElementById("submit-page21-btn");
const openPage24Btn = document.getElementById("open-page24-btn");
const backTo10From24Btn = document.getElementById("back-to-10-from-24-btn");
const submitPage24Btn = document.getElementById("submit-page24-btn");
const page8Overlay = document.getElementById("page8-overlay");
const page8NotifOverlay = document.getElementById("page8-notif-overlay");
const page14Overlay = document.getElementById("page14-overlay");
const page14NotifOverlay = document.getElementById("page14-notif-overlay");
const page15Overlay = document.getElementById("page15-overlay");
const page15NotifOverlay = document.getElementById("page15-notif-overlay");
const page15OpenPage9Btn = document.getElementById("page15-open-page9-btn");
const page15OpenPage10Btn = document.getElementById("page15-open-page10-btn");
const openPage10From15BottomBtn = document.getElementById("open-page10-from-15-bottom-btn");
const openPage10From17BottomBtn = document.getElementById("open-page10-from-17-bottom-btn");
const openPage10From18BottomBtn = document.getElementById("open-page10-from-18-bottom-btn");
const openPage10From19BottomBtn = document.getElementById("open-page10-from-19-bottom-btn");
const openPage10From20BottomBtn = document.getElementById("open-page10-from-20-bottom-btn");
const backFrom16Btn = document.getElementById("back-from-16-btn");
const openPage16Btns = document.querySelectorAll(".open-page16-btn");
const openHomeBtns = document.querySelectorAll(".open-home-btn");

function openPage8Overlay() {
  if (!page8Overlay) return;
  closePage8NotifOverlay();
  page8Overlay.hidden = false;
}

function closePage8Overlay() {
  if (!page8Overlay) return;
  page8Overlay.hidden = true;
}

function openPage8NotifOverlay() {
  if (!page8NotifOverlay) return;
  closePage8Overlay();
  page8NotifOverlay.hidden = false;
}

function closePage8NotifOverlay() {
  if (!page8NotifOverlay) return;
  page8NotifOverlay.hidden = true;
}

function openPage14Overlay() {
  if (!page14Overlay) return;
  closePage14NotifOverlay();
  page14Overlay.hidden = false;
}

function closePage14Overlay() {
  if (!page14Overlay) return;
  page14Overlay.hidden = true;
}

function openPage14NotifOverlay() {
  if (!page14NotifOverlay) return;
  closePage14Overlay();
  page14NotifOverlay.hidden = false;
}

function closePage14NotifOverlay() {
  if (!page14NotifOverlay) return;
  page14NotifOverlay.hidden = true;
}

function openPage15Overlay() {
  if (!page15Overlay) return;
  closePage15NotifOverlay();
  page15Overlay.hidden = false;
}

function closePage15Overlay() {
  if (!page15Overlay) return;
  page15Overlay.hidden = true;
}

function openPage15NotifOverlay() {
  if (!page15NotifOverlay) return;
  closePage15Overlay();
  page15NotifOverlay.hidden = false;
}

function closePage15NotifOverlay() {
  if (!page15NotifOverlay) return;
  page15NotifOverlay.hidden = true;
}

function activateAdminTab(tabName) {
  if (!tabName) return;

  adminTabButtons.forEach((button) => {
    const isActive = button.dataset.adminTab === tabName;
    button.classList.toggle("active", isActive);
  });

  adminPanels.forEach((panel) => {
    const isActive = panel.dataset.adminPanel === tabName;
    panel.classList.toggle("active", isActive);
  });
}

function setLoginError(message) {
  if (!loginErrorMsg) return;
  if (!message) {
    loginErrorMsg.hidden = true;
    loginErrorMsg.textContent = "";
    return;
  }
  loginErrorMsg.textContent = message;
  loginErrorMsg.hidden = false;
}

function saveAuth(auth) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
}

function getAuth() {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (_error) {
    return null;
  }
}

function clearAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

function applyUserToUi(user) {
  const safeName = user && user.fullName ? user.fullName : "";
  const safeMail = user && user.email ? user.email : "";
  const safePhone = user && user.phone ? user.phone : "";

  overlayProfileNameNodes.forEach((node) => {
    node.textContent = safeName || "Utilisateur";
  });
  overlayProfileMailNodes.forEach((node) => {
    node.textContent = safeMail || "email@exemple.com";
  });

  if (profileNameInput) profileNameInput.value = safeName;
  if (profileEmailInput) profileEmailInput.value = safeMail;
  if (profilePhoneInput) profilePhoneInput.value = safePhone;
}

async function apiRequest(path, options = {}) {
  const auth = getAuth();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (auth && auth.token) {
    headers.Authorization = `Bearer ${auth.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  let data = null;
  try {
    data = await response.json();
  } catch (_error) {
    data = null;
  }

  if (!response.ok) {
    const message = data && data.error && data.error.message ? data.error.message : "Erreur serveur.";
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

function renderAdminStats(stats) {
  if (!stats) return;
  if (adminStatUsers) adminStatUsers.textContent = String(stats.users || 0);
  if (adminStatProviders) adminStatProviders.textContent = String(stats.providers || 0);
  if (adminStatPending) adminStatPending.textContent = String(stats.pendingProviders || 0);
  if (adminStatActive) adminStatActive.textContent = String(stats.activeProviders || 0);
  if (adminStatReservations) adminStatReservations.textContent = String(stats.reservations || 0);
  if (adminStatRevenue) adminStatRevenue.textContent = `${Number(stats.revenueDh || 0)} DH`;

  if (adminSummaryPending) adminSummaryPending.textContent = `${Number(stats.pendingProviders || 0)} prestataire(s) en attente de validation`;
  if (adminSummaryActive) adminSummaryActive.textContent = `${Number(stats.activeProviders || 0)} prestataire(s) actif(s) sur la plateforme`;
  if (adminSummaryClients) adminSummaryClients.textContent = `${Number(stats.users || 0)} client(s) inscrits`;
  if (adminSummaryReservations) adminSummaryReservations.textContent = `${Number(stats.reservations || 0)} reservation(s) au total`;
}

function renderAdminOverview(overview) {
  if (!overview) return;

  const pendingProviderRequests = (overview.pendingProviderRequests || []).length;
  const registeredClients = (overview.registeredClients || []).length;
  const registeredProviders = (overview.registeredProviders || []).length;
  const pendingDocuments = (overview.pendingDocuments || []).length;

  if (adminProvidersTitle) {
    adminProvidersTitle.textContent = pendingProviderRequests > 0
      ? `${pendingProviderRequests} demande(s) en attente.`
      : "Aucune demande en attente.";
  }
  if (adminProvidersSubtitle) {
    adminProvidersSubtitle.textContent = pendingProviderRequests > 0
      ? "Consultez et traitez les profils prestataires."
      : "Tous les prestataires ont ete traites.";
  }

  if (adminUsersClients) {
    adminUsersClients.textContent = registeredClients > 0
      ? `${registeredClients} client(s) inscrit(s).`
      : "Aucun client inscrit.";
  }
  if (adminUsersProviders) {
    adminUsersProviders.textContent = registeredProviders > 0
      ? `${registeredProviders} prestataire(s) inscrit(s).`
      : "Aucun prestataire inscrit.";
  }

  if (adminDocsTitle) {
    adminDocsTitle.textContent = pendingDocuments > 0
      ? `${pendingDocuments} document(s) en attente.`
      : "Aucun document uploade.";
  }
  if (adminDocsSubtitle) {
    adminDocsSubtitle.textContent = pendingDocuments > 0
      ? "Des documents attendent votre validation."
      : "Les prestataires n'ont pas encore soumis leurs documents.";
  }
}

async function loadAdminDashboard() {
  const auth = getAuth();
  if (!auth || !auth.token) return;

  const [statsPayload, overviewPayload] = await Promise.all([
    apiRequest("/admin/stats"),
    apiRequest("/admin/overview"),
  ]);

  renderAdminStats(statsPayload.stats || {});
  renderAdminOverview(overviewPayload || {});
}

if (toFrame2Btn) {
  toFrame2Btn.addEventListener("click", () => {
    previousPageClass = "page1";
    goTo("page2");
  });
}

if (toFrame3Btn) {
  toFrame3Btn.addEventListener("click", () => {
    previousPageClass = "page2";
    goTo("page3");
  });
}

if (toFrame4Btn) {
  toFrame4Btn.addEventListener("click", () => {
    previousPageClass = "page3";
    goTo("page4");
  });
}

if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const loginValue = loginEmailInput ? loginEmailInput.value.trim().toLowerCase() : "";
    const passwordValue = loginPasswordInput ? loginPasswordInput.value.trim() : "";
    const isLocalAdmin = loginValue === "admin@proxy.com" && passwordValue === "admin123";

    if (!loginValue || !passwordValue) {
      setLoginError("Merci de remplir email et mot de passe.");
      return;
    }

    setLoginError("");
    loginBtn.disabled = true;

    try {
      const payload = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: loginValue,
          password: passwordValue,
        }),
      });

      saveAuth({
        token: payload.token,
        user: payload.user,
      });
      applyUserToUi(payload.user);

      previousPageClass = "page4";
      if (payload.user && payload.user.role === "admin") {
        await loadAdminDashboard();
        goTo("page28");
        return;
      }

      goTo("page8");
    } catch (error) {
      const isNetworkError = error && (error.message === "Failed to fetch" || error.message === "NetworkError when attempting to fetch resource.");

      if (isNetworkError && isLocalAdmin) {
        const fallbackAdminUser = {
          fullName: "Admin Proxy",
          email: "admin@proxy.com",
          phone: "",
          role: "admin",
        };

        saveAuth({
          token: null,
          user: fallbackAdminUser,
        });
        applyUserToUi(fallbackAdminUser);
        setLoginError("");
        previousPageClass = "page4";
        goTo("page28");
        return;
      }

      clearAuth();
      if (isNetworkError) {
        setLoginError("Serveur backend inaccessible. Lance le backend puis reessaie.");
      } else {
        setLoginError(error.message || "Connexion impossible.");
      }
    } finally {
      loginBtn.disabled = false;
    }
  });
}

if (backTo4From28Btn) {
  backTo4From28Btn.addEventListener("click", () => {
    previousPageClass = "page28";
    goTo("page4");
  });
}

if (adminTabButtons.length > 0) {
  adminTabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activateAdminTab(button.dataset.adminTab);
    });
  });

  activateAdminTab("stats");
}

if (logoutButtons.length > 0) {
  logoutButtons.forEach((button) => {
    button.addEventListener("click", () => {
      clearAuth();
      setLoginError("");
      closePage8Overlay();
      closePage14Overlay();
      closePage15Overlay();
      previousPageClass = "page8";
      goTo("page4");
    });
  });
}

const savedAuth = getAuth();
if (savedAuth && savedAuth.user) {
  applyUserToUi(savedAuth.user);
}

if (toFrame5Btn) {
  toFrame5Btn.addEventListener("click", () => {
    previousPageClass = "page4";
    goTo("page5");
  });
}

if (backTo4Btn) {
  backTo4Btn.addEventListener("click", () => {
    previousPageClass = "page5";
    goTo("page4");
  });
}

if (signupSubmitBtn) {
  signupSubmitBtn.addEventListener("click", () => {
    previousPageClass = "page5";
    goTo("page6");
  });
}

if (backTo5Btn) {
  backTo5Btn.addEventListener("click", () => {
    previousPageClass = "page6";
    goTo("page5");
  });
}

if (toFrame8Btn) {
  toFrame8Btn.addEventListener("click", () => {
    previousPageClass = "page6";
    goTo("page8");
  });
}

if (openPage8OverlayBtn) {
  openPage8OverlayBtn.addEventListener("click", () => {
    openPage8Overlay();
  });
}

if (closePage8OverlayBtn) {
  closePage8OverlayBtn.addEventListener("click", () => {
    closePage8Overlay();
  });
}

if (closePage8OverlayArrowBtn) {
  closePage8OverlayArrowBtn.addEventListener("click", () => {
    closePage8Overlay();
  });
}

if (openPage8NotifOverlayBtn) {
  openPage8NotifOverlayBtn.addEventListener("click", () => {
    openPage8NotifOverlay();
  });
}

if (closePage8NotifOverlayBtn) {
  closePage8NotifOverlayBtn.addEventListener("click", () => {
    closePage8NotifOverlay();
  });
}

if (closePage8NotifHeaderBtn) {
  closePage8NotifHeaderBtn.addEventListener("click", () => {
    closePage8NotifOverlay();
  });
}

if (openPage9Btn) {
  openPage9Btn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page9");
  });
}

if (backTo8From9Btn) {
  backTo8From9Btn.addEventListener("click", () => {
    previousPageClass = "page9";
    goTo("page8");
  });
}

if (openPage10Btn) {
  openPage10Btn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page10");
  });
}

if (openPage10HomeBottomBtn) {
  openPage10HomeBottomBtn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page10");
  });
}

if (backTo8From10Btn) {
  backTo8From10Btn.addEventListener("click", () => {
    previousPageClass = "page10";
    goTo("page8");
  });
}

if (openPage14Btn) {
  openPage14Btn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page14");
  });
}

if (openPage14LabelBtn) {
  openPage14LabelBtn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page14");
  });
}

if (openPage15Btn) {
  openPage15Btn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page15");
  });
}

if (openPage15LabelBtn) {
  openPage15LabelBtn.addEventListener("click", () => {
    previousPageClass = "page8";
    goTo("page15");
  });
}

if (backToPreviousFrom15Btn) {
  backToPreviousFrom15Btn.addEventListener("click", () => {
    const targetPage = previousPageClass && previousPageClass !== "page15" ? previousPageClass : "page8";
    goTo(targetPage);
  });
}

if (openPage15From14Btn) {
  openPage15From14Btn.addEventListener("click", () => {
    previousPageClass = "page14";
    goTo("page15");
  });
}

if (openPage14From15Btn) {
  openPage14From15Btn.addEventListener("click", () => {
    previousPageClass = "page15";
    goTo("page14");
  });
}

if (openPage15OverlayBtn) {
  openPage15OverlayBtn.addEventListener("click", () => {
    openPage15Overlay();
  });
}

if (closePage15OverlayBtn) {
  closePage15OverlayBtn.addEventListener("click", () => {
    closePage15Overlay();
  });
}

if (openPage15NotifOverlayBtn) {
  openPage15NotifOverlayBtn.addEventListener("click", () => {
    openPage15NotifOverlay();
  });
}

if (closePage15NotifOverlayBtn) {
  closePage15NotifOverlayBtn.addEventListener("click", () => {
    closePage15NotifOverlay();
  });
}

if (openPage14OverlayBtn) {
  openPage14OverlayBtn.addEventListener("click", () => {
    openPage14Overlay();
  });
}

if (closePage14OverlayBtn) {
  closePage14OverlayBtn.addEventListener("click", () => {
    closePage14Overlay();
  });
}

if (closePage14OverlayArrowBtn) {
  closePage14OverlayArrowBtn.addEventListener("click", () => {
    closePage14Overlay();
  });
}

if (openPage14NotifOverlayBtn) {
  openPage14NotifOverlayBtn.addEventListener("click", () => {
    openPage14NotifOverlay();
  });
}

if (closePage14NotifOverlayBtn) {
  closePage14NotifOverlayBtn.addEventListener("click", () => {
    closePage14NotifOverlay();
  });
}

if (closePage14NotifHeaderBtn) {
  closePage14NotifHeaderBtn.addEventListener("click", () => {
    closePage14NotifOverlay();
  });
}

if (page14OpenPage9Btn) {
  page14OpenPage9Btn.addEventListener("click", () => {
    previousPageClass = "page14";
    goTo("page9");
  });
}

if (page14OpenPage10Btn) {
  page14OpenPage10Btn.addEventListener("click", () => {
    previousPageClass = "page14";
    goTo("page10");
  });
}

if (openPage10From14BottomBtn) {
  openPage10From14BottomBtn.addEventListener("click", () => {
    previousPageClass = "page14";
    goTo("page10");
  });
}

if (page15OpenPage9Btn) {
  page15OpenPage9Btn.addEventListener("click", () => {
    previousPageClass = "page15";
    goTo("page9");
  });
}

if (page15OpenPage10Btn) {
  page15OpenPage10Btn.addEventListener("click", () => {
    previousPageClass = "page15";
    goTo("page10");
  });
}

if (openPage10From15BottomBtn) {
  openPage10From15BottomBtn.addEventListener("click", () => {
    previousPageClass = "page15";
    goTo("page10");
  });
}

if (openPage10From17BottomBtn) {
  openPage10From17BottomBtn.addEventListener("click", () => {
    previousPageClass = "page17";
    goTo("page10");
  });
}

if (openPage10From18BottomBtn) {
  openPage10From18BottomBtn.addEventListener("click", () => {
    previousPageClass = "page18";
    goTo("page10");
  });
}

if (openPage10From19BottomBtn) {
  openPage10From19BottomBtn.addEventListener("click", () => {
    previousPageClass = "page19";
    goTo("page10");
  });
}

if (openPage10From20BottomBtn) {
  openPage10From20BottomBtn.addEventListener("click", () => {
    previousPageClass = "page20";
    goTo("page10");
  });
}

if (openPage17Btn) {
  openPage17Btn.addEventListener("click", () => {
    previousPageClass = "page14";
    goTo("page17");
  });
}

if (openPage17NameBtn) {
  openPage17NameBtn.addEventListener("click", () => {
    previousPageClass = "page14";
    goTo("page17");
  });
}

if (backTo14From17Btn) {
  backTo14From17Btn.addEventListener("click", () => {
    previousPageClass = "page17";
    goTo("page14");
  });
}

if (openPage18Btn) {
  openPage18Btn.addEventListener("click", () => {
    previousPageClass = "page17";
    goTo("page18");
  });
}

if (backTo17From18Btn) {
  backTo17From18Btn.addEventListener("click", () => {
    previousPageClass = "page18";
    goTo("page17");
  });
}

if (openPage19Btn) {
  openPage19Btn.addEventListener("click", () => {
    previousPageClass = "page18";
    goTo("page19");
  });
}

if (openPage20Btn) {
  openPage20Btn.addEventListener("click", () => {
    previousPageClass = "page19";
    goTo("page20");
  });
}

if (backTo18From19Btn) {
  backTo18From19Btn.addEventListener("click", () => {
    previousPageClass = "page19";
    goTo("page18");
  });
}

if (backTo19From20Btn) {
  backTo19From20Btn.addEventListener("click", () => {
    previousPageClass = "page20";
    goTo("page19");
  });
}

if (openPage22Btn) {
  openPage22Btn.addEventListener("click", () => {
    previousPageClass = "page10";
    goTo("page22");
  });
}

if (backTo10From22Btn) {
  backTo10From22Btn.addEventListener("click", () => {
    previousPageClass = "page22";
    goTo("page10");
  });
}

if (backTo10TabBtn) {
  backTo10TabBtn.addEventListener("click", () => {
    previousPageClass = "page22";
    goTo("page10");
  });
}

if (openPage21Btns.length > 0) {
  openPage21Btns.forEach((button) => {
    button.addEventListener("click", () => {
      previousPageClass = "page22";
      goTo("page21");
    });
  });
}

if (backTo22From21Btn) {
  backTo22From21Btn.addEventListener("click", () => {
    previousPageClass = "page21";
    goTo("page22");
  });
}

if (cancelPage21Btn) {
  cancelPage21Btn.addEventListener("click", () => {
    previousPageClass = "page21";
    goTo("page22");
  });
}

if (submitPage21Btn) {
  submitPage21Btn.addEventListener("click", () => {
    previousPageClass = "page21";
    goTo("page22");
  });
}

if (openPage24Btn) {
  openPage24Btn.addEventListener("click", () => {
    previousPageClass = "page10";
    goTo("page24");
  });
}

if (backTo10From24Btn) {
  backTo10From24Btn.addEventListener("click", () => {
    previousPageClass = "page24";
    goTo("page10");
  });
}

if (submitPage24Btn) {
  submitPage24Btn.addEventListener("click", () => {
    previousPageClass = "page24";
    goTo("page10");
  });
}

if (toFrame7Btn) {
  toFrame7Btn.addEventListener("click", () => {
    previousPageClass = "page6";
    goTo("page7");
  });
}

if (backTo6Btn) {
  backTo6Btn.addEventListener("click", () => {
    previousPageClass = "page7";
    goTo("page6");
  });
}

if (openPage16Btns.length > 0) {
  openPage16Btns.forEach((button) => {
    button.addEventListener("click", () => {
      const activeScreen = document.querySelector(".screen.active");
      previousPageClass = getPageClassFromElement(activeScreen) || "page8";
      goTo("page16");
    });
  });
}

if (openHomeBtns.length > 0) {
  openHomeBtns.forEach((button) => {
    button.addEventListener("click", () => {
      previousPageClass = getPageClassFromElement(document.querySelector(".screen.active")) || "page8";
      goTo("page8");
    });
  });
}

if (backFrom16Btn) {
  backFrom16Btn.addEventListener("click", () => {
    goTo(previousPageClass || "page8");
  });
}

if (fingerprintContinueBtn) {
  fingerprintContinueBtn.addEventListener("click", () => {
    previousPageClass = "page7";
    goTo("page25");
  });
}

if (backTo7From25Btn) {
  backTo7From25Btn.addEventListener("click", () => {
    previousPageClass = "page25";
    goTo("page7");
  });
}

if (openPage26Btn) {
  openPage26Btn.addEventListener("click", () => {
    previousPageClass = "page25";
    goTo("page26");
  });
}

if (openPage27Btn) {
  openPage27Btn.addEventListener("click", () => {
    previousPageClass = "page25";
    goTo("page27");
  });
}

if (backTo25From26Btn) {
  backTo25From26Btn.addEventListener("click", () => {
    previousPageClass = "page26";
    goTo("page25");
  });
}

if (backTo25From27Btn) {
  backTo25From27Btn.addEventListener("click", () => {
    previousPageClass = "page27";
    goTo("page25");
  });
}

if (submitProviderVerificationBtn) {
  submitProviderVerificationBtn.addEventListener("click", () => {
    const hasRecord = providerRecordUpload && providerRecordUpload.files && providerRecordUpload.files.length > 0;
    const hasId = providerIdUpload && providerIdUpload.files && providerIdUpload.files.length > 0;
    const hasDomain = providerDomainInput && providerDomainInput.value.trim().length > 0;

    if (!hasRecord || !hasId || !hasDomain) {
      alert("Veuillez charger le casier judiciaire, la carte d'identite et renseigner votre specialisation.");
      return;
    }

    previousPageClass = "page26";
    goTo("page8");
  });
}

if (submitCommerceVerificationBtn) {
  submitCommerceVerificationBtn.addEventListener("click", () => {
    const hasDescription = commerceDescriptionInput && commerceDescriptionInput.value.trim().length > 0;
    const hasPhotos = commercePhotosUpload && commercePhotosUpload.files && commercePhotosUpload.files.length > 0;

    if (!hasDescription || !hasPhotos) {
      alert("Veuillez ajouter la description de votre commerce et au moins une photo.");
      return;
    }

    previousPageClass = "page27";
    goTo("page8");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePage8Overlay();
    closePage8NotifOverlay();
    closePage14Overlay();
    closePage14NotifOverlay();
    closePage15Overlay();
    closePage15NotifOverlay();
  }
});

window.addEventListener("load", fitActiveScreen);
window.addEventListener("resize", fitActiveScreen);

