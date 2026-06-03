const STORAGE_KEY = "iam-course-demo-state-v1";

const pageTitles = {
  sso: "SSO-шлюз IAM",
  corpapp: "Десктопное приложение CorpApp",
  admin: "Консоль администратора ИБ",
};

function isoMinutes(offset) {
  return new Date(Date.now() + offset * 60 * 1000).toISOString();
}

function makeDefaultState() {
  return {
    currentView: "sso",
    adminTab: "users",
    selectedIdentityId: "u1",
    selectedPermissionId: "reports.export",
    currentUserId: null,
    currentTokenId: null,
    lastClientId: "corpapp",
    users: [
      {
        id: "u1",
        name: "Никита Кислых",
        login: "n.kislykh",
        email: "n.kislykh@corp.local",
        department: "Финансовый отдел",
        status: "Active",
        roles: ["employee", "finance_operator"],
      },
      {
        id: "u2",
        name: "Алина Орлова",
        login: "a.orlova",
        email: "a.orlova@corp.local",
        department: "Информационная безопасность",
        status: "Active",
        roles: ["security_admin"],
      },
      {
        id: "u3",
        name: "Роман Громов",
        login: "r.gromov",
        email: "r.gromov@corp.local",
        department: "Бухгалтерия",
        status: "Active",
        roles: ["employee", "accountant"],
      },
      {
        id: "u4",
        name: "Мария Лебедева",
        login: "m.lebedeva",
        email: "m.lebedeva@corp.local",
        department: "Отдел продаж",
        status: "Blocked",
        roles: ["employee"],
      },
    ],
    roles: [
      {
        id: "employee",
        name: "Сотрудник",
        description: "Базовый доступ к корпоративным приложениям",
        permissions: ["app.open", "profile.read"],
      },
      {
        id: "finance_operator",
        name: "Финансовый оператор",
        description: "Работа с платежами и выгрузками",
        permissions: ["app.open", "profile.read", "payments.read", "reports.export"],
      },
      {
        id: "accountant",
        name: "Бухгалтер",
        description: "Подписание финансовых документов",
        permissions: ["app.open", "profile.read", "payments.read", "docs.sign"],
      },
      {
        id: "security_admin",
        name: "Администратор ИБ",
        description: "Управление учетными записями, ролями, аудитом и сессиями",
        permissions: [
          "app.open",
          "profile.read",
          "users.manage",
          "roles.manage",
          "sessions.revoke",
          "audit.view",
          "requests.approve",
        ],
      },
    ],
    permissions: [
      { id: "app.open", name: "Открытие CorpApp", resource: "CorpApp.exe", risk: "Низкий" },
      { id: "profile.read", name: "Просмотр профиля", resource: "IAM", risk: "Низкий" },
      { id: "payments.read", name: "Просмотр платежей", resource: "FinanceDesk", risk: "Средний" },
      { id: "reports.export", name: "Экспорт отчетов", resource: "ReportStudio", risk: "Средний" },
      { id: "docs.sign", name: "Подписание документов", resource: "CorpApp.exe", risk: "Высокий" },
      { id: "users.manage", name: "Управление пользователями", resource: "Admin Console", risk: "Высокий" },
      { id: "roles.manage", name: "Управление ролями", resource: "Admin Console", risk: "Высокий" },
      { id: "sessions.revoke", name: "Отзыв сессий", resource: "IAM", risk: "Высокий" },
      { id: "audit.view", name: "Просмотр аудита", resource: "IAM", risk: "Средний" },
      { id: "requests.approve", name: "Согласование заявок", resource: "IAM", risk: "Средний" },
    ],
    sessions: [
      {
        jti: "8f4c1d2a-77aa-4b7d-82a2-1a9b66f00001",
        userId: "u3",
        clientId: "finance",
        issuedAt: isoMinutes(-54),
        expiresAt: isoMinutes(66),
        revoked: false,
        ip: "10.20.4.33",
        verifier: "verifier-8f4c",
        challenge: "S256-3mqL91",
        authCode: "code-f1a7",
      },
      {
        jti: "5e90bf33-11af-46f8-9390-bfd926f00002",
        userId: "u4",
        clientId: "corpapp",
        issuedAt: isoMinutes(-240),
        expiresAt: isoMinutes(-120),
        revoked: true,
        ip: "10.20.9.12",
        verifier: "verifier-5e90",
        challenge: "S256-Va8k02",
        authCode: "code-38af",
      },
    ],
    requests: [
      {
        id: "rq-101",
        userId: "u1",
        roleId: "accountant",
        reason: "Временное согласование актов по проекту внедрения IAM",
        status: "Pending",
        createdAt: isoMinutes(-36),
      },
      {
        id: "rq-102",
        userId: "u3",
        roleId: "finance_operator",
        reason: "Замещение финансового оператора на период отпуска",
        status: "Pending",
        createdAt: isoMinutes(-126),
      },
      {
        id: "rq-103",
        userId: "u4",
        roleId: "finance_operator",
        reason: "Доступ к выгрузке квартального отчета",
        status: "Rejected",
        createdAt: isoMinutes(-310),
      },
    ],
    audit: [
      {
        id: "au-001",
        time: isoMinutes(-8),
        actorId: "u2",
        event: "REVOKE_TOKEN",
        result: "Сессия m.lebedeva отозвана из-за блокировки аккаунта",
        level: "danger",
      },
      {
        id: "au-002",
        time: isoMinutes(-23),
        actorId: "u3",
        event: "AUTHORIZE",
        result: "Разрешен доступ к платежам FinanceDesk",
        level: "ok",
      },
      {
        id: "au-003",
        time: isoMinutes(-55),
        actorId: "u1",
        event: "REQUEST_ROLE",
        result: "Создана заявка на роль Бухгалтер",
        level: "warn",
      },
    ],
  };
}

let state = loadState();

const dom = {
  pageTitle: document.getElementById("pageTitle"),
  sessionStrip: document.getElementById("sessionStrip"),
  identitySelect: document.getElementById("identitySelect"),
  clientSelect: document.getElementById("clientSelect"),
  loginForm: document.getElementById("loginForm"),
  openCorpApp: document.getElementById("openCorpApp"),
  logoutButton: document.getElementById("logoutButton"),
  resetDemo: document.getElementById("resetDemo"),
  flowBoard: document.getElementById("flowBoard"),
  tokenInspector: document.getElementById("tokenInspector"),
  corpAppContent: document.getElementById("corpAppContent"),
  corpWindowStatus: document.getElementById("corpWindowStatus"),
  adminContent: document.getElementById("adminContent"),
  toastRegion: document.getElementById("toastRegion"),
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return makeDefaultState();
    return JSON.parse(saved);
  } catch {
    return makeDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  state = makeDefaultState();
  saveState();
  render();
  toast("Данные сброшены", "Демонстрационная база вернулась к исходному состоянию");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function byId(collection, id) {
  return collection.find((item) => item.id === id);
}

function getUser(id) {
  return byId(state.users, id);
}

function getRole(id) {
  return byId(state.roles, id);
}

function getPermission(id) {
  return byId(state.permissions, id);
}

function getCurrentToken() {
  return state.sessions.find((session) => session.jti === state.currentTokenId);
}

function getCurrentUser() {
  return getUser(state.currentUserId);
}

function sessionStatus(session) {
  if (!session) return { key: "none", text: "Нет токена", tone: "warn" };
  const user = getUser(session.userId);
  if (session.revoked) return { key: "revoked", text: "Отозван", tone: "danger" };
  if (new Date(session.expiresAt).getTime() <= Date.now()) {
    return { key: "expired", text: "Истек", tone: "warn" };
  }
  if (!user || user.status !== "Active") {
    return { key: "blocked", text: "Заблокирован", tone: "danger" };
  }
  return { key: "active", text: "Активен", tone: "ok" };
}

function canRevokeSession(session) {
  return Boolean(session && !session.revoked && new Date(session.expiresAt).getTime() > Date.now());
}

function hasActiveToken() {
  return sessionStatus(getCurrentToken()).key === "active";
}

function isAdmin() {
  const user = getCurrentUser();
  return Boolean(user && user.roles.includes("security_admin") && hasActiveToken());
}

function hasPermission(userId, permissionId) {
  const user = getUser(userId);
  if (!user || user.status !== "Active") return false;
  return user.roles.some((roleId) => {
    const role = getRole(roleId);
    return role && role.permissions.includes(permissionId);
  });
}

function verdictFor(userId, permissionId) {
  const user = getUser(userId);
  const permission = getPermission(permissionId);
  if (!user) {
    return { allowed: false, title: "Отказано", reason: "Пользователь не найден в каталоге IAM." };
  }
  if (user.status !== "Active") {
    return {
      allowed: false,
      title: "Отказано",
      reason: "Учетная запись заблокирована, поэтому Policy Decision Point отклоняет запрос.",
    };
  }
  if (hasPermission(userId, permissionId)) {
    return {
      allowed: true,
      title: "Разрешено",
      reason: `${user.name} получает право "${permission.name}" через назначенные роли: ${roleNames(user).join(", ")}.`,
    };
  }
  return {
    allowed: false,
    title: "Отказано",
    reason: `В ролях пользователя нет разрешения "${permission.name}". Запрос фиксируется в журнале аудита.`,
  };
}

function roleNames(user) {
  return user.roles.map((roleId) => getRole(roleId)?.name || roleId);
}

function activeSessionsFor(userId) {
  return state.sessions.filter((session) => session.userId === userId && sessionStatus(session).key === "active");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function randomHex(length) {
  const bytes = new Uint8Array(Math.ceil(length / 2));
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, length);
}

function makeToken(userId, clientId) {
  const verifier = `pkce-${randomHex(18)}`;
  return {
    jti: `${randomHex(8)}-${randomHex(4)}-${randomHex(4)}-${randomHex(4)}-${randomHex(12)}`,
    userId,
    clientId,
    issuedAt: new Date().toISOString(),
    expiresAt: isoMinutes(120),
    revoked: false,
    ip: `10.20.${Math.floor(Math.random() * 7) + 3}.${Math.floor(Math.random() * 180) + 20}`,
    verifier,
    challenge: `S256-${randomHex(10)}`,
    authCode: `code-${randomHex(8)}`,
  };
}

function addAudit(actorId, event, result, level = "ok") {
  state.audit.unshift({
    id: `au-${randomHex(8)}`,
    time: new Date().toISOString(),
    actorId,
    event,
    result,
    level,
  });
  state.audit = state.audit.slice(0, 80);
}

function login(userId, clientId) {
  const user = getUser(userId);
  if (!user) return;
  if (user.status !== "Active") {
    addAudit(userId, "AUTH_DENIED", `Вход ${user.login} отклонен: учетная запись заблокирована`, "danger");
    saveState();
    render();
    toast("Вход отклонен", "Учетная запись заблокирована");
    return;
  }
  const token = makeToken(userId, clientId);
  state.sessions.unshift(token);
  state.currentUserId = userId;
  state.currentTokenId = token.jti;
  state.lastClientId = clientId;
  addAudit(userId, "AUTH_SUCCESS", `Выдан JWT для ${clientName(clientId)} через OAuth 2.0 PKCE`, "ok");
  saveState();
  render();
  toast("SSO выполнен", `Токен ${token.jti.slice(0, 8)} выпущен для ${user.login}`);
}

function logout() {
  const token = getCurrentToken();
  const user = getCurrentUser();
  if (token && !token.revoked) {
    token.revoked = true;
    addAudit(user?.id || "system", "LOGOUT", "Пользователь завершил текущую сессию", "warn");
  }
  state.currentTokenId = null;
  state.currentUserId = null;
  saveState();
  render();
  toast("Сессия завершена", "Текущий токен отозван");
}

function clientName(clientId) {
  const names = {
    corpapp: "CorpApp.exe",
    finance: "FinanceDesk.exe",
    reports: "ReportStudio.exe",
  };
  return names[clientId] || clientId;
}

function badge(text, tone = "warn") {
  return `<span class="status-pill ${tone}">${escapeHtml(text)}</span>`;
}

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function render() {
  renderNavigation();
  renderIdentitySelect();
  renderSessionStrip();
  renderSso();
  renderCorpApp();
  renderAdmin();
}

function renderNavigation() {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === `view-${state.currentView}`);
  });
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.currentView);
  });
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === state.adminTab);
  });
  dom.pageTitle.textContent = pageTitles[state.currentView];
}

function renderIdentitySelect() {
  dom.identitySelect.innerHTML = state.users
    .map((user) => {
      const roles = roleNames(user).join(", ");
      const selected = user.id === state.selectedIdentityId ? "selected" : "";
      return `<option value="${escapeHtml(user.id)}" ${selected}>${escapeHtml(user.name)} - ${escapeHtml(roles)}</option>`;
    })
    .join("");
  dom.clientSelect.value = state.lastClientId || "corpapp";
}

function renderSessionStrip() {
  const token = getCurrentToken();
  const user = getCurrentUser();
  const status = sessionStatus(token);
  const activeCount = state.sessions.filter((session) => sessionStatus(session).key === "active").length;
  dom.sessionStrip.innerHTML = [
    user ? `<span class="chip">${escapeHtml(user.name)}</span>` : `<span class="chip">Гость</span>`,
    badge(status.text, status.tone),
    `<span class="chip">Активных сессий: ${activeCount}</span>`,
    isAdmin() ? badge("ИБ-администратор", "violet") : "",
  ].join("");
}

function renderSso() {
  renderFlowBoard();
  renderTokenInspector();
}

function renderFlowBoard() {
  const token = getCurrentToken();
  const active = hasActiveToken();
  const steps = [
    ["Запуск клиента", `${clientName(state.lastClientId)} формирует запрос входа`],
    ["Code verifier", token ? `<code>${token.verifier}</code>` : "Ожидает генерации"],
    ["Browser redirect", "Системный браузер открывает IAM-шлюз"],
    ["Authorization code", token ? `<code>${token.authCode}</code>` : "Код еще не выдан"],
    ["JWT token", token ? `<code>${token.jti.slice(0, 13)}...</code>` : "Нет активного токена"],
  ];
  dom.flowBoard.innerHTML = steps
    .map((step, index) => {
      const stateClass = active ? "done" : index === 0 ? "active" : "";
      return `
        <div class="flow-step ${stateClass}">
          <strong>${step[0]}</strong>
          <span>${step[1]}</span>
        </div>
      `;
    })
    .join("");
}

function renderTokenInspector() {
  const token = getCurrentToken();
  if (!token) {
    dom.tokenInspector.innerHTML = [
      tokenField("JTI", "не выпущен"),
      tokenField("Redirect URI", "myapp://callback"),
      tokenField("TTL", "0 мин"),
    ].join("");
    return;
  }
  const status = sessionStatus(token);
  const minutesLeft = Math.max(0, Math.round((new Date(token.expiresAt).getTime() - Date.now()) / 60000));
  dom.tokenInspector.innerHTML = [
    tokenField("JTI", `<code>${token.jti}</code>`),
    tokenField("Статус", badge(status.text, status.tone)),
    tokenField("TTL", `${minutesLeft} мин`),
  ].join("");
}

function tokenField(label, value) {
  return `<div class="token-field"><span>${escapeHtml(label)}</span><strong>${value}</strong></div>`;
}

function renderCorpApp() {
  const user = getCurrentUser();
  const token = getCurrentToken();
  const status = sessionStatus(token);
  dom.corpWindowStatus.textContent = status.key === "active" ? "Рабочий режим" : "Требуется авторизация";
  if (!user || status.key !== "active") {
    dom.corpAppContent.innerHTML = `
      <div class="locked-state">
        <div class="lock-panel">
          <div class="lock-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </div>
          <h2>Доступ заблокирован</h2>
          <p>CorpApp ожидает JWT от центрального IAM-сервера. До успешного SSO локальная программа остается в безопасном режиме.</p>
          <button class="primary-button" data-action="open-sso">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 7a3 3 0 1 0-2.8 4H5l-2 2 2 2 2-2 2 2 2-2h1.2A3 3 0 1 0 15 7Z" />
              <path d="M17 10h.01" />
            </svg>
            <span>Войти через IAM</span>
          </button>
        </div>
        <div class="protocol-map">
          ${protocolNode("PKCE", "Динамический verifier вместо client secret")}
          ${protocolNode("Loopback", "Возврат authorization code в локальный клиент")}
          ${protocolNode("PDP", "Проверка прав на центральном сервере")}
          ${protocolNode("Audit", "Фиксация входа и решений авторизации")}
        </div>
      </div>
    `;
    return;
  }

  const allowedPermissions = state.permissions.filter((permission) => hasPermission(user.id, permission.id));
  const verdict = verdictFor(user.id, state.selectedPermissionId);
  dom.corpAppContent.innerHTML = `
    <div class="corp-dashboard">
      <div class="dashboard-grid">
        ${summaryTile("Пользователь", user.login)}
        ${summaryTile("Статус токена", status.text)}
        ${summaryTile("Ролей", user.roles.length)}
        ${summaryTile("Разрешений", allowedPermissions.length)}
      </div>
      <div class="work-grid">
        <div class="data-panel">
          <div class="panel-head">
            <h3>Доступные операции</h3>
            ${badge(clientName(token.clientId), "violet")}
          </div>
          <div class="permission-grid">
            ${allowedPermissions
              .map(
                (permission) => `
                  <div class="permission-item">
                    <strong>${escapeHtml(permission.name)}</strong>
                    <span>${escapeHtml(permission.resource)} · риск: ${escapeHtml(permission.risk)}</span>
                  </div>
                `,
              )
              .join("")}
          </div>
        </div>
        <div>
          <div class="data-panel">
            <div class="panel-head">
              <h3>Проверка авторизации</h3>
              ${badge("RBAC + ABAC", "warn")}
            </div>
            <select class="inline-select" id="permissionSelect">
              ${state.permissions
                .map(
                  (permission) =>
                    `<option value="${escapeHtml(permission.id)}" ${
                      permission.id === state.selectedPermissionId ? "selected" : ""
                    }>${escapeHtml(permission.name)}</option>`,
                )
                .join("")}
            </select>
            <div class="verdict-box ${verdict.allowed ? "ok" : "danger"}">
              <strong>${escapeHtml(verdict.title)}</strong>
              <p>${escapeHtml(verdict.reason)}</p>
            </div>
          </div>
          <div class="data-panel">
            <div class="panel-head">
              <h3>JWT-сессия</h3>
              ${badge(status.text, status.tone)}
            </div>
            <p><strong>JTI:</strong> ${escapeHtml(token.jti)}</p>
            <p><strong>Выдан:</strong> ${formatDate(token.issuedAt)} · <strong>Истекает:</strong> ${formatDate(token.expiresAt)}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function protocolNode(title, text) {
  return `
    <div class="protocol-node">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 4 6.5V12c0 4.5 3 7.5 8 9 5-1.5 8-4.5 8-9V6.5L12 3Z" />
        <path d="M9 12.5 11 14.5 15.5 9.5" />
      </svg>
      <div>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(text)}</span>
      </div>
    </div>
  `;
}

function summaryTile(label, value) {
  return `
    <div class="summary-tile">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `;
}

function renderAdmin() {
  if (!isAdmin()) {
    dom.adminContent.innerHTML = `
      <div class="empty-state">
        <div>
          <h2>Доступ к консоли ограничен</h2>
          <p>Раздел доступен только активной сессии с ролью "Администратор ИБ". Текущий пользователь не имеет административного допуска.</p>
        </div>
      </div>
    `;
    return;
  }

  const renderers = {
    users: renderUsersTab,
    matrix: renderMatrixTab,
    sessions: renderSessionsTab,
    requests: renderRequestsTab,
    audit: renderAuditTab,
  };
  dom.adminContent.innerHTML = renderMetrics() + renderers[state.adminTab]();
}

function renderMetrics() {
  const activeUsers = state.users.filter((user) => user.status === "Active").length;
  const blockedUsers = state.users.length - activeUsers;
  const activeSessions = state.sessions.filter((session) => sessionStatus(session).key === "active").length;
  const pendingRequests = state.requests.filter((request) => request.status === "Pending").length;
  return `
    <div class="admin-metrics">
      ${summaryTile("Активные аккаунты", String(activeUsers))}
      ${summaryTile("Заблокированные", String(blockedUsers))}
      ${summaryTile("Активные токены", String(activeSessions))}
      ${summaryTile("Заявки в очереди", String(pendingRequests))}
    </div>
  `;
}

function renderUsersTab() {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Пользователь</th>
            <th>Подразделение</th>
            <th>Роли</th>
            <th>Статус</th>
            <th>Сессии</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          ${state.users
            .map((user) => {
              const statusTone = user.status === "Active" ? "ok" : "danger";
              return `
                <tr>
                  <td>
                    <div class="user-cell">
                      <div class="avatar">${escapeHtml(initials(user.name))}</div>
                      <div>
                        <strong>${escapeHtml(user.name)}</strong>
                        <span>${escapeHtml(user.email)}</span>
                      </div>
                    </div>
                  </td>
                  <td>${escapeHtml(user.department)}</td>
                  <td>${escapeHtml(roleNames(user).join(", "))}</td>
                  <td>${badge(user.status === "Active" ? "Активен" : "Заблокирован", statusTone)}</td>
                  <td>${activeSessionsFor(user.id).length}</td>
                  <td>
                    <div class="table-actions">
                      <button class="small-button" data-action="${user.status === "Active" ? "block-user" : "unblock-user"}" data-id="${escapeHtml(user.id)}">
                        ${user.status === "Active" ? "Блокировать" : "Разблокировать"}
                      </button>
                      <button class="small-button" data-action="revoke-user-sessions" data-id="${escapeHtml(user.id)}">Отозвать</button>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderMatrixTab() {
  const permissions = state.permissions.slice(0, 6);
  return `
    <div class="data-panel">
      <div class="panel-head">
        <h3>Матрица разграничения доступа</h3>
        ${badge("RBAC", "violet")}
      </div>
      <div class="matrix-grid">
        <div class="matrix-cell header">Роль</div>
        ${permissions.map((permission) => `<div class="matrix-cell header">${escapeHtml(permission.name)}</div>`).join("")}
        ${state.roles
          .map(
            (role) => `
              <div class="matrix-cell role">${escapeHtml(role.name)}</div>
              ${permissions
                .map((permission) => {
                  const allowed = role.permissions.includes(permission.id);
                  return `<div class="matrix-cell ${allowed ? "allowed" : "denied"}">${allowed ? "Разрешено" : "Нет доступа"}</div>`;
                })
                .join("")}
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderSessionsTab() {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>JTI</th>
            <th>Пользователь</th>
            <th>Клиент</th>
            <th>Выдан</th>
            <th>Истекает</th>
            <th>Статус</th>
            <th>Действие</th>
          </tr>
        </thead>
        <tbody>
          ${state.sessions
            .map((session) => {
              const user = getUser(session.userId);
              const status = sessionStatus(session);
              const disabled = status.key !== "active" ? "disabled" : "";
              return `
                <tr>
                  <td><code>${escapeHtml(session.jti.slice(0, 13))}...</code></td>
                  <td>${escapeHtml(user?.name || "Неизвестно")}</td>
                  <td>${escapeHtml(clientName(session.clientId))}</td>
                  <td>${formatDate(session.issuedAt)}</td>
                  <td>${formatDate(session.expiresAt)}</td>
                  <td>${badge(status.text, status.tone)}</td>
                  <td><button class="small-button" data-action="revoke-session" data-id="${escapeHtml(session.jti)}" ${canRevokeSession(session) ? "" : disabled}>Отозвать</button></td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderRequestsTab() {
  const items = state.requests
    .map((request) => {
      const user = getUser(request.userId);
      const role = getRole(request.roleId);
      const tone = request.status === "Pending" ? "warn" : request.status === "Approved" ? "ok" : "danger";
      const statusText = {
        Pending: "На согласовании",
        Approved: "Одобрена",
        Rejected: "Отклонена",
      }[request.status];
      const actions =
        request.status === "Pending"
          ? `
            <div class="row-actions">
              <button class="small-button" data-action="approve-request" data-id="${escapeHtml(request.id)}">Одобрить</button>
              <button class="small-button" data-action="reject-request" data-id="${escapeHtml(request.id)}">Отклонить</button>
            </div>
          `
          : "";
      return `
        <div class="request-item">
          <div class="panel-head">
            <h3>${escapeHtml(role?.name || request.roleId)}</h3>
            ${badge(statusText, tone)}
          </div>
          <p><strong>${escapeHtml(user?.name || "Неизвестно")}</strong> · ${escapeHtml(formatDate(request.createdAt))}</p>
          <p>${escapeHtml(request.reason)}</p>
          ${actions}
        </div>
      `;
    })
    .join("");
  return `<div class="requests-grid">${items}</div>`;
}

function renderAuditTab() {
  return `
    <div class="audit-list">
      ${state.audit
        .map((item) => {
          const actor = getUser(item.actorId);
          return `
            <div class="audit-row">
              <span>${formatDate(item.time)}</span>
              <div>
                <strong>${escapeHtml(item.event)}</strong>
                <span>${escapeHtml(item.result)}</span>
              </div>
              ${badge(actor?.login || "system", item.level)}
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function switchView(view) {
  state.currentView = view;
  saveState();
  render();
}

function switchTab(tab) {
  state.adminTab = tab;
  saveState();
  render();
}

function blockUser(userId) {
  const user = getUser(userId);
  if (!user) return;
  const openSessions = state.sessions.filter((session) => session.userId === userId && canRevokeSession(session));
  user.status = "Blocked";
  openSessions.forEach((session) => {
    session.revoked = true;
  });
  addAudit(getCurrentUser()?.id || "system", "BLOCK_USER", `Аккаунт ${user.login} заблокирован, активные сессии отозваны`, "danger");
  saveState();
  render();
  toast("Аккаунт заблокирован", user.name);
}

function unblockUser(userId) {
  const user = getUser(userId);
  if (!user) return;
  user.status = "Active";
  addAudit(getCurrentUser()?.id || "system", "UNBLOCK_USER", `Аккаунт ${user.login} разблокирован`, "ok");
  saveState();
  render();
  toast("Аккаунт разблокирован", user.name);
}

function revokeUserSessions(userId) {
  const user = getUser(userId);
  let count = 0;
  state.sessions.forEach((session) => {
    if (session.userId === userId && canRevokeSession(session)) {
      session.revoked = true;
      count += 1;
    }
  });
  addAudit(getCurrentUser()?.id || "system", "REVOKE_USER_TOKENS", `Отозвано сессий ${user?.login || userId}: ${count}`, "warn");
  if (state.currentUserId === userId) {
    state.currentTokenId = null;
    state.currentUserId = null;
  }
  saveState();
  render();
  toast("Сессии отозваны", `${user?.name || userId}: ${count}`);
}

function revokeSession(jti) {
  const session = state.sessions.find((item) => item.jti === jti);
  if (!session) return;
  session.revoked = true;
  const user = getUser(session.userId);
  addAudit(getCurrentUser()?.id || "system", "REVOKE_TOKEN", `Сессия ${user?.login || session.userId} отозвана`, "warn");
  if (state.currentTokenId === jti) {
    state.currentTokenId = null;
    state.currentUserId = null;
  }
  saveState();
  render();
  toast("Токен отозван", jti.slice(0, 13));
}

function approveRequest(requestId) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request || request.status !== "Pending") return;
  const user = getUser(request.userId);
  const role = getRole(request.roleId);
  request.status = "Approved";
  if (user && role && !user.roles.includes(role.id)) {
    user.roles.push(role.id);
  }
  addAudit(getCurrentUser()?.id || "system", "APPROVE_ROLE", `Заявка ${request.id} одобрена: ${user?.login} -> ${role?.name}`, "ok");
  saveState();
  render();
  toast("Заявка одобрена", `${user?.name}: ${role?.name}`);
}

function rejectRequest(requestId) {
  const request = state.requests.find((item) => item.id === requestId);
  if (!request || request.status !== "Pending") return;
  const user = getUser(request.userId);
  const role = getRole(request.roleId);
  request.status = "Rejected";
  addAudit(getCurrentUser()?.id || "system", "REJECT_ROLE", `Заявка ${request.id} отклонена: ${user?.login} -> ${role?.name}`, "danger");
  saveState();
  render();
  toast("Заявка отклонена", `${user?.name}: ${role?.name}`);
}

function toast(title, message) {
  const item = document.createElement("div");
  item.className = "toast";
  item.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span>`;
  dom.toastRegion.append(item);
  window.setTimeout(() => {
    item.remove();
  }, 3600);
}

dom.loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  login(dom.identitySelect.value, dom.clientSelect.value);
});

dom.identitySelect.addEventListener("change", () => {
  state.selectedIdentityId = dom.identitySelect.value;
  saveState();
});

dom.clientSelect.addEventListener("change", () => {
  state.lastClientId = dom.clientSelect.value;
  saveState();
  render();
});

dom.openCorpApp.addEventListener("click", () => switchView("corpapp"));
dom.logoutButton.addEventListener("click", logout);
dom.resetDemo.addEventListener("click", resetState);

document.addEventListener("click", (event) => {
  const nav = event.target.closest(".nav-button");
  if (nav) {
    switchView(nav.dataset.view);
    return;
  }

  const tab = event.target.closest(".tab-button");
  if (tab) {
    switchTab(tab.dataset.tab);
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  const id = actionButton.dataset.id;
  const actions = {
    "open-sso": () => switchView("sso"),
    "block-user": () => blockUser(id),
    "unblock-user": () => unblockUser(id),
    "revoke-user-sessions": () => revokeUserSessions(id),
    "revoke-session": () => revokeSession(id),
    "approve-request": () => approveRequest(id),
    "reject-request": () => rejectRequest(id),
  };
  actions[action]?.();
});

document.addEventListener("change", (event) => {
  if (event.target.id === "permissionSelect") {
    state.selectedPermissionId = event.target.value;
    const user = getCurrentUser();
    const permission = getPermission(state.selectedPermissionId);
    if (user && permission) {
      const verdict = verdictFor(user.id, permission.id);
      addAudit(user.id, "AUTHORIZE", `${verdict.title}: ${permission.name}`, verdict.allowed ? "ok" : "danger");
    }
    saveState();
    render();
  }
});

render();
