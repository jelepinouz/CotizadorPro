/**
 * CotizadorPro - Catálogo y Cotizador Instantáneo
 * Funcionalidad completa: Buscador, filtros, cantidades, cálculos, PDF, WhatsApp
 */

// ========================================
// DATOS: 12 Productos reales de muestra (Ecuador, USD)
// Categorías: Repuestos Moto, Repuestos Auto, Ferretería, Distribuidora
// ========================================
const PRODUCTOS = [
    // REPUESTOS MOTO
    {
        id: 1,
        codigo: "MOT-001",
        nombre: "Kit de Frenos Delanteros (Disco + Pastillas)",
        categoria: "repuestos-moto",
        precio: 42.50,
        descripcion: "Kit completo para motos 125-150cc. Disco ventilado 240mm + pastillas sinterizadas. Marcas: Brembo/NGK compatible."
    },
    {
        id: 2,
        codigo: "MOT-002",
        nombre: "Cadena de Transmisión 428H x 120 eslabones",
        categoria: "repuestos-moto",
        precio: 18.90,
        descripcion: "Cadena reforzada O-Ring 428H, 120 eslabones. Alta durabilidad para motos de trabajo y reparto. Incluye eslabón de unión."
    },
    {
        id: 3,
        codigo: "MOT-003",
        nombre: "Bujía NGK CR7HSA (Estándar 125-150cc)",
        categoria: "repuestos-moto",
        precio: 3.20,
        descripcion: "Bujía original NGK CR7HSA. Rosca 10mm, alcance 12.7mm. Ideal para Honda CG125, Wave, Navi y similares."
    },
    {
        id: 4,
        codigo: "MOT-004",
        nombre: "Filtro de Aire Espuma (Universal 125cc)",
        categoria: "repuestos-moto",
        precio: 5.80,
        descripcion: "Filtro de aire de espuma de alta flujo, lavable y reutilizable. Compatible con la mayoría de motos 110-150cc."
    },

    // REPUESTOS AUTO
    {
        id: 5,
        codigo: "AUT-001",
        nombre: "Pastillas de Freno Delanteras (Cerámicas)",
        categoria: "repuestos-auto",
        precio: 35.00,
        descripcion: "Juego pastillas delanteras cerámicas bajo polvo. Compatibles: Chevrolet Spark, Aveo, Sail; Kia Picanto, Morning; Hyundai i10, Accent."
    },
    {
        id: 6,
        codigo: "AUT-002",
        nombre: "Filtro de Aceite (Rosca 3/4-16 UNF)",
        categoria: "repuestos-auto",
        precio: 6.50,
        descripcion: "Filtro de aceite spin-on estándar. Rosca 3/4-16 UNF. Aplicación: Chevrolet, Kia, Hyundai, Daewoo motores 1.0-1.6L."
    },
    {
        id: 7,
        codigo: "AUT-003",
        nombre: "Batería 12V 45Ah (LTH / Bosch compatible)",
        categoria: "repuestos-auto",
        precio: 89.00,
        descripcion: "Batería libre de mantenimiento 12V 45Ah 450CCA. Terminales estándar. Garantía 18 meses. Auto: Spark, Aveo, Picanto, i10."
    },
    {
        id: 8,
        codigo: "AUT-004",
        nombre: "Amortiguador Delantero Par (Gas / Aceite)",
        categoria: "repuestos-auto",
        precio: 125.00,
        descripcion: "Par de amortiguadores delanteros a gas/aceite. Vástago 22mm. Chevrolet Sail, Aveo, Sonic; Kia Rio, Cerato; Hyundai Accent, Elantra."
    },

    // FERRETERÍA
    {
        id: 9,
        codigo: "FER-001",
        nombre: "Taladro Percutor 650W 13mm (Industrial)",
        categoria: "ferreteria",
        precio: 78.00,
        descripcion: "Taladro percutor 650W, portabrocas 13mm, 2 velocidades, reversa, botón de bloqueo. Incluye maletín y juego de brocas."
    },
    {
        id: 10,
        codigo: "FER-002",
        nombre: "Juego de Llaves Combinadas 8-19mm (12 pcs)",
        categoria: "ferreteria",
        precio: 24.50,
        descripcion: "Juego 12 llaves combinadas métricas 8,9,10,11,12,13,14,15,16,17,18,19mm. Acero cromo-vanadio, acabado pulido espejo."
    },
    {
        id: 11,
        codigo: "FER-003",
        nombre: "Cinta Aislar Eléctrica 19mm x 20m (Negra)",
        categoria: "ferreteria",
        precio: 1.20,
        descripcion: "Cinta de PVC autoextinguible 19mm x 20m. Resistencia dieléctrica 40kV/mm. Normas UL/CE. Paquete 10 unidades."
    },

    // DISTRIBUIDORA
    {
        id: 12,
        codigo: "DIS-001",
        nombre: "Aceite Motor 20W-50 Mineral 1L (Caja 12 unds)",
        categoria: "distribuidora",
        precio: 84.00,
        descripcion: "Caja 12 unidades x 1L. Aceite mineral 20W-50 API SL. Motos 4T, autos antiguos, maquinaria ligera. Precio por caja completa."
    }
];

// Mapeo semántico de categorías (sin emoji: iconos SVG del whitelist)
const CATEGORIAS = {
    'all': 'Todas las categorías',
    'repuestos-moto': 'Repuestos Moto',
    'repuestos-auto': 'Repuestos Auto',
    'ferreteria': 'Ferretería',
    'distribuidora': 'Distribuidora'
};

const CAT_META = {
    'repuestos-moto': {
        label: 'Repuestos Moto',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 10 9h4.2l4.3 8.5M9 9h6l-2-3h-3"/></svg>'
    },
    'repuestos-auto': {
        label: 'Repuestos Auto',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v2.5M20 16v2.5M3 15.5l1.8-5A2 2 0 0 1 6.7 9h10.6a2 2 0 0 1 1.9 1.5l1.8 5v2.5H3z"/><path d="M6.5 13h2M15.5 13h2"/></svg>'
    },
    'ferreteria': {
        label: 'Ferretería',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L4 17l3 3 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.7 2.7-2.8-.7-.7-2.8z"/></svg>'
    },
    'distribuidora': {
        label: 'Distribuidora',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 12 4l9 4.5v8L12 21l-9-4.5z"/><path d="m3 8.5 9 4.5 9-4.5M12 13v8"/></svg>'
    }
};

// ========================================
// ESTADO GLOBAL
// ========================================
const state = {
    productos: [...PRODUCTOS],
    filteredProductos: [...PRODUCTOS],
    cotizacion: {}, // { productId: quantity }
    quoteOrder: [], // orden real de inserción (evita reorden por keys numéricas)
    searchTerm: '',
    activeCategory: 'all',
    ivaEnabled: true,
    clientName: '',
    clientPhone: '',
    // Demo mode personalization
    demoBusinessName: '',
    demoWhatsApp: ''
};

// ========================================
// ELEMENTOS DOM
// ========================================
const els = {
    searchInput: document.getElementById('searchInput'),
    categoryFilter: document.getElementById('categoryFilter'),
    ivaToggle: document.getElementById('ivaToggle'),
    catalogGrid: document.getElementById('catalogGrid'),
    noResults: document.getElementById('noResults'),
    quoteItems: document.getElementById('quoteItems'),
    subtotal: document.getElementById('subtotal'),
    iva: document.getElementById('iva'),
    total: document.getElementById('total'),
    ivaRow: document.getElementById('ivaRow'),
    btnDownloadPDF: document.getElementById('btnDownloadPDF'),
    btnWhatsApp: document.getElementById('btnWhatsApp'),
    btnClearQuote: document.getElementById('btnClearQuote'),
    clientName: document.getElementById('clientName'),
    clientPhone: document.getElementById('clientPhone'),
    // Demo bar elements
    demoBusinessName: document.getElementById('demoBusinessName'),
    demoWhatsApp: document.getElementById('demoWhatsApp'),
    mainTitle: document.getElementById('mainTitle'),
    mockupBusinessName: document.getElementById('mockupBusinessName')
};

const flashTimers = new Map();
const confirmTimers = new Map();
const totalTimers = new Map();
const lastTotals = { subtotal: null, iva: null, total: null };

// ========================================
// UTILIDADES
// ========================================
const fmt = (n) => `$${Number(n).toFixed(2)}`;

const norm = (s) => String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

function getProductById(id) {
    return PRODUCTOS.find(p => p.id === id);
}

function calculateTotals() {
    // Cálculo en centavos para evitar errores de punto flotante
    let subtotalCents = 0;
    for (const [pid, qty] of Object.entries(state.cotizacion)) {
        const prod = getProductById(Number(pid));
        if (prod) subtotalCents += Math.round(prod.precio * 100) * qty;
    }
    const ivaCents = state.ivaEnabled ? Math.round(subtotalCents * 0.15) : 0;
    const totalCents = subtotalCents + ivaCents;
    return {
        subtotal: subtotalCents / 100,
        iva: ivaCents / 100,
        total: totalCents / 100
    };
}

function pulseTotal(key, el, value) {
    if (lastTotals[key] !== null && lastTotals[key] !== value) {
        el.classList.remove('is-updated');
        void el.offsetWidth;
        el.classList.add('is-updated');
        clearTimeout(totalTimers.get(key));
        totalTimers.set(key, setTimeout(() => el.classList.remove('is-updated'), 320));
    }
    lastTotals[key] = value;
}

function updateTotalsUI() {
    const { subtotal, iva, total } = calculateTotals();
    const values = { subtotal: fmt(subtotal), iva: fmt(iva), total: fmt(total) };
    els.subtotal.textContent = values.subtotal;
    els.iva.textContent = values.iva;
    els.total.textContent = values.total;
    pulseTotal('subtotal', els.subtotal, values.subtotal);
    pulseTotal('iva', els.iva, values.iva);
    pulseTotal('total', els.total, values.total);
    els.ivaRow.style.display = state.ivaEnabled ? 'flex' : 'none';
}

function hasItems() {
    return Object.keys(state.cotizacion).length > 0;
}

function toggleActionButtons() {
    const enabled = hasItems();
    els.btnDownloadPDF.disabled = !enabled;
    els.btnWhatsApp.disabled = !enabled;
    els.btnClearQuote.disabled = !enabled;
}

// ========================================
// RENDER: CATÁLOGO
// ========================================
function renderCatalog() {
    const { filteredProductos } = state;

    if (!filteredProductos || filteredProductos.length === 0) {
        els.catalogGrid.innerHTML = '';
        if (els.noResults) {
            els.noResults.classList.remove('hidden');
            els.noResults.style.display = '';
            els.noResults.setAttribute('aria-hidden', 'false');
        }
        return;
    }

    if (els.noResults) {
        els.noResults.classList.add('hidden');
        els.noResults.style.display = 'none';
        els.noResults.setAttribute('aria-hidden', 'true');
    }

    els.catalogGrid.innerHTML = filteredProductos.map(prod => {
        const inQuote = state.cotizacion[prod.id] > 0;
        const qty = state.cotizacion[prod.id] || 0;
        return `
            <article class="product-card ${inQuote ? 'in-quote' : ''}" data-id="${prod.id}" data-category="${prod.categoria}" role="listitem">
                <div class="product-header">
                    <span class="product-code">${escapeHtml(prod.codigo)}</span>
                    <span class="product-category cat-${prod.categoria}">
                        <span class="cat-icon" aria-hidden="true">${CAT_META[prod.categoria]?.icon || ''}</span>
                        ${escapeHtml(CAT_META[prod.categoria]?.label || prod.categoria)}
                    </span>
                </div>
                <h3 class="product-name">${escapeHtml(prod.nombre)}</h3>
                <p class="product-desc">${escapeHtml(prod.descripcion)}</p>
                <div class="product-footer">
                    <span class="product-price">${fmt(prod.precio)}</span>
                    <div class="qty-controls" data-product-id="${prod.id}">
                        <button class="qty-btn minus" data-action="minus" data-id="${prod.id}" aria-label="Disminuir cantidad de ${escapeAttr(prod.nombre)}" ${qty <= 0 ? 'disabled' : ''}>−</button>
                        <span class="qty-display" id="qty-${prod.id}">${qty}</span>
                        <button class="qty-btn plus" data-action="plus" data-id="${prod.id}" aria-label="Aumentar cantidad de ${escapeAttr(prod.nombre)}">+</button>
                    </div>
                </div>
                <button class="add-btn ${inQuote ? 'added' : ''}" data-action="add" data-id="${prod.id}" aria-label="Agregar otra unidad de ${escapeAttr(prod.nombre)}">${inQuote ? '✓ Agregado' : '+ Agregar'}</button>
            </article>
        `;
    }).join('');
}

function setupCatalogDelegation() {
    if (!els.catalogGrid || els.catalogGrid.dataset.bound === '1') return;
    els.catalogGrid.dataset.bound = '1';
    els.catalogGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action][data-id]');
        if (!btn || !els.catalogGrid.contains(btn)) return;
        const id = Number(btn.dataset.id);
        const action = btn.dataset.action;
        if (!id || !action) return;
        if (action === 'plus') changeQty(id, 1);
        else if (action === 'minus') changeQty(id, -1);
        else if (action === 'add') addToQuote(id, btn);
    });
}

function changeQty(productId, delta) {
    const prod = getProductById(productId);
    if (!prod) return;
    
    const current = state.cotizacion[productId] || 0;
    const newQty = Math.max(0, current + delta);
    
    if (newQty === 0) {
        delete state.cotizacion[productId];
        state.quoteOrder = state.quoteOrder.filter(id => id !== productId);
    } else {
        state.cotizacion[productId] = newQty;
        if (!state.quoteOrder.includes(productId)) state.quoteOrder.push(productId);
    }

    updateCatalogProductUI(productId);
    renderQuote();
    updateTotalsUI();
    toggleActionButtons();
    flashQty(productId, delta);
}

function updateCatalogProductUI(productId) {
    const qty = state.cotizacion[productId] || 0;
    const qtyEl = document.getElementById(`qty-${productId}`);
    const minusBtn = document.querySelector(`.qty-btn.minus[data-id="${productId}"]`);
    const addBtn = document.querySelector(`.add-btn[data-id="${productId}"]`);
    const card = addBtn?.closest('.product-card');

    card?.classList.toggle('in-quote', qty > 0);
    if (qtyEl) qtyEl.textContent = qty;
    if (minusBtn) minusBtn.disabled = qty <= 0;
    if (!addBtn) return;

    addBtn.disabled = false;
    addBtn.classList.toggle('added', qty > 0);
    if (addBtn.dataset.confirm === '1') {
        addBtn.classList.add('is-confirmed');
        addBtn.innerHTML = '✓ Agregado';
        addBtn.setAttribute('aria-label', 'Producto agregado');
    } else {
        addBtn.classList.remove('is-confirmed');
        addBtn.innerHTML = '+ Agregar';
        addBtn.setAttribute('aria-label', qty > 0 ? 'Agregar otra unidad' : 'Agregar a cotización');
    }
}

function flashQty(productId, delta) {
    const qtyEl = document.getElementById(`qty-${productId}`);
    const card = qtyEl?.closest('.product-card');
    if (!card) return;

    let badge = card.querySelector('.qty-badge');
    if (!badge) {
        badge = document.createElement('span');
        badge.className = 'qty-badge';
        badge.setAttribute('aria-hidden', 'true');
        card.appendChild(badge);
    }
    badge.textContent = delta > 0 ? '+1' : '−1';
    badge.classList.remove('is-visible');
    void badge.offsetWidth;
    badge.classList.add('is-visible');

    clearTimeout(flashTimers.get(productId));
    flashTimers.set(productId, setTimeout(() => {
        if (badge.isConnected) badge.classList.remove('is-visible');
    }, 900));
}

function confirmAdd(productId, btn) {
    if (!btn) return;
    btn.dataset.confirm = '1';
    btn.classList.add('is-confirmed');
    btn.innerHTML = '✓ Agregado';
    clearTimeout(confirmTimers.get(productId));
    confirmTimers.set(productId, setTimeout(() => {
        if (!btn.isConnected) return;
        delete btn.dataset.confirm;
        updateCatalogProductUI(productId);
        confirmTimers.delete(productId);
    }, 1000));
}

function addToQuote(productId, btn) {
    state.cotizacion[productId] = (state.cotizacion[productId] || 0) + 1;
    if (!state.quoteOrder.includes(productId)) state.quoteOrder.push(productId);
    updateCatalogProductUI(productId);
    renderQuote();
    updateTotalsUI();
    toggleActionButtons();
    flashQty(productId, 1);
    confirmAdd(productId, btn || document.querySelector(`.add-btn[data-id="${productId}"]`));
}

// ========================================
// RENDER: COTIZACIÓN
// ========================================
function renderQuote() {
    const active = document.activeElement;
    const activeSelector = active?.dataset?.id && els.quoteItems.contains(active)
        ? `${active.className || ''}|${active.dataset.id}|${active.dataset.action || 'remove'}`
        : null;
    const items = state.quoteOrder
        .filter(id => state.cotizacion[id] > 0)
        .map(id => [id, state.cotizacion[id]]);

    if (items.length === 0) {
        els.quoteItems.innerHTML = `
            <p class="empty-quote">Agrega productos usando los botones <strong>+</strong> en el catálogo</p>
        `;
        return;
    }
    
    els.quoteItems.innerHTML = items.map(([pid, qty]) => {
        const prod = getProductById(Number(pid));
        if (!prod) return '';
        const subtotal = prod.precio * qty;
        return `
            <div class="quote-item" data-id="${pid}">
                <div class="quote-item-header">
                    <span class="quote-item-name">${escapeHtml(prod.nombre)}</span>
                    <span class="quote-item-price">${fmt(prod.precio)} c/u</span>
                </div>
                <div class="quote-item-controls">
                    <button class="quote-qty-btn minus" data-action="minus" data-id="${pid}" ${qty <= 1 ? 'disabled' : ''} aria-label="Disminuir ${escapeAttr(prod.nombre)}">−</button>
                    <span class="quote-qty-display">${qty}</span>
                    <button class="quote-qty-btn plus" data-action="plus" data-id="${pid}" aria-label="Aumentar ${escapeAttr(prod.nombre)}">+</button>
                    <span class="quote-item-subtotal">${fmt(subtotal)}</span>
                    <button class="quote-item-remove" data-action="remove" data-id="${pid}" aria-label="Eliminar ${escapeAttr(prod.nombre)}">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
    
    attachQuoteEvents();
    if (activeSelector) {
        const [className, id, action] = activeSelector.split('|');
        const cls = className.includes('quote-qty-btn') ? `quote-qty-btn.${action}` : 'quote-item-remove';
        els.quoteItems.querySelector(`.${cls}[data-id="${id}"]`)?.focus({ preventScroll: true });
    }
}

function attachQuoteEvents() {
    document.querySelectorAll('.quote-qty-btn.plus').forEach(btn => {
        btn.addEventListener('click', () => changeQty(Number(btn.dataset.id), 1));
    });
    document.querySelectorAll('.quote-qty-btn.minus').forEach(btn => {
        btn.addEventListener('click', () => changeQty(Number(btn.dataset.id), -1));
    });
    document.querySelectorAll('.quote-item-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromQuote(Number(btn.dataset.id)));
    });
}

function removeFromQuote(productId) {
    delete state.cotizacion[productId];
    state.quoteOrder = state.quoteOrder.filter(id => id !== productId);
    updateCatalogProductUI(productId);
    renderQuote();
    updateTotalsUI();
    toggleActionButtons();
}

// ========================================
// FILTROS Y BÚSQUEDA
// ========================================
function applyFilters() {
    let result = [...PRODUCTOS];

    // Filtro por categoria
    if (state.activeCategory !== 'all') {
        result = result.filter(p => p.categoria === state.activeCategory);
    }

    // Busqueda en tiempo real (normalizada, sin acentos, multi-palabra)
    const term = norm(state.searchTerm);
    if (term) {
        const terms = term.split(/\s+/).filter(Boolean);
        result = result.filter(p => {
            const haystack = norm(`${p.nombre} ${p.codigo} ${p.descripcion} ${p.categoria} ${CATEGORIAS[p.categoria] || ''}`);
            return terms.every(t => haystack.includes(t));
        });
    }

    state.filteredProductos = result;
    renderCatalog();
}

function setupFilters() {
    // Poblar select de categorías
    els.categoryFilter.innerHTML = Object.entries(CATEGORIAS).map(([val, label]) => 
        `<option value="${val}">${label}</option>`
    ).join('');
    
    // Event listeners
    els.searchInput.addEventListener('input', (e) => {
        state.searchTerm = e.target.value;
        applyFilters();
    });
    
    els.categoryFilter.addEventListener('change', (e) => {
        state.activeCategory = e.target.value;
        applyFilters();
    });
    
    els.ivaToggle.addEventListener('change', (e) => {
        state.ivaEnabled = e.target.checked;
        updateTotalsUI();
        renderQuote(); // Re-render para mostrar/ocultar IVA en items si se desea
    });
    
    els.clientName.addEventListener('input', (e) => {
        state.clientName = e.target.value.trim();
    });
    
    els.clientPhone.addEventListener('input', (e) => {
        state.clientPhone = e.target.value.trim();
    });
    
    // Demo bar event listeners
    if (els.demoBusinessName) {
        els.demoBusinessName.addEventListener('input', (e) => {
            state.demoBusinessName = e.target.value.trim();
            updateDemoUI();
        });
    }
    if (els.demoWhatsApp) {
        els.demoWhatsApp.addEventListener('input', (e) => {
            state.demoWhatsApp = e.target.value.trim();
            updateDemoUI();
        });
    }
}

function updateDemoUI() {
    // Update main title in header
    if (els.mainTitle) {
        els.mainTitle.textContent = state.demoBusinessName || 'CotizadorPro';
    }
    // Update mockup in hero
    if (els.mockupBusinessName) {
        els.mockupBusinessName.textContent = state.demoBusinessName || 'CotizadorPro';
    }
    // PDF and WhatsApp will use demoWhatsApp when generating
}

// ========================================
// ACCIONES: PDF Y WHATSAPP
// ========================================
function getBusinessName() {
    return state.demoBusinessName || 'CotizadorPro';
}

function getWhatsAppNumber() {
    // Prioridad: demoWhatsApp > clientPhone > none
    return state.demoWhatsApp || state.clientPhone || '';
}

function generateQuoteText() {
    const { subtotal, iva, total } = calculateTotals();
    const items = state.quoteOrder
        .filter(id => state.cotizacion[id] > 0)
        .map(id => [id, state.cotizacion[id]]);
    const fecha = new Date().toLocaleDateString('es-EC', {
        day: '2-digit', month: '2-digit', year: 'numeric'
    });
    const hora = new Date().toLocaleTimeString('es-EC', {
        hour: '2-digit', minute: '2-digit'
    });

    const businessName = getBusinessName();

    let text = `COTIZACION - ${businessName.toUpperCase()}\n`;
    text += '================================\n\n';

    if (state.clientName) text += `Cliente: ${state.clientName}\n`;
    if (state.clientPhone) text += `Telefono: ${state.clientPhone}\n`;
    text += `Fecha: ${fecha} ${hora}\n\n`;

    text += 'DETALLE:\n';
    text += '--------\n';

    items.forEach(([pid, qty], idx) => {
        const prod = getProductById(Number(pid));
        if (!prod) return;
        const itemSubtotal = (Math.round(prod.precio * 100) * qty) / 100;
        text += `${idx + 1}. ${prod.nombre}\n`;
        text += `   Codigo: ${prod.codigo} | Cant: ${qty} x ${fmt(prod.precio)} = ${fmt(itemSubtotal)}\n`;
    });

    text += '\n';
    text += `Subtotal: ${fmt(subtotal)}\n`;
    if (state.ivaEnabled) {
        text += `IVA (15%): ${fmt(iva)}\n`;
    }
    text += `TOTAL: ${fmt(total)}\n\n`;
    text += '================================\n';
    text += 'Gracias por su preferencia\n';
    text += `${businessName} - Ecuador (USD)`;

    return text;
}

function downloadPDF() {
    if (!hasItems()) {
        alert('Agrega al menos un producto a la cotizacion antes de descargar el PDF.');
        return;
    }
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert('No se pudo cargar el generador PDF. Revisa tu conexion e intenta de nuevo.');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
    });

    const text = generateQuoteText();
    const lines = text.split('\n');

    let y = 20;
    const lineHeight = 6;
    const marginLeft = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxWidth = pageWidth - 40;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    lines.forEach(line => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }

        // Detectar lineas de encabezado para negrita
        if (line.startsWith('COTIZACION') || line.startsWith('DETALLE:') || line.startsWith('TOTAL:') || line.startsWith('Subtotal:') || line.startsWith('IVA') || line.startsWith('Gracias')) {
            doc.setFont('helvetica', 'bold');
        } else {
            doc.setFont('helvetica', 'normal');
        }

        // Limpiar caracteres no compatibles con Helvetica/WinAnsi y dividir lineas largas
        const safeLine = line.replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
        const splitLines = doc.splitTextToSize(safeLine, maxWidth);
        splitLines.forEach(splitLine => {
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
            doc.text(splitLine, marginLeft, y);
            y += lineHeight;
        });
    });

    // Nombre del archivo (seguro, fecha local) - usar nombre del negocio demo si existe
    const businessName = getBusinessName();
    const safeBusiness = businessName
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9_-]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 40);
    const fecha = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD local
    doc.save(`Cotizacion_${fecha}_${safeBusiness}.pdf`);
}

function sendWhatsApp() {
    if (!hasItems()) {
        alert('Agrega al menos un producto a la cotizacion antes de enviar por WhatsApp.');
        return;
    }

    const text = generateQuoteText();
    const encoded = encodeURIComponent(text);

    // Prioridad: demoWhatsApp > clientPhone > none
    const phone = getWhatsAppNumber();
    const digits = phone.replace(/\D/g, '').replace(/^0/, '');
    let url;
    if (digits.length === 9) {
        url = `https://wa.me/593${digits}?text=${encoded}`;
    } else if (digits.length === 12 && digits.startsWith('593')) {
        url = `https://wa.me/${digits}?text=${encoded}`;
    } else {
        url = `https://wa.me/?text=${encoded}`;
    }

    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) {
        // Fallback si el navegador bloquea popup
        window.location.href = url;
    }
}

function clearQuote() {
    if (!hasItems()) return;

    if (!confirm('Limpiar toda la cotizacion?')) return;

    state.cotizacion = {};
    state.quoteOrder = [];
    state.clientName = '';
    state.clientPhone = '';
    if (els.clientName) els.clientName.value = '';
    if (els.clientPhone) els.clientPhone.value = '';

    flashTimers.forEach(t => clearTimeout(t));
    flashTimers.clear();
    confirmTimers.forEach(t => clearTimeout(t));
    confirmTimers.clear();
    document.querySelectorAll('.qty-badge.is-visible').forEach(el => el.classList.remove('is-visible'));
    renderCatalog();

    renderQuote();
    updateTotalsUI();
    toggleActionButtons();
}

function setupActions() {
    els.btnDownloadPDF.addEventListener('click', downloadPDF);
    els.btnWhatsApp.addEventListener('click', sendWhatsApp);
    els.btnClearQuote.addEventListener('click', clearQuote);
}

// ========================================
// UTILIDAD: ESCAPE HTML
// ========================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function escapeAttr(text) {
    return escapeHtml(text).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ========================================
// INICIALIZACIÓN
// ========================================
function init() {
    // Asegurar catalogo inicial visible siempre
    state.filteredProductos = [...PRODUCTOS];
    setupFilters();
    setupActions();
    setupCatalogDelegation();
    applyFilters(); // Render inicial (sobrescribe fallback estatico)
    updateTotalsUI();
    toggleActionButtons();

    // Focus en buscador al cargar (solo desktop)
    if (window.matchMedia('(min-width: 768px)').matches && els.searchInput) {
        els.searchInput.focus({ preventScroll: true });
    }

    console.log('CotizadorPro inicializado correctamente');
    console.log(PRODUCTOS.length + ' productos cargados');
    console.log((Object.keys(CATEGORIAS).length - 1) + ' categorias disponibles');
}

// Auto-iniciar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}