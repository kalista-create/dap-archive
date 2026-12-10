
const meta = {
  dashboard: ['Dashboard', 'Главная панель', 'Central overview of the DAP internal network.', 'Общий обзор внутренней сети ДАП.', 'DASH-2003'],
  directorates: ['Directorates', 'Управления', 'Eight open central directorates and their responsibilities.', 'Восемь открытых центральных управлений и их полномочия.', 'DIR-INDEX'],
  international: ['International Network', 'Международная сеть', 'Continental coordination and 60 national branch locations.', 'Континентальная координация и 60 национальных филиалов.', 'INT-2003'],
  databases: ['Databases', 'Базы данных', 'Ten connected institutional registries.', 'Десять связанных ведомственных реестров.', 'DB-INDEX'],
  archives: ['Archives', 'Архивы', 'Central, historical, visual and restricted archive spaces.', 'Центральный, исторический, визуальный и закрытый архивы.', 'ARC-INDEX'],
  mail: ['DAP Mail', 'Внутренняя почта', 'Internal correspondence and international communication.', 'Внутренняя переписка и международная коммуникация.', 'MAIL-2003'],
  profile: ['User Profile', 'Профиль пользователя', 'Current local preview identity and assigned role.', 'Текущая демонстрационная учётная запись и назначенная роль.', 'USR-OWNER'],
  system: ['System', 'Система', 'Local interface preferences and prototype information.', 'Локальные настройки интерфейса и сведения о прототипе.', 'SYS-CORE']
};

const dirs = [
  ['IC', 'Internal Control Directorate', 'Управление внутреннего контроля', 'Служебные расследования, кадровый надзор, контроль деятельности, проверка допуска, внутренняя отчётность.'],
  ['OP', 'Operations Directorate', 'Управление оперативной деятельности', 'Обнаружение, наблюдение, оперативное реагирование, транспортировка и координация.'],
  ['CD', 'Containment Directorate', 'Управление содержания объектов', 'Приём, регистрация, размещение, режим содержания и передача объектов.'],
  ['RS', 'Research Directorate', 'Управление научных исследований', 'Биологические и экспериментальные исследования, разработка препаратов, аналитика и проекты.'],
  ['MD', 'Medical Services Directorate', 'Управление медицинского обеспечения', 'Диагностика, сопровождение объектов, помощь персоналу и медицинская документация.'],
  ['SEC', 'Security Directorate', 'Управление безопасности', 'Охрана объектов, контроль доступа, внутренняя и техническая безопасность, реагирование.'],
  ['AD', 'Administrative Directorate', 'Административное управление', 'Кадровое, контрактное, материально-техническое и хозяйственное обеспечение.'],
  ['RAD', 'Records & Archives Directorate', 'Управление документации и архивов', 'Регистрация документов, центральный архив, базы данных и классификация доступа.']
];

/* DATABASE DIRECTORY */

const databases = [
  {
    id: 'personnel',
    name: 'Personnel',
    ru: 'Личный состав',
    code: 'PERSONNEL REGISTRY',
    description: 'Central personnel profiles, service status and institutional affiliations.',
    translation: 'Центральные личные дела, служебный статус и ведомственная принадлежность сотрудников.',
    scope: 'Personnel profiles, employment status and family links.',
    scopeRu: 'Личные дела сотрудников, служебное положение и родственные связи.',
    fields: ['Personnel ID', 'Full name', 'Service status', 'Directorate / Branch', 'Position', 'Family links', 'Clearance level'],
    note: 'Canonical personnel records are not loaded.'
  },
  {
    id: 'objects',
    name: 'Objects',
    ru: 'Объекты',
    code: 'OBJECT REGISTRY',
    description: 'Classification, containment status and recorded history of registered objects.',
    translation: 'Классификация, статус содержания и зарегистрированная история объектов.',
    scope: 'Object classifications C-1–C-4, O-0–O-3 and M-0–M-4; containment and history.',
    scopeRu: 'Классификации C-1–C-4, O-0–O-3 и M-0–M-4; содержание и история.',
    fields: ['Object ID', 'Classification', 'Current status', 'Containment location', 'Responsible unit', 'History'],
    note: 'Object records are not loaded.'
  },
  {
    id: 'branches',
    name: 'Branches',
    ru: 'Филиалы',
    code: 'BRANCH REGISTRY',
    description: 'Institutional directory of the approved international branch network.',
    translation: 'Ведомственный справочник утверждённой международной сети филиалов.',
    scope: '60 approved branch locations and their institutional profiles.',
    scopeRu: '60 утверждённых филиалов и их ведомственные карточки.',
    fields: ['Branch ID', 'Location', 'Branch type', 'Staffing model', 'Responsible directorate', 'Operational status'],
    note: 'The approved branch plan contains 60 locations.'
  },
  {
    id: 'operations',
    name: 'Operations',
    ru: 'Операции',
    code: 'OPERATIONS REGISTRY',
    description: 'Registered operational activity, assignments and linked reports.',
    translation: 'Зарегистрированная оперативная деятельность, задания и связанные отчёты.',
    scope: 'Operational cases, assignments and related institutional records.',
    scopeRu: 'Оперативные дела, задания и связанные ведомственные записи.',
    fields: ['Operation ID', 'Region', 'Assigned unit', 'Operation status', 'Related objects', 'Related documents'],
    note: 'Operational records are not loaded.'
  },
  {
    id: 'facilities',
    name: 'Facilities',
    ru: 'Объекты инфраструктуры',
    code: 'FACILITY REGISTRY',
    description: 'Buildings, rooms, premises and registered facility plans.',
    translation: 'Корпуса, помещения, территории и зарегистрированные планы инфраструктуры.',
    scope: 'Institutional buildings, rooms, plans and facility references.',
    scopeRu: 'Ведомственные корпуса, помещения, планы и сведения об инфраструктуре.',
    fields: ['Facility ID', 'Branch / Site', 'Building', 'Room', 'Purpose', 'Facility status'],
    note: 'Facility records are not loaded.'
  },
  {
    id: 'equipment',
    name: 'Equipment',
    ru: 'Оборудование',
    code: 'EQUIPMENT REGISTRY',
    description: 'Inventory of registered equipment and its assigned locations.',
    translation: 'Учёт зарегистрированного оборудования и мест его закрепления.',
    scope: 'Equipment identification, assignment and service status.',
    scopeRu: 'Идентификация оборудования, закрепление и технический статус.',
    fields: ['Equipment ID', 'Name', 'Category', 'Assigned facility', 'Responsible unit', 'Condition'],
    note: 'Equipment records are not loaded.'
  },
  {
    id: 'documents',
    name: 'Documents',
    ru: 'Документы',
    code: 'DOCUMENT REGISTRY',
    description: 'Institutional document metadata, access classification and revisions.',
    translation: 'Метаданные ведомственных документов, классификация доступа и редакции.',
    scope: 'Document registration, access levels, revisions and linked records.',
    scopeRu: 'Регистрация документов, уровни доступа, редакции и связанные записи.',
    fields: ['Document ID', 'Title', 'Document type', 'Author', 'Access level', 'Revision', 'Related records'],
    note: 'Document collections are not loaded.'
  },
  {
    id: 'events',
    name: 'Events',
    ru: 'События',
    code: 'EVENT REGISTRY',
    description: 'Chronological record of institutional events and their documented connections.',
    translation: 'Хронологический учёт ведомственных событий и документированных связей между ними.',
    scope: 'Events, chronology and causal links between records.',
    scopeRu: 'События, хронология и причинно-следственные связи между записями.',
    fields: ['Event ID', 'Date', 'Location', 'Event category', 'Related operation', 'Related objects', 'Documents'],
    note: 'Event records are not loaded.'
  },
  {
    id: 'families',
    name: 'Families',
    ru: 'Семьи',
    code: 'FAMILY REGISTRY',
    description: 'Separate family records linked to personnel profiles.',
    translation: 'Отдельные семейные записи, связанные с личными делами сотрудников.',
    scope: 'Family entities and their authorized links to personnel records.',
    scopeRu: 'Семейные сущности и разрешённые связи с личными делами сотрудников.',
    fields: ['Family ID', 'Related personnel', 'Relationship', 'Registered dependants', 'Record status'],
    note: 'Family records are not loaded.'
  },
  {
    id: 'access',
    name: 'Access Records',
    ru: 'Записи доступа',
    code: 'ACCESS REGISTRY',
    description: 'Institutional roles, clearance levels, permissions and access history.',
    translation: 'Ведомственные роли, уровни допуска, разрешения и история доступа.',
    scope: 'Roles, clearance I–V, permissions and audit history.',
    scopeRu: 'Роли, допуски I–V, разрешения и история аудита.',
    fields: ['Access record ID', 'Account / Personnel ID', 'Role', 'Clearance level', 'Permission set', 'Change history'],
    note: 'Access records are not loaded.'
  }
];

let active = 'dashboard';
let selectedDatabase = null;

const $ = s => document.querySelector(s);

function enter() {
  sessionStorage.setItem('dapPreview', '1');
  $('#loginScreen').hidden = true;
  $('#appShell').hidden = false;
  render();
}

$('#enterPreview').addEventListener('click', enter);

function header(k) {
  const p = meta[k];

  return `
    <header class="pagehead">
      <div>
        <div class="eyebrow-left">DAP INTERNAL NETWORK · 2003</div>
        <h1>${p[0]}<span class="ru">${p[1]}</span></h1>
        <p>${p[2]}<span class="ru">${p[3]}</span></p>
      </div>
      <div class="meta">
        RECORD PERIOD: 2003<br>
        SECTION ID: ${p[4]}<br>
        ENVIRONMENT: LOCAL PREVIEW
      </div>
    </header>
  `;
}

function panel(t, ru, b, cls = '') {
  return `
    <section class="panel ${cls}">
      <h2>${t}<small>${ru}</small></h2>
      ${b}
    </section>
  `;
}

/* DASHBOARD */

function dashboard() {
  const metrics = [
    ['PERSONNEL', 'Персонал', '16', 'APPROVED CENTRAL STAFF', 'CANONICAL ROSTER NOT LOADED'],
    ['INTERNATIONAL BRANCHES', 'Международные филиалы', '60', 'APPROVED BRANCH PLAN', 'BRANCH RECORDS NOT LOADED'],
    ['DIRECTORATES', 'Центральные управления', '08', 'OPEN DIRECTORATES', 'STRUCTURE INDEX AVAILABLE'],
    ['OBJECT DATABASE', 'База объектов', '— —', 'OBJECT RECORDS', 'MODULE NOT CONNECTED']
  ];

  const cards = metrics.map(x =>
    panel(
      x[0],
      x[1],
      `<div class="metric">${x[2]}</div>
       <div class="sub">${x[3]}</div>
       <div class="foot">${x[4]}</div>`,
      'span6'
    )
  ).join('');

  const links = [
    ['directorates', 'Directorates', 'Управления'],
    ['international', 'International', 'Международная сеть'],
    ['databases', 'Databases', 'Базы данных'],
    ['archives', 'Archives', 'Архивы'],
    ['mail', 'DAP Mail', 'Внутренняя почта'],
    ['system', 'System', 'Система']
  ].map(x => `
    <button class="quick" data-go="${x[0]}">
      <b>${x[1]}</b>
      <small>${x[2]}</small>
    </button>
  `).join('');

  return `
    <div class="grid">
      <section class="hero">
        <div class="eyebrow-left">CENTRAL INFORMATION SYSTEM · 2003</div>
        <h2>Internal Network Overview<span class="ru">Обзор внутренней сети</span></h2>
        <p>
          Central access point for DAP directorates, international coordination,
          institutional databases and registered archives.
          <span class="ru">
            Центральная точка доступа к управлениям ДАП, международной координации,
            ведомственным базам данных и зарегистрированным архивам.
          </span>
        </p>
      </section>

      ${cards}

      ${panel('QUICK ACCESS', 'Быстрый доступ', `<div class="quickgrid">${links}</div>`, 'span8')}

      ${panel(
        'SYSTEM BULLETIN',
        'Системное уведомление',
        `<div class="notice">Core interface loaded<small>Основа интерфейса загружена · READY</small></div>
         <div class="notice">Authentication preview<small>Демонстрационный экран входа · SIMULATED</small></div>
         <div class="notice">Institutional data modules<small>Модули ведомственных данных · IN DEVELOPMENT</small></div>`,
        'span4'
      )}
    </div>
  `;
}

/* DIRECTORATES */

function directorView() {
  return `
    <div class="director-grid">
      ${dirs.map(d => `
        <section class="panel">
          <div class="director">
            <div class="code">${d[0]}</div>
            <div>
              <h3>${d[1]}<span class="ru">${d[2]}</span></h3>
              <p>${d[3]}</p>
              <span class="sub">PERSONNEL DATA PENDING · КАДРОВЫЕ ДАННЫЕ НЕ ПОДКЛЮЧЕНЫ</span>
            </div>
          </div>
        </section>
      `).join('')}
    </div>
  `;
}

/* DATABASE INDEX */

function databaseIndex() {
  const cards = databases.map(db => `
    <button class="db-card" data-db="${db.id}">
      <span class="db-card-top">
        <span class="db-card-code">${db.code}</span>
        <span class="db-card-arrow">↗</span>
      </span>
      <strong>${db.name}</strong>
      <span class="db-card-ru">${db.ru}</span>
      <span class="db-card-description">${db.description}</span>
      <span class="db-card-footer">
        <span>REGISTRY / 2003</span>
        <span class="db-status">STRUCTURE DEFINED</span>
      </span>
    </button>
  `).join('');

  return `
    <div class="db-overview">
      <div class="db-summary">
        <div>
          <span class="eyebrow-left">CENTRAL RECORD SYSTEM</span>
          <h2>Institutional Registry Index<span class="ru">Индекс ведомственных реестров</span></h2>
          <p>
            Ten interconnected databases form the central information structure of DAP.
            Select a registry to inspect its scope and record structure.
            <span class="ru">
              Десять взаимосвязанных баз формируют центральную информационную структуру ДАП.
              Выберите реестр, чтобы просмотреть его назначение и структуру записей.
            </span>
          </p>
        </div>
        <div class="db-count">
          <strong>10</strong>
          <span>REGISTRIES</span>
          <small>ВЕДОМСТВЕННЫХ БАЗ</small>
        </div>
      </div>

      <div class="db-toolbar">
        <label for="dbSearch">
          REGISTRY SEARCH
          <span class="ru">Поиск по реестрам</span>
        </label>
        <input id="dbSearch" type="search" placeholder="Search by name, code or description...">
        <span id="dbResults" class="db-results">10 REGISTRIES FOUND</span>
      </div>

      <div class="db-grid" id="dbGrid">
        ${cards}
      </div>

      <div class="db-system-note">
        <span class="db-note-mark">i</span>
        <div>
          <strong>RECORD ENGINE NOT CONNECTED</strong>
          <span class="ru">
            Структура реестров подготовлена. Рабочее хранилище записей пока не подключено.
          </span>
          <p>
            This preview contains registry descriptions only. No personnel,
            object or operational records are stored in this module.
          </p>
        </div>
      </div>
    </div>
  `;
}

function databaseDetail(id) {
  const db = databases.find(item => item.id === id);

  if (!db) {
    selectedDatabase = null;
    return databaseIndex();
  }

  const fields = db.fields.map((field, index) => `
    <div class="db-field">
      <span class="db-field-number">${String(index + 1).padStart(2, '0')}</span>
      <span>${field}</span>
      <span class="db-field-type">REGISTERED FIELD</span>
    </div>
  `).join('');

  return `
    <div class="db-detail">
      <button class="db-back" id="dbBack">← BACK TO REGISTRY INDEX<span class="ru">Вернуться к индексу реестров</span></button>

      <section class="db-detail-hero">
        <div>
          <span class="eyebrow-left">${db.code} · 2003</span>
          <h2>${db.name}<span class="ru">${db.ru}</span></h2>
          <p>${db.description}<span class="ru">${db.translation}</span></p>
        </div>
        <div class="db-detail-stamp">DAP<br><span>RECORD</span></div>
      </section>

      <div class="db-detail-grid">
        <section class="panel">
          <h2>REGISTRY SCOPE<small>Назначение реестра</small></h2>
          <p>${db.scope}<span class="ru">${db.scopeRu}</span></p>
        </section>

        <section class="panel">
          <h2>REGISTRY STATUS<small>Состояние реестра</small></h2>
          <div class="db-state">STRUCTURE DEFINED</div>
          <p>${db.note}<span class="ru">Записи пока не загружены.</span></p>
        </section>

        <section class="panel db-fields-panel">
          <h2>RECORD STRUCTURE<small>Структура записи</small></h2>
          <div class="db-fields">${fields}</div>
          <div class="db-common-fields">
            <strong>COMMON RECORD METADATA</strong>
            <span class="ru">Общие метаданные записи</span>
            <p>
              Entity ID · Created / Updated · Author · Status · Relationships ·
              Access Level · Revision History
            </p>
            <p class="ru">
              Идентификатор · Даты создания и изменения · Автор · Статус ·
              Связи · Уровень доступа · История редакций
            </p>
          </div>
        </section>

        <section class="panel">
          <h2>CONNECTED REGISTRIES<small>Связанные реестры</small></h2>
          <p>
            Records are designed to reference canonical entities in other registries.
            Linked information is not duplicated.
            <span class="ru">
              Записи могут ссылаться на основные сущности других реестров.
              Связанные сведения не дублируются.
            </span>
          </p>
          <div class="db-link-note">RELATION MAP · PLANNED</div>
        </section>
      </div>
    </div>
  `;
}

function bindDatabaseControls() {
  const search = $('#dbSearch');
  const grid = $('#dbGrid');

  if (search && grid) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;

      grid.querySelectorAll('[data-db]').forEach(card => {
        const db = databases.find(item => item.id === card.dataset.db);
        const content = [
          db.name, db.ru, db.code, db.description, db.translation
        ].join(' ').toLowerCase();

        const match = content.includes(query);
        card.hidden = !match;

        if (match) visible++;
      });

      $('#dbResults').textContent = `${visible} REGISTRIES FOUND`;
    });

    grid.querySelectorAll('[data-db]').forEach(card => {
      card.addEventListener('click', () => {
        selectedDatabase = card.dataset.db;
        render();
      });
    });
  }

  const back = $('#dbBack');

  if (back) {
    back.addEventListener('click', () => {
      selectedDatabase = null;
      render();
    });
  }
}

/* OTHER SECTIONS */

function placeholder(k) {
  const data = {
    international: [
      'GLOBAL NETWORK STRUCTURE',
      'Структура международной сети',
      '60 approved branch locations are defined in the project blueprint. Individual branch records, maps and facility profiles are not loaded in this build.',
      'В проектном плане определены 60 филиалов. Индивидуальные карточки, карты и паспорта объектов пока не загружены.'
    ],
    archives: [
      'ARCHIVE SPACES',
      'Архивные пространства',
      'Central, Historical, Visual and Restricted Archives are specified. Document collections are not loaded yet.',
      'Спроектированы центральный, исторический, визуальный и закрытый архивы. Коллекции документов пока не загружены.'
    ],
    mail: [
      'DAP MAIL NETWORK',
      'Сеть DAP Mail',
      'The unified mail architecture is specified. Message delivery and shared mailboxes are not active in this static preview.',
      'Единая почтовая архитектура спроектирована. Доставка сообщений и общие почтовые ящики не работают в этом статическом предпросмотре.'
    ]
  }[k];

  return panel(
    data[0],
    data[1],
    `<div class="noticebox">${data[2]}<span class="ru">${data[3]}</span></div>`
  );
}

function profile() {
  return panel(
    'ACCOUNT SUMMARY',
    'Сведения об учётной записи',
    `<dl class="profilegrid">
      <dt>Login</dt><dd>kalista.admin</dd>
      <dt>Role</dt><dd>OWNER</dd>
      <dt>Clearance</dt><dd>V</dd>
      <dt>Environment</dt><dd>LOCAL PREVIEW</dd>
      <dt>Authentication</dt><dd>NOT CONNECTED</dd>
      <dt>Personnel Link</dt><dd>OWNER ACCOUNT — NOT A PERSONNEL RECORD</dd>
    </dl>
    <div class="noticebox">
      This is a local interface preview identity. It is not a protected account and does not validate a password.
      <span class="ru">Это демонстрационная учётная запись интерфейса. Она не защищена и не проверяет пароль.</span>
    </div>`
  );
}

function system() {
  return `
    <div class="grid">
      ${panel(
        'INTERFACE PREFERENCES',
        'Настройки интерфейса',
        `<div class="setting">
          <label>Reduced Motion<small>Уменьшить анимацию интерфейса</small></label>
          <input id="motion" type="checkbox">
        </div>
        <div class="setting">
          <label>Compact Layout<small>Компактное отображение элементов</small></label>
          <input id="compact" type="checkbox">
        </div>
        <div class="setting">
          <label>Confirm Local Actions<small>Подтверждать локальные действия</small></label>
          <input id="confirm" type="checkbox">
        </div>`,
        'span6'
      )}

      ${panel(
        'BUILD INFORMATION',
        'Сведения о сборке',
        `<div class="noticebox">
          BUILD 03.1 — DATABASE DIRECTORY
          <br>Сборка 03.1 — индекс баз данных
          <br><br>
          GitHub Pages · Public static hosting
          <br>
          No real authentication, protected database or cross-device synchronization.
          <span class="ru">
            Публичный статический хостинг. Настоящая авторизация, защищённая база данных и синхронизация между устройствами отсутствуют.
          </span>
        </div>`,
        'span6'
      )}
    </div>
  `;
}

/* APPLICATION ROUTING */

function render() {
  let content;

  if (active === 'dashboard') {
    content = dashboard();
  } else if (active === 'directorates') {
    content = directorView();
  } else if (active === 'databases') {
    content = selectedDatabase
      ? databaseDetail(selectedDatabase)
      : databaseIndex();
  } else if (active === 'profile') {
    content = profile();
  } else if (active === 'system') {
    content = system();
  } else {
    content = placeholder(active);
  }

  $('#main').innerHTML = `
    ${header(active)}
    ${content}
    <div class="bottom">
      DEPARTMENT OF ANOMALOUS PHENOMENA · BUILD 03.1 · RECORD YEAR 2003
    </div>
  `;

  document.querySelectorAll('.nav').forEach(button => {
    button.classList.toggle('active', button.dataset.page === active);
  });

  document.querySelectorAll('[data-go]').forEach(button => {
    button.addEventListener('click', () => go(button.dataset.go));
  });

  if (active === 'databases') {
    bindDatabaseControls();
  }

  const motion = $('#motion');
  const compact = $('#compact');
  const confirm = $('#confirm');

  if (motion) {
    motion.checked = localStorage.getItem('dapMotion') === '1';
    document.body.classList.toggle('reduced-motion', motion.checked);

    motion.onchange = () => {
      localStorage.setItem('dapMotion', motion.checked ? '1' : '0');
      document.body.classList.toggle('reduced-motion', motion.checked);
    };
  }

  if (compact) {
    compact.checked = localStorage.getItem('dapCompact') === '1';
    document.body.classList.toggle('compact-mode', compact.checked);

    compact.onchange = () => {
      localStorage.setItem('dapCompact', compact.checked ? '1' : '0');
      document.body.classList.toggle('compact-mode', compact.checked);
    };
  }

  if (confirm) {
    confirm.checked = localStorage.getItem('dapConfirm') !== '0';
    confirm.onchange = () => {
      localStorage.setItem('dapConfirm', confirm.checked ? '1' : '0');
    };
  }

  if (innerWidth <= 760) {
    $('#sidebar').classList.remove('open');
  }
}

function go(k) {
  if (!meta[k]) return;

  active = k;

  if (k !== 'databases') {
    selectedDatabase = null;
  }

  render();
}

/* DATABASE VISUAL STYLES */

const databaseStyles = document.createElement('style');

databaseStyles.textContent = `
  .db-overview,
  .db-detail {
    animation: dbAppear .35s ease both;
  }

  @keyframes dbAppear {
    from { opacity: 0; transform: translateY(7px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .db-summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    padding: 24px;
    margin-bottom: 17px;
    border: 1px solid #536069;
    border-radius: 4px;
    background: linear-gradient(110deg, #293238, #20272c 68%, #29291f);
    box-shadow: inset 0 1px #ffffff0c, 0 12px 30px #0003;
  }

  .db-summary h2 {
    margin: 10px 0;
    font-size: 19px;
    font-weight: 500;
  }

  .db-summary p {
    max-width: 700px;
    margin-bottom: 0;
  }

  .db-count {
    min-width: 112px;
    text-align: center;
    border-left: 1px solid #59636a;
    padding-left: 24px;
  }

  .db-count strong {
    display: block;
    color: #c3a477;
    font: 36px var(--mono);
  }

  .db-count span,
  .db-count small {
    display: block;
    font: 8px var(--mono);
    letter-spacing: 1px;
    color: #c4c9c7;
  }

  .db-count small {
    margin-top: 5px;
    color: #929da0;
    font-family: var(--sans);
    letter-spacing: 0;
  }

  .db-toolbar {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr) auto;
    align-items: center;
    gap: 14px;
    margin: 20px 0 14px;
    padding: 13px 15px;
    background: #1c2328;
    border: 1px solid #3e4a51;
    border-radius: 3px;
  }

  .db-toolbar label {
    color: #d2c3a6;
    font: 9px var(--mono);
    letter-spacing: .8px;
  }

  .db-toolbar input {
    width: 100%;
    min-width: 0;
    padding: 11px 12px;
    color: var(--paper);
    background: #151b1f;
    border: 1px solid #48545b;
    border-radius: 3px;
    font: 10px var(--sans);
    outline: none;
  }

  .db-toolbar input:focus {
    border-color: #b59a70;
    box-shadow: 0 0 0 2px #92764e20;
  }

  .db-results {
    color: #9aa5a7;
    font: 8px var(--mono);
    white-space: nowrap;
  }

  .db-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .db-card {
    min-width: 0;
    text-align: left;
    padding: 17px;
    color: var(--paper);
    background: linear-gradient(145deg, #273138, #1c2429 72%, #1b2226);
    border: 1px solid #465159;
    border-radius: 4px;
    box-shadow: inset 0 1px #ffffff08, 0 8px 22px #0002;
    transition: transform .22s, border-color .22s, box-shadow .22s;
  }

  .db-card:hover {
    transform: translateY(-3px);
    border-color: #a88d61;
    box-shadow: inset 0 1px #ffffff0c, 0 12px 28px #0004, 0 0 18px #92764e12;
  }

  .db-card-top,
  .db-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  .db-card-code {
    color: #b59a70;
    font: 8px var(--mono);
    letter-spacing: 1px;
  }

  .db-card-arrow {
    color: #a58c64;
    font-size: 16px;
  }

  .db-card strong {
    display: block;
    margin-top: 15px;
    font-size: 15px;
    font-weight: 500;
  }

  .db-card-ru {
    display: block;
    margin-top: 3px;
    color: #aeb5ba;
    font-size: 10px;
  }

  .db-card-description {
    display: block;
    min-height: 35px;
    margin-top: 13px;
    color: #aeb8b9;
    font-size: 10px;
    line-height: 1.6;
  }

  .db-card-footer {
    margin-top: 16px;
    padding-top: 11px;
    border-top: 1px solid #3a454d;
    color: #899499;
    font: 8px var(--mono);
  }

  .db-status {
    color: #a4b29b;
  }

  .db-system-note {
    display: flex;
    align-items: flex-start;
    gap: 13px;
    margin-top: 16px;
    padding: 15px;
    border: 1px solid #4a514d;
    border-left: 2px solid #92764e;
    background: linear-gradient(100deg, #292e2c, #20272a);
  }

  .db-note-mark {
    display: grid;
    place-items: center;
    flex: none;
    width: 22px;
    height: 22px;
    border: 1px solid #92764e;
    border-radius: 50%;
    color: #c3a477;
    font: 12px var(--mono);
  }

  .db-system-note strong {
    font: 9px var(--mono);
    color: #d2c3a6;
  }

  .db-system-note p {
    margin: 8px 0 0;
  }

  .db-back {
    padding: 9px 12px;
    margin-bottom: 15px;
    color: #c5b18c;
    background: #222a2f;
    border: 1px solid #536069;
    border-radius: 3px;
    text-align: left;
    font: 9px var(--mono);
    transition: .2s;
  }

  .db-back:hover {
    border-color: #b59a70;
    transform: translateX(-2px);
  }

  .db-back .ru {
    font: 9px var(--sans);
  }

  .db-detail-hero {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    padding: 24px;
    margin-bottom: 15px;
    border: 1px solid #59636a;
    background: linear-gradient(110deg, #2b353b, #20282d 65%, #28271f);
    box-shadow: inset 0 1px #ffffff10, 0 12px 30px #0003;
  }

  .db-detail-hero h2 {
    margin: 10px 0;
    font-size: 24px;
    font-weight: 500;
  }

  .db-detail-hero p {
    max-width: 720px;
    margin-bottom: 0;
  }

  .db-detail-stamp {
    display: grid;
    place-items: center;
    flex: none;
    width: 76px;
    height: 76px;
    border: 1px solid #92764e;
    color: #c3a477;
    font: 19px var(--mono);
    text-align: center;
    box-shadow: inset 0 0 20px #92764e12;
  }

  .db-detail-stamp span {
    font-size: 8px;
    letter-spacing: 2px;
  }

  .db-detail-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 13px;
  }

  .db-detail-grid .panel {
    grid-column: auto;
  }

  .db-detail-grid .panel p {
    line-height: 1.7;
  }

  .db-state,
  .db-link-note {
    display: inline-block;
    padding: 7px 9px;
    border: 1px solid #59634f;
    color: #a9b79f;
    background: #252e2a;
    font: 8px var(--mono);
    letter-spacing: .6px;
  }

  .db-fields-panel {
    grid-column: 1 / -1 !important;
  }

  .db-field {
    display: grid;
    grid-template-columns: 35px minmax(0, 1fr) 120px;
    align-items: center;
    gap: 10px;
    min-height: 42px;
    padding: 8px 10px;
    border-top: 1px solid #3a454d;
    font-size: 10px;
  }

  .db-field-number {
    color: #a88d61;
    font: 9px var(--mono);
  }

  .db-field-type {
    color: #78858a;
    text-align: right;
    font: 7px var(--mono);
  }

  .db-common-fields {
    margin-top: 15px;
    padding: 14px;
    border-left: 2px solid #92764e;
    background: #20272a;
  }

  .db-common-fields strong {
    color: #d2c3a6;
    font: 9px var(--mono);
  }

  .db-common-fields p {
    margin: 9px 0 0;
  }

  .db-card[hidden] {
    display: none;
  }

  @media (max-width: 760px) {
    .db-summary {
      align-items: flex-start;
      padding: 17px;
    }

    .db-count {
      min-width: 70px;
      padding-left: 12px;
    }

    .db-count strong {
      font-size: 27px;
    }

    .db-toolbar {
      grid-template-columns: 1fr;
      gap: 9px;
    }

    .db-grid,
    .db-detail-grid {
      grid-template-columns: 1fr;
    }

    .db-detail-grid .panel,
    .db-fields-panel {
      grid-column: 1 !important;
    }

    .db-detail-hero {
      padding: 17px;
    }

    .db-detail-hero h2 {
      font-size: 20px;
    }

    .db-detail-stamp {
      width: 55px;
      height: 55px;
      font-size: 15px;
    }

    .db-field {
      grid-template-columns: 25px minmax(0, 1fr);
    }

    .db-field-type {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .db-overview,
    .db-detail {
      animation: none;
    }
  }
`;

document.head.appendChild(databaseStyles);

/* GLOBAL NAVIGATION */

document.querySelectorAll('.nav').forEach(button => {
  button.addEventListener('click', () => go(button.dataset.page));
});

$('#home').addEventListener('click', event => {
  event.preventDefault();
  go('dashboard');
});

document.querySelector('[data-page="profile"]').addEventListener('click', () => go('profile'));

$('#mobileMenu').addEventListener('click', () => {
  $('#sidebar').classList.toggle('open');
});

function tick() {
  $('#clock').textContent = new Date().toLocaleTimeString('en-GB', {
    hour12: false
  });
}

tick();
setInterval(tick, 1000);

if (sessionStorage.getItem('dapPreview') === '1') {
  enter();
}

/* =========================================================
   DAP BUILD 04.0 — PERSONNEL REGISTRY
   Append this block to the end of core.js
========================================================= */

let selectedPersonnel = null;

const personnel = [
  ['DAP-001','Oliver Grant',48,'CA','Руководитель центрального управления','V','portraits/DAP-001-oliver-grant.jpg'],
  ['DAP-002','Ethan Cole',43,'CA','Заместитель руководителя центрального управления','V','portraits/DAP-002-sophie-weber.jpg'],
  ['DAP-003','Nathaniel Brooks',41,'OP','Директор оперативной деятельности','IV','portraits/DAP-003-nathaniel-brooks.jpg'],
  ['DAP-004','Adrian Keller',46,'RS','Директор научных исследований','IV','portraits/DAP-004-evelyn-shaw.jpg'],
  ['DAP-005','Marcus Reed',45,'SEC','Директор управления безопасности','IV','portraits/DAP-005-marcus-reed.jpg'],
  ['DAP-006','Thomas Adler',52,'CD','Директор управления содержания','IV','portraits/DAP-006-thomas-adler.jpg'],
  ['DAP-007','Noah Fischer',39,'IC','Директор внутреннего контроля','IV','portraits/DAP-007-claire-whitaker.jpg'],
  ['DAP-008','Gabriel Costa',44,'MD','Директор медицинского обеспечения','IV','portraits/DAP-008-gabriel-costa.jpg'],
  ['DAP-009','Sophie Weber',32,'OP','Оперативный сотрудник','III','portraits/DAP-009-ethan-cole.jpg'],
  ['DAP-010','Maya Bennett',29,'RS','Научный аналитик','III','portraits/DAP-010-maya-bennett.jpg'],
  ['DAP-011','Evelyn Shaw',37,'SEC','Руководитель службы безопасности','III','portraits/DAP-011-adrian-keller.jpg'],
  ['DAP-012','Isabelle Laurent',31,'MD','Медицинский сотрудник','III','portraits/DAP-012-isabelle-laurent.jpg'],
  ['DAP-013','Claire Whitaker',40,'CD','Специалист по содержанию объектов','III','portraits/DAP-013-noah-fischer.jpg'],
  ['DAP-014','Elena Moreau',36,'AD','Кадровый координатор','III','portraits/DAP-014-elena-moreau.jpg'],
  ['DAP-015','Amelia Hayes',28,'RAD','Архивариус','III','portraits/DAP-015-lucas-bennett.jpg'],
  ['DAP-016','Lucas Bennett',27,'IC','Специалист по внутреннему контролю','III','portraits/DAP-016-amelia-hayes.jpg']
];

/* PERSONNEL DIRECTORY */

function personnelIndex() {
  const departments = [...new Set(personnel.map(p => p[3]))];

  return `
    <div class="personnel-view">

      <button class="db-back" id="dbBack">
        ← BACK TO REGISTRY INDEX
        <span class="ru">Вернуться к индексу реестров</span>
      </button>

      <div class="db-summary">
        <div>
          <span class="eyebrow-left">CENTRAL PERSONNEL REGISTRY · 2003</span>
          <h2>
            Personnel Directory
            <span class="ru">Кадровый каталог</span>
          </h2>
          <p>
            Approved central staff directory.
            Select a record to open the personnel file.
            <span class="ru">
              Утверждённый список центрального персонала.
              Выберите сотрудника, чтобы открыть личное дело.
            </span>
          </p>
        </div>

        <div class="db-count">
          <strong>16</strong>
          <span>PERSONNEL</span>
          <small>СОТРУДНИКОВ</small>
        </div>
      </div>

      <div class="personnel-filters">

        <input
          id="personnelSearch"
          type="search"
          placeholder="Search by name or personnel ID..."
        >

        <select id="personnelDir">
          <option value="">All directorates / Все управления</option>
          ${departments.map(d => `
            <option value="${d}">${d}</option>
          `).join('')}
        </select>

        <select id="personnelClearance">
          <option value="">All clearance levels / Все уровни допуска</option>
          <option value="V">V</option>
          <option value="IV">IV</option>
          <option value="III">III</option>
        </select>

        <span id="personnelResults">16 RECORDS</span>

      </div>

      <div class="personnel-grid" id="personnelGrid">

        ${personnel.map(p => `
          <button
            class="person-card"
            data-person="${p[0]}"
            data-search="${(p[0] + ' ' + p[1] + ' ' + p[3] + ' ' + p[4]).toLowerCase()}"
            data-dir="${p[3]}"
            data-clearance="${p[5]}"
          >

            <img
              src="${p[6]}"
              alt="Portrait of ${p[1]}"
              loading="lazy"
            >

            <span class="person-card-info">

              <span class="person-id">${p[0]} · ${p[3]}</span>

              <strong>${p[1]}</strong>

              <span class="person-role">${p[4]}</span>

              <span class="person-meta">
                AGE ${p[2]} · CLEARANCE ${p[5]}
              </span>

            </span>
          </button>
        `).join('')}

      </div>
    </div>
  `;
}

/* INDIVIDUAL PERSONNEL FILE */

function personnelDetail(id) {
  const p = personnel.find(x => x[0] === id);

  if (!p) {
    selectedPersonnel = null;
    return personnelIndex();
  }

  return `
    <div class="personnel-view">

      <button class="db-back" id="personnelBack">
        ← BACK TO PERSONNEL DIRECTORY
        <span class="ru">Вернуться к кадровому каталогу</span>
      </button>

      <div class="person-file">

        <div class="person-file-photo">
          <img src="${p[6]}" alt="Portrait of ${p[1]}">
        </div>

        <div class="person-file-main">

          <span class="eyebrow-left">
            PERSONNEL FILE · ${p[0]} · 2003
          </span>

          <h2>
            ${p[1]}
            <span class="ru">Личное дело сотрудника</span>
          </h2>

          <div class="person-file-status">
            CENTRAL STAFF · RECORD REGISTERED
          </div>

          <dl class="person-data">

            <dt>Personnel ID
              <span class="ru">Идентификатор</span>
            </dt>
            <dd>${p[0]}</dd>

            <dt>Age
              <span class="ru">Возраст</span>
            </dt>
            <dd>${p[2]}</dd>

            <dt>Directorate
              <span class="ru">Управление</span>
            </dt>
            <dd>${p[3]}</dd>

            <dt>Position
              <span class="ru">Должность</span>
            </dt>
            <dd>${p[4]}</dd>

            <dt>Clearance level
              <span class="ru">Уровень допуска</span>
            </dt>
            <dd>${p[5]}</dd>

            <dt>Service status
              <span class="ru">Служебный статус</span>
            </dt>
            <dd>NOT LOADED</dd>

            <dt>Family links
              <span class="ru">Родственные связи</span>
            </dt>
            <dd>NOT LOADED</dd>

            <dt>Service history
              <span class="ru">История службы</span>
            </dt>
            <dd>NOT LOADED</dd>

          </dl>

          <div class="person-file-actions">
            <button class="db-back" id="printPersonnel">
              PRINT PERSONNEL FILE · ПЕЧАТЬ ДОСЬЕ
            </button>
          </div>

        </div>
      </div>
    </div>
  `;
}

/* CONNECT PERSONNEL TO DATABASE */

const originalDatabaseDetail = databaseDetail;

databaseDetail = function(id) {
  if (id === 'personnel') {
    return selectedPersonnel
      ? personnelDetail(selectedPersonnel)
      : personnelIndex();
  }

  return originalDatabaseDetail(id);
};

/* DATABASE AND PERSONNEL CONTROLS */

bindDatabaseControls = function() {

  const search = $('#dbSearch');
  const grid = $('#dbGrid');

  if (search && grid) {
    search.addEventListener('input', () => {

      const query = search.value.trim().toLowerCase();
      let visible = 0;

      grid.querySelectorAll('[data-db]').forEach(card => {

        const db = databases.find(
          item => item.id === card.dataset.db
        );

        const content = [
          db.name,
          db.ru,
          db.code,
          db.description,
          db.translation
        ].join(' ').toLowerCase();

        const match = content.includes(query);

        card.hidden = !match;

        if (match) visible++;
      });

      $('#dbResults').textContent =
        `${visible} REGISTRIES FOUND`;
    });

    grid.querySelectorAll('[data-db]').forEach(card => {
      card.addEventListener('click', () => {
        selectedDatabase = card.dataset.db;
        selectedPersonnel = null;
        render();
      });
    });
  }

  const back = $('#dbBack');

  if (back) {
    back.addEventListener('click', () => {
      selectedDatabase = null;
      selectedPersonnel = null;
      render();
    });
  }

  const personnelBack = $('#personnelBack');

  if (personnelBack) {
    personnelBack.addEventListener('click', () => {
      selectedPersonnel = null;
      render();
    });
  }

  const ps = $('#personnelSearch');
  const pd = $('#personnelDir');
  const pc = $('#personnelClearance');
  const pg = $('#personnelGrid');

  const filterPersonnel = () => {

    if (!pg) return;

    const query = (ps?.value || '').trim().toLowerCase();
    const department = pd?.value || '';
    const clearance = pc?.value || '';

    let visible = 0;

    pg.querySelectorAll('[data-person]').forEach(card => {

      const match =
        card.dataset.search.includes(query) &&
        (!department || card.dataset.dir === department) &&
        (!clearance || card.dataset.clearance === clearance);

      card.hidden = !match;

      if (match) visible++;
    });

    const result = $('#personnelResults');

    if (result) {
      result.textContent = `${visible} RECORDS`;
    }
  };

  [ps, pd, pc].forEach(element => {
    if (element) {
      element.addEventListener(
        element === ps ? 'input' : 'change',
        filterPersonnel
      );
    }
  });

  if (pg) {
    pg.querySelectorAll('[data-person]').forEach(card => {
      card.addEventListener('click', () => {
        selectedPersonnel = card.dataset.person;
        render();
      });
    });
  }

  const print = $('#printPersonnel');

  if (print) {
    print.addEventListener('click', () => window.print());
  }
};

/* PERSONNEL VISUAL DESIGN */

const personnelStyles = document.createElement('style');

personnelStyles.textContent = `

  .personnel-view {
    animation: dbAppear .35s ease both;
  }

  .personnel-filters {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr auto;
    gap: 10px;
    margin: 16px 0;
    padding: 13px;
    background: #1c2328;
    border: 1px solid #3e4a51;
  }

  .personnel-filters input,
  .personnel-filters select {
    min-width: 0;
    width: 100%;
    padding: 11px;
    color: var(--paper);
    background: #151b1f;
    border: 1px solid #48545b;
    border-radius: 3px;
    font: 10px var(--sans);
  }

  .personnel-filters span {
    align-self: center;
    color: #b59a70;
    font: 8px var(--mono);
    white-space: nowrap;
  }

  .personnel-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  }

  .person-card {
    overflow: hidden;
    padding: 0;
    text-align: left;
    color: var(--paper);
    background: linear-gradient(145deg, #273138, #1c2429);
    border: 1px solid #465159;
    border-radius: 4px;
    transition: .2s;
  }

  .person-card:hover {
    transform: translateY(-3px);
    border-color: #a88d61;
    box-shadow: 0 12px 25px #0004;
  }

  .person-card[hidden] {
    display: none;
  }

  .person-card img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 4.5;
    object-fit: cover;
    object-position: top center;
    background: #171d21;
    border-bottom: 1px solid #465159;
  }

  .person-card-info {
    display: block;
    padding: 12px;
  }

  .person-id {
    display: block;
    color: #b59a70;
    font: 8px var(--mono);
    letter-spacing: .7px;
  }

  .person-card strong {
    display: block;
    margin: 8px 0 5px;
    font-size: 13px;
    font-weight: 500;
  }

  .person-role {
    display: block;
    min-height: 32px;
    color: #aeb8b9;
    font-size: 9px;
    line-height: 1.5;
  }

  .person-meta {
    display: block;
    margin-top: 10px;
    padding-top: 9px;
    border-top: 1px solid #3a454d;
    color: #9aa5a7;
    font: 8px var(--mono);
  }

  .person-file {
    display: grid;
    grid-template-columns: minmax(230px, .75fr) minmax(0, 1.5fr);
    gap: 22px;
    padding: 22px;
    background: linear-gradient(130deg, #273138, #1c2429);
    border: 1px solid #536069;
  }

  .person-file-photo img {
    display: block;
    width: 100%;
    max-height: 520px;
    object-fit: cover;
    object-position: top center;
    border: 1px solid #59636a;
  }

  .person-file-main h2 {
    margin: 10px 0;
    font-size: 24px;
    font-weight: 500;
  }

  .person-file-status {
    display: inline-block;
    padding: 7px 9px;
    border: 1px solid #59634f;
    color: #a9b79f;
    background: #252e2a;
    font: 8px var(--mono);
  }

  .person-data {
    display: grid;
    grid-template-columns: minmax(130px, .8fr) minmax(0, 1.2fr);
    margin: 18px 0 0;
  }

  .person-data dt,
  .person-data dd {
    margin: 0;
    padding: 10px 8px;
    border-bottom: 1px solid #3a454d;
    font-size: 10px;
  }

  .person-data dt {
    color: #aeb8b9;
  }

  .person-data dt .ru {
    display: block;
  }

  .person-data dd {
    color: #e0d7c8;
  }

  .person-file-actions {
    margin-top: 16px;
  }

  @media print {
    body * {
      visibility: hidden !important;
    }

    .person-file,
    .person-file * {
      visibility: visible !important;
    }

    .person-file {
      position: absolute;
      inset: 0;
      width: 100%;
      color: #111;
      background: #fff;
      border: 0;
    }

    .person-file-main h2,
    .person-data dd,
    .person-data dt {
      color: #111;
    }

    .person-file-actions {
      display: none;
    }

    .person-file-photo img {
      max-height: 240px;
    }
  }

  @media (max-width: 900px) {
    .personnel-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (max-width: 760px) {
    .personnel-filters {
      grid-template-columns: 1fr;
    }

    .personnel-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .person-file {
      grid-template-columns: 1fr;
      padding: 14px;
    }

    .person-file-photo img {
      max-height: 360px;
      width: min(100%, 320px);
      margin: auto;
    }

    .person-data {
      grid-template-columns: 1fr;
    }

    .person-data dd {
      padding-top: 0;
    }
  }

`;

document.head.appendChild(personnelStyles);

/* END BUILD 04.0 */

/* =========================================================
   BUILD 05.0 — EXPANDED PERSONNEL FILES
   ========================================================= */

const personnelProfiles = {
  'DAP-001': {
    fullName: 'Oliver James Grant',
    birth: '17 March 1955',
    birthplace: 'Manchester, United Kingdom',
    citizenship: 'British',
    languages: 'English, French, German',
    education: [
      '1973–1977 · University of Manchester',
      'Degree: Public Administration and International Relations'
    ],
    recruitment: '12 September 1981',
    appointment: '1997',
    background: `Before joining DAP, Grant worked in the administrative
      sector of a British governmental institution. His previous
      professional record was reviewed during recruitment.`,
    career: [
      ['1981', 'Administrative Records Officer'],
      ['1985', 'Central Documentation Coordinator'],
      ['1989', 'Regional Administration Supervisor'],
      ['1993', 'Deputy Director of Central Administration'],
      ['1997', 'Director of Central Administration']
    ],
    personality: `Reserved, methodical and highly disciplined.
      Prefers written instructions to verbal agreements.
      Rarely displays emotion in professional settings.
      Expects strict adherence to established procedures.`,
    evaluation: `Considered one of the most reliable administrative
      officers within the central apparatus. Demonstrates strong
      organizational discipline and a pronounced preference for
      maintaining direct oversight of critical processes.

      Delegates authority reluctantly. No significant breaches
      of professional discipline have been recorded.`,
    medical: 'NOT LOADED',
    family: 'NOT LOADED',
    notes: 'INTERNAL EVALUATION · ACCESS LEVEL IV',
    attachments: []
  }
};

const originalPersonnelDetailV05 = personnelDetail;

personnelDetail = function(id) {
  const p = personnel.find(x => x[0] === id);

  if (!p) return originalPersonnelDetailV05(id);

  const profile = personnelProfiles[id] || {};
  const missing = 'NOT LOADED';

  const field = (value) => value || missing;

  const list = (items) => {
    if (!items || !items.length) {
      return `<div class="pf-empty">NOT LOADED</div>`;
    }

    return `<ul class="pf-list">
      ${items.map(item => `<li>${item}</li>`).join('')}
    </ul>`;
  };

  const career = (items) => {
    if (!items || !items.length) {
      return `<div class="pf-empty">NOT LOADED</div>`;
    }

    return `<div class="pf-career">
      ${items.map(item => `
        <div class="pf-career-row">
          <strong>${item[0]}</strong>
          <span>${item[1]}</span>
        </div>
      `).join('')}
    </div>`;
  };

  const section = (id, title, ru, content, classification = '') => `
    <section class="pf-section" id="pf-${id}">
      <div class="pf-section-heading">
        <div>
          <span>${title}</span>
          <small>${ru}</small>
        </div>
        ${classification
          ? `<em>${classification}</em>`
          : ''}
      </div>
      <div class="pf-section-content">${content}</div>
    </section>
  `;

  return `
    <div class="personnel-view pf-view">

      <button class="db-back" id="personnelBack">
        ← BACK TO PERSONNEL DIRECTORY
        <span class="ru">Вернуться к кадровому каталогу</span>
      </button>

      <div class="pf-document">

        <header class="pf-header">
          <div>
            <span class="eyebrow-left">
              DEPARTMENT OF ANOMALOUS PHENOMENA
            </span>
            <h2>Personnel File</h2>
            <span class="ru">Личное дело сотрудника</span>
          </div>

          <div class="pf-header-code">
            <strong>${p[0]}</strong>
            <span>REVISION · 2003</span>
            <span>DOCUMENT TYPE · HR-01</span>
          </div>
        </header>

        <div class="pf-classification">
          <span>INTERNAL DOCUMENT</span>
          <span>PERSONNEL RECORD</span>
          <span>LEVEL ${p[5]}</span>
        </div>

        <div class="pf-identity">
          <div class="pf-portrait">
            <img src="${p[6]}" alt="${p[1]}">
            <span>IDENTIFICATION PHOTOGRAPH</span>
          </div>

          <div class="pf-identity-info">
            <span class="eyebrow-left">REGISTERED PERSONNEL</span>
            <h1>${p[1]}</h1>
            <h3>${p[4]}</h3>

            <div class="pf-status">
              <span class="pf-status-dot"></span>
              ACTIVE SERVICE
            </div>

            <dl class="pf-quick-data">
              <div>
                <dt>PERSONNEL ID</dt>
                <dd>${p[0]}</dd>
              </div>
              <div>
                <dt>AGE</dt>
                <dd>${p[2]}</dd>
              </div>
              <div>
                <dt>DIRECTORATE</dt>
                <dd>${p[3]}</dd>
              </div>
              <div>
                <dt>CLEARANCE</dt>
                <dd>${p[5]}</dd>
              </div>
            </dl>
          </div>
        </div>

        <nav class="pf-navigation">
          <a href="#pf-overview">OVERVIEW</a>
          <a href="#pf-background">BACKGROUND</a>
          <a href="#pf-career">SERVICE HISTORY</a>
          <a href="#pf-assessment">ASSESSMENT</a>
          <a href="#pf-medical">MEDICAL</a>
          <a href="#pf-notes">INTERNAL NOTES</a>
        </nav>

        ${section(
          'overview',
          '01 · GENERAL INFORMATION',
          'Общие сведения',
          `
            <dl class="pf-data">
              <dt>Full legal name</dt>
              <dd>${field(profile.fullName)}</dd>

              <dt>Date of birth</dt>
              <dd>${field(profile.birth)}</dd>

              <dt>Place of birth</dt>
              <dd>${field(profile.birthplace)}</dd>

              <dt>Citizenship</dt>
              <dd>${field(profile.citizenship)}</dd>

              <dt>Languages</dt>
              <dd>${field(profile.languages)}</dd>

              <dt>Recruitment date</dt>
              <dd>${field(profile.recruitment)}</dd>

              <dt>Current appointment</dt>
              <dd>${field(profile.appointment)}</dd>

              <dt>Service status</dt>
              <dd>ACTIVE</dd>
            </dl>
          `
        )}

        ${section(
          'background',
          '02 · EDUCATION & BACKGROUND',
          'Образование и биография',
          `
            <h4>EDUCATION</h4>
            ${list(profile.education)}
            <h4>PROFESSIONAL BACKGROUND</h4>
            <p>${field(profile.background)}</p>
          `
        )}

        ${section(
          'career',
          '03 · SERVICE HISTORY',
          'История службы',
          career(profile.career)
        )}

        ${section(
          'assessment',
          '04 · PSYCHOLOGICAL ASSESSMENT',
          'Психологическая характеристика',
          `<p>${field(profile.personality)}</p>
           <h4>INTERNAL PERFORMANCE EVALUATION</h4>
           <p>${field(profile.evaluation)}</p>`,
          'ACCESS LEVEL IV'
        )}

        ${section(
          'medical',
          '05 · MEDICAL RECORDS',
          'Медицинские сведения',
          `<p>${field(profile.medical)}</p>`,
          'RESTRICTED'
        )}

        ${section(
          'family',
          '06 · FAMILY & PERSONAL LINKS',
          'Семейные и личные связи',
          `<p>${field(profile.family)}</p>`,
          'RESTRICTED'
        )}

        ${section(
          'notes',
          '07 · INTERNAL NOTES',
          'Внутренние примечания',
          `<p>${field(profile.notes)}</p>`,
          'CONFIDENTIAL'
        )}

        ${section(
          'attachments',
          '08 · ATTACHMENTS',
          'Приложения к личному делу',
          list(profile.attachments)
        )}

        <footer class="pf-footer">
          <span>DAP · CENTRAL PERSONNEL ARCHIVE</span>
          <span>RECORD ${p[0]}</span>
          <span>2003 · END OF DOCUMENT</span>
        </footer>

        <div class="pf-actions">
          <button class="db-back" id="printPersonnel">
            PRINT PERSONNEL FILE · ПЕЧАТЬ ДОСЬЕ
          </button>
        </div>

      </div>
    </div>
  `;
};

/* BUILD 05.0 — VISUAL DESIGN */

const personnelFileStyles = document.createElement('style');

personnelFileStyles.textContent = `
  .pf-document {
    max-width: 1100px;
    margin: 18px auto;
    padding: 24px;
    color: var(--paper);
    background: linear-gradient(145deg, #20292e, #171e22);
    border: 1px solid #526068;
    box-shadow: 0 18px 50px #0004;
  }

  .pf-header {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    padding-bottom: 18px;
    border-bottom: 1px solid #53616a;
  }

  .pf-header h2 {
    margin: 9px 0 2px;
    font-size: 28px;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .pf-header-code {
    display: flex;
    flex-direction: column;
    gap: 6px;
    text-align: right;
    color: #aeb8b9;
    font: 9px var(--mono);
  }

  .pf-header-code strong {
    color: #c3a477;
    font-size: 18px;
  }

  .pf-classification {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin: 14px 0;
    padding: 9px 11px;
    color: #c2a77b;
    background: #2b2925;
    border: 1px solid #66563d;
    font: 9px var(--mono);
  }

  .pf-identity {
    display: grid;
    grid-template-columns: 210px 1fr;
    gap: 24px;
    padding: 18px 0 24px;
  }

  .pf-portrait {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #9da9ae;
    font: 8px var(--mono);
  }

  .pf-portrait img {
    width: 100%;
    height: 270px;
    object-fit: cover;
    object-position: center 25%;
    border: 1px solid #68747a;
    filter: saturate(.75);
  }

  .pf-identity-info h1 {
    margin: 9px 0;
    color: #e4dccd;
    font-size: clamp(25px, 4vw, 38px);
    letter-spacing: 1px;
  }

  .pf-identity-info h3 {
    margin: 0;
    color: #b7a17e;
    font-size: 13px;
    font-weight: 400;
  }

  .pf-status {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 18px 0;
    color: #a9b79f;
    font: 9px var(--mono);
  }

  .pf-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #8fa47d;
    box-shadow: 0 0 8px #8fa47d66;
  }

  .pf-quick-data {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 0;
  }

  .pf-quick-data dt,
  .pf-data dt {
    color: #99a7ad;
    font: 8px var(--mono);
    text-transform: uppercase;
  }

  .pf-quick-data dd,
  .pf-data dd {
    margin: 5px 0 0;
    color: #e0d7c8;
    font-size: 12px;
  }

  .pf-navigation {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 0;
    border-top: 1px solid #46535a;
    border-bottom: 1px solid #46535a;
  }

  .pf-navigation a {
    padding: 8px 10px;
    color: #bba47e;
    background: #252d31;
    border: 1px solid #48545a;
    text-decoration: none;
    font: 8px var(--mono);
  }

  .pf-navigation a:hover {
    color: #eee3d1;
    border-color: #b49a6e;
  }

  .pf-section {
    padding: 20px 0;
    border-bottom: 1px solid #3e4a50;
    scroll-margin-top: 20px;
  }

  .pf-section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 15px;
  }

  .pf-section-heading div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    color: #d2b78a;
    font: 11px var(--mono);
  }

  .pf-section-heading small {
    color: #98a5aa;
    font: 10px var(--sans);
  }

  .pf-section-heading em {
    color: #b49b74;
    font: normal 8px var(--mono);
  }

  .pf-data {
    display: grid;
    grid-template-columns: minmax(150px, .7fr) 1.3fr;
    gap: 0;
    margin: 0;
  }

  .pf-data dt,
  .pf-data dd {
    margin: 0;
    padding: 10px 8px;
    border-bottom: 1px solid #354147;
  }

  .pf-data dd {
    color: #e0d7c8;
    font-size: 11px;
  }

  .pf-section-content p {
    max-width: 850px;
    color: #d0d0c8;
    font-size: 12px;
    line-height: 1.8;
    white-space: pre-line;
  }

  .pf-section-content h4 {
    margin: 18px 0 8px;
    color: #bda47d;
    font: 9px var(--mono);
  }

  .pf-list {
    padding-left: 18px;
    color: #d0d0c8;
    font-size: 11px;
    line-height: 2;
  }

  .pf-career {
    display: grid;
    gap: 0;
  }

  .pf-career-row {
    display: grid;
    grid-template-columns: 85px 1fr;
    gap: 12px;
    padding: 12px 8px;
    border-bottom: 1px solid #354147;
    font-size: 11px;
  }

  .pf-career-row strong {
    color: #c2a77b;
    font-family: var(--mono);
  }

  .pf-empty {
    color: #8f999d;
    font: 9px var(--mono);
    letter-spacing: 1px;
  }

  .pf-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;
    padding: 18px 0 8px;
    color: #929da1;
    font: 8px var(--mono);
  }

  .pf-actions {
    padding-top: 12px;
  }

  @media (max-width: 650px) {
    .pf-document {
      padding: 14px;
    }

    .pf-identity {
      grid-template-columns: 115px 1fr;
      gap: 13px;
    }

    .pf-portrait img {
      height: 170px;
    }

    .pf-classification {
      flex-wrap: wrap;
    }

    .pf-data {
      grid-template-columns: 1fr;
    }

    .pf-data dd {
      padding-top: 0;
    }

    .pf-header h2 {
      font-size: 21px;
    }
  }

  @media print {
    body * {
      visibility: hidden !important;
    }

    .pf-document,
    .pf-document * {
      visibility: visible !important;
    }

    .pf-document {
      position: absolute;
      inset: 0;
      width: 100%;
      max-width: none;
      margin: 0;
      padding: 10mm;
      color: #111;
      background: #fff;
      border: 0;
      box-shadow: none;
    }

    .pf-document h1,
    .pf-document h2,
    .pf-document h3,
    .pf-document p,
    .pf-document dd,
    .pf-document li,
    .pf-document span,
    .pf-document dt,
    .pf-document strong {
      color: #111 !important;
    }

    .pf-navigation,
    .pf-actions,
    .db-back {
      display: none !important;
    }

    .pf-section {
      break-inside: avoid;
    }

    .pf-portrait img {
      filter: none;
    }
  }
`;

document.head.appendChild(personnelFileStyles);

/* END BUILD 05.0 */

/* BUILD 05.1 — RUSSIAN PERSONNEL FILE INTERFACE */

// Переводим содержимое досье Оливера Гранта

Object.assign(personnelProfiles['DAP-001'], {
  education: [
    '1973–1977 · Манчестерский университет',
    'Специальность: государственное управление и международные отношения'
  ],

  background: `До поступления в DAP Грант работал
    в административном секторе одного из государственных
    учреждений Великобритании. Его предыдущий
    профессиональный опыт был проверен при приёме
    на службу.`,

  career: [
    ['1981', 'Сотрудник отдела административной документации'],
    ['1985', 'Координатор центральной документации'],
    ['1989', 'Региональный административный инспектор'],
    ['1993', 'Заместитель директора центрального управления'],
    ['1997', 'Руководитель центрального управления']
  ],

  personality: `Сдержанный, методичный и дисциплинированный.
    Предпочитает письменные распоряжения устным договорённостям.
    Редко проявляет эмоции в профессиональной обстановке.
    Требует строгого соблюдения установленных процедур.`,

  evaluation: `Считается одним из наиболее надёжных административных
    руководителей центрального аппарата. Отличается высокой
    организованностью и выраженной склонностью к контролю
    ключевых процессов.

    Неохотно делегирует полномочия. Существенных нарушений
    служебной дисциплины не зарегистрировано.`,

  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · УРОВЕНЬ ДОСТУПА IV'
});

// Переводим все интерфейсные подписи

const personnelDetailBeforeRussian = personnelDetail;

personnelDetail = function(id) {
  let html = personnelDetailBeforeRussian(id);

  const translations = {
    'Personnel File': 'Личное дело',
    'INTERNAL DOCUMENT': 'ВНУТРЕННИЙ ДОКУМЕНТ',
    'PERSONNEL RECORD': 'КАДРОВАЯ ЗАПИСЬ',
    'REVISION · 2003': 'РЕДАКЦИЯ · 2003',
    'DOCUMENT TYPE · HR-01': 'ТИП ДОКУМЕНТА · HR-01',
    'IDENTIFICATION PHOTOGRAPH': 'ИДЕНТИФИКАЦИОННАЯ ФОТОГРАФИЯ',
    'REGISTERED PERSONNEL': 'ЗАРЕГИСТРИРОВАННЫЙ СОТРУДНИК',
    'ACTIVE SERVICE': 'СОСТОИТ НА СЛУЖБЕ',
    'PERSONNEL ID': 'ТАБЕЛЬНЫЙ НОМЕР',
    'AGE': 'ВОЗРАСТ',
    'DIRECTORATE': 'УПРАВЛЕНИЕ',
    'CLEARANCE': 'УРОВЕНЬ ДОПУСКА',

    'OVERVIEW': 'ОБЩИЕ СВЕДЕНИЯ',
    'BACKGROUND': 'БИОГРАФИЯ',
    'SERVICE HISTORY': 'ИСТОРИЯ СЛУЖБЫ',
    'ASSESSMENT': 'ХАРАКТЕРИСТИКА',
    'MEDICAL': 'МЕДИЦИНСКИЕ СВЕДЕНИЯ',
    'INTERNAL NOTES': 'ВНУТРЕННИЕ ПРИМЕЧАНИЯ',

    'Full legal name': 'Полное имя',
    'Date of birth': 'Дата рождения',
    'Place of birth': 'Место рождения',
    'Citizenship': 'Гражданство',
    'Languages': 'Владение языками',
    'Recruitment date': 'Дата поступления на службу',
    'Current appointment': 'Назначение на должность',
    'Service status': 'Статус службы',

    'EDUCATION': 'ОБРАЗОВАНИЕ',
    'PROFESSIONAL BACKGROUND': 'ПРОФЕССИОНАЛЬНАЯ БИОГРАФИЯ',
    'INTERNAL PERFORMANCE EVALUATION': 'ВНУТРЕННЯЯ СЛУЖЕБНАЯ ОЦЕНКА',

    'ACCESS LEVEL IV': 'УРОВЕНЬ ДОСТУПА IV',
    'RESTRICTED': 'ОГРАНИЧЕННЫЙ ДОСТУП',
    'CONFIDENTIAL': 'КОНФИДЕНЦИАЛЬНО',

    'MEDICAL RECORDS': 'МЕДИЦИНСКИЕ СВЕДЕНИЯ',
    'FAMILY & PERSONAL LINKS': 'СЕМЬЯ И ЛИЧНЫЕ СВЯЗИ',
    'ATTACHMENTS': 'ПРИЛОЖЕНИЯ',

    'NOT LOADED': 'НЕ ЗАГРУЖЕНО',
    'END OF DOCUMENT': 'КОНЕЦ ДОКУМЕНТА',
    'CENTRAL PERSONNEL ARCHIVE': 'ЦЕНТРАЛЬНЫЙ КАДРОВЫЙ АРХИВ',
    'PRINT PERSONNEL FILE': 'РАСПЕЧАТАТЬ ЛИЧНОЕ ДЕЛО'
  };

  for (const [english, russian] of Object.entries(translations)) {
    html = html.replaceAll(english, russian);
  }

  return html;
};

/* END BUILD 05.1 */

/* BUILD 05.2 — PERSONNEL FILE DAP-002 */

personnelProfiles['DAP-002'] = {
  fullName: 'Ethan Robert Cole',
  birth: '14 февраля 1960 года',
  birthplace: 'Бристоль, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский, французский, итальянский',

  education: [
    '1978–1982 · Бристольский университет',
    'Специальность: политология и государственное управление',
    'Дополнительная подготовка: международное административное право'
  ],

  recruitment: '3 мая 1984 года',
  appointment: '1998',

  background: `Итан Коул вырос в Бристоле в семье государственных
    служащих. С ранних лет проявлял интерес к политическим
    процессам, административным структурам и международным
    отношениям.

    После окончания университета работал в подразделении,
    занимавшемся межведомственной координацией и обработкой
    закрытой документации. В 1984 году прошёл отбор
    в DAP.

    Первоначально был привлечён к работе с административными
    запросами региональных отделений. Благодаря способности
    находить компромиссы между руководителями подразделений
    постепенно получил более широкие полномочия.`,

  career: [
    ['1984', 'Административный координатор'],
    ['1988', 'Старший специалист центрального аппарата'],
    ['1992', 'Начальник отдела межфилиальной координации'],
    ['1996', 'Заместитель начальника центрального управления'],
    ['1998', 'Заместитель руководителя центрального управления']
  ],

  personality: `Общительный, наблюдательный и дипломатичный.
    Умеет располагать к себе собеседников, не создавая
    впечатления излишней фамильярности.

    Предпочитает решать конфликты посредством переговоров,
    однако способен проявлять жёсткость при нарушении
    установленных распоряжений.

    В отличие от ряда руководителей центрального аппарата,
    охотно выслушивает предложения подчинённых. Обладает
    хорошей памятью на имена, обстоятельства и детали
    предыдущих служебных обсуждений.`,

  evaluation: `Коул характеризуется как эффективный посредник
    между руководящими подразделениями. Обладает выраженными
    организаторскими способностями и навыками ведения
    служебных переговоров.

    Отмечается способность сохранять рабочую эффективность
    в условиях высокой административной нагрузки.

    Руководство положительно оценивает его участие
    в координации центральных подразделений. Существенных
    дисциплинарных нарушений не зарегистрировано.`,

  medical: 'НЕ ЗАГРУЖЕНО',

  family: 'НЕ ЗАГРУЖЕНО',

  notes: `ВНУТРЕННЯЯ ОЦЕНКА · УРОВЕНЬ ДОСТУПА IV

    Рекомендуется сохранять за сотрудником полномочия
    по межведомственной координации.

    Отмечена высокая степень доверия со стороны
    руководителей нескольких центральных подразделений.`,

  attachments: []
};

/* END BUILD 05.2 */

/* =========================================================
   BUILD 05.3 — CENTRAL PERSONNEL PROFILES
   DAP-003 THROUGH DAP-016
   ========================================================= */

personnelProfiles['DAP-003'] = {
  fullName: 'Nathaniel James Brooks',
  birth: '22 января 1962 года',
  birthplace: 'Лондон, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский, немецкий',

  education: [
    '1980–1983 · Лондонский университет',
    'Специальность: управление и организационная психология',
    'Дополнительная подготовка: оперативное планирование'
  ],

  recruitment: '18 октября 1985 года',
  appointment: '1999',

  background: `До поступления в DAP Брукс проходил службу
    в административном подразделении британской государственной
    структуры. Его профессиональная деятельность была связана
    с организацией работы закрытых ведомственных подразделений.

    В DAP был принят после прохождения многоэтапного отбора.
    Первоначально занимался координацией оперативных запросов
    региональных отделений. Позднее перешёл к непосредственному
    управлению оперативной деятельностью.`,

  career: [
    ['1985', 'Младший координатор оперативных запросов'],
    ['1989', 'Оперативный координатор центрального аппарата'],
    ['1993', 'Начальник отдела оперативного планирования'],
    ['1996', 'Заместитель директора оперативной деятельности'],
    ['1999', 'Директор оперативной деятельности']
  ],

  personality: `Собранный, требовательный и склонный к прямому
    общению. Не любит неопределённости в распоряжениях
    и предпочитает получать полную информацию до принятия
    решения.

    В конфликтных ситуациях сохраняет внешнее спокойствие,
    однако отличается низкой терпимостью к профессиональной
    небрежности. Не склонен к публичному обсуждению
    внутренних проблем подразделения.`,

  evaluation: `Обладает значительным опытом организации
    оперативной деятельности. Демонстрирует высокую
    требовательность к соблюдению инструкций и сроков.

    Отмечается склонность принимать ответственность
    за решения, затрагивающие несколько подразделений.
    Рекомендован к дальнейшему сохранению руководящих
    полномочий.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · ДОПУСК IV',
  attachments: []
};


personnelProfiles['DAP-004'] = {
  fullName: 'Adrian Michael Keller',
  birth: '8 мая 1957 года',
  birthplace: 'Гамбург, Западная Германия',
  citizenship: 'Германское',
  languages: 'Немецкий, английский, французский',

  education: [
    '1976–1980 · Гамбургский университет',
    'Специальность: биология',
    '1981–1983 · Дополнительная подготовка в области медицинской биологии'
  ],

  recruitment: '6 февраля 1984 года',
  appointment: '1998',

  background: `Келлер получил образование в области биологических
    наук. До поступления в DAP участвовал в исследовательской
    работе при университетской лаборатории.

    В организацию был приглашён после рассмотрения его
    академической подготовки и опыта работы с биологическими
    материалами. В первые годы службы занимался проверкой
    исследовательской документации и координацией лабораторных
    подразделений.

    Со временем перешёл к административному руководству
    научными исследованиями центрального аппарата.`,

  career: [
    ['1984', 'Научный сотрудник'],
    ['1988', 'Старший исследовательский специалист'],
    ['1991', 'Руководитель лабораторной группы'],
    ['1995', 'Заместитель директора научных исследований'],
    ['1998', 'Директор научных исследований']
  ],

  personality: `Сдержанный, наблюдательный и рациональный.
    Склонен тщательно проверять информацию перед тем,
    как сделать вывод.

    В профессиональной среде держится отстранённо.
    Предпочитает небольшие рабочие группы и не приветствует
    вмешательство посторонних в исследовательский процесс.

    Отличается высокой требовательностью к точности
    документации.`,

  evaluation: `Высококвалифицированный специалист с выраженными
    административными способностями. Демонстрирует
    последовательность в организации исследовательской работы.

    Руководители подразделений отмечают его внимание
    к деталям и нежелание принимать неподтверждённые
    научные заключения.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · ДОПУСК IV',
  attachments: []
};


personnelProfiles['DAP-005'] = {
  fullName: 'Marcus Daniel Reed',
  birth: '11 сентября 1958 года',
  birthplace: 'Ливерпуль, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский',

  education: [
    '1976–1979 · Университет Лидса',
    'Специальность: право и государственное управление',
    'Дополнительная подготовка: организационная безопасность'
  ],

  recruitment: '21 июня 1983 года',
  appointment: '1996',

  background: `До поступления в DAP Рид работал в сфере
    государственного административного контроля. Его
    деятельность была связана с проверкой соблюдения
    внутренних регламентов и организационных требований.

    В DAP поступил в 1983 году. Первоначально занимался
    проверкой административных процедур безопасности
    центрального аппарата. Позднее был переведён
    в подразделение, ответственное за координацию
    охраны объектов организации.`,

  career: [
    ['1983', 'Инспектор административной безопасности'],
    ['1987', 'Специалист по внутренним протоколам'],
    ['1990', 'Начальник отдела контроля доступа'],
    ['1993', 'Заместитель директора управления безопасности'],
    ['1996', 'Директор управления безопасности']
  ],

  personality: `Прямолинейный, дисциплинированный и подозрительный
    к нарушениям установленного порядка. Предпочитает
    ясную структуру подчинения и не одобряет самовольных
    решений.

    В общении с подчинёнными строг, но предсказуем.
    Считает, что безопасность организации не должна
    зависеть от личных симпатий и неформальных договорённостей.`,

  evaluation: `Обладает устойчивой профессиональной репутацией.
    Демонстрирует высокую исполнительскую дисциплину
    и последовательность в применении внутренних
    регламентов.

    Отмечается склонность к избыточному контролю
    административных процессов. Серьёзных замечаний
    к качеству работы не зарегистрировано.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · ДОПУСК IV',
  attachments: []
};


personnelProfiles['DAP-006'] = {
  fullName: 'Thomas Friedrich Adler',
  birth: '4 апреля 1951 года',
  birthplace: 'Дрезден, Восточная Германия',
  citizenship: 'Германское',
  languages: 'Немецкий, английский, чешский',

  education: [
    '1969–1973 · Технический университет Дрездена',
    'Специальность: инженерная механика',
    'Дополнительная подготовка: промышленная безопасность и техническое обслуживание'
  ],

  recruitment: '9 ноября 1978 года',
  appointment: '1995',

  background: `Адлер получил инженерное образование и до поступления
    в DAP работал в техническом секторе промышленного
    предприятия.

    В организацию был принят благодаря практическому опыту
    в эксплуатации сложных технических систем. Первоначально
    занимался техническим обслуживанием инфраструктуры
    центрального комплекса.

    В дальнейшем руководил несколькими техническими
    подразделениями, после чего был назначен директором
    управления содержания.`,

  career: [
    ['1978', 'Технический специалист центрального комплекса'],
    ['1982', 'Старший инженер технического обслуживания'],
    ['1987', 'Начальник технического отдела'],
    ['1991', 'Заместитель директора управления содержания'],
    ['1995', 'Директор управления содержания']
  ],

  personality: `Практичный, немногословный и консервативный.
    Предпочитает проверенные решения экспериментальным
    методам. Не любит, когда технические специалисты
    принимают решения без предварительной проверки.

    Требователен к состоянию оборудования и дисциплине
    обслуживающего персонала. В повседневном общении
    сдержан, иногда производит впечатление человека,
    которому трудно угодить.`,

  evaluation: `Обладает значительным техническим опытом
    и хорошо ориентируется в инфраструктуре центрального
    комплекса.

    Отмечается высокая надёжность в вопросах технического
    обеспечения. Рекомендуется сохранять существующую
    систему регулярных проверок под его руководством.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · ДОПУСК IV',
  attachments: []
};


personnelProfiles['DAP-007'] = {
  fullName: 'Noah Alexander Fischer',
  birth: '19 июня 1964 года',
  birthplace: 'Цюрих, Швейцария',
  citizenship: 'Швейцарское',
  languages: 'Немецкий, английский, французский',

  education: [
    '1982–1986 · Цюрихский университет',
    'Специальность: юриспруденция',
    'Дополнительная подготовка: административное расследование'
  ],

  recruitment: '14 марта 1988 года',
  appointment: '2000',

  background: `Фишер получил юридическое образование. До поступления
    в DAP работал в сфере внутреннего аудита и проверки
    административной документации.

    В организацию был принят для работы с внутренними
    проверками центрального аппарата. На протяжении
    нескольких лет занимался расследованием нарушений
    регламентов и проверкой служебных решений.

    В 2000 году назначен директором внутреннего контроля.`,

  career: [
    ['1988', 'Специалист внутреннего аудита'],
    ['1991', 'Инспектор центрального аппарата'],
    ['1994', 'Старший специалист внутреннего контроля'],
    ['1997', 'Заместитель директора внутреннего контроля'],
    ['2000', 'Директор внутреннего контроля']
  ],

  personality: `Внимательный, принципиальный и недоверчивый.
    Склонен замечать противоречия в документации
    и задавать неудобные вопросы.

    Не стремится к популярности среди сотрудников.
    Предпочитает сохранять профессиональную дистанцию
    и избегает неформальных отношений с проверяемыми
    подразделениями.

    Отличается хорошей памятью на детали и обстоятельства
    служебных происшествий.`,

  evaluation: `Демонстрирует высокую объективность при проведении
    внутренних проверок. Последователен в оценке
    административных нарушений.

    Руководство отмечает его независимость суждений.
    Рекомендуется сохранять прямую отчётность перед
    центральным руководством.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · ДОПУСК IV',
  attachments: []
};


personnelProfiles['DAP-008'] = {
  fullName: 'Gabriel Antonio Costa',
  birth: '27 ноября 1959 года',
  birthplace: 'Порту, Португалия',
  citizenship: 'Португальское',
  languages: 'Португальский, английский, испанский, французский',

  education: [
    '1977–1983 · Университет Порту',
    'Специальность: медицина',
    'Дополнительная подготовка: организация медицинских учреждений'
  ],

  recruitment: '2 августа 1985 года',
  appointment: '1997',

  background: `Коста получил медицинское образование и несколько
    лет работал в гражданской медицинской системе.

    В DAP был приглашён для организации медицинского
    обеспечения сотрудников центрального аппарата.
    Первоначально занимался координацией медицинского
    персонала и разработкой внутренних процедур
    медицинского наблюдения.

    В дальнейшем возглавил медицинское обеспечение
    центрального комплекса.`,

  career: [
    ['1985', 'Медицинский сотрудник центрального аппарата'],
    ['1988', 'Старший медицинский специалист'],
    ['1991', 'Координатор медицинского обеспечения'],
    ['1994', 'Заместитель директора медицинского обеспечения'],
    ['1997', 'Директор медицинского обеспечения']
  ],

  personality: `Спокойный, внимательный и терпеливый.
    В общении с сотрудниками старается сохранять
    доброжелательность, но не допускает пренебрежения
    медицинскими предписаниями.

    Склонен внимательно относиться к жалобам персонала.
    Не любит административного давления на медицинские
    решения и предпочитает опираться на документированные
    наблюдения.`,

  evaluation: `Высококвалифицированный медицинский специалист
    с выраженными организационными способностями.

    Обеспечивает стабильную работу медицинского
    подразделения. Отмечается положительное отношение
    сотрудников к установленным им процедурам
    медицинского наблюдения.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'ВНУТРЕННЯЯ ОЦЕНКА · ДОПУСК IV',
  attachments: []
};


personnelProfiles['DAP-009'] = {
  fullName: 'Sophie Weber',
  birth: '3 октября 1971 года',
  birthplace: 'Базель, Швейцария',
  citizenship: 'Швейцарское',
  languages: 'Немецкий, английский, французский',

  education: [
    '1989–1992 · Базельский университет',
    'Специальность: международные отношения',
    'Дополнительная подготовка: оперативная координация'
  ],

  recruitment: '17 января 1994 года',
  appointment: '2001',

  background: `Вебер получила образование в области международных
    отношений. До поступления в DAP работала с документацией
    и административными запросами международных
    организаций.

    В DAP была принята в качестве младшего сотрудника
    оперативного подразделения. Первые годы службы
    занималась обработкой запросов, подготовкой
    служебных материалов и координацией информации
    между подразделениями.

    Позднее получила допуск к самостоятельному выполнению
    оперативных административных задач.`,

  career: [
    ['1994', 'Младший оперативный сотрудник'],
    ['1996', 'Оперативный координатор'],
    ['1998', 'Специалист оперативного подразделения'],
    ['2001', 'Оперативный сотрудник']
  ],

  personality: `Собранная, наблюдательная и осторожная.
    Не склонна к поспешным выводам и предпочитает
    проверять поступающую информацию.

    В общении вежлива, но не слишком откровенна.
    Хорошо работает с большим объёмом документации
    и сохраняет концентрацию при высокой нагрузке.

    Не любит нарушений заранее согласованного порядка.`,

  evaluation: `Показывает стабильные результаты в выполнении
    оперативных административных задач. Отличается
    внимательностью к деталям и ответственным отношением
    к служебной документации.

    Рекомендована к дальнейшему профессиональному развитию
    в оперативном направлении.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-010'] = {
  fullName: 'Maya Elizabeth Bennett',
  birth: '16 апреля 1974 года',
  birthplace: 'Эдинбург, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский, французский',

  education: [
    '1992–1995 · Эдинбургский университет',
    'Специальность: биологические науки',
    'Дополнительная подготовка: анализ исследовательских данных'
  ],

  recruitment: '8 сентября 1997 года',
  appointment: '2000',

  background: `Беннетт получила образование в области биологических
    наук. До поступления в DAP участвовала в университетских
    исследовательских проектах и занималась обработкой
    экспериментальных данных.

    В организацию поступила в 1997 году. Первоначально
    работала с исследовательской документацией, после чего
    была переведена в аналитическую группу научного
    подразделения.

    В настоящее время занимается систематизацией
    результатов исследований и подготовкой аналитических
    материалов для руководства.`,

  career: [
    ['1997', 'Младший научный специалист'],
    ['1998', 'Сотрудник исследовательской группы'],
    ['2000', 'Научный аналитик']
  ],

  personality: `Любознательная, внимательная и склонная
    к самостоятельной работе. Предпочитает сначала
    разобраться в материале, а затем обсуждать результаты.

    Иногда чрезмерно увлекается деталями и тратит
    дополнительное время на проверку уже полученных
    результатов.

    В профессиональном общении сдержанна, но охотно
    обсуждает научные вопросы с компетентными коллегами.`,

  evaluation: `Демонстрирует хорошие аналитические способности
    и внимательное отношение к исследовательской
    документации.

    Отмечается высокая аккуратность при систематизации
    данных. Рекомендовано дальнейшее развитие навыков
    подготовки сводных научных заключений.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-011'] = {
  fullName: 'Evelyn Margaret Shaw',
  birth: '9 декабря 1965 года',
  birthplace: 'Йорк, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский, французский',

  education: [
    '1983–1986 · Университет Шеффилда',
    'Специальность: криминология и право',
    'Дополнительная подготовка: организация охранных подразделений'
  ],

  recruitment: '11 мая 1989 года',
  appointment: '1999',

  background: `Шоу получила образование в области права
    и криминологии. До поступления в DAP работала
    в административном подразделении частной службы
    безопасности.

    После прохождения отбора была принята в управление
    безопасности. Первоначально занималась проверкой
    пропускного режима и внутренней документации.

    Благодаря организаторским способностям получила
    руководство отдельными группами безопасности,
    а позднее была назначена руководителем службы
    безопасности.`,

  career: [
    ['1989', 'Сотрудник службы безопасности'],
    ['1992', 'Старший сотрудник службы безопасности'],
    ['1995', 'Координатор охраны центрального комплекса'],
    ['1997', 'Заместитель руководителя службы безопасности'],
    ['1999', 'Руководитель службы безопасности']
  ],

  personality: `Решительная, собранная и требовательная.
    Не склонна доверять людям исключительно на основании
    их должности или стажа.

    Предпочитает заранее выявлять потенциальные проблемы,
    а не устранять их последствия. В общении может
    показаться холодной, однако отличается последовательностью
    и уважением к сотрудникам, выполняющим свои обязанности.

    Не терпит халатности при исполнении охранных процедур.`,

  evaluation: `Показывает высокую эффективность в организации
    повседневной работы службы безопасности. Отличается
    вниманием к дисциплине и качеству подготовки персонала.

    Отмечается способность быстро распределять обязанности
    в условиях повышенной нагрузки.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-012'] = {
  fullName: 'Isabelle Marie Laurent',
  birth: '25 июля 1972 года',
  birthplace: 'Лион, Франция',
  citizenship: 'Французское',
  languages: 'Французский, английский, немецкий',

  education: [
    '1990–1996 · Лионский университет',
    'Специальность: медицина',
    'Дополнительная подготовка: клиническая диагностика'
  ],

  recruitment: '19 февраля 1998 года',
  appointment: '2000',

  background: `Лоран получила медицинское образование во Франции.
    До поступления в DAP проходила клиническую подготовку
    и работала в медицинском учреждении.

    В организацию поступила в 1998 году. После прохождения
    внутренней подготовки была направлена в медицинское
    подразделение центрального комплекса.

    В настоящее время занимается медицинским наблюдением
    сотрудников и ведением соответствующей документации.`,

  career: [
    ['1998', 'Младший медицинский сотрудник'],
    ['1999', 'Медицинский специалист'],
    ['2000', 'Медицинский сотрудник']
  ],

  personality: `Спокойная, внимательная и профессионально
    собранная. В работе предпочитает последовательность
    и точность, не любит торопливых заключений.

    Старается сохранять нейтральность в общении
    с пациентами и не переносить личное отношение
    на профессиональные решения.

    Отличается аккуратностью при ведении медицинских
    записей.`,

  evaluation: `Демонстрирует стабильное качество медицинской
    работы и ответственное отношение к обязанностям.

    Отмечается внимательность при наблюдении за состоянием
    сотрудников и соблюдение установленных процедур
    медицинского подразделения.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-013'] = {
  fullName: 'Claire Elizabeth Whitaker',
  birth: '6 февраля 1963 года',
  birthplace: 'Кардифф, Уэльс',
  citizenship: 'Британское',
  languages: 'Английский, валлийский, французский',

  education: [
    '1981–1984 · Университет Кардиффа',
    'Специальность: право и государственное управление',
    'Дополнительная подготовка: кадровое и административное делопроизводство'
  ],

  recruitment: '7 августа 1987 года',
  appointment: '1998',

  background: `Уитакер получила образование в области права
    и государственного управления. До поступления в DAP
    работала с кадровой документацией и внутренними
    административными процедурами.

    После приёма на службу занималась проверкой
    документации, связанной с размещением и обслуживанием
    объектов организации.

    Постепенно получила опыт координации специалистов
    по содержанию объектов и была назначена на
    соответствующую должность в центральном управлении.`,

  career: [
    ['1987', 'Административный специалист'],
    ['1990', 'Координатор документации объектов'],
    ['1993', 'Старший специалист управления содержания'],
    ['1996', 'Заместитель начальника отдела содержания'],
    ['1998', 'Специалист по содержанию объектов']
  ],

  personality: `Практичная, организованная и внимательная
    к административным деталям. Предпочитает заранее
    планировать работу и не любит внезапных изменений
    в согласованных графиках.

    В общении корректна, но достаточно требовательна.
    Умеет поддерживать рабочие отношения с представителями
    разных подразделений.`,

  evaluation: `Обладает хорошими административными навыками
    и устойчивой профессиональной подготовкой.

    Демонстрирует внимательность к документации,
    связанную с эксплуатацией объектов. Рекомендована
    к дальнейшей работе в центральном управлении.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-014'] = {
  fullName: 'Elena Marie Moreau',
  birth: '13 мая 1967 года',
  birthplace: 'Нант, Франция',
  citizenship: 'Французское',
  languages: 'Французский, английский, испанский',

  education: [
    '1985–1988 · Университет Нанта',
    'Специальность: управление персоналом',
    'Дополнительная подготовка: трудовое право и кадровое делопроизводство'
  ],

  recruitment: '4 апреля 1991 года',
  appointment: '1999',

  background: `Моро получила образование в области управления
    персоналом. До поступления в DAP работала в кадровом
    отделе крупной административной организации.

    В DAP поступила в 1991 году. Первоначально занималась
    регистрацией кадровых документов, проверкой анкет
    и координацией административных запросов.

    Благодаря знанию кадровых процедур получила
    дополнительные обязанности по координации
    персонала центрального аппарата.`,

  career: [
    ['1991', 'Кадровый специалист'],
    ['1994', 'Старший специалист кадрового отдела'],
    ['1996', 'Координатор кадровой документации'],
    ['1999', 'Кадровый координатор']
  ],

  personality: `Организованная, дипломатичная и наблюдательная.
    Хорошо запоминает сотрудников, их должности
    и особенности рабочих процессов.

    Старается избегать открытых конфликтов, предпочитая
    решать административные разногласия через личные
    беседы и уточнение обстоятельств.

    Не любит небрежно оформленные документы и пропущенные
    сроки подачи отчётности.`,

  evaluation: `Показывает высокую эффективность в кадровой
    координации. Отличается внимательным отношением
    к документации и хорошим знанием внутренней
    административной структуры.

    Рекомендована к сохранению текущих полномочий.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-015'] = {
  fullName: 'Amelia Rose Hayes',
  birth: '2 августа 1975 года',
  birthplace: 'Оксфорд, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский, французский',

  education: [
    '1993–1996 · Оксфордский университет',
    'Специальность: история и архивное дело',
    'Дополнительная подготовка: систематизация закрытых документов'
  ],

  recruitment: '15 ноября 1997 года',
  appointment: '2001',

  background: `Хейс получила образование в области истории
    и архивного дела. До поступления в DAP проходила
    практическую подготовку в архивном подразделении
    университетской библиотеки.

    В организацию поступила в 1997 году. Первоначально
    занималась регистрацией и систематизацией документов
    центрального аппарата.

    В настоящее время отвечает за обработку, классификацию
    и сохранность архивных материалов в пределах
    предоставленного уровня доступа.`,

  career: [
    ['1997', 'Младший архивный сотрудник'],
    ['1999', 'Специалист архивного подразделения'],
    ['2001', 'Архивариус']
  ],

  personality: `Внимательная, терпеливая и склонная к
    самостоятельной работе. Предпочитает порядок
    и систематизацию, не любит спешки при обработке
    документов.

    Отличается хорошей памятью на структуру архивов
    и расположение материалов. В общении спокойна,
    не стремится привлекать к себе внимание.

    К вопросам сохранности документации относится
    особенно серьёзно.`,

  evaluation: `Демонстрирует высокую аккуратность при работе
    с архивными материалами. Соблюдает установленные
    правила регистрации и хранения документов.

    Отмечается хорошая способность быстро ориентироваться
    в больших массивах документации.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};


personnelProfiles['DAP-016'] = {
  fullName: 'Lucas Andrew Bennett',
  birth: '30 октября 1976 года',
  birthplace: 'Ноттингем, Великобритания',
  citizenship: 'Британское',
  languages: 'Английский, немецкий',

  education: [
    '1994–1997 · Университет Ноттингема',
    'Специальность: право',
    'Дополнительная подготовка: внутренний аудит'
  ],

  recruitment: '10 июня 1999 года',
  appointment: '2002',

  background: `Беннетт получил юридическое образование.
    До поступления в DAP работал младшим специалистом
    в административном подразделении, занимавшемся
    проверкой документации и соблюдением внутренних
    регламентов.

    В организацию поступил в 1999 году. Первоначально
    выполнял вспомогательные задачи в подразделении
    внутреннего контроля.

    После прохождения дополнительной подготовки
    получил должность специалиста по внутреннему контролю.`,

  career: [
    ['1999', 'Младший административный специалист'],
    ['2000', 'Помощник инспектора внутреннего контроля'],
    ['2002', 'Специалист по внутреннему контролю']
  ],

  personality: `Сдержанный, внимательный и несколько замкнутый.
    Предпочитает работать с документами и проверяемыми
    фактами, а не полагаться на устные объяснения.

    В профессиональном общении вежлив, но осторожен.
    Иногда чрезмерно долго проверяет детали, прежде
    чем передать заключение руководству.

    Не склонен к конфликтам, однако умеет отстаивать
    обоснованную профессиональную позицию.`,

  evaluation: `Показывает хорошие результаты в проверке
    административной документации. Отличается
    внимательностью и ответственным отношением
    к установленным процедурам.

    Рекомендуется продолжить профессиональное развитие
    в направлении внутреннего контроля.`,

  medical: 'НЕ ЗАГРУЖЕНО',
  family: 'НЕ ЗАГРУЖЕНО',
  notes: 'СЛУЖЕБНАЯ ОЦЕНКА · ДОПУСК III',
  attachments: []
};

/* END BUILD 05.3 */

/* =========================================================
   DAP-02 · РЕЕСТР АНОМАЛЬНЫХ ОБЪЕКТОВ
   BUILD 07.0 · 100 DOSSIERS · 2003
   ========================================================= */

/*
  КЛАССИФИКАТОРЫ:
  C — условия содержания:
      C-1 стандартное
      C-2 ограниченное
      C-3 изоляция
      C-4 специальное

  O — режим наблюдения:
      O-0 периодическая проверка
      O-1 регулярное наблюдение
      O-2 усиленное наблюдение
      O-3 непрерывное наблюдение

  M — медицинское сопровождение:
      M-0 не требуется
      M-1 стандартный контроль
      M-2 регулярное медицинское наблюдение
      M-3 усиленное медицинское сопровождение
      M-4 экстренный медицинский режим

  Параметры C, O и M независимы друг от друга.
  Они не заменяют категорию аномального проявления.
*/

const objectRecordsV07Source = [

/* 0001–0010 */
['Зеркало с запаздывающим отражением','DELAYED MIRROR','Пространственно-визуальное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Центральный комплекс · Корпус C · 04','14.02.1998','Манчестер, Великобритания','Нестабильное визуальное воздействие','Отражение периодически повторяет движения наблюдателя с задержкой от нескольких секунд до нескольких минут. В отдельных случаях изображение продолжает движение после того, как человек покидает поле зрения.','При испытании 22.08.2001 отражение сохранило неподвижную позу наблюдателя в течение 46 секунд после его выхода из помещения.'],
['Колокольчик без звука','SILENT BELL','Акустическое','C-2','O-1','M-2','ПОД НАБЛЮДЕНИЕМ','Филиал B-014 · Специальное хранилище','06.06.1999','Бристоль, Великобритания','Ограниченное воздействие на слуховое восприятие','При механическом воздействии объект не производит измеримого звука. Люди поблизости сообщают о коротком высокочастотном звоне, не фиксируемом приборами.','17.11.2002 наблюдатель сообщил о сохранении звукового ощущения после завершения испытания. Медицинское обследование не выявило стойких нарушений.'],
['Пепельный след','ASH TRACE','Материальное','C-2','O-2','M-2','СОДЕРЖИТСЯ','Центральный комплекс · Корпус D · Камера 12','19.09.2000','Лидс, Великобритания','Не установлено','Серые порошкообразные частицы внешне напоминают бытовой пепел, однако их структура не совпадает с исследованными образцами. При контакте с рядом поверхностей образуется тонкий налёт.','04.05.2002 повреждена внешняя упаковка контейнера. Распространения материала за пределы лабораторного стола не зафиксировано.'],
['Пустая комната','EMPTY ROOM','Пространственное','C-3','O-3','M-1','ИЗОЛИРОВАН','Филиал A-006 · Подземный сектор','02.12.2001','Гамбург, Германия','Повышенный риск при непосредственном контакте','Внутренние размеры помещения не соответствуют внешним параметрам здания. Измерения, выполненные с разных точек входа, дают несовпадающие результаты.','12.01.2002 два измерительных прибора показали разные значения глубины помещения. Повторный вход был отменён.'],
['Часы без стрелок','HANDLESS CLOCK','Временное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Центральный комплекс · Корпус B · 17','11.03.1997','Ливерпуль, Великобритания','Локальное нарушение временных измерений','Настенные часы без стрелок периодически издают щелчки. В момент проявления электронные часы в пределах одной комнаты расходятся в показаниях на несколько секунд.','08.06.2002 лабораторные часы трёх производителей показали разные значения в течение 11 минут.'],
['Стеклянная капля','GLASS DROP','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал C-009 · Архив материалов','04.08.1996','Йорк, Великобритания','Низкий','Прозрачный объект каплевидной формы сохраняет геометрию при механическом воздействии. На поверхности не обнаружено следов соединения или обработки.','15.02.2001 после переноса в другой контейнер на внутренней стенке обнаружена капля конденсата при неизменной температуре хранения.'],
['Сухой источник','DRY SPRING','Гидрологическое','C-3','O-2','M-1','ИЗОЛИРОВАН','Филиал A-021 · Нижний уровень','21.05.1995','Кардифф, Великобритания','Риск неизвестен','Участок водопроводной системы, из которого поступает вода без обнаружимого источника. Объём жидкости не соответствует параметрам трубопровода.','03.09.2002 за сутки собрано количество жидкости, превышающее расчётную вместимость участка системы.'],
['Белая нить','WHITE THREAD','Материальное','C-1','O-1','M-0','СОДЕРЖИТСЯ','Центральный комплекс · Корпус D · 06','09.10.1998','Шеффилд, Великобритания','Низкий','Тонкая белая нить не имеет обнаруживаемых концов. При разрезании образуются два фрагмента, каждый из которых сохраняет исходное свойство.','19.04.2002 после контрольного разреза длина обоих фрагментов увеличилась на одинаковую величину.'],
['Фотография лестницы','STAIRCASE PHOTO','Оптическое','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-003 · Фотолаборатория','17.01.2000','Ноттингем, Великобритания','Психологическое воздействие не подтверждено','На фотоснимке лестничной площадки периодически появляется дополнительный пролёт. Изменение фиксируется при повторной проявке копий исходного негатива.','26.07.2002 на двух копиях одного негатива обнаружены разные конфигурации лестницы.'],
['Камень с тёплой поверхностью','WARM STONE','Термическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал D-002 · Геологический блок','28.07.1994','Эдинбург, Великобритания','Низкий','Каменный фрагмент сохраняет температуру выше окружающей среды. Изменение температуры помещения не оказывает заметного влияния на поверхность объекта.','11.12.2001 зафиксировано кратковременное снижение температуры до уровня окружающей среды, после чего прежнее состояние восстановилось.'],

/* 0011–0020 */
['Коробка с внутренним эхом','INNER ECHO BOX','Акустическое','C-2','O-1','M-0','СОДЕРЖИТСЯ','Центральный комплекс · Корпус C · 11','03.04.1997','Бристоль, Великобритания','Ограниченное акустическое воздействие','Пустая деревянная коробка воспроизводит звуки, ранее произнесённые рядом с ней. Запись не совпадает с исходной громкостью и тембром.','07.10.2002 коробка воспроизвела фразу, произнесённую в помещении за двое суток до испытания.'],
['Чёрная вода','BLACK WATER','Жидкостное','C-3','O-2','M-2','СОДЕРЖИТСЯ','Филиал A-011 · Лаборатория жидкостей','22.08.1999','Глазго, Великобритания','Контакт не допускается','Непрозрачная жидкость не отражает свет и не оставляет следов на внешней поверхности сосуда. При переливании сохраняет постоянный объём.','14.03.2002 при контрольном переливании зарегистрировано кратковременное снижение массы сосуда без изменения уровня жидкости.'],
['Письмо без отправителя','UNSENT LETTER','Документальное','C-2','O-2','M-1','СОДЕРЖИТСЯ','Центральный комплекс · Архив DAP · Сектор 3','05.05.2001','Лондон, Великобритания','Психологическое воздействие','На листах появляются рукописные строки, адресованные лицам, не указанным в документах регистрации. Чернила не соответствуют известным образцам.','09.09.2002 на последнем листе появилась строка с датой, совпавшей с датой следующего планового осмотра объекта.'],
['Песочные часы с неподвижным песком','STILL HOURGLASS','Временное','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-004 · Архив приборов','13.02.1996','Оксфорд, Великобритания','Низкий','Песок внутри стеклянной колбы не перемещается при переворачивании. При этом масса содержимого остаётся стабильной.','02.02.2002 после переворота на стекле появилась линия осадка, не совпадающая с положением песка.'],
['Дверная ручка № 17','HANDLE SEVENTEEN','Пространственное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-019 · Металлическое хранилище','18.06.1998','Лестер, Великобритания','Умеренный риск при использовании','Ручка открывает дверь в помещение, не совпадающее с помещением установки. Результат зависит от положения защёлки.','30.01.2002 сотрудник открыл дверь трижды и каждый раз увидел один и тот же пустой коридор с различной длиной.'],
['Соль второго состава','SECOND SALT','Химическое','C-2','O-1','M-1','СОДЕРЖИТСЯ','Центральный комплекс · Корпус D · 03','26.11.1997','Саутгемптон, Великобритания','Раздражение при контакте','Белые кристаллы растворяются в воде, однако после испарения жидкости исходная масса образца не восстанавливается.','05.06.2002 при повторном анализе выявлен компонент, отсутствовавший в первоначальном спектре.'],
['Медная маска','COPPER MASK','Биоморфное','C-3','O-2','M-3','ИЗОЛИРОВАН','Филиал A-018 · Камера хранения 2','07.07.2000','Плимут, Великобритания','Контакт может вызвать физиологическую реакцию','Маска повторяет черты лица неизвестного человека. При приближении к лицу наблюдателя внутренняя поверхность нагревается.','21.08.2002 испытание прекращено после жалобы сотрудника на онемение кожи лица.'],
['Пыльца без растения','ROOTLESS POLLEN','Биологическое','C-2','O-2','M-2','СОДЕРЖИТСЯ','Центральный комплекс · Корпус D · Биолаборатория 5','12.04.1999','Кембридж, Великобритания','Аллергический риск','Мелкие жёлтые частицы обладают структурой пыльцы, но не связаны с известным растительным видом. Образец не прорастает.','16.05.2002 у двух сотрудников зарегистрировано кратковременное раздражение слизистых после нарушения упаковки.'],
['Лампа холодного света','COLD LAMP','Электромагнитное','C-1','O-1','M-0','СОДЕРЖИТСЯ','Филиал C-013 · Электротехнический блок','01.09.1995','Бирмингем, Великобритания','Низкий','Лампа излучает видимый свет без заметного нагрева корпуса. Потребление электроэнергии не регистрируется.','23.03.2002 освещённость увеличилась после отключения внешнего питания.'],
['Ключ без бородки','TOOTHLESS KEY','Пространственное','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал B-006 · Сейф 14','20.02.1998','Бат, Великобритания','Ограниченное воздействие','Металлический ключ не имеет рабочей бородки, но открывает отдельные замки, не имеющие общей конструкции.','10.10.2002 ключ подошёл к замку, ранее не включённому в перечень испытаний.'],
['Пустая кассета','BLANK CASSETTE','Информационное','C-1','O-1','M-0','НА ХРАНЕНИИ','Центральный комплекс · Архив аудиоматериалов','15.12.1996','Лондон, Великобритания','Низкий','Магнитная кассета не содержит видимой записи, однако воспроизводит фрагменты разговоров при использовании разных проигрывателей.','28.04.2002 воспроизведён голос сотрудника, который не участвовал в предыдущих испытаниях.'],

/* 0021–0030 */
['Серый отпечаток','GREY IMPRINT','Биологическое','C-2','O-2','M-2','СОДЕРЖИТСЯ','Филиал A-003 · Лаборатория следов','08.08.2001','Лондон, Великобритания','Контакт не рекомендуется','Отпечаток ладони сохраняется на различных поверхностях без видимого источника давления. Структура линий меняется при фотографировании.','06.02.2002 при повторной съёмке число видимых линий оказалось иным, чем при первичной фиксации.'],
['Лестничный пролёт','STAIR FLIGHT','Пространственное','C-3','O-3','M-1','ИЗОЛИРОВАН','Филиал A-009 · Восточное крыло','29.01.1998','Лидс, Великобритания','Высокий риск дезориентации','Лестничный пролёт приводит к разным этажам при неизменном направлении движения. Внешняя конструкция здания не изменяется.','18.07.2002 сотрудник вернулся на исходную площадку после подъёма на один пролёт.'],
['Чайная чашка с трещиной','CRACKED CUP','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-005 · Бытовые предметы','03.03.1994','Йорк, Великобритания','Низкий','Керамическая чашка сохраняет сквозную трещину, но жидкость внутри не вытекает. При наклоне уровень жидкости остаётся горизонтальным.','19.09.2001 чашка была обнаружена пустой, хотя масса объекта не изменилась.'],
['Комната с дождём','INDOOR RAIN','Метеорологическое','C-4','O-3','M-1','СПЕЦИАЛЬНОЕ СОДЕРЖАНИЕ','Филиал A-017 · Герметичный блок','10.10.2000','Ньюкасл, Великобритания','Высокий риск при входе','Внутри помещения периодически выпадают осадки при сухом потолке и отсутствии внешнего источника влаги. Состав жидкости соответствует дождевой воде не полностью.','11.11.2002 осадки начались при открытой двери и прекратились сразу после её закрытия.'],
['Невидимый колокол','INVISIBLE BELL','Акустическое','C-3','O-2','M-2','ИЗОЛИРОВАН','Филиал B-022 · Звуковая камера','24.04.1999','Абердин, Великобритания','Умеренный риск','Звук колокольного удара возникает без видимого источника. Направление распространения не совпадает с показаниями акустических датчиков.','01.04.2002 звук был услышан двумя сотрудниками в разных корпусах одновременно.'],
['Карандаш с обратным следом','REVERSE PENCIL','Информационное','C-1','O-1','M-0','СОДЕРЖИТСЯ','Центральный комплекс · Корпус B · 09','16.06.1997','Ковентри, Великобритания','Низкий','Карандаш оставляет графитовую линию, которая постепенно исчезает с бумаги и появляется на соседнем листе.','27.12.2001 после записи одной строки след проявился на листе, находившемся в закрытом ящике.'],
['Пластина с пульсацией','PULSING PLATE','Механическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал C-007 · Металлическая лаборатория','05.05.1998','Шеффилд, Великобритания','Умеренный риск при контакте','Металлическая пластина совершает слабые ритмичные колебания без внешнего воздействия. Частота не совпадает с известными механическими источниками.','13.03.2002 частота колебаний изменилась после перемещения объекта на соседний стол.'],
['Пятно на негативе','NEGATIVE STAIN','Оптическое','C-1','O-2','M-0','НА ХРАНЕНИИ','Филиал B-003 · Фотолаборатория','30.08.1996','Ноттингем, Великобритания','Низкий','На фотонегативе присутствует тёмное пятно, не проявляющееся при прямом осмотре плёнки. На отпечатках оно меняет положение.','02.07.2002 пятно оказалось на краю кадра, хотя исходный негатив не перемещался.'],
['Песок с металлическим блеском','METALLIC SAND','Геологическое','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал D-002 · Минеральный архив','14.02.1995','Дувр, Великобритания','Низкий','Мелкозернистый песок отражает свет как металлическая стружка, но не притягивается магнитом. Размер частиц остаётся постоянным.','20.05.2002 после промывки образец восстановил исходную массу.'],
['Запертый ящик','LOCKED DRAWER','Пространственное','C-3','O-2','M-0','ИЗОЛИРОВАН','Филиал A-012 · Архивный блок','02.02.2001','Оксфорд, Великобритания','Риск неизвестен','Ящик письменного стола не открывается обычным способом. После открытия внутри обнаруживаются предметы, не помещавшиеся в его объём.','09.12.2002 при инвентаризации найден предмет, отсутствовавший в предыдущем перечне содержимого.'],
['Зеркальная пыль','MIRROR DUST','Материальное','C-2','O-2','M-1','СОДЕРЖИТСЯ','Центральный комплекс · Корпус D · Камера 08','23.09.2000','Брайтон, Великобритания','Раздражение при контакте','Серебристая пыль отражает окружающие предметы с задержкой. При сборе частицы не оставляют следов на инструментах.','04.08.2002 после уборки в закрытом помещении обнаружен новый слой частиц.'],

/* 0031–0040 */
['Книга с лишней страницей','EXTRA PAGE','Документальное','C-1','O-1','M-0','НА ХРАНЕНИИ','Центральный комплекс · Архив DAP · Сектор 1','01.01.1998','Кембридж, Великобритания','Низкий','В переплетённой книге периодически появляется дополнительная страница. Её содержание не повторяется в копиях.','15.01.2002 обнаружена страница с текстом, отсутствовавшим в предыдущей проверке.'],
['Синий огонь','BLUE FLAME','Термическое','C-4','O-3','M-2','СПЕЦИАЛЬНОЕ СОДЕРЖАНИЕ','Филиал A-020 · Термокамера','12.12.1999','Портсмут, Великобритания','Высокий риск при контакте','Слабое синее пламя сохраняется на металлической поверхности без топлива. Температура окружающего воздуха не повышается.','17.06.2002 при попытке перекрыть доступ воздуха пламя переместилось на соседнюю поверхность.'],
['Мелодия из стены','WALL MELODY','Акустическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал B-010 · Акустический сектор','19.04.1997','Лондон, Великобритания','Психологическое воздействие не установлено','Внутри бетонной стены слышна короткая мелодия. Её источник не обнаруживается при демонтаже контрольных участков.','22.02.2002 мелодия была зафиксирована в другом помещении того же корпуса.'],
['Монета с двумя датами','DOUBLE DATE COIN','Временное','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-002 · Нумизматический архив','09.09.1996','Бат, Великобритания','Низкий','На обеих сторонах монеты присутствует разная дата чеканки. При фотографировании даты меняются местами.','05.05.2002 при контрольном осмотре обе стороны показывали одинаковый год.'],
['Деревянная кукла без лица','FACeless DOLL','Биоморфное','C-3','O-2','M-2','ИЗОЛИРОВАН','Филиал A-015 · Камера 06','31.10.2000','Ливерпуль, Великобритания','Контакт ограничен','Деревянная фигура сохраняет положение тела, но детали лица отсутствуют. После длительного наблюдения свидетели описывают разные черты.','31.10.2002 один наблюдатель сообщил о появлении рта. Фотографическая фиксация не подтвердила изменение.'],
['Мокрый след','WET FOOTPRINT','Материальное','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал B-017 · Лаборатория следов','08.03.1998','Лестер, Великобритания','Низкий','Следы влажной обуви возникают на сухом полу без видимого источника воды. Направление цепочки меняется между наблюдениями.','12.09.2002 цепочка следов закончилась у стены без дверного проёма.'],
['Стекло с тёмным краем','DARK EDGE GLASS','Оптическое','C-2','O-1','M-0','НА ХРАНЕНИИ','Филиал C-011 · Оптическая лаборатория','17.07.1995','Оксфорд, Великобритания','Низкий','Стеклянная пластина имеет тёмный край, который не определяется при измерении толщины. При взгляде под углом край расширяется.','29.01.2002 на контрольном снимке тёмная область заняла треть поверхности.'],
['Пустая бутылка','EMPTY BOTTLE','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-001 · Архив предметов','03.05.1994','Бристоль, Великобритания','Низкий','Стеклянная бутылка остаётся пустой, однако при встряхивании внутри слышен звук перемещения жидкости.','18.08.2001 звук прекратился на 24 часа, затем восстановился без изменения массы.'],
['Снег в закрытом ящике','BOX SNOW','Метеорологическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал A-004 · Климатическая камера','06.01.2001','Инвернесс, Шотландия','Умеренный риск при длительном контакте','В закрытом деревянном ящике периодически образуется тонкий слой снега. Температура внутри не опускается ниже комнатной.','03.02.2002 снег появился на внутренней стороне крышки, не коснувшись содержимого.'],
['Латунный диск','BRASS DISC','Электромагнитное','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-008 · Электролаборатория','25.05.1997','Бирмингем, Великобритания','Низкий','Диск отклоняет стрелку компаса при отсутствии измеримого магнитного поля. Направление отклонения меняется после каждого перемещения.','14.04.2002 все компасы в радиусе двух метров показали одинаковое направление, не совпадающее с севером.'],

/* 0041–0050 */
['Шёпот в трубке','TELEPHONE WHISPER','Акустическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Центральный комплекс · Корпус B · Связь','02.02.1999','Лондон, Великобритания','Психологическое воздействие','Телефонная трубка воспроизводит тихую речь при отключённой линии. Содержание сообщений не повторяется.','07.07.2002 запись разговора содержала фрагмент, произнесённый до подключения аппаратуры.'],
['Круглая тень','ROUND SHADOW','Оптическое','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-012 · Фотолаборатория','13.03.2000','Йорк, Великобритания','Низкий','На стенах появляется круглая тень без соответствующего источника света. Диаметр сохраняется при изменении освещения.','20.10.2002 тень появилась на внешней стене здания при отсутствии освещения внутри.'],
['Пластиковая карта без номера','NUMBERLESS CARD','Информационное','C-1','O-1','M-0','НА ХРАНЕНИИ','Центральный комплекс · Архив пропусков','04.04.1998','Лондон, Великобритания','Низкий','Пустая карта доступа открывает отдельные двери, не включённые в её разрешённый профиль.','11.11.2002 карта открыла дверь, замок которой был заменён за неделю до испытания.'],
['Ржавчина на чистом металле','CLEAN RUST','Химическое','C-2','O-1','M-1','СОДЕРЖИТСЯ','Филиал D-003 · Химический сектор','21.02.1996','Шеффилд, Великобритания','Контакт ограничен','Ржавый налёт возникает на очищенной поверхности нержавеющего металла. После удаления появляется повторно в течение суток.','02.06.2002 налёт образовался на инструменте из другого сплава, находившемся рядом.'],
['Перо без птицы','BIRDLESS FEATHER','Биологическое','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал C-003 · Биологический архив','16.08.1995','Кентербери, Великобритания','Низкий','Перо не соответствует известным видам птиц. При отсутствии движения воздуха периодически меняет положение.','09.09.2001 перо оказалось направлено против воздушного потока лаборатории.'],
['Дверь с обратной стороны','REVERSE DOOR','Пространственное','C-4','O-3','M-1','СПЕЦИАЛЬНОЕ СОДЕРЖАНИЕ','Филиал A-001 · Изолированный коридор','28.02.2001','Гамбург, Германия','Высокий риск дезориентации','Дверное полотно имеет ручку с обеих сторон, но открывается только при соблюдении определённой последовательности действий.','28.02.2002 после открытия дверь в течение 9 минут не соответствовала положению дверной коробки.'],
['Чёрный лёд','BLACK ICE','Термическое','C-3','O-2','M-2','ИЗОЛИРОВАН','Филиал A-016 · Холодильная камера','19.12.1998','Абердин, Шотландия','Риск при контакте','Лёд сохраняет чёрную окраску и не тает при стандартном нагревании. При контакте с металлом вызывает локальное охлаждение.','04.01.2002 на поверхности контейнера образовался иней при температуре выше нуля.'],
['Записка с чужим почерком','FOREIGN HAND','Документальное','C-1','O-1','M-1','НА ХРАНЕНИИ','Центральный комплекс · Архив DAP · Сектор 2','30.06.1999','Лондон, Великобритания','Психологическое воздействие не установлено','На чистом листе появляется короткая рукописная запись. Почерк не совпадает с образцами сотрудников, допущенных к объекту.','18.06.2002 запись содержала фамилию сотрудника, переведённого в другой филиал годом ранее.'],
['Керамический зубец','CERAMIC TOOTH','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-006 · Архив фрагментов','12.10.1994','Плимут, Великобритания','Низкий','Фрагмент керамики напоминает зуб, но не имеет биологических следов. При разрушении образует идентичные фрагменты.','22.12.2001 после механического разделения все части сохранили исходную форму.'],
['Радиоприёмник без питания','POWERLESS RADIO','Электромагнитное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-008 · Радиосектор','07.05.1997','Ньюкасл, Великобритания','Низкий','Радиоприёмник принимает передачи при отсутствии батарей и подключения к сети. Частота не соответствует доступному диапазону.','01.03.2002 прибор воспроизвёл голосовую передачу на частоте, не зарегистрированной измерительным оборудованием.'],

/* 0051–0060 */
['Мелкие часы','SMALL CLOCK','Временное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал C-010 · Архив приборов','11.11.1996','Оксфорд, Великобритания','Низкий','Карманные часы идут только в присутствии человека. После удаления наблюдателя механизм останавливается.','11.11.2002 часы продолжали идти в закрытом сейфе, когда рядом находился сотрудник за стеной.'],
['Лист без жилок','VEINLESS LEAF','Биологическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-003 · Гербарный архив','04.09.1995','Кембридж, Великобритания','Низкий','Лист сохраняет зелёную окраску без видимых жилок и не высыхает при длительном хранении.','03.04.2002 на поверхности появились тонкие линии, отсутствовавшие при первоначальной фиксации.'],
['Сухая губка','DRY SPONGE','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-004 · Архив материалов','19.02.1994','Бат, Великобритания','Низкий','Пористый материал впитывает воду, но не увеличивается в массе и объёме. После высыхания свойства сохраняются.','08.08.2001 образец удержал раствор, не изменив показателей массы.'],
['Свет в колодце','WELL LIGHT','Световое','C-3','O-2','M-1','ИЗОЛИРОВАН','Филиал A-022 · Наружный периметр','15.08.2000','Уэльс, Великобритания','Риск неизвестен','На дне заброшенного колодца наблюдается постоянный источник света. Измерение глубины не выявляет его положения.','15.08.2002 источник света сместился относительно стен колодца без изменения интенсивности.'],
['Бумажный ключ','PAPER KEY','Материальное','C-1','O-1','M-0','СОДЕРЖИТСЯ','Центральный комплекс · Корпус B · 03','23.04.1998','Лондон, Великобритания','Низкий','Вырезанный из бумаги ключ открывает один металлический замок. После использования на бумаге не остаётся следов износа.','23.04.2002 бумажный ключ открыл замок после его замены на аналогичный экземпляр.'],
['Пятно обратного света','REVERSE LIGHT','Оптическое','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-004 · Оптический сектор','01.12.1999','Брайтон, Великобритания','Низкий','Световое пятно поглощает освещение вокруг себя. При увеличении яркости помещения границы пятна становятся менее различимыми.','16.12.2002 пятно было обнаружено на внутренней стороне непрозрачной панели.'],
['Каменная ткань','STONE FABRIC','Материальное','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал C-006 · Материальная лаборатория','02.06.1997','Дувр, Великобритания','Низкий','Тканеподобный материал имеет минеральную структуру, сгибается без разрушения и сохраняет форму после снятия нагрузки.','07.05.2002 после складывания образец сохранил складку в течение 36 часов.'],
['Пустой аквариум','EMPTY AQUARIUM','Биологическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал B-015 · Биологический сектор','13.07.2001','Лондон, Великобритания','Умеренный риск при контакте','В пустом аквариуме периодически наблюдаются движения, напоминающие перемещение небольшого животного. Вода и биологические следы отсутствуют.','13.07.2002 на внутреннем стекле обнаружены следы конденсата в форме дуг.'],
['Сломанный метроном','BROKEN METRONOME','Механическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-012 · Архив механизмов','06.06.1996','Лидс, Великобритания','Низкий','Метроном без маятника воспроизводит равномерные щелчки. Темп меняется при присутствии нескольких наблюдателей.','09.09.2002 темп совпал с частотой шагов сотрудника, находившегося за пределами помещения.'],
['Красная нить на стекле','RED THREAD GLASS','Материальное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-020 · Камера хранения 5','20.10.1998','Лестер, Великобритания','Низкий','Тонкая красная линия проходит внутри стеклянной пластины. При изменении угла обзора линия остаётся неподвижной относительно наблюдателя.','30.10.2002 линия разделилась на два отрезка без повреждения стекла.'],

/* 0061–0070 */
['Серая свеча','GREY CANDLE','Термическое','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал C-005 · Материальная лаборатория','05.05.1995','Кент, Великобритания','Низкий','Свеча горит без видимого пламени, но постепенно уменьшается в объёме. Воск не образует потёков.','05.05.2002 объект уменьшился на 4 миллиметра при отсутствии видимых продуктов горения.'],
['Лицо в оконном стекле','WINDOW FACE','Оптическое','C-3','O-3','M-2','ИЗОЛИРОВАН','Филиал A-013 · Закрытая фотолаборатория','09.09.2000','Манчестер, Великобритания','Психологическое воздействие','В оконном стекле появляется отражение лица, не соответствующее находящимся рядом людям. Изображение исчезает при закрытии штор.','09.09.2002 два наблюдателя описали разные черты лица в одном и том же отражении.'],
['Деревянная дверь без петель','HINGELESS DOOR','Пространственное','C-3','O-2','M-0','ИЗОЛИРОВАН','Филиал A-005 · Западный сектор','14.04.1999','Гамбург, Германия','Риск неизвестен','Дверное полотно удерживается в проёме без креплений. При открытии за ним обнаруживается помещение, отсутствующее на планах здания.','14.04.2002 после повторного открытия помещение имело иную конфигурацию.'],
['Медный дождь','COPPER RAIN','Материальное','C-4','O-3','M-1','СПЕЦИАЛЬНОЕ СОДЕРЖАНИЕ','Филиал A-019 · Закрытая камера','18.08.2001','Портсмут, Великобритания','Высокий риск повреждения оборудования','Внутри камеры периодически появляются мелкие медные частицы, падающие с потолка. Поверхность потолка остаётся неповреждённой.','18.08.2002 количество частиц за один эпизод увеличилось вдвое.'],
['Книга с тёплыми страницами','WARM PAGES','Термическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Центральный комплекс · Архив DAP · Сектор 4','24.12.1997','Оксфорд, Великобритания','Низкий','Страницы книги сохраняют температуру выше комнатной. Нагрев распределён неравномерно и не зависит от положения тома.','24.12.2001 температура последней страницы снизилась на время осмотра и восстановилась после закрытия книги.'],
['Скоба без бумаги','PAPERLESS CLIP','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-007 · Архив мелких предметов','01.04.1994','Бат, Великобритания','Низкий','Металлическая скоба удерживает невидимый слой между своими концами. При размыкании возникает слабый звук разрываемой бумаги.','01.04.2002 звук был зафиксирован при неподвижном объекте.'],
['Туманная сфера','FOG SPHERE','Атмосферное','C-3','O-2','M-1','ИЗОЛИРОВАН','Филиал A-010 · Климатическая камера','06.06.2000','Инвернесс, Шотландия','Риск дезориентации','Внутри прозрачной сферы находится плотный туман, который не рассеивается при вращении или нагревании.','12.06.2002 туман на короткое время принял форму концентрических колец.'],
['Чёрная скрепка','BLACK PAPERCLIP','Электромагнитное','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-014 · Архив материалов','17.07.1996','Шеффилд, Великобритания','Низкий','Скрепка притягивает бумагу на расстоянии до нескольких сантиметров. Металлические предметы не реагируют на её присутствие.','17.07.2002 скрепка притянула лист через закрытую металлическую папку.'],
['Стук из пустого шкафа','EMPTY CABINET','Акустическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал B-013 · Акустический сектор','03.03.2001','Лондон, Великобритания','Психологическое воздействие','Из закрытого шкафа периодически доносится серия из трёх ударов. Внутри шкафа предметы отсутствуют.','03.03.2002 после демонтажа задней панели звук продолжал возникать.'],
['Капля на потолке','CEILING DROP','Жидкостное','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал C-015 · Лаборатория материалов','22.02.1998','Кардифф, Великобритания','Низкий','Одна капля жидкости удерживается на нижней поверхности потолочной панели. После удаления образуется повторно на прежнем месте.','22.02.2002 капля сохранилась после замены панели.'],

/* 0071–0080 */
['Пустой конверт','EMPTY ENVELOPE','Документальное','C-1','O-1','M-0','НА ХРАНЕНИИ','Центральный комплекс · Архив DAP · Сектор 5','12.12.1998','Лондон, Великобритания','Низкий','Закрытый конверт не содержит вложения, однако при взвешивании его масса меняется в зависимости от адресата на лицевой стороне.','12.12.2002 масса конверта изменилась после удаления адресной строки.'],
['Синий отпечаток пальца','BLUE FINGERPRINT','Биологическое','C-2','O-2','M-2','СОДЕРЖИТСЯ','Филиал A-002 · Лаборатория следов','07.07.2001','Манчестер, Великобритания','Контакт ограничен','Отпечаток синего цвета появляется на чистых поверхностях. Его рисунок не совпадает с базой отпечатков сотрудников.','07.07.2002 отпечаток обнаружен на внутренней стороне герметичного контейнера.'],
['Сухой колодец','DRY WELL','Пространственное','C-3','O-2','M-0','ИЗОЛИРОВАН','Филиал A-023 · Наружный периметр','10.10.1997','Уэльс, Великобритания','Риск неизвестен','Глубина колодца не соответствует длине опускаемого измерительного троса. Дно не обнаружено.','10.10.2002 трос вернулся с влажным участком, хотя контакт с водой не фиксировался.'],
['Кристалл с внутренней тенью','INNER SHADOW CRYSTAL','Оптическое','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал C-016 · Минеральный архив','01.02.1996','Дувр, Великобритания','Низкий','Внутри прозрачного кристалла видна тень, не совпадающая с внешним освещением. Её положение меняется при наблюдении разными людьми.','01.02.2002 два наблюдателя описали разные направления движения тени.'],
['Механический жук','MECHANICAL BEETLE','Механическое','C-3','O-2','M-1','ИЗОЛИРОВАН','Филиал A-007 · Камера 09','05.05.2000','Лестер, Великобритания','Умеренный риск при контакте','Небольшой металлический объект перемещается короткими рывками без видимого источника питания. Внешние детали не соответствуют известным механизмам.','05.05.2002 объект переместился после отключения всех источников вибрации.'],
['Нить с узлом посередине','CENTRAL KNOT','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-008 · Архив волокон','18.08.1995','Кентербери, Великобритания','Низкий','На нити присутствует узел, который нельзя развязать или разрезать. При натяжении узел не смещается.','18.08.2002 длина нити увеличилась без изменения положения узла.'],
['Стеклянная дверь','GLASS DOOR','Пространственное','C-3','O-2','M-0','ИЗОЛИРОВАН','Филиал A-008 · Восточный коридор','09.09.1999','Гамбург, Германия','Риск дезориентации','Прозрачная дверь открывается в коридор, который не совпадает с планировкой здания. Через стекло видна обычная стена.','09.09.2002 при открытии за дверью обнаружен участок коридора с освещением другого типа.'],
['Соль на фотографии','PHOTO SALT','Материальное','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал B-003 · Фотолаборатория','20.02.1997','Брайтон, Великобритания','Низкий','На фотобумаге образуются кристаллы соли, не повреждающие изображение. При удалении кристаллы появляются повторно.','20.02.2002 кристаллы образовали контур, отсутствовавший на исходном снимке.'],
['Звонок без кнопки','BUTTONLESS BELL','Акустическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал B-016 · Звуковая камера','30.03.2000','Бристоль, Великобритания','Психологическое воздействие','Настенный звонок с удалённой кнопкой срабатывает при приближении человека. Дальность срабатывания нестабильна.','30.03.2002 звонок сработал при отсутствии людей в здании.'],
['Лист с двумя сторонами','DOUBLE-SIDED LEAF','Биологическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-003 · Гербарный архив','14.04.1996','Кембридж, Великобритания','Низкий','Обе стороны листа имеют одинаковую структуру и окраску. При разрезании образуются две поверхности, каждая из которых сохраняет исходные признаки.','14.04.2002 на срезе обнаружена новая центральная линия.'],

/* 0081–0090 */
['Тёмная лужа','DARK PUDDLE','Жидкостное','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал A-024 · Герметичная камера','16.06.2001','Лондон, Великобритания','Контакт ограничен','На полу возникает тёмная лужа без источника жидкости. При попытке сбора поверхность остаётся сухой.','16.06.2002 лужа изменила форму после перемещения наблюдателя.'],
['Камень с пустотой','HOLLOW STONE','Геологическое','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-002 · Геологический блок','02.02.1995','Дувр, Великобритания','Низкий','Каменный фрагмент имеет внутреннюю полость, превышающую его внешние размеры по результатам измерений.','02.02.2002 акустическое исследование показало изменение резонанса без видимых повреждений.'],
['Невидимая черта','INVISIBLE LINE','Оптическое','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал B-004 · Оптический сектор','25.05.1998','Оксфорд, Великобритания','Низкий','На стене существует граница, не видимая напрямую. Её положение определяется по преломлению света и изменению тени.','25.05.2002 граница сместилась на несколько сантиметров после перекраски стены.'],
['Пластина с отпечатком ладони','PALM PLATE','Биологическое','C-2','O-2','M-2','СОДЕРЖИТСЯ','Филиал A-002 · Лаборатория следов','03.09.2000','Шеффилд, Великобритания','Контакт не допускается','На металлической пластине сохраняется отпечаток ладони, который не удаляется химическими средствами. Температура участка отличается от остальной поверхности.','03.09.2002 температура отпечатка повысилась во время осмотра без контакта с человеком.'],
['Радио с одной частотой','SINGLE FREQUENCY','Электромагнитное','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-008 · Радиосектор','12.01.1997','Ньюкасл, Великобритания','Низкий','Радиоприёмник воспроизводит один и тот же сигнал независимо от настройки частоты. Сигнал не удаётся записать на магнитную ленту.','12.01.2002 длительность передачи увеличилась на 17 секунд.'],
['Керамическая дверьца','CERAMIC PANEL','Материальное','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-006 · Архив фрагментов','07.07.1994','Йорк, Великобритания','Низкий','Керамическая панель сохраняет целостность после падения с высоты, но разрушается при лёгком прикосновении влажной ткани.','07.07.2001 поверхность изменила цвет после контакта с дистиллированной водой.'],
['Тихий коридор','SILENT CORRIDOR','Акустическое','C-3','O-3','M-1','ИЗОЛИРОВАН','Филиал A-025 · Подземный сектор','11.11.2001','Гамбург, Германия','Риск дезориентации','В коридоре отсутствует эхо, даже при громких звуках. При выходе наблюдатели сообщают о кратковременном ощущении звуковой перегрузки.','11.11.2002 запись звука внутри коридора содержала слабый фон, отсутствовавший в момент записи.'],
['Пыльный силуэт','DUST SILHOUETTE','Материальное','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал B-017 · Лаборатория следов','01.03.2001','Ливерпуль, Великобритания','Контакт ограничен','На поверхности пыли возникает силуэт человека. Размеры и положение силуэта не совпадают с параметрами помещения.','01.03.2002 силуэт появился на вертикальной поверхности при отсутствии оседания пыли.'],
['Стеклянный шар с трещиной','CRACKED GLASS ORB','Оптическое','C-2','O-1','M-0','НА ХРАНЕНИИ','Филиал C-011 · Оптическая лаборатория','19.09.1997','Брайтон, Великобритания','Низкий','Шар имеет сквозную трещину, но не распадается. Внутри наблюдается отражение помещения, не совпадающее с внешним видом.','19.09.2002 в отражении обнаружен предмет, отсутствовавший в комнате.'],
['Счётчик без цифр','NUMBERLESS COUNTER','Механическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-012 · Архив механизмов','08.08.1996','Бирмингем, Великобритания','Низкий','Механический счётчик работает без циферблата. После каждого нажатия слышен щелчок, число накопленных действий определить невозможно.','08.08.2002 после сброса механизм продолжил отсчёт с прежней частотой.'],

/* 0091–0100 */
['Сухая капля','DRY DROP','Жидкостное','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал D-003 · Химический сектор','02.04.1996','Кардифф, Великобритания','Низкий','Капля прозрачного вещества сохраняет форму на горизонтальной поверхности и не растекается. При нагревании не испаряется.','02.04.2002 капля разделилась на две равные части без механического воздействия.'],
['Тень под закрытой дверью','DOOR SHADOW','Оптическое','C-2','O-2','M-0','СОДЕРЖИТСЯ','Филиал B-019 · Коридор наблюдения','15.05.1999','Лестер, Великобритания','Низкий','Под закрытой дверью появляется тень движущегося человека. Датчики движения за дверью не фиксируют присутствия.','15.05.2002 тень остановилась напротив наблюдателя и исчезла после выключения света.'],
['Медный лист с холодной серединой','COLD CENTER','Термическое','C-2','O-1','M-0','СОДЕРЖИТСЯ','Филиал C-007 · Металлическая лаборатория','28.08.1998','Шеффилд, Великобритания','Низкий','Медная пластина имеет участок постоянного охлаждения в центре. Температура краёв соответствует окружающей среде.','28.08.2002 охлаждённая зона сместилась к краю пластины на 3 сантиметра.'],
['Неподвижная занавесь','STILL CURTAIN','Механическое','C-1','O-0','M-0','НА ХРАНЕНИИ','Филиал D-005 · Бытовые предметы','04.04.1995','Йорк, Великобритания','Низкий','Тканевая занавесь не реагирует на движение воздуха, но изменяет складки при отсутствии наблюдателей.','04.04.2002 после установки камеры складки оставались неизменными в течение суток.'],
['Светящаяся пыльца','LUMINOUS POLLEN','Биологическое','C-2','O-2','M-2','СОДЕРЖИТСЯ','Филиал A-003 · Биологическая лаборатория','21.06.2000','Кембридж, Великобритания','Аллергический риск','Мелкие частицы испускают слабое свечение в темноте. При контакте с водой теряют видимую окраску, но сохраняют массу.','21.06.2002 образец начал светиться после длительного хранения в полной темноте.'],
['Ключ от несуществующей двери','NONEXISTENT KEY','Пространственное','C-3','O-2','M-0','ИЗОЛИРОВАН','Филиал A-026 · Архив замков','31.12.2000','Гамбург, Германия','Риск неизвестен','Ключ подходит к замочной скважине, отсутствующей на всех обследованных дверях комплекса. При повороте слышен звук открывающегося механизма.','31.12.2002 после поворота ключа в стене соседнего помещения открылась небольшая трещина.'],
['Пустой силуэт в кресле','EMPTY CHAIR','Биоморфное','C-3','O-3','M-3','ИЗОЛИРОВАН','Филиал A-027 · Камера наблюдения','01.01.2002','Лондон, Великобритания','Психологический риск','В кресле периодически фиксируется вмятина, соответствующая весу взрослого человека. Визуальное присутствие отсутствует.','01.01.2003 датчик нагрузки зарегистрировал изменение веса при пустом помещении.'],
['Зеркальная монета','MIRROR COIN','Оптическое','C-1','O-1','M-0','НА ХРАНЕНИИ','Филиал C-002 · Нумизматический архив','18.03.1997','Бат, Великобритания','Низкий','Поверхность монеты отражает предметы, находящиеся за спиной наблюдателя, но не отражает самого наблюдателя.','18.03.2002 на поверхности было зафиксировано отражение открытой двери, фактически закрытой.'],
['Стеклянный колос','GLASS EAR','Акустическое','C-2','O-2','M-1','СОДЕРЖИТСЯ','Филиал B-010 · Акустический сектор','27.07.1999','Абердин, Шотландия','Ограниченное воздействие','Стеклянный объект вытянутой формы усиливает звуки, возникающие за пределами помещения. Внутренние источники звука не усиливаются.','27.07.2002 объект воспроизвёл звук шагов из закрытого крыла здания.'],
['Пепельная пластина','ASH PLATE','Материальное','C-2','O-1','M-1','СОДЕРЖИТСЯ','Центральный комплекс · Корпус D · 14','06.10.1998','Лидс, Великобритания','Контакт ограничен','Тонкая пластина серого цвета образует пепельный налёт при контакте с бумагой. Сам объект при этом не уменьшается.','06.10.2002 после контакта с архивным листом на нём появился налёт, не поддающийся удалению.'],
['Комната с обратным окном','REVERSE WINDOW','Пространственное','C-4','O-3','M-2','СПЕЦИАЛЬНОЕ СОДЕРЖАНИЕ','Филиал A-028 · Изолированный блок','30.12.2001','Гамбург, Германия','Высокий риск дезориентации','Окно помещения показывает внешний вид другой части здания. Изменения за стеклом не совпадают с погодой и временем суток снаружи.','30.12.2002 за окном наблюдалось освещение, соответствующее утреннему времени, хотя испытание проходило ночью.']

];

/* СОЗДАНИЕ ПОЛНЫХ ДАННЫХ ДЛЯ ДОСЬЕ */

const objectRecordsV07 = objectRecordsV07Source.map((row, index) => {
  const number = String(index + 1).padStart(4, '0');
  const id = `DAP-OBJ-2003-${number}`;

  const [
    name, designation, category, cClass, oClass, mClass,
    status, location, registration, origin, threat,
    phenomenon, incident
  ] = row;

  const cText = {
    'C-1': 'Стандартное содержание. Объект размещается в обозначенной зоне хранения. Доступ осуществляется по обычному внутреннему разрешению. Перемещение фиксируется в журнале.',
    'C-2': 'Ограниченное содержание. Объект размещается в отдельном контейнере или помещении. Доступ разрешён назначенным сотрудникам. Любое взаимодействие предварительно регистрируется.',
    'C-3': 'Изоляция. Объект отделён от обычных рабочих помещений. Самостоятельное взаимодействие запрещено. Доступ осуществляется по письменному разрешению ответственного управления.',
    'C-4': 'Специальное содержание. Используется отдельная оборудованная зона с ограниченным числом допущенных сотрудников. Перемещение и испытания требуют согласования руководителя объекта.'
  }[cClass];

  const oText = {
    'O-0': 'Периодическая проверка состояния. Контроль проводится по утверждённому графику, результаты вносятся в журнал наблюдений.',
    'O-1': 'Регулярное наблюдение. Состояние объекта проверяется назначенным сотрудником, изменения фиксируются в отдельном журнале.',
    'O-2': 'Усиленное наблюдение. Проверки проводятся несколькими методами. Все отклонения регистрируются независимо от их предполагаемой значимости.',
    'O-3': 'Непрерывное наблюдение. Доступ к объекту контролируется постоянно. События фиксируются средствами визуального и инструментального контроля.'
  }[oClass];

  const mText = {
    'M-0': 'Специальное медицинское сопровождение не требуется. При проведении испытаний соблюдаются общие требования безопасности.',
    'M-1': 'Предусмотрен стандартный медицинский контроль сотрудников после непосредственного взаимодействия с объектом.',
    'M-2': 'Сотрудники, участвующие в испытаниях, проходят регулярный медицинский осмотр. Результаты прикладываются к протоколу исследования.',
    'M-3': 'До и после испытаний проводится медицинская оценка состояния участников. При появлении симптомов испытание немедленно прекращается.',
    'M-4': 'Действует экстренный медицинский режим. Контакт допускается только при присутствии медицинской группы и наличии подготовленного помещения.'
  }[mClass];

  const directorate = index % 5 === 0 ? 'CD' :
                      index % 5 === 1 ? 'RS' :
                      index % 5 === 2 ? 'MD' :
                      index % 5 === 3 ? 'IC' : 'AD';

  const discovery = registration;
  const photoId = `${id}-PH01`;

  return {
    id,
    name,
    designation,
    category,
    cClass,
    oClass,
    mClass,
    status,
    location,
    directorate,
    registration,
    discovery,
    origin,
    threat,

    description:
      `${phenomenon}\n\n` +
      `Объект зарегистрирован в реестре ДАП под номером ${id}. ` +
      `Первичное описание составлено по результатам осмотра и доступных материалов обнаружения. ` +
      `Внешние признаки и зафиксированные проявления подлежат уточнению по мере проведения исследований.`,

    properties:
      `${phenomenon}\n\n` +
      `На текущем этапе наблюдений устойчиво подтверждено наличие указанного проявления. ` +
      `Дополнительные закономерности не считаются установленными до получения повторяемых результатов. ` +
      `Любые новые отклонения должны фиксироваться отдельно от ранее зарегистрированных наблюдений.`,

    containment: cText,
    observation: oText,
    medical: mText,

    research:
      `Исследование проводится ответственным управлением ${directorate}. ` +
      `Первичные наблюдения внесены в регистрационные материалы. ` +
      `Повторные испытания допускаются в пределах действующего режима содержания. ` +
      `Полученные результаты не могут считаться окончательным заключением без независимой проверки.`,

    incidents:
      `${incident}\n\n` +
      `Событие внесено в историю объекта. Причинно-следственная связь с другими зарегистрированными проявлениями не установлена. ` +
      `Дополнительные сведения подлежат проверке ответственным управлением.`,

    documents: [
      `${directorate}-03-${String(index + 1).padStart(3, '0')} · Первичный регистрационный акт`,
      `RS-03-${String(index + 101).padStart(3, '0')} · Протокол наблюдения`,
      `CD-03-${String(index + 201).padStart(3, '0')} · Карта условий содержания`,
      `MD-03-${String(index + 301).padStart(3, '0')} · Медицинская отметка`
    ],

    photo: {
      id: photoId,
      src: null,
      caption: `Основной фотоматериал объекта ${id}`,
      date: 'Дата съёмки уточняется',
      place: location,
      status: 'ФОТОМАТЕРИАЛ НЕ ЗАГРУЖЕН'
    }
  };
});

let selectedObjectV07 = null;

/* КАТАЛОГ */

function objectRegistryIndexV07() {
  const cards = objectRecordsV07.map(object => `
    <button class="object-card"
      data-object="${object.id}"
      data-search="${[
        object.id, object.name, object.designation,
        object.category, object.cClass, object.oClass,
        object.mClass, object.status, object.location,
        object.directorate
      ].join(' ').toLowerCase()}">

      <span class="object-card-top">
        <span>${object.id}</span>
        <span class="object-class">${object.cClass}</span>
      </span>

      <strong>${object.name}</strong>
      <span class="object-designation">${object.designation}</span>
      <span class="object-category">${object.category}</span>

      <span class="object-class-stack">
        <span>${object.cClass}</span>
        <span>${object.oClass}</span>
        <span>${object.mClass}</span>
      </span>

      <span class="object-card-bottom">
        <span>${object.directorate}</span>
        <span class="object-status">${object.status}</span>
      </span>
    </button>
  `).join('');

  return `
    <div class="object-registry">

      <div class="object-summary">
        <div>
          <span class="eyebrow-left">DAP-02 · РЕЕСТР ОБЪЕКТОВ · 2003</span>
          <h2>Реестр аномальных объектов</h2>
          <p>
            Централизованный учёт зарегистрированных объектов,
            условий содержания, режимов наблюдения и медицинского сопровождения.
          </p>
        </div>

        <div class="object-count">
          <strong>${objectRecordsV07.length}</strong>
          <span>ДОСЬЕ В РЕЕСТРЕ</span>
        </div>
      </div>

      <div class="object-class-legend">
        <span><b>C</b> — условия содержания</span>
        <span><b>O</b> — режим наблюдения</span>
        <span><b>M</b> — медицинское сопровождение</span>
      </div>

      <div class="object-toolbar">
        <label for="objectSearchV07">ПОИСК</label>

        <input id="objectSearchV07" type="search"
          placeholder="Номер, название, категория, место...">

        <select id="objectClassFilterV07">
          <option value="">Все классы содержания</option>
          <option value="C-1">C-1 · Стандартное</option>
          <option value="C-2">C-2 · Ограниченное</option>
          <option value="C-3">C-3 · Изоляция</option>
          <option value="C-4">C-4 · Специальное</option>
        </select>

        <select id="objectStatusFilterV07">
          <option value="">Все статусы</option>
          <option value="СОДЕРЖИТСЯ">Содержится</option>
          <option value="ИЗОЛИРОВАН">Изолирован</option>
          <option value="НА ХРАНЕНИИ">На хранении</option>
          <option value="ПОД НАБЛЮДЕНИЕМ">Под наблюдением</option>
          <option value="СПЕЦИАЛЬНОЕ СОДЕРЖАНИЕ">Специальное содержание</option>
        </select>

        <span id="objectResultsV07" class="object-results">
          ${objectRecordsV07.length} ЗАПИСЕЙ
        </span>
      </div>

      <div class="object-grid" id="objectGridV07">
        ${cards}
      </div>

      <div class="object-registry-note">
        <strong>СЛУЖЕБНОЕ ПРИМЕЧАНИЕ</strong>
        <p>
          Классы C, O и M являются независимыми параметрами.
          Изменение одного параметра не означает автоматического изменения остальных.
          Доступ к полным материалам определяется уровнем допуска сотрудника.
        </p>
      </div>
    </div>
  `;
}

/* ДОСЬЕ ОБЪЕКТА */

function objectDetailV07(id) {
  const object = objectRecordsV07.find(item => item.id === id);

  if (!object) {
    selectedObjectV07 = null;
    return objectRegistryIndexV07();
  }

  const documents = object.documents.map((doc, index) => `
    <div class="object-document">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <strong>${doc}</strong>
      <small>АРХИВНАЯ ЗАПИСЬ</small>
    </div>
  `).join('');

  const photoBlock = object.photo.src
    ? `
      <figure class="object-photo">
        <img src="${object.photo.src}" alt="${object.photo.caption}">
        <figcaption>
          <strong>${object.photo.id}</strong>
          ${object.photo.caption}<br>
          Дата: ${object.photo.date}<br>
          Место: ${object.photo.place}
        </figcaption>
      </figure>
    `
    : `
      <div class="object-photo-missing">
        <div class="photo-missing-mark">НЕТ ФОТОМАТЕРИАЛА</div>
        <strong>${object.photo.id}</strong>
        <span>${object.photo.status}</span>
        <p>
          Для этого досье требуется индивидуальный архивный снимок.
          Фотография не подменяется посторонним изображением.
        </p>
        <small>
          Место съёмки: ${object.photo.place}
        </small>
      </div>
    `;

  return `
    <div class="object-dossier">

      <button class="object-back" id="objectBackV07">
        ← ВЕРНУТЬСЯ К РЕЕСТРУ
      </button>

      <section class="object-file">

        <header class="object-file-header">
          <div>
            <span class="eyebrow-left">
              DAP-02 · ${object.id} · 2003
            </span>
            <h2>${object.name}</h2>
            <span class="object-designation">${object.designation}</span>
          </div>

          <div class="object-stamp">
            DAP
            <span>OBJECT<br>RECORD</span>
          </div>
        </header>

        <div class="object-file-status">
          <span>${object.id}</span>
          <strong>${object.status}</strong>
        </div>

        <section class="object-section">
          <h3>01 · ОБЩИЕ СВЕДЕНИЯ</h3>
          <dl class="object-data">
            <dt>Регистрационный номер</dt><dd>${object.id}</dd>
            <dt>Условное обозначение</dt><dd>${object.designation}</dd>
            <dt>Дата регистрации</dt><dd>${object.registration}</dd>
            <dt>Дата обнаружения</dt><dd>${object.discovery}</dd>
            <dt>Место обнаружения</dt><dd>${object.origin}</dd>
            <dt>Ответственное управление</dt><dd>${object.directorate}</dd>
            <dt>Текущее местоположение</dt><dd>${object.location}</dd>
          </dl>
        </section>

        <section class="object-section">
          <h3>02 · КЛАССИФИКАЦИЯ И РЕЖИМЫ</h3>
          <dl class="object-data">
            <dt>Класс содержания</dt><dd>${object.cClass}</dd>
            <dt>Режим наблюдения</dt><dd>${object.oClass}</dd>
            <dt>Медицинское сопровождение</dt><dd>${object.mClass}</dd>
            <dt>Категория проявления</dt><dd>${object.category}</dd>
            <dt>Оценка опасности</dt><dd>${object.threat}</dd>
            <dt>Текущий статус</dt><dd>${object.status}</dd>
          </dl>
        </section>

        <section class="object-section">
          <h3>03 · УСЛОВИЯ СОДЕРЖАНИЯ</h3>
          <p>${object.containment}</p>
        </section>

        <section class="object-section">
          <h3>04 · РЕЖИМ НАБЛЮДЕНИЯ</h3>
          <p>${object.observation}</p>
        </section>

        <section class="object-section">
          <h3>05 · МЕДИЦИНСКОЕ СОПРОВОЖДЕНИЕ</h3>
          <p>${object.medical}</p>
        </section>

        <section class="object-section">
          <h3>06 · ОПИСАНИЕ ОБЪЕКТА</h3>
          <p>${object.description}</p>
        </section>

        <section class="object-section">
          <h3>07 · ЗАФИКСИРОВАННЫЕ СВОЙСТВА</h3>
          <p>${object.properties}</p>
        </section>

        <section class="object-section">
          <h3>08 · ИССЛЕДОВАНИЯ</h3>
          <p>${object.research}</p>
        </section>

        <section class="object-section">
          <h3>09 · ИСТОРИЯ ИНЦИДЕНТОВ</h3>
          <p>${object.incidents}</p>
        </section>

        <section class="object-section">
          <h3>10 · ФОТОМАТЕРИАЛЫ</h3>
          ${photoBlock}
        </section>

        <section class="object-section">
          <h3>11 · СВЯЗАННЫЕ ДОКУМЕНТЫ</h3>
          <div class="object-documents">${documents}</div>
        </section>

        <footer class="object-file-footer">
          <span>ДЕПАРТАМЕНТ АНОМАЛЬНЫХ ПРОЯВЛЕНИЙ</span>
          <span>ВНУТРЕННИЙ ДОКУМЕНТ · 2003</span>
          <span>${object.id}</span>
        </footer>

      </section>

      <div class="object-actions">
        <button id="printObjectV07">ПЕЧАТЬ ДОСЬЕ</button>
      </div>
    </div>
  `;
}

/* ПОДКЛЮЧЕНИЕ К СУЩЕСТВУЮЩЕЙ НАВИГАЦИИ */

const databaseDetailBeforeObjectsV07 = databaseDetail;

databaseDetail = function(id) {
  if (id === 'objects') {
    return selectedObjectV07
      ? objectDetailV07(selectedObjectV07)
      : objectRegistryIndexV07();
  }

  return databaseDetailBeforeObjectsV07(id);
};

/* УПРАВЛЕНИЕ РЕЕСТРОМ */

const bindDatabaseControlsBeforeObjectsV07 = bindDatabaseControls;

bindDatabaseControls = function() {
  bindDatabaseControlsBeforeObjectsV07();

  const grid = $('#objectGridV07');
  const search = $('#objectSearchV07');
  const classFilter = $('#objectClassFilterV07');
  const statusFilter = $('#objectStatusFilterV07');

  if (grid) {
    const filterObjects = () => {
      const query = (search?.value || '').trim().toLowerCase();
      const classValue = classFilter?.value || '';
      const statusValue = statusFilter?.value || '';

      let visible = 0;

      grid.querySelectorAll('[data-object]').forEach(card => {
        const object = objectRecordsV07.find(
          item => item.id === card.dataset.object
        );

        const matchesQuery = card.dataset.search.includes(query);
        const matchesClass = !classValue || object.cClass === classValue;
        const matchesStatus = !statusValue || object.status === statusValue;

        const match = matchesQuery && matchesClass && matchesStatus;

        card.hidden = !match;
        if (match) visible++;
      });

      const result = $('#objectResultsV07');
      if (result) result.textContent = `${visible} ЗАПИСЕЙ`;
    };

    [search, classFilter, statusFilter].forEach(element => {
      if (!element) return;

      element.addEventListener(
        element === search ? 'input' : 'change',
        filterObjects
      );
    });

    grid.querySelectorAll('[data-object]').forEach(card => {
      card.addEventListener('click', () => {
        selectedObjectV07 = card.dataset.object;
        render();
      });
    });
  }

  const back = $('#objectBackV07');
  if (back) {
    back.addEventListener('click', () => {
      selectedObjectV07 = null;
      render();
    });
  }

  const print = $('#printObjectV07');
  if (print) {
    print.addEventListener('click', () => window.print());
  }
};

/* ВИЗУАЛЬНЫЙ СТИЛЬ BUILD 07.0 */

const objectRegistryStylesV07 = document.createElement('style');

objectRegistryStylesV07.textContent = `
  .object-registry,
  .object-dossier {
    animation: dbAppear .35s ease both;
  }

  .object-summary {
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:24px;
    padding:24px;
    margin-bottom:17px;
    background:linear-gradient(110deg,#293238,#20272c 68%,#29291f);
    border:1px solid #536069;
    border-radius:4px;
  }

  .object-summary h2 {
    margin:10px 0;
    font-size:20px;
    font-weight:500;
  }

  .object-summary p {
    max-width:680px;
    margin:0;
    color:#aeb8b9;
    font-size:11px;
    line-height:1.7;
  }

  .object-count {
    min-width:115px;
    padding-left:22px;
    text-align:center;
    border-left:1px solid #59636a;
  }

  .object-count strong {
    display:block;
    color:#c3a477;
    font:36px var(--mono);
  }

  .object-count span {
    display:block;
    color:#aeb8b9;
    font:8px var(--mono);
  }

  .object-class-legend {
    display:flex;
    flex-wrap:wrap;
    gap:18px;
    padding:12px 15px;
    margin-bottom:12px;
    color:#aeb8b9;
    background:#20272c;
    border:1px solid #3e4a51;
    font:9px var(--mono);
  }

  .object-class-legend b {
    color:#c3a477;
  }

  .object-toolbar {
    display:grid;
    grid-template-columns:auto 1.5fr 1fr 1fr auto;
    align-items:center;
    gap:9px;
    padding:13px;
    margin-bottom:15px;
    background:#1c2328;
    border:1px solid #3e4a51;
  }

  .object-toolbar label {
    color:#b59a70;
    font:8px var(--mono);
  }

  .object-toolbar input,
  .object-toolbar select {
    min-width:0;
    width:100%;
    padding:10px;
    color:var(--paper);
    background:#151b1f;
    border:1px solid #48545b;
    border-radius:3px;
    font:9px var(--sans);
  }

  .object-results {
    color:#b59a70;
    font:8px var(--mono);
    white-space:nowrap;
  }

  .object-grid {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:12px;
  }

  .object-card {
    display:flex;
    flex-direction:column;
    min-width:0;
    padding:16px;
    text-align:left;
    color:var(--paper);
    background:linear-gradient(145deg,#273138,#1c2429);
    border:1px solid #465159;
    border-radius:4px;
    transition:.2s;
  }

  .object-card:hover {
    transform:translateY(-3px);
    border-color:#a88d61;
    box-shadow:0 12px 25px #0004;
  }

  .object-card[hidden] {
    display:none;
  }

  .object-card-top,
  .object-card-bottom {
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:8px;
  }

  .object-card-top {
    color:#b59a70;
    font:8px var(--mono);
  }

  .object-class {
    padding:5px 7px;
    color:#d5c4a5;
    background:#3a3930;
    border:1px solid #746448;
    font:10px var(--mono);
  }

  .object-card strong {
    margin:17px 0 4px;
    font-size:15px;
    font-weight:500;
  }

  .object-designation {
    color:#8f9b9e;
    font:8px var(--mono);
    letter-spacing:1px;
  }

  .object-category {
    margin-top:15px;
    color:#b5bec0;
    font-size:10px;
  }

  .object-class-stack {
    display:flex;
    gap:6px;
    margin-top:12px;
  }

  .object-class-stack span {
    padding:4px 6px;
    color:#d5c4a5;
    background:#30383a;
    border:1px solid #5c625c;
    font:8px var(--mono);
  }

  .object-card-bottom {
    padding-top:12px;
    margin-top:15px;
    border-top:1px solid #3a454d;
    color:#aeb8b9;
    font:8px var(--mono);
  }

  .object-status {
    color:#b7aa8d;
    text-align:right;
  }

  .object-registry-note {
    margin-top:17px;
    padding:14px 16px;
    background:#20272c;
    border-left:2px solid #a88d61;
  }

  .object-registry-note strong {
    color:#c3a477;
    font:8px var(--mono);
  }

  .object-registry-note p {
    margin:7px 0 0;
    color:#aeb8b9;
    font-size:10px;
    line-height:1.6;
  }

  .object-back {
    margin-bottom:14px;
    padding:10px 13px;
    color:#c4b18f;
    background:#20272c;
    border:1px solid #48545b;
    border-radius:3px;
    font:9px var(--mono);
  }

  .object-file {
    padding:24px;
    color:#ded7ca;
    background:linear-gradient(145deg,#273138,#1c2429);
    border:1px solid #536069;
    border-radius:4px;
  }

  .object-file-header {
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:20px;
    padding-bottom:20px;
    border-bottom:1px solid #536069;
  }

  .object-file-header h2 {
    margin:12px 0 7px;
    font-size:25px;
    font-weight:500;
  }

  .object-stamp {
    display:grid;
    place-items:center;
    width:82px;
    height:82px;
    flex-shrink:0;
    color:#c3a477;
    border:2px solid #8e7755;
    border-radius:50%;
    font:19px var(--mono);
    transform:rotate(-8deg);
  }

  .object-stamp span {
    font-size:7px;
    text-align:center;
    letter-spacing:1px;
  }

  .object-file-status {
    display:flex;
    justify-content:space-between;
    gap:12px;
    padding:12px 0;
    margin-bottom:8px;
    color:#c3a477;
    border-bottom:1px solid #3e4a51;
    font:9px var(--mono);
  }

  .object-file-status strong {
    color:#b7c1aa;
    font-weight:400;
  }

  .object-section {
    padding:17px 0;
    border-bottom:1px solid #3e4a51;
  }

  .object-section h3 {
    margin:0 0 13px;
    color:#c3a477;
    font:9px var(--mono);
    letter-spacing:.8px;
  }

  .object-section p {
    margin:0;
    color:#d0d0c9;
    font-size:11px;
    line-height:1.8;
    white-space:pre-line;
  }

  .object-data {
    display:grid;
    grid-template-columns:minmax(170px,.7fr) minmax(0,1.3fr);
    margin:0;
  }

  .object-data dt,
  .object-data dd {
    margin:0;
    padding:9px 8px;
    border-bottom:1px solid #344047;
    font-size:10px;
    line-height:1.5;
  }

  .object-data dt {
    color:#9eaaad;
  }

  .object-data dd {
    color:#e0d7c8;
  }

  .object-photo {
    margin:0;
    padding:12px;
    background:#151b1f;
    border:1px solid #48545b;
  }

  .object-photo img {
    display:block;
    width:100%;
    max-height:520px;
    object-fit:contain;
    background:#0d1114;
  }

  .object-photo figcaption {
    padding-top:10px;
    color:#aeb8b9;
    font-size:10px;
    line-height:1.8;
  }

  .object-photo figcaption strong {
    display:block;
    color:#c3a477;
    font:9px var(--mono);
  }

  .object-photo-missing {
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    gap:9px;
    padding:20px;
    background:#171e22;
    border:1px dashed #6d6554;
  }

  .photo-missing-mark {
    padding:8px 10px;
    color:#c3a477;
    border:1px solid #806c4d;
    font:9px var(--mono);
    letter-spacing:1px;
  }

  .object-photo-missing strong {
    color:#d0c2a7;
    font:10px var(--mono);
  }

  .object-photo-missing span,
  .object-photo-missing small {
    color:#9eaaad;
    font:9px var(--mono);
  }

  .object-photo-missing p {
    color:#aeb8b9;
    font-size:10px;
  }

  .object-document {
    display:grid;
    grid-template-columns:28px 1fr auto;
    align-items:center;
    gap:10px;
    padding:10px;
    border-bottom:1px solid #3e4a51;
  }

  .object-document span {
    color:#b59a70;
    font:9px var(--mono);
  }

  .object-document strong {
    font-size:10px;
    font-weight:400;
  }

  .object-document small {
    color:#879397;
    font:7px var(--mono);
  }

  .object-file-footer {
    display:flex;
    justify-content:space-between;
    flex-wrap:wrap;
    gap:10px;
    padding-top:17px;
    color:#879397;
    font:7px var(--mono);
    letter-spacing:.5px;
  }

  .object-actions {
    display:flex;
    justify-content:flex-end;
    margin-top:14px;
  }

  .object-actions button {
    padding:11px 18px;
    color:#e0d3bb;
    background:#343b37;
    border:1px solid #887653;
    border-radius:3px;
    font:9px var(--mono);
  }

  .object-actions button:hover {
    background:#41483f;
  }

  @media(max-width:900px) {
    .object-toolbar {
      grid-template-columns:1fr 1fr;
    }
    .object-grid {
      grid-template-columns:repeat(2,minmax(0,1fr));
    }
  }

  @media(max-width:600px) {
    .object-summary {
      align-items:flex-start;
      padding:16px;
    }
    .object-count {
      min-width:75px;
      padding-left:10px;
    }
    .object-count strong {
      font-size:27px;
    }
    .object-toolbar,
    .object-grid {
      grid-template-columns:1fr;
    }
    .object-file {
      padding:15px;
    }
    .object-file-header h2 {
      font-size:19px;
    }
    .object-stamp {
      width:65px;
      height:65px;
      font-size:15px;
    }
    .object-data {
      grid-template-columns:1fr;
    }
    .object-data dt {
      padding-bottom:2px;
      border-bottom:0;
    }
    .object-data dd {
      padding-top:3px;
    }
    .object-document {
      grid-template-columns:22px 1fr;
    }
    .object-document small {
      grid-column:2;
    }
  }

  @media print {
    body * {
      visibility:hidden !important;
    }
    .object-file,
    .object-file * {
      visibility:visible !important;
    }
    .object-file {
      position:absolute;
      inset:0;
      width:100%;
      padding:12px;
      color:#111 !important;
      background:#fff !important;
      border:0;
    }
    .object-file h2,
    .object-file h3,
    .object-file p,
    .object-file dt,
    .object-file dd,
    .object-file strong,
    .object-file span,
    .object-file small {
      color:#111 !important;
    }
    .object-section {
      break-inside:avoid;
      border-color:#bbb;
    }
    .object-data dt,
    .object-data dd,
    .object-document {
      border-color:#ccc;
    }
    .object-stamp {
      color:#333 !important;
      border-color:#555;
    }
    .object-photo-missing {
      border:1px solid #aaa;
    }
  }
`;

document.head.appendChild(objectRegistryStylesV07);

/* END BUILD 07.0 */

/* =========================================================
   DAP BUILD 08.0 — MAIN FACILITY PORTAL
   Three integrated sections on the main dashboard.
   Central Complex / Research Complex / International Network
   RECORD YEAR: 2003
========================================================= */

let selectedFacilitySectionV08 = null;
let selectedFacilityFloorV08 = 1;
let selectedFacilityRoomV08 = null;
let selectedFacilitySubjectV08 = null;

/* ---------------------------------------------------------
   IMAGE PATHS
   Add the actual photographs to /images/ at the final
   visual-material stage. Missing images remain marked.
--------------------------------------------------------- */

const facilityImagesV08 = {
  central: 'images/central-complex.jpg',
  research: 'images/research-complex.jpg',
  international: 'images/international-network.jpg'
};

/* ---------------------------------------------------------
   CENTRAL COMPLEX — ROOM DIRECTORY
--------------------------------------------------------- */

const centralFloorsV08 = [
  {n:1,name:'Вестибюль и административный приём',zone:'Общественный и административный уровень'},
  {n:2,name:'Административные службы',zone:'Управленческий сектор'},
  {n:3,name:'Медицинский сектор',zone:'Медицинское обеспечение'},
  {n:4,name:'Сектор наблюдения',zone:'Наблюдение и содержание'},
  {n:5,name:'Исследовательский сектор I',zone:'Лабораторная деятельность'},
  {n:6,name:'Исследовательский сектор II',zone:'Лабораторная деятельность'},
  {n:7,name:'Экспериментальный сектор',zone:'Контролируемые исследования'},
  {n:8,name:'Архивный и аналитический сектор',zone:'Документация и анализ'},
  {n:9,name:'Изолированный исследовательский сектор',zone:'Специальный режим доступа'},
  {n:10,name:'Центральное руководство',zone:'Руководство комплекса'}
];

const centralRoomsV08 = [
  {id:'CC-01-001',floor:1,name:'Главный вестибюль',type:'Общественная зона',status:'Действует',access:'I',desc:'Основная точка входа. Регистрация посетителей и первичная проверка документов.'},
  {id:'CC-01-002',floor:1,name:'Пост первичного контроля',type:'Безопасность',status:'Действует',access:'II',desc:'Проверка удостоверений и контроль доступа.'},
  {id:'CC-01-003',floor:1,name:'Зал ожидания',type:'Общественная зона',status:'Действует',access:'I',desc:'Зона ожидания для сотрудников и посетителей.'},
  {id:'CC-01-004',floor:1,name:'Приёмная административного отдела',type:'Административная зона',status:'Действует',access:'II',desc:'Приём служебных обращений и передача документов.'},

  {id:'CC-02-001',floor:2,name:'Кадровый отдел',type:'Административная зона',status:'Действует',access:'III',desc:'Кадровый учёт, назначения и личные дела.'},
  {id:'CC-02-002',floor:2,name:'Отдел внутренней документации',type:'Административная зона',status:'Действует',access:'III',desc:'Обработка распоряжений и ведомственной переписки.'},
  {id:'CC-02-003',floor:2,name:'Конференц-зал 2А',type:'Переговорная',status:'Действует',access:'III',desc:'Совещания руководителей отделов.'},

  {id:'CC-03-001',floor:3,name:'Медицинская приёмная',type:'Медицинская зона',status:'Действует',access:'III',desc:'Первичный осмотр сотрудников и субъектов.'},
  {id:'CC-03-002',floor:3,name:'Диагностическая лаборатория',type:'Медицинская зона',status:'Действует',access:'IV',desc:'Диагностические исследования и регистрация результатов.'},
  {id:'CC-03-003',floor:3,name:'Палата кратковременного наблюдения',type:'Медицинская зона',status:'Действует',access:'IV',desc:'Временное размещение после медицинских процедур.'},

  {id:'CC-04-001',floor:4,name:'Пост наблюдения 4А',type:'Контрольная зона',status:'Действует',access:'IV',desc:'Контроль помещений сектора и обработка сигналов.'},
  {id:'CC-04-017',floor:4,name:'Камера экспериментального наблюдения № 01',type:'Экспериментальная камера',status:'Занято',access:'IV',subject:'DAP-SUB-2003-0041',desc:'Изолированное помещение для длительного наблюдения за субъектом. Видеофиксация и журнал поведения.'},
  {id:'CC-04-018',floor:4,name:'Камера экспериментального наблюдения № 02',type:'Экспериментальная камера',status:'Свободно',access:'IV',desc:'Резервная камера для размещения субъектов под непрерывным наблюдением.'},
  {id:'CC-04-019',floor:4,name:'Комната медицинского сопровождения',type:'Медицинская зона',status:'Действует',access:'IV',desc:'Медицинские осмотры субъектов сектора.'},

  {id:'CC-05-001',floor:5,name:'Биологическая лаборатория 5А',type:'Лаборатория',status:'Действует',access:'IV',desc:'Исследование биологических образцов.'},
  {id:'CC-05-002',floor:5,name:'Лаборатория аналитической диагностики',type:'Лаборатория',status:'Действует',access:'IV',desc:'Сравнительный анализ результатов наблюдений.'},
  {id:'CC-05-021',floor:5,name:'Экспериментальная камера № 03',type:'Экспериментальная камера',status:'Занято',access:'IV',subject:'DAP-SUB-2003-0058',desc:'Проведение исследовательских процедур и регистрация реакций субъекта.'},

  {id:'CC-06-001',floor:6,name:'Химическая лаборатория',type:'Лаборатория',status:'Действует',access:'IV',desc:'Работа с лабораторными составами и реагентами.'},
  {id:'CC-06-002',floor:6,name:'Комната подготовки образцов',type:'Лаборатория',status:'Действует',access:'III',desc:'Подготовка, маркировка и передача образцов.'},
  {id:'CC-06-003',floor:6,name:'Хранилище лабораторных материалов',type:'Хранилище',status:'Действует',access:'IV',desc:'Учёт и хранение исследовательских материалов.'},

  {id:'CC-07-001',floor:7,name:'Камера контролируемого испытания № 01',type:'Экспериментальная камера',status:'Занято',access:'V',subject:'DAP-SUB-2003-0063',desc:'Изолированное помещение для контролируемых испытаний. Результаты передаются в RS.'},
  {id:'CC-07-002',floor:7,name:'Камера контролируемого испытания № 02',type:'Экспериментальная камера',status:'Свободно',access:'V',desc:'Резервная камера с отдельным контуром наблюдения.'},
  {id:'CC-07-003',floor:7,name:'Пульт экспериментального контроля',type:'Контрольная зона',status:'Действует',access:'V',desc:'Наблюдение за процедурами и регистрация показателей.'},

  {id:'CC-08-001',floor:8,name:'Центральный архив исследований',type:'Архив',status:'Действует',access:'IV',desc:'Хранение исследовательских отчётов и материалов.'},
  {id:'CC-08-002',floor:8,name:'Аналитический отдел',type:'Рабочая зона',status:'Действует',access:'IV',desc:'Систематизация результатов и подготовка заключений.'},
  {id:'CC-08-003',floor:8,name:'Хранилище видеоматериалов',type:'Архив',status:'Действует',access:'IV',desc:'Хранение записей наблюдения и видеоматериалов.'},

  {id:'CC-09-001',floor:9,name:'Изолированная камера № 01',type:'Специальная камера',status:'Занято',access:'V',subject:'DAP-SUB-2003-0072',desc:'Помещение специального режима для субъекта, требующего ограниченного контакта.'},
  {id:'CC-09-002',floor:9,name:'Изолированная камера № 02',type:'Специальная камера',status:'Занято',access:'V',subject:'DAP-SUB-2003-0084',desc:'Изолированное помещение с отдельным контуром наблюдения.'},
  {id:'CC-09-003',floor:9,name:'Пост специального наблюдения',type:'Контрольная зона',status:'Действует',access:'V',desc:'Контроль состояния изолированных помещений.'},

  {id:'CC-10-001',floor:10,name:'Кабинет главного администратора',type:'Руководство',status:'Действует',access:'V',desc:'Рабочий кабинет главного администратора ДАП.'},
  {id:'CC-10-002',floor:10,name:'Зал закрытых совещаний',type:'Руководство',status:'Действует',access:'V',desc:'Совещания центрального руководства.'},
  {id:'CC-10-003',floor:10,name:'Секретариат центрального руководства',type:'Административная зона',status:'Действует',access:'V',desc:'Регистрация распоряжений и организация работы руководства.'}
];

/* DEMONSTRATION SUBJECT RECORDS */

const centralSubjectsV08 = {
  'DAP-SUB-2003-0041': {
    id:'DAP-SUB-2003-0041',name:'Субъект 0041',status:'Под наблюдением',
    room:'CC-04-017',date:'14.02.2003',access:'IV',
    appearance:'Внешние данные внесены в закрытую карточку. Требуется актуализация фотоматериалов.',
    condition:'Состояние стабильное на момент последней зарегистрированной проверки.',
    observation:'Непрерывное наблюдение. Контакт с персоналом ограничен утверждённым протоколом.',
    experiments:'Зарегистрированы исследовательские процедуры. Подробные протоколы доступны сотрудникам с соответствующим допуском.',
    history:'Текущее размещение: CC-04-017. Предыдущие перемещения не внесены в демонстрационную запись.'
  },
  'DAP-SUB-2003-0058': {
    id:'DAP-SUB-2003-0058',name:'Субъект 0058',status:'Под наблюдением',
    room:'CC-05-021',date:'03.04.2003',access:'IV',
    appearance:'Описание внешности содержится в индивидуальной карточке субъекта.',
    condition:'Требуется регулярный медицинский контроль.',
    observation:'Плановое наблюдение с регистрацией изменений поведения.',
    experiments:'Проведены лабораторные исследования. Результаты зарегистрированы в материалах RS.',
    history:'Текущее размещение: CC-05-021.'
  },
  'DAP-SUB-2003-0063': {
    id:'DAP-SUB-2003-0063',name:'Субъект 0063',status:'Под экспериментальным наблюдением',
    room:'CC-07-001',date:'19.05.2003',access:'V',
    appearance:'Внешние характеристики доступны в визуальном приложении к досье.',
    condition:'Состояние требует усиленного контроля.',
    observation:'Непрерывная регистрация показателей во время процедур.',
    experiments:'Экспериментальный протокол активен. Допуск к подробным результатам ограничен.',
    history:'Текущее размещение: CC-07-001.'
  },
  'DAP-SUB-2003-0072': {
    id:'DAP-SUB-2003-0072',name:'Субъект 0072',status:'Изолирован',
    room:'CC-09-001',date:'11.07.2003',access:'V',
    appearance:'Фотоматериалы отсутствуют в текущей версии карточки.',
    condition:'Медицинское состояние контролируется отдельным подразделением.',
    observation:'Наблюдение без прямого контакта, если иное не утверждено руководством.',
    experiments:'Активные процедуры не отображаются в общем доступе.',
    history:'Текущее размещение: CC-09-001.'
  },
  'DAP-SUB-2003-0084': {
    id:'DAP-SUB-2003-0084',name:'Субъект 0084',status:'Изолирован',
    room:'CC-09-002',date:'28.09.2003',access:'V',
    appearance:'Визуальная карточка требует дополнения.',
    condition:'Состояние уточняется медицинским подразделением.',
    observation:'Усиленное наблюдение. Все изменения фиксируются в журнале.',
    experiments:'Экспериментальная активность определяется отдельными распоряжениями.',
    history:'Текущее размещение: CC-09-002.'
  }
};

/* ---------------------------------------------------------
   RESEARCH COMPLEX
--------------------------------------------------------- */

const researchFloorsV08 = [
  {n:1,name:'Административно-подготовительный уровень',rooms:[
    ['RS-01-001','Приёмная исследовательского отдела','Административная зона'],
    ['RS-01-002','Кабинет директора RS','Руководство'],
    ['RS-01-003','Комната подготовки персонала','Служебная зона'],
    ['RS-01-004','Отдел исследовательской документации','Документация']
  ]},
  {n:2,name:'Лабораторный уровень',rooms:[
    ['RS-02-001','Биологическая лаборатория','Лаборатория'],
    ['RS-02-002','Аналитическая лаборатория','Лаборатория'],
    ['RS-02-003','Химическая лаборатория','Лаборатория'],
    ['RS-02-004','Хранилище образцов','Хранилище']
  ]},
  {n:3,name:'Экспериментальный уровень',rooms:[
    ['RS-03-001','Экспериментальная камера № 01','Экспериментальная зона'],
    ['RS-03-002','Экспериментальная камера № 02','Экспериментальная зона'],
    ['RS-03-003','Комната контроля процедур','Контрольная зона'],
    ['RS-03-004','Изолированное помещение','Изолированная зона']
  ]}
];

/* ---------------------------------------------------------
   INTERNATIONAL NETWORK
--------------------------------------------------------- */

const branchDistributionV08 = [
  {type:'A',count:21,staff:48,description:'Полноценный филиал с расширенной инфраструктурой.'},
  {type:'B',count:21,staff:26,description:'Региональный филиал со стандартным набором подразделений.'},
  {type:'C',count:14,staff:11,description:'Компактное подразделение с ограниченным штатом.'},
  {type:'D',count:4,staff:3,description:'Малое представительство с минимальным персоналом.'}
];

const networkRegionsV08 = [
  ['Европа','EUROPE','Региональная координация и филиальная сеть.'],
  ['Азия','ASIA','Региональная координация и филиальная сеть.'],
  ['Северная Америка','NORTH AMERICA','Региональная координация и филиальная сеть.'],
  ['Южная Америка','SOUTH AMERICA','Региональная координация и филиальная сеть.'],
  ['Африка','AFRICA','Региональная координация и филиальная сеть.'],
  ['Океания','OCEANIA','Региональная координация и филиальная сеть.']
];

/* ---------------------------------------------------------
   MAIN PAGE — THREE VISUAL SECTIONS
--------------------------------------------------------- */

const dashboardBeforeFacilityV08 = dashboard;

dashboard = function() {
  if (selectedFacilitySectionV08) return facilitySectionViewV08();

  const original = dashboardBeforeFacilityV08();

  const cards = [
    {
      id:'central',
      code:'CC · CENTRAL FACILITY',
      title:'Центральный комплекс',
      description:'Главное здание ДАП, два крыла, десять этажей, служебные помещения и специальные сектора.',
      image:facilityImagesV08.central,
      facts:'10 ЭТАЖЕЙ · 2 КРЫЛА'
    },
    {
      id:'research',
      code:'RS · RESEARCH COMPLEX',
      title:'Исследовательский комплекс',
      description:'Лаборатории, исследовательские проекты, экспериментальные зоны и хранилища материалов.',
      image:facilityImagesV08.research,
      facts:'3 УРОВНЯ · НАУЧНЫЕ ПОДРАЗДЕЛЕНИЯ'
    },
    {
      id:'international',
      code:'INT · INTERNATIONAL NETWORK',
      title:'Международная сеть',
      description:'Шестьдесят филиалов, региональная координация и распределение подразделений по типам.',
      image:facilityImagesV08.international,
      facts:'60 ФИЛИАЛОВ · 4 ТИПА'
    }
  ];

  const hub = `
    <section class="facility-hub">
      <div class="facility-hub-heading">
        <span>03 / ИНФРАСТРУКТУРА ДАП</span>
        <h2>Комплексы и подразделения</h2>
        <p>Основные элементы физической и международной структуры Департамента.</p>
      </div>
      <div class="facility-hub-grid">
        ${cards.map(card => `
          <button class="facility-hub-card" data-facility-open="${card.id}">
            <div class="facility-hub-image">
              <img src="${card.image}" alt="${card.title}" onerror="this.style.display='none';this.parentElement.classList.add('image-missing')">
              <span class="facility-image-note">ФОТОМАТЕРИАЛ БУДЕТ ДОБАВЛЕН</span>
              <span class="facility-image-code">${card.code}</span>
            </div>
            <div class="facility-hub-content">
              <h3>${card.title}</h3>
              <p>${card.description}</p>
              <div class="facility-hub-footer"><span>${card.facts}</span><b>ОТКРЫТЬ РАЗДЕЛ ↗</b></div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  return original.replace(
    '<div class="grid">',
    '<div class="grid">' + hub
  );
};

/* ---------------------------------------------------------
   SECTION ROUTING — STAYS INSIDE THE MAIN PAGE
--------------------------------------------------------- */

function facilitySectionViewV08() {
  if (selectedFacilitySubjectV08) return facilitySubjectViewV08();
  if (selectedFacilityRoomV08) return facilityRoomViewV08();

  if (selectedFacilitySectionV08 === 'central') return centralComplexViewV08();
  if (selectedFacilitySectionV08 === 'research') return researchComplexViewV08();
  if (selectedFacilitySectionV08 === 'international') return internationalNetworkViewV08();

  return '';
}

function facilityBackButtonV08(label='К ОБЩЕЙ ГЛАВНОЙ') {
  return `<button class="facility-back" data-facility-back>${label} ←</button>`;
}

function facilityImageV08(src, alt, cls='facility-detail-image') {
  return `
    <div class="${cls}">
      <img src="${src}" alt="${alt}" onerror="this.style.display='none';this.parentElement.classList.add('image-missing')">
      <span>ФОТОМАТЕРИАЛ НЕ ЗАГРУЖЕН</span>
    </div>
  `;
}

/* ---------------------------------------------------------
   CENTRAL COMPLEX VIEW
--------------------------------------------------------- */

function centralComplexViewV08() {
  const floor = centralFloorsV08.find(x => x.n === selectedFacilityFloorV08);
  const rooms = centralRoomsV08.filter(x => x.floor === selectedFacilityFloorV08);

  return `
    <div class="facility-page">
      ${facilityBackButtonV08()}
      <section class="facility-page-hero">
        ${facilityImageV08(facilityImagesV08.central,'Центральный комплекс','facility-hero-image')}
        <div class="facility-page-hero-copy">
          <span>CC · MAIN FACILITY · 2003</span>
          <h2>Центральный комплекс</h2>
          <p>Главное административное сооружение Департамента. Центральное руководство, служебные подразделения, медицинские и специальные сектора.</p>
          <div class="facility-facts"><b>10 ЭТАЖЕЙ</b><b>2 КРЫЛА</b><b>ЗАКРЫТАЯ ТЕРРИТОРИЯ</b></div>
        </div>
      </section>

      <section class="facility-panel">
        <div class="facility-section-heading"><span>01 / ТЕРРИТОРИЯ</span><h3>Структура комплекса</h3></div>
        <div class="central-site-map-v08">
          <article><span>WEST WING</span><b>Западное крыло</b><small>2 этажа · Административные службы</small></article>
          <article class="main-building"><span>MAIN BUILDING</span><strong>10</strong><b>Главное здание</b><small>Центральный корпус</small></article>
          <article><span>EAST WING</span><b>Восточное крыло</b><small>2 этажа · Служебные подразделения</small></article>
          <div class="site-annex">ДОПОЛНИТЕЛЬНЫЕ КОРПУСА · ТЕХНИЧЕСКИЕ ЗОНЫ · КОНТРОЛЬ ПЕРИМЕТРА</div>
        </div>
      </section>

      <section class="facility-panel">
        <div class="facility-section-heading"><span>02 / ГЛАВНОЕ ЗДАНИЕ</span><h3>Этажи и помещения</h3></div>
        <div class="facility-floor-layout">
          <div class="facility-floor-list">
            ${centralFloorsV08.slice().reverse().map(f=>`
              <button data-facility-floor="${f.n}" class="${f.n===selectedFacilityFloorV08?'selected':''}">
                <b>${String(f.n).padStart(2,'0')}</b><span>${f.name}</span>
              </button>
            `).join('')}
          </div>
          <div class="facility-floor-rooms">
            <div class="facility-floor-heading"><span>LEVEL ${String(floor.n).padStart(2,'0')}</span><h3>${floor.name}</h3><p>${floor.zone}</p></div>
            <div class="facility-room-grid">
              ${rooms.map(r=>`
                <button class="facility-room-card ${r.subject?'subject-room':''}" data-facility-room="${r.id}">
                  <span>${r.id}</span><b>${r.name}</b><small>${r.type}</small>
                  <em>${r.status}</em>
                  ${r.subject?'<strong>СВЯЗАНОЕ ДОСЬЕ СУБЪЕКТА ↗</strong>':''}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="facility-panel">
        <div class="facility-section-heading"><span>03 / БОКОВЫЕ КОРПУСА</span><h3>Крылья комплекса</h3></div>
        <div class="facility-wing-grid">
          <article><span>WEST WING · W</span><h4>Западное крыло</h4><p>Два этажа. Административные и вспомогательные помещения.</p><small>ДЕТАЛЬНЫЙ ПЛАН БУДЕТ ДОБАВЛЕН</small></article>
          <article><span>EAST WING · E</span><h4>Восточное крыло</h4><p>Два этажа. Служебные подразделения и инфраструктура.</p><small>ДЕТАЛЬНЫЙ ПЛАН БУДЕТ ДОБАВЛЕН</small></article>
        </div>
      </section>
    </div>
  `;
}

/* ---------------------------------------------------------
   ROOM DETAIL
--------------------------------------------------------- */

function facilityRoomViewV08() {
  const room = centralRoomsV08.find(x=>x.id===selectedFacilityRoomV08);
  if (!room) return centralComplexViewV08();

  return `
    <div class="facility-page">
      ${facilityBackButtonV08('К ЭТАЖУ')}
      <section class="facility-detail-header">
        <span>${room.id} · ЭТАЖ ${room.floor}</span>
        <h2>${room.name}</h2>
        <p>${room.type} · ${room.status}</p>
      </section>
      <div class="facility-detail-grid">
        <section class="facility-panel">
          <div class="facility-section-heading"><span>СВЕДЕНИЯ</span><h3>Паспорт помещения</h3></div>
          <dl class="facility-dl">
            <dt>Код</dt><dd>${room.id}</dd>
            <dt>Расположение</dt><dd>Главное здание · ${room.floor} этаж</dd>
            <dt>Назначение</dt><dd>${room.type}</dd>
            <dt>Статус</dt><dd>${room.status}</dd>
            <dt>Уровень допуска</dt><dd>${room.access}</dd>
            <dt>Ответственные управления</dt><dd>${room.subject?'RS / CD / MD':'Согласно назначению помещения'}</dd>
          </dl>
          <p>${room.desc}</p>
        </section>
        <section class="facility-panel">
          <div class="facility-section-heading"><span>ФОТОАРХИВ</span><h3>Материалы помещения</h3></div>
          ${facilityImageV08('images/rooms/'+room.id+'.jpg',room.name)}
        </section>
      </div>
      ${room.subject?`
        <section class="facility-subject-link">
          <div><span>СВЯЗАННАЯ ЗАПИСЬ</span><h3>Субъект размещён в данном помещении</h3><p>${room.subject}</p></div>
          <button data-facility-subject="${room.subject}">ОТКРЫТЬ ДОСЬЕ ↗</button>
        </section>
      `:''}
    </div>
  `;
}

/* ---------------------------------------------------------
   SUBJECT DOSSIER
--------------------------------------------------------- */

function facilitySubjectViewV08() {
  const s = centralSubjectsV08[selectedFacilitySubjectV08];
  if (!s) return centralComplexViewV08();

  return `
    <div class="facility-page">
      ${facilityBackButtonV08('К ПОМЕЩЕНИЮ '+s.room)}
      <section class="facility-detail-header subject-header">
        <span>ЗАКРЫТАЯ КАРТОЧКА · SUBJECT RECORD</span>
        <h2>${s.id}</h2>
        <p>${s.name} · ${s.status}</p>
      </section>
      <div class="facility-detail-grid">
        <section class="facility-panel">
          <div class="facility-section-heading"><span>ВИЗУАЛЬНАЯ ИДЕНТИФИКАЦИЯ</span><h3>Фотоматериалы</h3></div>
          ${facilityImageV08('images/subjects/'+s.id+'.jpg','Визуальная запись субъекта')}
        </section>
        <section class="facility-panel">
          <div class="facility-section-heading"><span>01 / ИДЕНТИФИКАЦИЯ</span><h3>Регистрационные сведения</h3></div>
          <dl class="facility-dl">
            <dt>Код субъекта</dt><dd>${s.id}</dd>
            <dt>Дата регистрации</dt><dd>${s.date}</dd>
            <dt>Текущее помещение</dt><dd>${s.room}</dd>
            <dt>Статус</dt><dd>${s.status}</dd>
            <dt>Допуск к записи</dt><dd>${s.access}</dd>
          </dl>
        </section>
      </div>
      <div class="facility-subject-sections">
        <article><span>02 / ВНЕШНИЕ ДАННЫЕ</span><p>${s.appearance}</p></article>
        <article><span>03 / МЕДИЦИНСКОЕ СОСТОЯНИЕ</span><p>${s.condition}</p></article>
        <article><span>04 / НАБЛЮДЕНИЕ</span><p>${s.observation}</p></article>
        <article><span>05 / ИССЛЕДОВАНИЯ</span><p>${s.experiments}</p></article>
        <article><span>06 / ИСТОРИЯ СОДЕРЖАНИЯ</span><p>${s.history}</p></article>
      </div>
      <div class="facility-disclaimer">ДЕМОНСТРАЦИОННАЯ ЗАПИСЬ. ТЕХНИЧЕСКОЕ РАЗГРАНИЧЕНИЕ ДОСТУПА В СТАТИЧЕСКОЙ ВЕРСИИ НЕ РЕАЛИЗОВАНО.</div>
    </div>
  `;
}

/* ---------------------------------------------------------
   RESEARCH COMPLEX VIEW
--------------------------------------------------------- */

function researchComplexViewV08() {
  return `
    <div class="facility-page">
      ${facilityBackButtonV08()}
      <section class="facility-page-hero">
        ${facilityImageV08(facilityImagesV08.research,'Исследовательский комплекс','facility-hero-image')}
        <div class="facility-page-hero-copy">
          <span>RS · RESEARCH COMPLEX · 2003</span>
          <h2>Исследовательский комплекс</h2>
          <p>Научно-исследовательская инфраструктура ДАП. Лаборатории, экспериментальные помещения, хранилища и административные службы.</p>
          <div class="facility-facts"><b>3 УРОВНЯ</b><b>ЛАБОРАТОРИИ</b><b>ЭКСПЕРИМЕНТАЛЬНЫЕ ЗОНЫ</b></div>
        </div>
      </section>
      <section class="facility-panel">
        <div class="facility-section-heading"><span>01 / СТРУКТУРА</span><h3>Функциональное распределение</h3></div>
        <div class="facility-research-floors">
          ${researchFloorsV08.map(f=>`
            <article>
              <span>УРОВЕНЬ ${String(f.n).padStart(2,'0')}</span>
              <h3>${f.name}</h3>
              <div class="facility-research-room-list">
                ${f.rooms.map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span><small>${r[2]}</small></div>`).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      </section>
      <section class="facility-panel">
        <div class="facility-section-heading"><span>02 / ПОДРАЗДЕЛЕНИЯ</span><h3>Основные направления</h3></div>
        <div class="facility-wing-grid">
          <article><span>RS / BIOLOGY</span><h4>Биологические исследования</h4><p>Исследование зарегистрированных биологических материалов и образцов.</p></article>
          <article><span>RS / ANALYTICS</span><h4>Аналитические исследования</h4><p>Систематизация данных и подготовка исследовательских заключений.</p></article>
          <article><span>RS / EXPERIMENTAL</span><h4>Экспериментальное направление</h4><p>Контролируемые процедуры и регистрация результатов наблюдения.</p></article>
          <article><span>RS / STORAGE</span><h4>Хранилища</h4><p>Учёт и хранение образцов, материалов и исследовательской документации.</p></article>
        </div>
      </section>
    </div>
  `;
}

/* ---------------------------------------------------------
   INTERNATIONAL NETWORK VIEW
--------------------------------------------------------- */

function internationalNetworkViewV08() {
  return `
    <div class="facility-page">
      ${facilityBackButtonV08()}
      <section class="facility-page-hero">
        ${facilityImageV08(facilityImagesV08.international,'Международная сеть','facility-hero-image')}
        <div class="facility-page-hero-copy">
          <span>INT · INTERNATIONAL NETWORK · 2003</span>
          <h2>Международная сеть</h2>
          <p>Система филиалов Департамента, региональная координация и распределение служебных подразделений.</p>
          <div class="facility-facts"><b>60 ФИЛИАЛОВ</b><b>6 РЕГИОНОВ</b><b>1720 СОТРУДНИКОВ</b></div>
        </div>
      </section>
      <section class="facility-panel">
        <div class="facility-section-heading"><span>01 / РАСПРЕДЕЛЕНИЕ</span><h3>Типы филиалов</h3></div>
        <div class="facility-branch-types">
          ${branchDistributionV08.map(b=>`
            <article>
              <span>ТИП ${b.type}</span><strong>${b.count}</strong>
              <b>ФИЛИАЛОВ</b><small>${b.staff} СОТРУДНИКОВ / ШТАТ</small>
              <p>${b.description}</p>
            </article>
          `).join('')}
        </div>
        <div class="facility-network-total"><span>ОБЩАЯ ШТАТНАЯ ЧИСЛЕННОСТЬ</span><strong>1 720</strong></div>
      </section>
      <section class="facility-panel">
        <div class="facility-section-heading"><span>02 / ГЕОГРАФИЯ</span><h3>Региональная структура</h3></div>
        <div class="facility-regions">
          ${networkRegionsV08.map((r,i)=>`
            <article><span>0${i+1} · ${r[1]}</span><h3>${r[0]}</h3><p>${r[2]}</p><small>СПИСОК ФИЛИАЛОВ БУДЕТ ПОДКЛЮЧЁН</small></article>
          `).join('')}
        </div>
      </section>
      <div class="facility-disclaimer">ГЕОГРАФИЧЕСКИЕ ТОЧКИ И ИНДИВИДУАЛЬНЫЕ ПАСПОРТА 60 ФИЛИАЛОВ БУДУТ ДОБАВЛЕНЫ ОТДЕЛЬНЫМ ЭТАПОМ. РАСПРЕДЕЛЕНИЕ ПО ТИПАМ СООТВЕТСТВУЕТ УТВЕРЖДЁННОЙ СТРУКТУРЕ.</div>
    </div>
  `;
}

/* ---------------------------------------------------------
   EVENT BINDING
--------------------------------------------------------- */

function bindFacilityControlsV08() {
  document.querySelectorAll('[data-facility-open]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      selectedFacilitySectionV08=btn.dataset.facilityOpen;
      selectedFacilityRoomV08=null;
      selectedFacilitySubjectV08=null;
      render();
    });
  });

  document.querySelectorAll('[data-facility-floor]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      selectedFacilityFloorV08=Number(btn.dataset.facilityFloor);
      render();
    });
  });

  document.querySelectorAll('[data-facility-room]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      selectedFacilityRoomV08=btn.dataset.facilityRoom;
      selectedFacilitySubjectV08=null;
      render();
    });
  });

  document.querySelectorAll('[data-facility-subject]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      selectedFacilitySubjectV08=btn.dataset.facilitySubject;
      render();
    });
  });

  document.querySelectorAll('[data-facility-back]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      if(selectedFacilitySubjectV08){
        const s=centralSubjectsV08[selectedFacilitySubjectV08];
        selectedFacilitySubjectV08=null;
        selectedFacilityRoomV08=s?s.room:null;
      } else if(selectedFacilityRoomV08){
        selectedFacilityRoomV08=null;
      } else {
        selectedFacilitySectionV08=null;
      }
      render();
    });
  });
}

/* ---------------------------------------------------------
   STYLES
--------------------------------------------------------- */

const facilityStylesV08=document.createElement('style');
facilityStylesV08.textContent=`
.facility-hub{grid-column:1/-1;padding:22px;border:1px solid #536069;background:linear-gradient(145deg,#252e33,#1c2327);margin-bottom:4px}
.facility-hub-heading>span,.facility-section-heading>span{font:9px var(--mono);letter-spacing:1.5px;color:#bda176}
.facility-hub-heading h2{font-size:20px;margin:9px 0;color:#e0ddd5}
.facility-hub-heading p{font-size:12px;color:#aeb7b8;margin-bottom:18px}
.facility-hub-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.facility-hub-card{padding:0;text-align:left;border:1px solid #4a555b;background:#20272b;color:#d5d7d1;cursor:pointer;min-width:0;transition:border-color .2s,transform .2s}
.facility-hub-card:hover{border-color:#b99b6a;transform:translateY(-2px)}
.facility-hub-image{height:170px;position:relative;overflow:hidden;background:linear-gradient(135deg,#303b40,#171e22);border-bottom:1px solid #59636a}
.facility-hub-image img,.facility-detail-image img,.facility-hero-image img{width:100%;height:100%;object-fit:cover;display:block}
.facility-hub-image.image-missing:after,.facility-detail-image.image-missing:after,.facility-hero-image.image-missing:after{content:'ФОТОМАТЕРИАЛ НЕ ЗАГРУЖЕН';position:absolute;inset:0;display:grid;place-items:center;color:#bda176;font:9px var(--mono);letter-spacing:1px;background:repeating-linear-gradient(135deg,#252e33,#252e33 12px,#20272b 12px,#20272b 24px)}
.facility-image-note{position:absolute;right:8px;bottom:8px;padding:5px 7px;background:#111a;color:#d0b080;font:7px var(--mono)}
.facility-image-code{position:absolute;left:10px;top:10px;padding:6px 8px;background:#151b20d9;color:#c3a477;font:8px var(--mono)}
.facility-hub-content{padding:15px}
.facility-hub-content h3{font-size:16px;margin:0 0 8px}
.facility-hub-content p{font-size:11px;line-height:1.6;color:#aeb7b8;min-height:54px}
.facility-hub-footer{display:flex;justify-content:space-between;gap:8px;align-items:center;padding-top:12px;border-top:1px solid #3d484e}
.facility-hub-footer span{font:8px var(--mono);color:#929da0}
.facility-hub-footer b{font:8px var(--mono);color:#c3a477}
.facility-page{display:grid;gap:16px;animation:dbAppear .3s ease both}
.facility-back{justify-self:start;padding:10px 13px;background:#252e33;border:1px solid #59636a;color:#c3a477;cursor:pointer;font:9px var(--mono)}
.facility-page-hero{display:grid;grid-template-columns:1fr 1fr;min-height:230px;border:1px solid #536069;background:#20272b}
.facility-hero-image{position:relative;min-height:230px;overflow:hidden;background:linear-gradient(135deg,#303b40,#171e22)}
.facility-page-hero-copy{padding:24px;align-self:center}
.facility-page-hero-copy>span{font:9px var(--mono);color:#bda176;letter-spacing:1.4px}
.facility-page-hero-copy h2{font-size:24px;margin:12px 0 8px;color:#e0ddd5}
.facility-page-hero-copy p{font-size:12px;line-height:1.7;color:#aeb7b8}
.facility-facts{display:flex;flex-wrap:wrap;gap:7px;margin-top:16px}
.facility-facts b{padding:7px 8px;border:1px solid #59636a;color:#c3a477;font:8px var(--mono)}
.facility-panel{padding:19px;border:1px solid #424c52;background:#20272b;min-width:0}
.facility-section-heading{margin-bottom:15px}
.facility-section-heading h3{font-size:17px;color:#e0ddd5;margin:7px 0 0}
.central-site-map-v08{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:9px}
.central-site-map-v08 article{display:flex;flex-direction:column;justify-content:center;gap:8px;min-height:125px;padding:15px;border:1px solid #59636a;background:#252e33}
.central-site-map-v08 article>span,.facility-wing-grid article>span{font:9px var(--mono);color:#bda176}
.central-site-map-v08 article>b{font-size:13px}
.central-site-map-v08 article small{font-size:10px;color:#929da0}
.central-site-map-v08 .main-building{text-align:center;border-color:#8b7656;background:linear-gradient(145deg,#343b3d,#242b2f)}
.central-site-map-v08 .main-building strong{font:40px var(--mono);color:#d0b080}
.site-annex{grid-column:1/-1;text-align:center;padding:12px;border:1px dashed #59636a;color:#929da0;font:8px var(--mono)}
.facility-floor-layout{display:grid;grid-template-columns:minmax(180px,.7fr) 2fr;gap:13px}
.facility-floor-list{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-content:start}
.facility-floor-list button{display:flex;align-items:center;gap:8px;text-align:left;padding:9px;background:#252e33;border:1px solid #414d53;color:#c4c9c7;cursor:pointer}
.facility-floor-list button b{font:15px var(--mono);color:#bda176}
.facility-floor-list button span{font-size:9px}
.facility-floor-list button.selected{border-color:#b99b6a;background:#343630}
.facility-floor-rooms{padding:14px;border:1px solid #4a555b;background:#1c2327;min-width:0}
.facility-floor-heading{padding-bottom:12px;border-bottom:1px solid #3c464c;margin-bottom:12px}
.facility-floor-heading span{font:9px var(--mono);color:#bda176}
.facility-floor-heading h3{font-size:16px;margin:6px 0}
.facility-floor-heading p{font-size:10px;color:#929da0}
.facility-room-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.facility-room-card{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:12px;background:#252e33;border:1px solid #414d53;color:#d4d6d1;text-align:left;cursor:pointer;min-width:0}
.facility-room-card:hover{border-color:#b99b6a}
.facility-room-card>span{font:8px var(--mono);color:#bda176}
.facility-room-card>b{font-size:11px;line-height:1.4}
.facility-room-card small,.facility-room-card em{font-size:9px;color:#929da0;font-style:normal}
.facility-room-card.subject-room{border-left:3px solid #9b7657}
.facility-room-card>strong{font:8px var(--mono);color:#c3a477}
.facility-wing-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.facility-wing-grid article{padding:16px;border:1px solid #4b555a;background:#252e33}
.facility-wing-grid h4{margin:8px 0}
.facility-wing-grid p{font-size:11px;line-height:1.6;color:#aeb7b8}
.facility-wing-grid small{font:8px var(--mono);color:#858f92}
.facility-detail-header{padding:22px;border:1px solid #59636a;background:linear-gradient(110deg,#293238,#20272c)}
.facility-detail-header>span{font:9px var(--mono);color:#bda176}
.facility-detail-header h2{font-size:23px;margin:10px 0}
.facility-detail-header p{font-size:11px;color:#aeb7b8}
.facility-detail-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:12px}
.facility-dl{display:grid;grid-template-columns:minmax(120px,.7fr) 1.3fr;gap:9px 12px;margin:16px 0}
.facility-dl dt{font-size:10px;color:#929da0}
.facility-dl dd{margin:0;font-size:11px;color:#d0d2cd}
.facility-panel>p{font-size:12px;line-height:1.7;color:#b7bfbd}
.facility-detail-image{position:relative;min-height:190px;overflow:hidden;background:linear-gradient(135deg,#303b40,#171e22)}
.facility-detail-image>span{position:absolute;inset:0;display:grid;place-items:center;color:#bda176;font:9px var(--mono);pointer-events:none}
.facility-detail-image:not(.image-missing)>span{display:none}
.facility-subject-link{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:17px;border:1px solid #8b7656;background:#2a2d2a}
.facility-subject-link span{font:9px var(--mono);color:#c3a477}
.facility-subject-link h3{font-size:14px;margin:7px 0}
.facility-subject-link p{font:9px var(--mono);color:#aeb7b8}
.facility-subject-link button{padding:11px;background:#8b7656;border:0;color:#15191b;font:9px var(--mono);cursor:pointer}
.facility-subject-sections{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.facility-subject-sections article{padding:16px;border:1px solid #424c52;background:#20272b}
.facility-subject-sections span{font:9px var(--mono);color:#bda176}
.facility-subject-sections p{font-size:11px;line-height:1.7;color:#b7bfbd;margin-top:9px}
.facility-disclaimer{padding:11px;border:1px solid #4b555a;color:#929da0;font:8px var(--mono);line-height:1.7}
.facility-research-floors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.facility-research-floors>article{padding:14px;border:1px solid #4b555a;background:#252e33}
.facility-research-floors>article>span{font:8px var(--mono);color:#bda176}
.facility-research-floors h3{font-size:13px;min-height:36px}
.facility-research-room-list{display:grid;gap:7px}
.facility-research-room-list div{display:grid;gap:3px;padding:8px;background:#1c2327}
.facility-research-room-list b{font:8px var(--mono);color:#bda176}
.facility-research-room-list span{font-size:10px}
.facility-research-room-list small{font-size:8px;color:#929da0}
.facility-branch-types{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.facility-branch-types article{padding:14px;border:1px solid #4b555a;background:#252e33;display:flex;flex-direction:column;gap:6px}
.facility-branch-types article>span{font:9px var(--mono);color:#bda176}
.facility-branch-types strong{font:30px var(--mono);color:#d0b080}
.facility-branch-types article>b,.facility-branch-types small{font:8px var(--mono);color:#929da0}
.facility-branch-types p{font-size:10px;line-height:1.5;color:#aeb7b8}
.facility-network-total{display:flex;justify-content:space-between;align-items:center;padding:13px;margin-top:10px;border:1px solid #59636a}
.facility-network-total span{font:9px var(--mono);color:#929da0}
.facility-network-total strong{font:24px var(--mono);color:#d0b080}
.facility-regions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.facility-regions article{padding:14px;border:1px solid #4b555a;background:#252e33}
.facility-regions article>span{font:8px var(--mono);color:#bda176}
.facility-regions h3{font-size:14px;margin:8px 0}
.facility-regions p{font-size:10px;color:#aeb7b8}
.facility-regions small{font:7px var(--mono);color:#858f92}
@media(max-width:850px){.facility-hub-grid{grid-template-columns:1fr 1fr}.facility-floor-layout{grid-template-columns:1fr}.facility-research-floors{grid-template-columns:1fr}.facility-branch-types{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.facility-hub-grid,.facility-page-hero,.central-site-map-v08,.facility-room-grid,.facility-wing-grid,.facility-detail-grid,.facility-subject-sections,.facility-regions{grid-template-columns:1fr}.facility-hub-image{height:145px}.facility-page-hero-copy{padding:17px}.facility-floor-list{grid-template-columns:1fr 1fr}.facility-dl{grid-template-columns:1fr;gap:4px}.facility-dl dd{margin-bottom:7px}.facility-subject-link{align-items:flex-start;flex-direction:column}.site-annex{grid-column:auto}}
`;
document.head.appendChild(facilityStylesV08);

/* ---------------------------------------------------------
   ROUTER WRAPPER
   The three facilities remain inside the dashboard.
--------------------------------------------------------- */

const renderBeforeFacilityV08 = render;

render = function() {
  if (active === 'dashboard' && selectedFacilitySectionV08) {
    $('#main').innerHTML = `
      ${header('dashboard')}
      ${facilitySectionViewV08()}
      <div class="bottom">DEPARTMENT OF ANOMALOUS PHENOMENA · BUILD 08.0 · RECORD YEAR 2003</div>
    `;
    document.querySelectorAll('.nav').forEach(button=>{
      button.classList.toggle('active',button.dataset.page==='dashboard');
    });
    bindFacilityControlsV08();
    if(innerWidth<=760) $('#sidebar').classList.remove('open');
    return;
  }

  renderBeforeFacilityV08();

  if(active==='dashboard') bindFacilityControlsV08();
};

go('dashboard');

/* END BUILD 08.0 */

/* =========================================================
   DAP BUILD 09.0 — INTERACTIVE FLOOR PLAN
   Central Complex / Main Building / Level 01
   RECORD YEAR: 2003
========================================================= */

/* Сохраняем исходные функции Build 08.0 */
const centralComplexViewBeforeV09 = centralComplexViewV08;
const bindFacilityControlsBeforeV09 = bindFacilityControlsV08;

/* ---------------------------------------------------------
   FLOOR 01 — SVG ARCHITECTURAL PLAN
--------------------------------------------------------- */

function centralFloorPlanV09() {
  const rooms = [
    {
      id: 'CC-01-001',
      x: 55, y: 90, w: 230, h: 230,
      label: 'ГЛАВНЫЙ ВЕСТИБЮЛЬ',
      number: '001'
    },
    {
      id: 'CC-01-002',
      x: 335, y: 90, w: 210, h: 230,
      label: 'ПОСТ ПЕРВИЧНОГО КОНТРОЛЯ',
      number: '002'
    },
    {
      id: 'CC-01-003',
      x: 595, y: 90, w: 250, h: 105,
      label: 'ЗАЛ ОЖИДАНИЯ',
      number: '003'
    },
    {
      id: 'CC-01-004',
      x: 595, y: 215, w: 250, h: 105,
      label: 'ПРИЁМНАЯ АДМИНИСТРАТИВНОГО ОТДЕЛА',
      number: '004'
    }
  ];

  return `
    <div class="plan-v09">
      <div class="plan-v09-top">
        <div>
          <span>CC / MAIN BUILDING / LEVEL 01</span>
          <b>АРХИТЕКТУРНАЯ СХЕМА · ЭТАЖ 01</b>
        </div>
        <span>СХЕМА ПОМЕЩЕНИЙ</span>
      </div>

      <div class="plan-v09-viewport">
        <svg
          class="plan-v09-svg"
          viewBox="0 0 900 410"
          role="group"
          aria-label="План первого этажа главного здания"
        >
          <defs>
            <pattern
              id="planGridV09"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#566168"
                stroke-width=".55"
                opacity=".35"
              />
            </pattern>
          </defs>

          <rect
            x="0" y="0" width="900" height="410"
            fill="url(#planGridV09)"
          />

          <!-- Внешний контур здания -->
          <rect
            x="25" y="45" width="850" height="315"
            class="plan-v09-outline"
          />

          <!-- Основной коридор -->
          <rect
            x="55" y="335" width="790" height="25"
            class="plan-v09-corridor"
          />
          <text x="450" y="352" class="plan-v09-small" text-anchor="middle">
            ОСНОВНОЙ КОРИДОР
          </text>

          <!-- Лестнично-лифтовой узел -->
          <rect
            x="55" y="15" width="155" height="20"
            class="plan-v09-utility"
          />
          <text x="132" y="29" class="plan-v09-small" text-anchor="middle">
            ВХОДНАЯ ГРУППА
          </text>

          <rect
            x="730" y="15" width="115" height="20"
            class="plan-v09-utility"
          />
          <text x="787" y="29" class="plan-v09-small" text-anchor="middle">
            СЛУЖЕБНЫЙ УЗЕЛ
          </text>

          <g class="plan-v09-utility">
            <rect x="235" y="90" width="75" height="230"/>
            <rect x="565" y="90" width="15" height="230"/>
          </g>

          <text x="272" y="205" class="plan-v09-small" text-anchor="middle"
            transform="rotate(-90 272 205)">
            ПРОХОД
          </text>

          <text x="572" y="205" class="plan-v09-small" text-anchor="middle"
            transform="rotate(-90 572 205)">
            ПРОХОД
          </text>

          <!-- Помещения -->
          ${rooms.map(room => `
            <g
              class="plan-v09-room"
              data-plan-room="${room.id}"
              tabindex="0"
              role="button"
              aria-label="${room.label}, ${room.id}"
            >
              <rect
                x="${room.x}" y="${room.y}"
                width="${room.w}" height="${room.h}"
                rx="2"
                class="plan-v09-room-shape"
              />
              <text
                x="${room.x + 12}"
                y="${room.y + 23}"
                class="plan-v09-room-number"
              >${room.number}</text>
              <text
                x="${room.x + room.w/2}"
                y="${room.y + room.h/2}"
                class="plan-v09-room-label"
                text-anchor="middle"
              >${room.label}</text>
              <text
                x="${room.x + room.w/2}"
                y="${room.y + room.h/2 + 19}"
                class="plan-v09-room-id"
                text-anchor="middle"
              >${room.id}</text>
            </g>
          `).join('')}

          <!-- Условные обозначения -->
          <text x="35" y="392" class="plan-v09-small">
            DAP · CC · LEVEL 01
          </text>
          <text x="865" y="392" class="plan-v09-small" text-anchor="end">
            СХЕМА НЕ В МАСШТАБЕ
          </text>
        </svg>
      </div>

      <div class="plan-v09-legend">
        <span><i class="plan-v09-dot available"></i> Помещение зарегистрировано</span>
        <span><i class="plan-v09-dot selected"></i> Выбранное помещение</span>
        <span>НАЖМИТЕ НА ПОМЕЩЕНИЕ ДЛЯ ОТКРЫТИЯ КАРТОЧКИ</span>
      </div>
    </div>
  `;
}

/* ---------------------------------------------------------
   ADD PLAN TO THE EXISTING FLOOR VIEW
--------------------------------------------------------- */

function centralComplexViewV08() {
  let html = centralComplexViewBeforeV09();

  if (selectedFacilityFloorV08 === 1) {
    html = html.replace(
      '<div class="facility-room-grid">',
      `${centralFloorPlanV09()}
       <div class="facility-room-grid">`
    );
  }

  return html;
}

/* ---------------------------------------------------------
   PLAN INTERACTION
--------------------------------------------------------- */

function bindFacilityControlsV08() {
  bindFacilityControlsBeforeV09();

  document.querySelectorAll('[data-plan-room]').forEach(room => {
    const openRoom = () => {
      selectedFacilityRoomV08 = room.dataset.planRoom;
      selectedFacilitySubjectV08 = null;
      render();
    };

    room.addEventListener('click', openRoom);

    room.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openRoom();
      }
    });
  });
}

/* ---------------------------------------------------------
   PLAN STYLES
--------------------------------------------------------- */

const floorPlanStylesV09 = document.createElement('style');

floorPlanStylesV09.textContent = `
.plan-v09 {
  margin: 14px 0 18px;
  padding: 13px;
  border: 1px solid #48545a;
  background: #192125;
  min-width: 0;
}

.plan-v09-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #414c52;
}

.plan-v09-top div {
  display: grid;
  gap: 5px;
}

.plan-v09-top span {
  color: #bda176;
  font: 8px var(--mono);
  letter-spacing: 1px;
}

.plan-v09-top b {
  color: #d7d9d3;
  font-size: 11px;
  font-weight: 600;
}

.plan-v09-viewport {
  overflow: auto;
  margin-top: 12px;
  border: 1px solid #414c52;
  background: #1c2529;
}

.plan-v09-svg {
  display: block;
  width: 100%;
  min-width: 620px;
  height: auto;
}

.plan-v09-outline {
  fill: #202a2e;
  stroke: #9a9d91;
  stroke-width: 2;
}

.plan-v09-corridor {
  fill: #303b40;
  stroke: #69747a;
  stroke-width: 1;
}

.plan-v09-utility rect,
.plan-v09-utility {
  fill: #394348;
  stroke: #727d80;
  stroke-width: 1;
}

.plan-v09-small {
  fill: #a4aaa5;
  font: 8px var(--mono);
  letter-spacing: .7px;
}

.plan-v09-room {
  cursor: pointer;
  outline: none;
}

.plan-v09-room-shape {
  fill: #303d42;
  stroke: #89938e;
  stroke-width: 1.5;
  transition: fill .18s, stroke .18s;
}

.plan-v09-room:hover .plan-v09-room-shape,
.plan-v09-room:focus .plan-v09-room-shape {
  fill: #4a5148;
  stroke: #d0b080;
  stroke-width: 2.5;
}

.plan-v09-room-number {
  fill: #c3a477;
  font: 12px var(--mono);
}

.plan-v09-room-label {
  fill: #e0e0d9;
  font: 10px var(--sans);
  font-weight: 600;
}

.plan-v09-room-id {
  fill: #aab3ae;
  font: 8px var(--mono);
}

.plan-v09-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  align-items: center;
  padding-top: 12px;
  color: #9da7a5;
  font: 8px var(--mono);
}

.plan-v09-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 5px;
  background: #89938e;
}

.plan-v09-dot.selected {
  background: #c3a477;
}

.plan-v09-dot.available {
  background: #89938e;
}

@media(max-width:600px) {
  .plan-v09 {
    padding: 8px;
  }

  .plan-v09-top {
    flex-direction: column;
  }

  .plan-v09-legend {
    display: grid;
    gap: 8px;
  }
}
`;

document.head.appendChild(floorPlanStylesV09);

/* END BUILD 09.0 */
