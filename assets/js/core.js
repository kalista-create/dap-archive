const pages={
 dashboard:['Dashboard','Главная панель','Central overview of the internal network and available workspaces.','Общий обзор внутренней сети и доступных рабочих разделов.','DASH-2003'],
 directorates:['Directorates','Управления','Central departments and their organizational records.','Центральные управления и их организационные материалы.','DIR-INDEX'],
 international:['International Network','Международная сеть','Continental offices, regional coordination and national branches.','Континентальные управления, региональные центры и национальные филиалы.','INT-2003'],
 databases:['Databases','Базы данных','Connected registries and structured institutional records.','Связанные реестры и структурированные записи организации.','DB-INDEX'],
 archives:['Archives','Архивы','Registered documents, historical records and visual materials.','Зарегистрированные документы, исторические записи и визуальные материалы.','ARC-INDEX'],
 mail:['DAP Mail','Внутренняя почта','Internal correspondence and international communication directory.','Внутренняя переписка и международная адресная книга.','MAIL-2003'],
 system:['System','Система','Interface preferences, local data tools and system information.','Настройки интерфейса, локальные инструменты данных и сведения о системе.','SYS-CORE']
};
const directorates=[
 ['IC','Internal Control Directorate','Управление внутреннего контроля','Служебные расследования, кадровый надзор, контроль деятельности, проверка допуска, внутренняя отчётность.'],
 ['OP','Operations Directorate','Управление оперативной деятельности','Обнаружение, наблюдение, оперативное реагирование, транспортировка и координация.'],
 ['CD','Containment Directorate','Управление содержания объектов','Приём, регистрация, размещение, режим содержания и передача объектов.'],
 ['RS','Research Directorate','Управление научных исследований','Биологические и экспериментальные исследования, разработка препаратов, аналитика и проекты.'],
 ['MD','Medical Services Directorate','Управление медицинского обеспечения','Диагностика, сопровождение объектов, помощь персоналу и медицинская документация.'],
 ['SEC','Security Directorate','Управление безопасности','Охрана объектов, контроль доступа, внутренняя и техническая безопасность, реагирование.'],
 ['AD','Administrative Directorate','Административное управление','Кадровое, контрактное, материально-техническое и хозяйственное обеспечение.'],
 ['RAD','Records & Archives Directorate','Управление документации и архивов','Регистрация документов, центральный архив, базы данных и классификация доступа.']
];
let active='dashboard';
const $=s=>document.querySelector(s);
function pageHead(k){const p=pages[k];return `<header class="page-head"><div><div class="eyebrow">DAP INTERNAL NETWORK <span>·</span> 2003</div><h1>${p[0]}<span class="translation">${p[1]}</span></h1><p>${p[2]}<span class="translation">${p[3]}</span></p></div><div class="record-meta">RECORD PERIOD: <strong>2003</strong><br>SECTION ID: ${p[4]}<br>ENVIRONMENT: LOCAL PREVIEW</div></header>`}
function panel(title,ru,body,cls='span-6',code=''){return `<section class="panel ${cls}"><div class="panel-head"><div class="panel-title">${title}<small>${ru}</small></div>${code?`<span class="panel-code">${code}</span>`:''}</div>${body}</section>`}
function hero(){return `<section class="dashboard-hero"><div class="hero-copy"><div class="hero-kicker">CENTRAL INFORMATION SYSTEM · 2003</div><h2>Internal Network Overview<span class="translation">Обзор внутренней сети</span></h2><p>Central access point for DAP directorates, international coordination, institutional databases and registered archives.<span class="translation">Центральная точка доступа к управлениям ДАП, международной координации, ведомственным базам данных и зарегистрированным архивам.</span></p></div><div class="hero-seal" aria-hidden="true"><svg viewBox="0 0 64 72"><path d="M32 3 57 11 54 49 32 67 10 49 7 11Z M22 48V29L32 18 42 29V48M18 48H46M26 48V36H38V48" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="32" cy="13" r="2" fill="currentColor"/></svg></div></section>`}
function dashboard(){
 const status=`<div class="statusbar"><div class="status-item"><span>NETWORK STATUS</span><b class="green">LOCAL PREVIEW</b></div><div class="status-item"><span>RECORD PERIOD</span><b>01 JAN — 31 DEC 2003</b></div><div class="status-item"><span>DATA ENVIRONMENT</span><b>FOUNDATION BUILD</b></div><div class="status-item"><span>ACCESS CONTROL</span><b>SIMULATION ONLY</b></div></div>`;
 const metrics=[['PERSONNEL','Персонал','16','CENTRAL STAFF','REGISTRY MODULE PENDING'],['INTERNATIONAL BRANCHES','Международные филиалы','60','GLOBAL NETWORK','REGISTRY MODULE PENDING'],['DIRECTORATES','Центральные управления','08','ACTIVE STRUCTURE','REGISTRY MODULE PENDING'],['OBJECT DATABASE','База объектов','— —','OBJECT RECORDS','MODULE NOT CONNECTED']];
 const metricHTML=metrics.map((m,i)=>panel(m[0],m[1],`<div class="metric-number">${m[2]}</div><div class="metric-note">${m[3]}</div><div class="metric-foot"><span>${m[4]}</span><em>${i===3?'PENDING':'PLANNED'}</em></div>`,'metric-panel',`0${i+1}`)).join('');
 const quick=[['directorates','▤','Directorates','Управления'],['international','◎','International','Международная сеть'],['databases','⌕','Databases','Базы данных'],['archives','▧','Archives','Архивы'],['mail','✉','DAP Mail','Внутренняя почта'],['system','⚙','System','Система']];
 const quickHTML=quick.map(x=>`<button class="quick" data-go="${x[0]}"><span class="quick-icon">${x[1]}</span><b>${x[2]}</b><small>${x[3]}</small></button>`).join('');
 const notices=`<div class="notice-list"><div class="notice-row"><span class="notice-symbol">01</span><div class="notice-text">Core interface loaded<small>Основа интерфейса загружена</small></div><span class="tag">READY</span></div><div class="notice-row"><span class="notice-symbol">02</span><div class="notice-text">Institutional data modules<small>Модули ведомственных данных</small></div><span class="tag pending">PENDING</span></div><div class="notice-row"><span class="notice-symbol">03</span><div class="notice-text">Personnel and archive records<small>Кадровые и архивные записи</small></div><span class="tag pending">PENDING</span></div></div>`;
 return status+hero()+`<div class="grid">${metricHTML}${panel('QUICK ACCESS','Быстрый доступ',`<div class="quick-grid">${quickHTML}</div>`,'span-8','NAV-01')}${panel('SYSTEM BULLETIN','Системное уведомление',notices,'span-4','SYS-NTC')}</div>`;
}
function directoratesView(){return `<div class="section-grid">${directorates.map((d,i)=>`<section class="panel"><div class="director-card"><div class="director-code">${d[0]}</div><div class="director-info"><h3>${d[1]}<span class="translation">${d[2]}</span></h3><p>${d[3]}</p><div class="director-meta"><span class="tag">CENTRAL DIRECTORATE</span><span class="tag pending">RECORDS TO BE CONNECTED</span></div></div></div><div class="panel-foot"><span>DIRECTORATE CODE: ${d[0]}</span><span>2003</span></div></section>`).join('')}</div>`}
function genericView(k){
 const content={
 international:['INTERNATIONAL NETWORK STRUCTURE','Структура международной сети','Six continental coordination areas · 23 regional centers · 60 national branches · 1 separate Antarctic node.','Шесть континентальных направлений · 23 региональных центра · 60 национальных филиалов · 1 отдельный антарктический узел.','Network registry and facility profiles will be connected in a subsequent build.','Реестр сети и карточки объектов будут подключены в следующей сборке.'],
 databases:['INSTITUTIONAL REGISTRIES','Ведомственные реестры','Personnel · Objects · Facilities · Transport · Equipment · Medical · Research · Operations · Events.','Персонал · Объекты · Инфраструктура · Транспорт · Оборудование · Медицина · Исследования · Операции · События.','The database index is being prepared for linked records and search.','Индекс базы данных готовится для связанных записей и поиска.'],
 archives:['ARCHIVE COLLECTIONS','Архивные коллекции','Operational · Containment · Research · Medical · Security · Administration · Historical · Visual.','Оперативный · Объектовый · Исследовательский · Медицинский · Охранный · Административный · Исторический · Визуальный архивы.','Document viewer, metadata and print layouts will be connected in a subsequent build.','Просмотр документов, метаданные и печатные формы будут подключены в следующей сборке.'],
 mail:['DAP MAIL NETWORK','Сеть DAP MAIL','Internal correspondence · International directory · Directives · Delivery records.','Внутренняя переписка · Международный справочник · Распоряжения · Записи о доставке.','Mailbox and correspondence records are not connected in this visual build.','Почтовый ящик и записи переписки пока не подключены в этой визуальной сборке.'],
 system:['SYSTEM FOUNDATION','Основа системы','Local interface preferences · Data import and export · Access simulation.','Локальные настройки интерфейса · Импорт и экспорт данных · Имитация уровней доступа.','This public static preview does not provide real authentication or secure storage.','Эта публичная статическая версия не обеспечивает настоящую авторизацию или защищённое хранение.']
 }[k];
 return `<div class="grid">${panel(content[0],content[1],`<div class="notice-box">${content[2]}<span class="translation">${content[3]}</span><br><br>${content[4]}<span class="translation">${content[5]}</span></div>`,'span-12',pages[k][4])}</div>`;
}
function render(){
 const main=$('#main');
 main.innerHTML=pageHead(active)+(active==='dashboard'?dashboard():active==='directorates'?directoratesView():genericView(active))+`<footer class="footer"><span>DEPARTMENT OF ANOMALOUS PHENOMENA · INTERNAL NETWORK</span><span>BUILD 02.0 · RECORD YEAR 2003</span></footer>`;
 document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===active));
 document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.go)));
 main.focus({preventScroll:true});
 if(window.innerWidth<=760)$('#sidebar').classList.remove('open');
}
function navigate(k){if(!pages[k])return;active=k;render()}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.page)));
document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();navigate('dashboard')}));
document.querySelectorAll('[data-page="system"]').forEach(b=>b.addEventListener('click',()=>navigate('system')));
$('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
function tick(){$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour12:false})}
tick();setInterval(tick,1000);render();
