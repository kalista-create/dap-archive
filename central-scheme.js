/* =========================================================
   DAP CENTRAL COMPLEX
   BUILD 09.1 — INTERACTIVE FLOOR PLANS
========================================================= */

(() => {
  'use strict';

  if (!window.DAPSchema) {
    console.error('[DAP] Schema Engine is not loaded.');
    return;
  }

  const originalCentralView = centralComplexViewV08;
  const originalFacilityBinding = bindFacilityControlsV08;

  const floorDescriptions = {
    1: 'Вестибюль, регистрация и первичный контроль доступа.',
    2: 'Кадровые, административные и координационные службы.',
    3: 'Медицинское обеспечение и диагностические помещения.',
    4: 'Сектор наблюдения и контролируемого содержания.',
    5: 'Исследовательские лаборатории и экспериментальные камеры.',
    6: 'Лабораторная подготовка, анализ и хранение материалов.',
    7: 'Сектор контролируемых испытаний.',
    8: 'Архив исследований и аналитические подразделения.',
    9: 'Изолированный исследовательский сектор специального режима.',
    10: 'Центральное руководство и административный секретариат.'
  };

  function centralFloorMarkup() {
    const current = centralFloorsV08.find(
      floor => floor.n === selectedFacilityFloorV08
    );

    return `
      <section class="facility-panel central-interactive-floor">
        <div class="facility-section-heading">
          <span>02 / ИНТЕРАКТИВНЫЙ ПЛАН</span>
          <h3>План главного здания</h3>
          <p>Выберите этаж, затем нажмите на помещение для открытия его карточки.</p>
        </div>

        <div class="central-scheme-layout">
          <nav class="central-scheme-floors" aria-label="Выбор этажа">
            ${centralFloorsV08.slice().reverse().map(floor => `
              <button
                type="button"
                data-facility-floor="${floor.n}"
                class="${floor.n === selectedFacilityFloorV08 ? 'selected' : ''}">
                <b>${String(floor.n).padStart(2, '0')}</b>
                <span>${floor.name}</span>
              </button>
            `).join('')}
          </nav>

          <div class="central-scheme-main">
            <div class="central-scheme-title">
              <div>
                <span>MAIN BUILDING / LEVEL ${String(current.n).padStart(2, '0')}</span>
                <h4>${current.name}</h4>
                <p>${floorDescriptions[current.n] || current.zone}</p>
              </div>
              <div class="central-scheme-north" aria-label="Север">
                <span>N</span>
                <b>↑</b>
              </div>
            </div>

            <div id="centralFloorSchema" class="central-floor-schema"></div>

            <div class="central-scheme-legend">
              <span><i class="free"></i> Свободно</span>
              <span><i class="occupied"></i> Занято</span>
              <span><i class="active"></i> Действующее помещение</span>
              <span><i class="restricted"></i> Ограниченный режим</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  centralComplexViewV08 = function() {
    let html = originalCentralView();

    const sectionPattern =
      /<section class="facility-panel">\s*<div class="facility-section-heading"><span>02 \/ ГЛАВНОЕ ЗДАНИЕ<\/span>[\s\S]*?<\/section>/;

    if (!sectionPattern.test(html)) {
      console.error('[DAP] Central floor section was not found.');
      return html;
    }

    return html.replace(sectionPattern, centralFloorMarkup());
  };

  function buildFloorItems() {
    const rooms = centralRoomsV08.filter(
      room => room.floor === selectedFacilityFloorV08
    );

    return rooms.map((room, index) => {
      const column = index % 2;
      const row = Math.floor(index / 2);

      return {
        id: room.id,
        label: room.name,
        type: room.type,
        status: room.status,
        access: room.access,
        description: room.desc,
        x: 75 + column * 505,
        y: 95 + row * 155,
        width: 455,
        height: 120,
        shape: 'rect',
        layers: ['architecture']
      };
    });
  }

  function renderCentralFloorSchema() {
    const host = document.querySelector('#centralFloorSchema');
    if (!host) return;

    const floor = centralFloorsV08.find(
      item => item.n === selectedFacilityFloorV08
    );

    const items = buildFloorItems();

    DAPSchema.render(host, {
      id: `central-floor-${selectedFacilityFloorV08}`,
      title: `ЦЕНТРАЛЬНЫЙ КОМПЛЕКС / ЭТАЖ ${String(selectedFacilityFloorV08).padStart(2, '0')}`,
      subtitle: floor ? floor.zone : 'План помещений',
      viewBox: [0, 0, 1100, 700],

      layers: [
        { id: 'architecture', label: 'План помещений' }
      ],

      items,

      onNavigate(item) {
        selectedFacilityRoomV08 = item.id;
        selectedFacilitySubjectV08 = null;
        render();
      }
    });
  }

  bindFacilityControlsV08 = function() {
    originalFacilityBinding();

    if (
      selectedFacilitySectionV08 === 'central' &&
      !selectedFacilityRoomV08 &&
      !selectedFacilitySubjectV08
    ) {
      renderCentralFloorSchema();
    }
  };

  const styles = document.createElement('style');

  styles.textContent = `
    .central-scheme-layout {
      display: grid;
      grid-template-columns: minmax(145px, .28fr) minmax(0, 1fr);
      gap: 12px;
      align-items: stretch;
    }

    .central-scheme-floors {
      display: grid;
      align-content: start;
      gap: 5px;
      max-height: 570px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .central-scheme-floors button {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 47px;
      padding: 8px;
      color: #c4c9c7;
      text-align: left;
      background: #20282d;
      border: 1px solid #414d53;
      cursor: pointer;
    }

    .central-scheme-floors button:hover {
      border-color: #a78d61;
    }

    .central-scheme-floors button.selected {
      background: #39362f;
      border-color: #b99b6a;
    }

    .central-scheme-floors button b {
      flex: none;
      color: #c4a779;
      font: 14px 'IBM Plex Mono', monospace;
    }

    .central-scheme-floors button span {
      font-size: 9px;
      line-height: 1.35;
    }

    .central-scheme-main {
      min-width: 0;
      padding: 12px;
      background: #1a2125;
      border: 1px solid #465159;
    }

    .central-scheme-title {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 4px 4px 13px;
      border-bottom: 1px solid #465159;
      margin-bottom: 12px;
    }

    .central-scheme-title span {
      color: #b99b6a;
      font: 8px 'IBM Plex Mono', monospace;
      letter-spacing: 1px;
    }

    .central-scheme-title h4 {
      margin: 7px 0 4px;
      color: #deded6;
      font-size: 15px;
    }

    .central-scheme-title p {
      margin: 0;
      color: #929da0;
      font-size: 10px;
      line-height: 1.5;
    }

    .central-scheme-north {
      display: grid;
      align-content: center;
      justify-items: center;
      min-width: 35px;
      color: #b99b6a;
      font-family: 'IBM Plex Mono', monospace;
    }

    .central-scheme-north span {
      font-size: 10px;
    }

    .central-scheme-north b {
      font-size: 22px;
      font-weight: 400;
    }

    .central-floor-schema {
      min-width: 0;
    }

    .central-scheme-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 9px 16px;
      padding: 12px 4px 2px;
      border-top: 1px solid #465159;
      color: #aeb7b8;
      font-size: 9px;
    }

    .central-scheme-legend span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .central-scheme-legend i {
      display: inline-block;
      width: 8px;
      height: 8px;
      border: 1px solid #7d898b;
      background: #39454b;
    }

    .central-scheme-legend i.free {
      background: #354b43;
      border-color: #718d7d;
    }

    .central-scheme-legend i.occupied {
      background: #59453a;
      border-color: #ad8060;
    }

    .central-scheme-legend i.active {
      background: #39454b;
      border-color: #7d898b;
    }

    .central-scheme-legend i.restricted {
      background: #4a3c42;
      border-color: #a4777e;
    }

    @media (max-width: 760px) {
      .central-scheme-layout {
        grid-template-columns: 1fr;
      }

      .central-scheme-floors {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        max-height: none;
      }

      .central-scheme-floors button {
        flex-direction: column;
        justify-content: center;
        min-height: 55px;
        text-align: center;
      }

      .central-scheme-floors button span {
        font-size: 7px;
      }
    }

    @media (max-width: 420px) {
      .central-scheme-floors {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `;

  document.head.appendChild(styles);

  console.info('[DAP] Central Complex interactive floor plans 09.1 loaded.');
})();
