/* =========================================================
   DAP SCHEMA ENGINE
   BUILD 09.0 — INTERACTIVE VECTOR SCHEMES
   Vanilla JS / SVG / No external dependencies
========================================================= */

(() => {
  'use strict';

  const SVG = 'http://www.w3.org/2000/svg';
  const instances = new WeakMap();

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);

  const svgNode = (tag, attrs = {}, content = '') => {
    const node = document.createElementNS(SVG, tag);

    Object.entries(attrs).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        node.setAttribute(key, String(value));
      }
    });

    if (content) node.textContent = content;
    return node;
  };

  const statusClass = status => {
    const value = String(status || '').toLowerCase();

    if (/свобод|free/.test(value)) return 'free';
    if (/закрыт|изол|restricted|isolated/.test(value)) return 'restricted';
    if (/обслуж|ремонт|maintenance/.test(value)) return 'maintenance';
    if (/авари|опас|emergency/.test(value)) return 'danger';
    if (/занят|субъект|occupied/.test(value)) return 'occupied';

    return 'active';
  };

  const normalizeItem = item => ({
    id: String(item.id || ''),
    label: String(item.label || item.name || item.id || 'Без названия'),
    type: String(item.type || 'Помещение'),
    status: String(item.status || 'Статус не указан'),
    access: String(item.access || 'Не указан'),
    description: String(item.description || ''),
    x: Number(item.x ?? 0),
    y: Number(item.y ?? 0),
    width: Number(item.width ?? item.w ?? 100),
    height: Number(item.height ?? item.h ?? 70),
    shape: item.shape || 'rect',
    points: item.points || '',
    path: item.path || '',
    layers: Array.isArray(item.layers) ? item.layers : ['architecture'],
    metadata: item.metadata || {}
  });

  function create(config) {
    const items = (config.items || []).map(normalizeItem);

    return {
      id: config.id || 'dap-schema',
      title: config.title || 'Интерактивная схема',
      subtitle: config.subtitle || '',
      viewBox: config.viewBox || [0, 0, 1000, 700],
      items,
      layers: config.layers || [
        { id: 'architecture', label: 'Архитектура' },
        { id: 'personnel', label: 'Персонал' },
        { id: 'security', label: 'Безопасность' },
        { id: 'engineering', label: 'Инженерные системы' },
        { id: 'occupancy', label: 'Размещение' }
      ],
      onSelect: typeof config.onSelect === 'function' ? config.onSelect : null,
      onNavigate: typeof config.onNavigate === 'function' ? config.onNavigate : null
    };
  }

  function render(host, config) {
    if (typeof host === 'string') host = document.querySelector(host);
    if (!host) throw new Error('DAPSchema: контейнер не найден.');

    const model = create(config);
    const [vx, vy, vw, vh] = model.viewBox;

    const state = {
      x: vx,
      y: vy,
      width: vw,
      height: vh,
      selected: null,
      layer: 'architecture',
      query: '',
      dragging: false,
      start: null
    };

    host.innerHTML = `
      <section class="dap-schema" data-schema-id="${escapeHTML(model.id)}">
        <header class="dap-schema-head">
          <div class="dap-schema-heading">
            <span class="dap-schema-eyebrow">DAP / SPATIAL CONTROL</span>
            <h3>${escapeHTML(model.title)}</h3>
            <p>${escapeHTML(model.subtitle)}</p>
          </div>

          <div class="dap-schema-tools">
            <label class="dap-schema-search">
              <span>ПОИСК</span>
              <input type="search" data-schema-search
                placeholder="Код или название помещения">
            </label>
            <div class="dap-schema-zoom">
              <button type="button" data-zoom="out" aria-label="Уменьшить">−</button>
              <button type="button" data-zoom="reset" aria-label="Сбросить масштаб">СБРОС</button>
              <button type="button" data-zoom="in" aria-label="Увеличить">+</button>
            </div>
          </div>
        </header>

        <nav class="dap-schema-layers" aria-label="Слои схемы">
          ${model.layers.map(layer => `
            <button type="button"
              class="dap-schema-layer ${layer.id === state.layer ? 'selected' : ''}"
              data-layer="${escapeHTML(layer.id)}">
              ${escapeHTML(layer.label)}
            </button>
          `).join('')}
        </nav>

        <div class="dap-schema-workspace">
          <div class="dap-schema-canvas">
            <svg class="dap-schema-svg"
              viewBox="${vx} ${vy} ${vw} ${vh}"
              role="group"
              aria-label="${escapeHTML(model.title)}"
              tabindex="0">
              <defs>
                <pattern id="dap-grid-${escapeHTML(model.id)}"
                  width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M 25 0 L 0 0 0 25"
                    fill="none" stroke="#8d9a9d" stroke-opacity=".12"
                    stroke-width="1"/>
                </pattern>
              </defs>

              <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}"
                fill="url(#dap-grid-${escapeHTML(model.id)})"
                class="dap-schema-grid"/>

              <g data-schema-viewport>
                <g data-schema-static></g>
                <g data-schema-items></g>
              </g>
            </svg>

            <div class="dap-schema-hint">
              ПЕРЕМЕЩЕНИЕ — ПЕРЕТАСКИВАНИЕ · МАСШТАБ — КОЛЕСО МЫШИ
            </div>
          </div>

          <aside class="dap-schema-inspector" aria-live="polite">
            <div class="dap-schema-empty">
              <span>NO SELECTION</span>
              <h4>Элемент не выбран</h4>
              <p>Выберите помещение или сектор на схеме, чтобы открыть его сведения.</p>
            </div>
          </aside>
        </div>

        <footer class="dap-schema-footer">
          <span data-schema-count>ЭЛЕМЕНТОВ: ${items.length}</span>
          <span data-schema-coordinates>МАСШТАБ: 100%</span>
          <span>СХЕМА / BUILD 09.0</span>
        </footer>
      </section>
    `;

    const root = host.querySelector('.dap-schema');
    const svg = root.querySelector('.dap-schema-svg');
    const viewport = root.querySelector('[data-schema-viewport]');
    const itemLayer = root.querySelector('[data-schema-items]');
    const inspector = root.querySelector('.dap-schema-inspector');

    function applyView() {
      svg.setAttribute(
        'viewBox',
        `${state.x} ${state.y} ${state.width} ${state.height}`
      );

      const zoom = Math.round((vw / state.width) * 100);
      root.querySelector('[data-schema-coordinates]').textContent =
        `МАСШТАБ: ${zoom}%`;
    }

    function selectItem(item) {
      state.selected = item ? item.id : null;

      itemLayer.querySelectorAll('[data-item-id]').forEach(node => {
        node.classList.toggle(
          'is-selected',
          node.dataset.itemId === state.selected
        );
      });

      if (!item) {
        inspector.innerHTML = `
          <div class="dap-schema-empty">
            <span>NO SELECTION</span>
            <h4>Элемент не выбран</h4>
            <p>Выберите помещение или сектор на схеме.</p>
          </div>
        `;
        return;
      }

      inspector.innerHTML = `
        <div class="dap-schema-record">
          <span class="dap-schema-record-kicker">${escapeHTML(item.type)}</span>
          <h4>${escapeHTML(item.label)}</h4>
          <div class="dap-schema-record-id">${escapeHTML(item.id)}</div>

          <dl>
            <dt>СОСТОЯНИЕ</dt>
            <dd><i class="dap-status-dot ${statusClass(item.status)}"></i>
              ${escapeHTML(item.status)}</dd>

            <dt>ДОПУСК</dt>
            <dd>${escapeHTML(item.access)}</dd>

            <dt>ТИП</dt>
            <dd>${escapeHTML(item.type)}</dd>
          </dl>

          <p class="dap-schema-record-description">
            ${escapeHTML(item.description || 'Дополнительные сведения не внесены.')}
          </p>

          <button type="button" class="dap-schema-open-record"
            data-open-record="${escapeHTML(item.id)}">
            ОТКРЫТЬ ЗАПИСЬ
          </button>
        </div>
      `;

      const openButton = inspector.querySelector('[data-open-record]');
      openButton.addEventListener('click', () => {
        if (model.onNavigate) model.onNavigate(item);
        else if (model.onSelect) model.onSelect(item);
      });

      if (model.onSelect) model.onSelect(item);
    }

    function drawItems() {
      itemLayer.innerHTML = '';

      const query = state.query.trim().toLowerCase();
      let visible = 0;

      model.items.forEach(item => {
        const matchesLayer = item.layers.includes(state.layer) ||
          state.layer === 'architecture';

        const matchesSearch = !query ||
          `${item.id} ${item.label} ${item.type}`.toLowerCase().includes(query);

        if (!matchesLayer || !matchesSearch) return;
        visible++;

        const group = svgNode('g', {
          class: `dap-map-item dap-map-${statusClass(item.status)}`,
          'data-item-id': item.id,
          tabindex: '0',
          role: 'button',
          'aria-label': `${item.id}: ${item.label}`,
          'aria-pressed': state.selected === item.id ? 'true' : 'false'
        });

        if (item.shape === 'path' && item.path) {
          group.appendChild(svgNode('path', {
            d: item.path,
            class: 'dap-map-shape'
          }));
        } else if (item.shape === 'polygon' && item.points) {
          group.appendChild(svgNode('polygon', {
            points: item.points,
            class: 'dap-map-shape'
          }));
        } else {
          group.appendChild(svgNode('rect', {
            x: item.x,
            y: item.y,
            width: item.width,
            height: item.height,
            rx: 2,
            class: 'dap-map-shape'
          }));
        }

        const label = svgNode('text', {
          x: item.x + (item.width / 2),
          y: item.y + (item.height / 2) - 3,
          class: 'dap-map-label',
          'text-anchor': 'middle'
        }, item.label);

        const code = svgNode('text', {
          x: item.x + (item.width / 2),
          y: item.y + (item.height / 2) + 13,
          class: 'dap-map-code',
          'text-anchor': 'middle'
        }, item.id);

        if (item.shape === 'rect') {
          group.append(label, code);
        }

        group.addEventListener('click', event => {
          event.stopPropagation();
          selectItem(item);
        });

        group.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectItem(item);
          }
        });

        group.addEventListener('pointerdown', event => event.stopPropagation());

        itemLayer.appendChild(group);
      });

      root.querySelector('[data-schema-count]').textContent =
        `ЭЛЕМЕНТОВ: ${visible} / ${model.items.length}`;

      if (state.selected && !model.items.some(item => item.id === state.selected)) {
        selectItem(null);
      }
    }

    function zoom(factor, centerX = vx + vw / 2, centerY = vy + vh / 2) {
      const nextWidth = Math.max(vw * .35, Math.min(vw * 3, state.width * factor));
      const nextHeight = nextWidth * (vh / vw);

      const ratioX = (centerX - state.x) / state.width;
      const ratioY = (centerY - state.y) / state.height;

      state.x = centerX - nextWidth * ratioX;
      state.y = centerY - nextHeight * ratioY;
      state.width = nextWidth;
      state.height = nextHeight;

      applyView();
    }

    function pointerToView(event) {
      const rect = svg.getBoundingClientRect();

      return {
        x: state.x + ((event.clientX - rect.left) / rect.width) * state.width,
        y: state.y + ((event.clientY - rect.top) / rect.height) * state.height
      };
    }

    svg.addEventListener('wheel', event => {
      event.preventDefault();
      const point = pointerToView(event);
      zoom(event.deltaY < 0 ? .88 : 1.14, point.x, point.y);
    }, { passive: false });

    svg.addEventListener('pointerdown', event => {
      if (event.target.closest('[data-item-id]')) return;

      state.dragging = true;
      state.start = {
        pointer: { x: event.clientX, y: event.clientY },
        x: state.x,
        y: state.y
      };

      svg.setPointerCapture(event.pointerId);
      svg.classList.add('is-panning');
    });

    svg.addEventListener('pointermove', event => {
      if (!state.dragging || !state.start) return;

      const rect = svg.getBoundingClientRect();
      const dx = (event.clientX - state.start.pointer.x) / rect.width * state.width;
      const dy = (event.clientY - state.start.pointer.y) / rect.height * state.height;

      state.x = state.start.x - dx;
      state.y = state.start.y - dy;
      applyView();
    });

    const stopPan = () => {
      state.dragging = false;
      state.start = null;
      svg.classList.remove('is-panning');
    };

    svg.addEventListener('pointerup', stopPan);
    svg.addEventListener('pointercancel', stopPan);
    svg.addEventListener('pointerleave', () => {
      if (state.dragging) stopPan();
    });

    root.querySelectorAll('[data-zoom]').forEach(button => {
      button.addEventListener('click', () => {
        const action = button.dataset.zoom;

        if (action === 'in') zoom(.8);
        if (action === 'out') zoom(1.25);

        if (action === 'reset') {
          state.x = vx;
          state.y = vy;
          state.width = vw;
          state.height = vh;
          applyView();
        }
      });
    });

    root.querySelectorAll('[data-layer]').forEach(button => {
      button.addEventListener('click', () => {
        state.layer = button.dataset.layer;

        root.querySelectorAll('[data-layer]').forEach(layerButton => {
          layerButton.classList.toggle(
            'selected',
            layerButton === button
          );
        });

        drawItems();
      });
    });

    root.querySelector('[data-schema-search]').addEventListener('input', event => {
      state.query = event.target.value;
      drawItems();
    });

    svg.addEventListener('click', event => {
      if (!event.target.closest('[data-item-id]')) selectItem(null);
    });

    drawItems();
    applyView();

    instances.set(host, { model, state, selectItem, drawItems });

    return {
      select: id => {
        const item = model.items.find(entry => entry.id === id);
        if (item) selectItem(item);
      },
      setLayer: id => {
        if (!model.layers.some(layer => layer.id === id)) return;
        state.layer = id;

        root.querySelectorAll('[data-layer]').forEach(button => {
          button.classList.toggle('selected', button.dataset.layer === id);
        });

        drawItems();
      },
      reset: () => {
        state.x = vx;
        state.y = vy;
        state.width = vw;
        state.height = vh;
        applyView();
      },
      destroy: () => {
        host.innerHTML = '';
        instances.delete(host);
      }
    };
  }

  window.DAPSchema = Object.freeze({
    version: '09.0',
    render,
    create
  });

  document.documentElement.dataset.dapSchemaEngine = '09.0';

  console.info('[DAP] Schema Engine 09.0 initialized.');
})();
