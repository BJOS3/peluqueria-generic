/**
 * Lógica interactiva — Peluquería Tu Estilo
 */

const state = {
  activeServiceTab: 'alisados',
  activePortfolioFilter: 'todos',
  selectedTimeSlot: '10:30',
  lightboxItem: null
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();
  setupMobileMenu();
  renderServiceTabs();
  renderServices();
  setupBeforeAfterSlider();
  renderPortfolio();
  setupPortfolioFilters();
  setupLightboxEvents();
  setupStylistButtons();
  initBookingForm();
  renderFaq();
  initMap();
});

function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => menu.classList.add('hidden'));
  });
}

function renderServiceTabs() {
  const container = document.getElementById('service-tabs');
  container.innerHTML = '';
  SALON_CONFIG.categories.forEach((cat) => {
    const isActive = state.activeServiceTab === cat.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.className = isActive
      ? 'touch-target px-4 py-2.5 rounded-full text-sm font-semibold bg-rosewood text-white transition-colors'
      : 'touch-target px-4 py-2.5 rounded-full text-sm font-semibold bg-sand/70 text-stone-700 hover:bg-sand transition-colors';
    btn.textContent = cat.label;
    btn.addEventListener('click', () => {
      state.activeServiceTab = cat.id;
      renderServiceTabs();
      renderServices();
    });
    container.appendChild(btn);
  });
}

function renderServices() {
  const container = document.getElementById('service-list');
  const filtered = SALON_CONFIG.services.filter((s) => s.category === state.activeServiceTab);
  container.innerHTML = '';
  filtered.forEach((service) => {
    const card = document.createElement('div');
    card.className = 'rounded-2xl border border-stone-200 p-5 sm:p-6 bg-cream/60 flex flex-col justify-between gap-4';
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-3">
          <h3 class="font-bold text-lg text-espresso">${service.name}</h3>
          <span class="text-sm font-bold text-rosewood whitespace-nowrap">${service.price}</span>
        </div>
        <p class="text-sm text-stone-700 mt-2">${service.description}</p>
      </div>
      <div class="flex items-center justify-between pt-3 border-t border-stone-200">
        <span class="text-xs font-medium text-stone-600 inline-flex items-center gap-1.5">
          <i data-lucide="clock" class="w-4 h-4 text-rosewood"></i>
          Duración aprox: ${service.duration}
        </span>
        <button type="button" data-service-id="${service.id}" class="book-service-btn touch-target px-4 py-2 rounded-full bg-espresso hover:bg-rosewood text-white text-xs sm:text-sm font-semibold transition-colors">
          Agendar
        </button>
      </div>
    `;
    container.appendChild(card);
  });
  if (window.lucide) window.lucide.createIcons();
  container.querySelectorAll('.book-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      preselectBookingService(btn.getAttribute('data-service-id'));
    });
  });
}

function setupBeforeAfterSlider() {
  const range = document.getElementById('ba-range');
  const afterWrap = document.getElementById('ba-after-wrap');
  const divider = document.getElementById('ba-divider');
  const handle = document.getElementById('ba-handle');
  const updatePos = (val) => {
    afterWrap.style.clipPath = `inset(0 0 0 ${val}%)`;
    divider.style.left = `${val}%`;
    handle.style.left = `${val}%`;
  };
  range.addEventListener('input', (e) => updatePos(e.target.value));
  document.getElementById('book-alisado-btn').addEventListener('click', () => {
    preselectBookingService('alisado-fotonico-premium');
  });
}

function setupPortfolioFilters() {
  const btns = document.querySelectorAll('.portfolio-filter-btn');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activePortfolioFilter = btn.getAttribute('data-filter');
      btns.forEach((b) => {
        const active = b.getAttribute('data-filter') === state.activePortfolioFilter;
        b.className = active
          ? 'portfolio-filter-btn touch-target px-4 py-2 rounded-full text-sm font-semibold bg-espresso text-white'
          : 'portfolio-filter-btn touch-target px-4 py-2 rounded-full text-sm font-semibold bg-white border border-stone-300 text-stone-700 hover:bg-sand';
      });
      renderPortfolio();
    });
  });
}

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const items = state.activePortfolioFilter === 'todos'
    ? SALON_CONFIG.portfolio
    : SALON_CONFIG.portfolio.filter((p) => p.category === state.activePortfolioFilter);
  grid.innerHTML = '';
  items.forEach((item) => {
    const fig = document.createElement('figure');
    fig.className = 'group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm cursor-pointer';
    fig.innerHTML = `
      <div class="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img src="${item.img}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105">
        <span class="absolute bottom-3 right-3 bg-white/90 text-espresso text-xs font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-sm">
          <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i> Ampliar
        </span>
      </div>
      <figcaption class="p-4">
        <h3 class="font-bold text-base text-espresso">${item.title}</h3>
        <p class="text-sm text-stone-600 mt-1">${item.desc}</p>
      </figcaption>
    `;
    fig.addEventListener('click', () => openLightbox(item));
    grid.appendChild(fig);
  });
  if (window.lucide) window.lucide.createIcons();
}

function openLightbox(item) {
  state.lightboxItem = item;
  document.getElementById('lightbox-img').src = item.img;
  document.getElementById('lightbox-img').alt = item.title;
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-desc').textContent = item.desc;
  document.getElementById('lightbox-modal').classList.remove('hidden');
}

function setupLightboxEvents() {
  document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox-modal').classList.add('hidden');
  });
  document.getElementById('lightbox-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') {
      document.getElementById('lightbox-modal').classList.add('hidden');
    }
  });
  document.getElementById('lightbox-book-btn').addEventListener('click', () => {
    document.getElementById('lightbox-modal').classList.add('hidden');
    if (state.lightboxItem) {
      preselectBookingService(state.lightboxItem.serviceId);
    }
  });
}

function setupStylistButtons() {
  document.querySelectorAll('.select-stylist-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stylist = btn.getAttribute('data-stylist');
      document.getElementById('book-stylist').value = stylist;
      document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function preselectBookingService(serviceId) {
  const svc = SALON_CONFIG.services.find((s) => s.id === serviceId);
  if (!svc) return;
  document.getElementById('book-category').value = svc.category;
  populateServiceSelect(svc.category, svc.id);
  document.getElementById('booking-confirmation').classList.add('hidden');
  document.getElementById('booking-form').classList.remove('hidden');
  document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' });
}

function populateServiceSelect(categoryId, selectedServiceId) {
  const select = document.getElementById('book-service');
  const filtered = SALON_CONFIG.services.filter((s) => s.category === categoryId);
  select.innerHTML = '';
  filtered.forEach((s) => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.name} (${s.duration} · ${s.price})`;
    select.appendChild(opt);
  });
  if (selectedServiceId) select.value = selectedServiceId;
}

function renderTimeSlots() {
  const container = document.getElementById('time-slots');
  container.innerHTML = '';
  SALON_CONFIG.timeSlots.forEach((slot) => {
    const active = state.selectedTimeSlot === slot;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = active
      ? 'touch-target py-2.5 rounded-xl bg-rosewood text-white text-sm font-semibold border border-rosewood'
      : 'touch-target py-2.5 rounded-xl bg-white text-espresso text-sm font-medium border border-stone-300 hover:bg-sand';
    btn.textContent = slot;
    btn.addEventListener('click', () => {
      state.selectedTimeSlot = slot;
      renderTimeSlots();
    });
    container.appendChild(btn);
  });
}

function initBookingForm() {
  const catSelect = document.getElementById('book-category');
  SALON_CONFIG.categories.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.label;
    catSelect.appendChild(opt);
  });
  catSelect.addEventListener('change', () => populateServiceSelect(catSelect.value));
  populateServiceSelect(SALON_CONFIG.categories[0].id);

  const dateInput = document.getElementById('book-date');
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  dateInput.min = today.toISOString().split('T')[0];
  dateInput.value = tomorrow.toISOString().split('T')[0];

  renderTimeSlots();

  const form = document.getElementById('booking-form');
  const errorBox = document.getElementById('booking-error');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorBox.classList.add('hidden');
    const name = document.getElementById('book-name').value.trim();
    const phone = document.getElementById('book-phone').value.trim();
    const email = document.getElementById('book-email').value.trim();
    const dateVal = dateInput.value;
    const policyOk = document.getElementById('book-policy').checked;

    if (!name || !phone || !email || !dateVal) {
      errorBox.textContent = 'Por favor completa tu nombre, teléfono, correo y fecha de atención.';
      errorBox.classList.remove('hidden');
      return;
    }
    if (!policyOk) {
      errorBox.textContent = 'Debes aceptar las políticas de reserva y cuidados previos para continuar.';
      errorBox.classList.remove('hidden');
      return;
    }

    const svcId = document.getElementById('book-service').value;
    const svc = SALON_CONFIG.services.find((s) => s.id === svcId);
    const stylist = document.getElementById('book-stylist').value;
    const code = 'TE-' + Math.floor(1000 + Math.random() * 9000);

    document.getElementById('booking-summary').innerHTML = `
      <div><strong>Código de reserva:</strong> ${code}</div>
      <div><strong>Servicio:</strong> ${svc ? svc.name : ''} (${svc ? svc.duration : ''})</div>
      <div><strong>Profesional:</strong> ${stylist}</div>
      <div><strong>Fecha y hora:</strong> ${dateVal} a las ${state.selectedTimeSlot} hrs</div>
      <div><strong>Cliente:</strong> ${name} · ${phone} · ${email}</div>
    `;

    const waMsg = encodeURIComponent(
      `Hola Peluquería Tu Estilo! Acabo de solicitar una reserva (${code}):\n` +
      `• Servicio: ${svc ? svc.name : ''}\n` +
      `• Profesional: ${stylist}\n` +
      `• Fecha: ${dateVal} a las ${state.selectedTimeSlot} hrs\n` +
      `• Nombre: ${name} (${phone})`
    );
    document.getElementById('booking-wa-link').href = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${waMsg}`;

    form.classList.add('hidden');
    document.getElementById('booking-confirmation').classList.remove('hidden');
  });

  document.getElementById('new-booking-btn').addEventListener('click', () => {
    document.getElementById('booking-confirmation').classList.add('hidden');
    form.classList.remove('hidden');
  });
}

function renderFaq() {
  const container = document.getElementById('faq-list');
  container.innerHTML = '';
  SALON_CONFIG.faqs.forEach((item, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'bg-white border border-stone-200 rounded-xl overflow-hidden';
    wrap.innerHTML = `
      <button type="button" aria-expanded="${idx === 0 ? 'true' : 'false'}" class="faq-btn touch-target w-full px-5 py-4 text-left font-semibold text-espresso flex items-center justify-between gap-4 hover:bg-sand/40 transition-colors">
        <span>${item.q}</span>
        <i data-lucide="chevron-down" class="w-5 h-5 text-rosewood shrink-0 transition-transform ${idx === 0 ? 'rotate-180' : ''}"></i>
      </button>
      <div class="faq-panel px-5 pb-4 text-sm text-stone-700 ${idx === 0 ? '' : 'hidden'}">
        ${item.a}
      </div>
    `;
    const btn = wrap.querySelector('.faq-btn');
    const panel = wrap.querySelector('.faq-panel');
    btn.addEventListener('click', () => {
      const isOpen = !panel.classList.contains('hidden');
      panel.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      const svg = wrap.querySelector('svg');
      if (svg) svg.classList.toggle('rotate-180');
    });
    container.appendChild(wrap);
  });
  if (window.lucide) window.lucide.createIcons();
}

function initMap() {
  if (typeof L === 'undefined') return;
  const map = L.map('salon-map', { scrollWheelZoom: false }).setView(SALON_CONFIG.coordinates, 15);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19
  }).addTo(map);
  L.marker(SALON_CONFIG.coordinates)
    .addTo(map)
    .bindPopup('<strong>Peluquería Tu Estilo</strong><br>Florencio Astudillo 728, Melipilla<br>Lun–Dom 9:00–19:00')
    .openPopup();
}
