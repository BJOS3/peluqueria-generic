/**
 * Lógica interactiva — Peluquería Tu Estilo
 */

const state = {
  activeServiceTab: 'alisados',
  activePortfolioFilter: 'todos',
  selectedTimeSlot: '10:30'
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();
  setupMobileMenu();
  renderServiceTabs();
  renderServices();
  renderPortfolio();
  setupPortfolioFilters();
  setupStylistButtons();
  initBookingForm();
  renderFaq();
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
        <h3 class="font-bold text-lg text-espresso">${service.name}</h3>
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
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl border border-stone-200 p-6 shadow-sm flex flex-col justify-between gap-4';
    card.innerHTML = `
      <div>
        <span class="inline-block text-xs font-semibold bg-rosewood/10 text-rosewood px-3 py-1 rounded-full mb-3">${item.tag}</span>
        <h3 class="font-bold text-lg text-espresso">${item.title}</h3>
        <p class="text-sm text-stone-600 mt-2">${item.desc}</p>
      </div>
      <div class="pt-3 border-t border-stone-100">
        <button type="button" data-service-id="${item.serviceId}" class="specialty-book-btn touch-target px-4 py-2 rounded-full bg-rosewood hover:bg-rosewoodDark text-white text-xs sm:text-sm font-semibold transition-colors">
          Agendar este servicio
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
  grid.querySelectorAll('.specialty-book-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      preselectBookingService(btn.getAttribute('data-service-id'));
    });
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
    opt.textContent = `${s.name} (${s.duration})`;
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
