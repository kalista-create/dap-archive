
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
