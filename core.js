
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
   DAP-02 · OBJECT REGISTRY
   BUILD 06.0
   ========================================================= */

const objectRecordsV06 = [
  {
    id: 'DAP-OBJ-001',
    name: 'Объект «Зеркало»',
    designation: 'MIRROR',
    classification: 'C-2',
    category: 'Пространственное искажение',
    status: 'СОДЕРЖИТСЯ',
    location: 'Центральный комплекс · Корпус C · Помещение 04',
    directorate: 'CD',
    registration: '14 февраля 1998 года',
    discovery: '11 февраля 1998 года',
    origin: 'Манчестер, Великобритания',
    threat: 'Уровень опасности не установлен',
    description: `Предмет представляет собой прямоугольное настенное зеркало
    в деревянной раме тёмного цвета. Внешние повреждения
    отсутствуют. Размеры соответствуют стандартному
    интерьерному зеркалу.

    При наблюдении за отражением отмечаются
    периодические расхождения между движениями
    наблюдателя и отображаемого изображения.

    В отдельных случаях отражение продолжает
    движение после прекращения действий наблюдателя.`,
    properties: `Зафиксировано несоответствие временной последовательности
    движений отражения и оригинала.

    Частота проявлений нестабильна. Прямой зависимости
    от освещения, температуры помещения и продолжительности
    наблюдения не выявлено.`,
    containment: `Объект размещён в изолированном помещении
    с постоянным искусственным освещением.

    Доступ разрешён сотрудникам CD и RS
    при наличии допуска не ниже III.

    Использование зеркальных поверхностей
    в помещении запрещено.`,
    research: `Проведено 17 наблюдений с участием сотрудников
    исследовательского управления.

    Полученные результаты не позволяют установить
    устойчивую закономерность проявлений.

    Продолжение наблюдений разрешено.`,
    incidents: `22 августа 2001 года зарегистрировано
    кратковременное расхождение отражения
    с движениями наблюдателя.

    Пострадавших нет. Нарушений целостности
    помещения не выявлено.`,
    documents: ['RS-98-014 · Первичный протокол наблюдения',
                'CD-01-088 · Регламент содержания',
                'RS-01-221 · Отчёт о повторном проявлении']
  },

  {
    id: 'DAP-OBJ-002',
    name: 'Объект «Тихий звон»',
    designation: 'SILENT BELL',
    classification: 'O-1',
    category: 'Акустическое проявление',
    status: 'ПОД НАБЛЮДЕНИЕМ',
    location: 'Филиал B-014 · Специальное хранилище',
    directorate: 'RS',
    registration: '6 июня 1999 года',
    discovery: '3 июня 1999 года',
    origin: 'Бристоль, Великобритания',
    threat: 'Ограниченное воздействие',
    description: `Объект представляет собой небольшой металлический
    колокольчик без видимых производственных маркировок.

    При механическом воздействии звуковой сигнал
    не регистрируется обычными средствами наблюдения.

    Вместе с тем лица, находящиеся в непосредственной
    близости, сообщают о восприятии короткого
    высокочастотного звона.`,
    properties: `Акустическое проявление не фиксируется
    стандартными измерительными приборами.

    Субъективное восприятие звука сохраняется
    на расстоянии до нескольких метров.

    Индивидуальная чувствительность наблюдателей
    различается.`,
    containment: `Объект хранится в закрытом металлическом контейнере.

    Испытания проводятся только в звукоизолированном
    помещении под наблюдением медицинского сотрудника.

    Самостоятельное взаимодействие с объектом запрещено.`,
    research: `Проведено 9 контролируемых испытаний.

    Установлено, что восприятие проявления
    не зависит от физического состояния колокольчика.

    Дальнейшие исследования приостановлены
    до получения дополнительного заключения MD.`,
    incidents: `17 ноября 2002 года один из наблюдателей
    сообщил о продолжительном звуковом ощущении
    после завершения испытания.

    Медицинское обследование проведено.
    Долговременных последствий не обнаружено.`,
    documents: ['RS-99-061 · Акт регистрации',
                'MD-02-174 · Медицинское заключение',
                'RS-02-199 · Протокол испытаний']
  },

  {
    id: 'DAP-OBJ-003',
    name: 'Объект «Пепельный след»',
    designation: 'ASH TRACE',
    classification: 'M-2',
    category: 'Биологическое проявление',
    status: 'СОДЕРЖИТСЯ',
    location: 'Центральный комплекс · Корпус D · Камера 12',
    directorate: 'CD',
    registration: '19 сентября 2000 года',
    discovery: '16 сентября 2000 года',
    origin: 'Лидс, Великобритания',
    threat: 'Требует дополнительной оценки',
    description: `Объект представляет собой совокупность
    серых порошкообразных частиц, обнаруженных
    на поверхности заброшенного жилого помещения.

    Частицы сохраняют внешний вид обычного пепла,
    однако их структура не соответствует
    исследованным бытовым материалам.`,
    properties: `При контакте с органическими поверхностями
    наблюдается образование тонкого серого налёта.

    Скорость распространения зависит от типа
    контактирующего материала.

    При стандартной температуре помещения
    самостоятельное перемещение частиц не отмечено.`,
    containment: `Хранение осуществляется в герметичном
    лабораторном контейнере.

    Все манипуляции выполняются сотрудниками RS
    с использованием защитного оборудования.

    Перемещение за пределы лабораторного сектора
    требует письменного разрешения CD.`,
    research: `Выполнено исследование химического состава
    и структуры частиц.

    Результаты стандартного анализа оказались
    недостаточными для установления происхождения.

    Запланировано проведение дополнительных тестов.`,
    incidents: `4 мая 2002 года зафиксировано повреждение
    внешнего упаковочного контейнера.

    Распространения материала за пределы
    лабораторного стола не произошло.

    Контейнер заменён, процедура хранения пересмотрена.`,
    documents: ['RS-00-203 · Первичная регистрация',
                'CD-02-047 · Акт проверки хранения',
                'RS-02-115 · Лабораторный отчёт']
  },

  {
    id: 'DAP-OBJ-004',
    name: 'Объект «Пустая комната»',
    designation: 'EMPTY ROOM',
    classification: 'C-3',
    category: 'Пространственное проявление',
    status: 'ИЗОЛИРОВАН',
    location: 'Филиал A-006 · Подземный сектор',
    directorate: 'CD',
    registration: '2 декабря 2001 года',
    discovery: '29 ноября 2001 года',
    origin: 'Гамбург, Германия',
    threat: 'Повышенное внимание при контакте',
    description: `Объект представляет собой отдельное помещение
    внутри административного здания филиала.

    Его внутренние размеры не соответствуют
    внешним параметрам помещения, в котором
    расположена входная дверь.

    Стандартные измерения не позволяют установить
    точную конфигурацию внутреннего пространства.`,
    properties: `При визуальном наблюдении внутреннее пространство
    выглядит пустым.

    Изменение положения входной двери относительно
    внешней стены не приводит к изменению
    наблюдаемых внутренних параметров.

    Продолжительность пребывания внутри помещения
    ограничена действующим регламентом.`,
    containment: `Вход в помещение закрыт и опечатан.

    Доступ разрешается только исследовательской группе
    RS по письменному согласованию с CD.

    Самостоятельное проникновение запрещено.
    Постоянное наблюдение ведётся дистанционно.`,
    research: `Проведены первичные измерения и фотодокументация.

    Полученные данные противоречат стандартной
    геометрической модели помещения.

    Полное исследование временно приостановлено.`,
    incidents: `12 января 2002 года зарегистрировано
    несоответствие показаний двух измерительных приборов.

    Причина расхождения не установлена.
    Вход в помещение после события не осуществлялся.`,
    documents: ['CD-01-301 · Акт изоляции',
                'RS-01-344 · Протокол измерений',
                'IC-02-018 · Проверка соблюдения режима']
  }
];

let selectedObjectV06 = null;

/* OBJECT REGISTRY CATALOG */

function objectRegistryIndexV06() {
  const cards = objectRecordsV06.map(object => `
    <button class="object-card"
      data-object="${object.id}"
      data-search="${[
        object.id,
        object.name,
        object.designation,
        object.classification,
        object.category,
        object.status,
        object.location,
        object.directorate
      ].join(' ').toLowerCase()}">

      <span class="object-card-top">
        <span>${object.id}</span>
        <span class="object-class">${object.classification}</span>
      </span>

      <strong>${object.name}</strong>
      <span class="object-designation">${object.designation}</span>

      <span class="object-category">${object.category}</span>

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
          <span class="eyebrow-left">DAP-02 · CENTRAL OBJECT REGISTER</span>
          <h2>Реестр аномальных объектов</h2>
          <p>
            Централизованный учёт зарегистрированных объектов,
            их классификации, мест содержания и истории наблюдений.
          </p>
        </div>

        <div class="object-count">
          <strong>${objectRecordsV06.length}</strong>
          <span>ЗАПИСЕЙ В РЕЕСТРЕ</span>
        </div>
      </div>

      <div class="object-toolbar">
        <label for="objectSearch">ПОИСК ПО РЕЕСТРУ</label>
        <input id="objectSearch" type="search"
          placeholder="Номер, название, код или категория...">

        <select id="objectClassFilter">
          <option value="">Все классификации</option>
          <option value="C">C · Пространственные</option>
          <option value="O">O · Код O</option>
          <option value="M">M · Код M</option>
        </select>

        <select id="objectStatusFilter">
          <option value="">Все статусы</option>
          <option value="СОДЕРЖИТСЯ">Содержится</option>
          <option value="ПОД НАБЛЮДЕНИЕМ">Под наблюдением</option>
          <option value="ИЗОЛИРОВАН">Изолирован</option>
          <option value="УТРАТИЛ СТАТУС">Утратил статус</option>
        </select>

        <span id="objectResults" class="object-results">
          ${objectRecordsV06.length} ЗАПИСЕЙ
        </span>
      </div>

      <div class="object-grid" id="objectGrid">
        ${cards}
      </div>

      <div class="object-registry-note">
        <strong>СЛУЖЕБНОЕ ПРИМЕЧАНИЕ</strong>
        <p>
          Доступ к отдельным сведениям определяется уровнем допуска
          пользователя и действующими ведомственными ограничениями.
        </p>
      </div>

    </div>
  `;
}

/* OBJECT DOSSIER */

function objectDetailV06(id) {
  const object = objectRecordsV06.find(item => item.id === id);

  if (!object) {
    selectedObjectV06 = null;
    return objectRegistryIndexV06();
  }

  const documents = object.documents.map((doc, index) => `
    <div class="object-document">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <strong>${doc}</strong>
      <small>ЗАПИСЬ В АРХИВЕ</small>
    </div>
  `).join('');

  return `
    <div class="object-dossier">

      <button class="object-back" id="objectBack">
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
          <span>${object.classification}</span>
          <strong>${object.status}</strong>
        </div>

        <section class="object-section">
          <h3>01 · ОБЩИЕ СВЕДЕНИЯ</h3>

          <dl class="object-data">
            <dt>Регистрационный номер</dt>
            <dd>${object.id}</dd>

            <dt>Условное обозначение</dt>
            <dd>${object.designation}</dd>

            <dt>Дата регистрации</dt>
            <dd>${object.registration}</dd>

            <dt>Дата обнаружения</dt>
            <dd>${object.discovery}</dd>

            <dt>Место обнаружения</dt>
            <dd>${object.origin}</dd>

            <dt>Ответственное управление</dt>
            <dd>${object.directorate}</dd>
          </dl>
        </section>

        <section class="object-section">
          <h3>02 · КЛАССИФИКАЦИЯ</h3>

          <dl class="object-data">
            <dt>Классификационный код</dt>
            <dd>${object.classification}</dd>

            <dt>Категория проявления</dt>
            <dd>${object.category}</dd>

            <dt>Оценка опасности</dt>
            <dd>${object.threat}</dd>

            <dt>Текущий статус</dt>
            <dd>${object.status}</dd>
          </dl>
        </section>

        <section class="object-section">
          <h3>03 · ОПИСАНИЕ ОБЪЕКТА</h3>
          <p>${object.description}</p>
        </section>

        <section class="object-section">
          <h3>04 · ЗАФИКСИРОВАННЫЕ СВОЙСТВА</h3>
          <p>${object.properties}</p>
        </section>

        <section class="object-section">
          <h3>05 · УСЛОВИЯ СОДЕРЖАНИЯ</h3>

          <dl class="object-data">
            <dt>Текущее местоположение</dt>
            <dd>${object.location}</dd>

            <dt>Ответственное управление</dt>
            <dd>${object.directorate}</dd>
          </dl>

          <p>${object.containment}</p>
        </section>

        <section class="object-section">
          <h3>06 · ИССЛЕДОВАНИЯ</h3>
          <p>${object.research}</p>
        </section>

        <section class="object-section">
          <h3>07 · ИСТОРИЯ ИНЦИДЕНТОВ</h3>
          <p>${object.incidents}</p>
        </section>

        <section class="object-section">
          <h3>08 · СВЯЗАННЫЕ ДОКУМЕНТЫ</h3>
          <div class="object-documents">
            ${documents}
          </div>
        </section>

        <footer class="object-file-footer">
          <span>DEPARTMENT OF ANOMALOUS PHENOMENA</span>
          <span>ВНУТРЕННИЙ ДОКУМЕНТ · 2003</span>
          <span>${object.id}</span>
        </footer>

      </section>

      <div class="object-actions">
        <button id="printObject">ПЕЧАТЬ ДОСЬЕ</button>
      </div>

    </div>
  `;
}

/* CONNECT OBJECT REGISTRY TO DATABASE ROUTING */

const databaseDetailBeforeObjectsV06 = databaseDetail;

databaseDetail = function(id) {
  if (id === 'objects') {
    return selectedObjectV06
      ? objectDetailV06(selectedObjectV06)
      : objectRegistryIndexV06();
  }

  return databaseDetailBeforeObjectsV06(id);
};

/* CONNECT OBJECT CONTROLS */

const bindDatabaseControlsBeforeObjectsV06 = bindDatabaseControls;

bindDatabaseControls = function() {
  bindDatabaseControlsBeforeObjectsV06();

  const grid = $('#objectGrid');
  const search = $('#objectSearch');
  const classFilter = $('#objectClassFilter');
  const statusFilter = $('#objectStatusFilter');

  if (grid) {
    const filterObjects = () => {
      const query = (search?.value || '').trim().toLowerCase();
      const classification = classFilter?.value || '';
      const status = statusFilter?.value || '';

      let visible = 0;

      grid.querySelectorAll('[data-object]').forEach(card => {
        const object = objectRecordsV06.find(
          item => item.id === card.dataset.object
        );

        const matchesQuery = card.dataset.search.includes(query);
        const matchesClass = !classification ||
          object.classification.startsWith(classification);
        const matchesStatus = !status || object.status === status;

        const match = matchesQuery && matchesClass && matchesStatus;

        card.hidden = !match;

        if (match) visible++;
      });

      const result = $('#objectResults');

      if (result) {
        result.textContent = `${visible} ЗАПИСЕЙ`;
      }
    };

    [search, classFilter, statusFilter].forEach(element => {
      if (element) {
        element.addEventListener(
          element === search ? 'input' : 'change',
          filterObjects
        );
      }
    });

    grid.querySelectorAll('[data-object]').forEach(card => {
      card.addEventListener('click', () => {
        selectedObjectV06 = card.dataset.object;
        render();
      });
    });
  }

  const back = $('#objectBack');

  if (back) {
    back.addEventListener('click', () => {
      selectedObjectV06 = null;
      render();
    });
  }

  const print = $('#printObject');

  if (print) {
    print.addEventListener('click', () => window.print());
  }
};

/* OBJECT REGISTRY VISUAL DESIGN */

const objectRegistryStylesV06 = document.createElement('style');

objectRegistryStylesV06.textContent = `

  .object-registry,
  .object-dossier {
    animation: dbAppear .35s ease both;
  }

  .object-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 24px;
    margin-bottom: 17px;
    background: linear-gradient(110deg, #293238, #20272c 68%, #29291f);
    border: 1px solid #536069;
    border-radius: 4px;
  }

  .object-summary h2 {
    margin: 10px 0;
    font-size: 20px;
    font-weight: 500;
  }

  .object-summary p {
    max-width: 680px;
    margin: 0;
    color: #aeb8b9;
    font-size: 11px;
    line-height: 1.7;
  }

  .object-count {
    min-width: 115px;
    padding-left: 22px;
    text-align: center;
    border-left: 1px solid #59636a;
  }

  .object-count strong {
    display: block;
    color: #c3a477;
    font: 36px var(--mono);
  }

  .object-count span {
    display: block;
    color: #aeb8b9;
    font: 8px var(--mono);
  }

  .object-toolbar {
    display: grid;
    grid-template-columns: 1fr 1.5fr 1fr 1fr auto;
    align-items: center;
    gap: 9px;
    padding: 13px;
    margin-bottom: 15px;
    background: #1c2328;
    border: 1px solid #3e4a51;
  }

  .object-toolbar label {
    color: #b59a70;
    font: 8px var(--mono);
  }

  .object-toolbar input,
  .object-toolbar select {
    min-width: 0;
    width: 100%;
    padding: 10px;
    color: var(--paper);
    background: #151b1f;
    border: 1px solid #48545b;
    border-radius: 3px;
    font: 9px var(--sans);
  }

  .object-results {
    color: #b59a70;
    font: 8px var(--mono);
    white-space: nowrap;
  }

  .object-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }

  .object-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 16px;
    text-align: left;
    color: var(--paper);
    background: linear-gradient(145deg, #273138, #1c2429);
    border: 1px solid #465159;
    border-radius: 4px;
    transition: .2s;
  }

  .object-card:hover {
    transform: translateY(-3px);
    border-color: #a88d61;
    box-shadow: 0 12px 25px #0004;
  }

  .object-card[hidden] {
    display: none;
  }

  .object-card-top,
  .object-card-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .object-card-top {
    color: #b59a70;
    font: 8px var(--mono);
  }

  .object-class {
    padding: 5px 7px;
    color: #d5c4a5;
    background: #3a3930;
    border: 1px solid #746448;
    font: 10px var(--mono);
  }

  .object-card strong {
    margin: 17px 0 4px;
    font-size: 15px;
    font-weight: 500;
  }

  .object-designation {
    color: #8f9b9e;
    font: 8px var(--mono);
    letter-spacing: 1px;
  }

  .object-category {
    margin-top: 17px;
    color: #b5bec0;
    font-size: 10px;
  }

  .object-card-bottom {
    padding-top: 12px;
    margin-top: 17px;
    border-top: 1px solid #3a454d;
    color: #aeb8b9;
    font: 8px var(--mono);
  }

  .object-status {
    color: #b7aa8d;
    text-align: right;
  }

  .object-registry-note {
    margin-top: 17px;
    padding: 14px 16px;
    background: #20272c;
    border-left: 2px solid #a88d61;
  }

  .object-registry-note strong {
    color: #c3a477;
    font: 8px var(--mono);
  }

  .object-registry-note p {
    margin: 7px 0 0;
    color: #aeb8b9;
    font-size: 10px;
    line-height: 1.6;
  }

  .object-back {
    margin-bottom: 14px;
    padding: 10px 13px;
    color: #c4b18f;
    background: #20272c;
    border: 1px solid #48545b;
    border-radius: 3px;
    font: 9px var(--mono);
  }

  .object-file {
    padding: 24px;
    color: #ded7ca;
    background: linear-gradient(145deg, #273138, #1c2429);
    border: 1px solid #536069;
    border-radius: 4px;
  }

  .object-file-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid #536069;
  }

  .object-file-header h2 {
    margin: 12px 0 7px;
    font-size: 25px;
    font-weight: 500;
  }

  .object-stamp {
    display: grid;
    place-items: center;
    width: 82px;
    height: 82px;
    flex-shrink: 0;
    color: #c3a477;
    border: 2px solid #8e7755;
    border-radius: 50%;
    font: 19px var(--mono);
    transform: rotate(-8deg);
  }

  .object-stamp span {
    font-size: 7px;
    text-align: center;
    letter-spacing: 1px;
  }

  .object-file-status {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 0;
    margin-bottom: 8px;
    color: #c3a477;
    border-bottom: 1px solid #3e4a51;
    font: 9px var(--mono);
  }

  .object-file-status strong {
    color: #b7c1aa;
    font-weight: 400;
  }

  .object-section {
    padding: 17px 0;
    border-bottom: 1px solid #3e4a51;
  }

  .object-section h3 {
    margin: 0 0 13px;
    color: #c3a477;
    font: 9px var(--mono);
    letter-spacing: .8px;
  }

  .object-section p {
    margin: 0;
    color: #d0d0c9;
    font-size: 11px;
    line-height: 1.8;
    white-space: pre-line;
  }

  .object-data {
    display: grid;
    grid-template-columns: minmax(170px, .7fr) minmax(0, 1.3fr);
    margin: 0;
  }

  .object-data dt,
  .object-data dd {
    margin: 0;
    padding: 9px 8px;
    border-bottom: 1px solid #344047;
    font-size: 10px;
    line-height: 1.5;
  }

  .object-data dt {
    color: #9eaaad;
  }

  .object-data dd {
    color: #e0d7c8;
  }

  .object-section .object-data + p {
    margin-top: 13px;
  }

  .object-document {
    display: grid;
    grid-template-columns: 28px 1fr auto;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-bottom: 1px solid #3e4a51;
  }

  .object-document span {
    color: #b59a70;
    font: 9px var(--mono);
  }

  .object-document strong {
    font-size: 10px;
    font-weight: 400;
  }

  .object-document small {
    color: #879397;
    font: 7px var(--mono);
  }

  .object-file-footer {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 17px;
    color: #879397;
    font: 7px var(--mono);
    letter-spacing: .5px;
  }

  .object-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 14px;
  }

  .object-actions button {
    padding: 11px 18px;
    color: #e0d3bb;
    background: #343b37;
    border: 1px solid #887653;
    border-radius: 3px;
    font: 9px var(--mono);
  }

  .object-actions button:hover {
    background: #41483f;
  }

  @media (max-width: 900px) {
    .object-toolbar {
      grid-template-columns: 1fr 1fr;
    }

    .object-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 600px) {
    .object-summary {
      align-items: flex-start;
      padding: 16px;
    }

    .object-count {
      min-width: 75px;
      padding-left: 10px;
    }

    .object-count strong {
      font-size: 27px;
    }

    .object-toolbar {
      grid-template-columns: 1fr;
    }

    .object-grid {
      grid-template-columns: 1fr;
    }

    .object-file {
      padding: 15px;
    }

    .object-file-header h2 {
      font-size: 19px;
    }

    .object-stamp {
      width: 65px;
      height: 65px;
      font-size: 15px;
    }

    .object-data {
      grid-template-columns: 1fr;
    }

    .object-data dt {
      padding-bottom: 2px;
      border-bottom: 0;
    }

    .object-data dd {
      padding-top: 3px;
    }

    .object-document {
      grid-template-columns: 22px 1fr;
    }

    .object-document small {
      grid-column: 2;
    }
  }

  @media print {
    body * {
      visibility: hidden !important;
    }

    .object-file,
    .object-file * {
      visibility: visible !important;
    }

    .object-file {
      position: absolute;
      inset: 0;
      width: 100%;
      padding: 12px;
      color: #111 !important;
      background: #fff !important;
      border: 0;
    }

    .object-file h2,
    .object-file h3,
    .object-file p,
    .object-file dt,
    .object-file dd,
    .object-file strong,
    .object-file span,
    .object-file small {
      color: #111 !important;
    }

    .object-section {
      break-inside: avoid;
      border-color: #bbb;
    }

    .object-data dt,
    .object-data dd,
    .object-document {
      border-color: #ccc;
    }

    .object-stamp {
      color: #333 !important;
      border-color: #555;
    }
  }

`;

document.head.appendChild(objectRegistryStylesV06);

/* END BUILD 06.0 */
