'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Menu móvel compacto
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    };

    menuToggle.addEventListener('click', () => {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      menuToggle.setAttribute('aria-label', willOpen ? 'Fechar menu' : 'Abrir menu');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // 2. Estado real Aberto/Encerrado no fuso de Lisboa
  const statusPill = document.getElementById('status-pill');
  const statusText = document.getElementById('status-text');

  const updateClinicStatus = () => {
    if (!statusPill || !statusText) return;

    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Lisbon',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const get = (type) => parts.find((p) => p.type === type)?.value || '';
    const weekday = get('weekday');
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));

    let isOpen = false;
    if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday)) {
      isOpen = minutes >= 8 * 60 + 30 && minutes < 19 * 60;
    } else if (weekday === 'Sat') {
      isOpen = minutes >= 9 * 60 && minutes < 13 * 60;
    }

    statusPill.classList.toggle('is-open', isOpen);
    statusPill.classList.toggle('is-closed', !isOpen);
    statusText.textContent = isOpen ? 'Aberto agora' : 'Encerrado agora';
  };
  updateClinicStatus();

  // 3. Mostrar fotos reais suavemente quando existirem na pasta img/
  document.querySelectorAll('.space-photo').forEach((img) => {
    const showLoaded = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      showLoaded();
    } else {
      img.addEventListener('load', showLoaded, { once: true });
      img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
    }
  });

  // 4. Seleção rápida no hero + botões "Marcar"
  const heroQuickForm = document.getElementById('hero-quick-form');
  const heroSpecialty = document.getElementById('hero-specialty');
  const specialtySelect = document.getElementById('especialidade');
  const nameInput = document.getElementById('nome');
  const bookingSection = document.getElementById('marcacao');

  const jumpToBooking = (value) => {
    if (specialtySelect && value) {
      specialtySelect.value = value;
    }
    bookingSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    window.setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
  };

  if (heroQuickForm && heroSpecialty) {
    heroQuickForm.addEventListener('submit', (event) => {
      event.preventDefault();
      jumpToBooking(heroSpecialty.value);
    });
  }

  document.querySelectorAll('[data-book]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToBooking(btn.dataset.book));
  });

  // 5. Filtros de especialidades
  const filterButtons = document.querySelectorAll('.filter-btn');
  const specialtyCards = document.querySelectorAll('.specialty-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      specialtyCards.forEach((card) => {
        const matches = filter === 'todas' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // 6. Detalhes expansíveis dentro de cada cartão
  document.querySelectorAll('.details-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.specialty-card');
      const details = card.querySelector('.card-details');
      const willOpen = details.hidden;
      details.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
      btn.textContent = willOpen ? 'Fechar' : 'Detalhes';
    });
  });

  // 7. Validação e resumo WhatsApp do formulário
  const form = document.getElementById('booking-form');
  const feedback = document.getElementById('form-feedback');
  const confirmation = document.getElementById('booking-confirmation');
  const summary = document.getElementById('confirmation-summary');
  const whatsappLink = document.getElementById('whatsapp-link');
  const newBookingBtn = document.getElementById('new-booking-btn');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = '';

    const especialidade = specialtySelect.value.trim();
    const periodo = form.querySelector('input[name="periodo"]:checked')?.value || 'Indiferente';
    const nome = nameInput.value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const notas = document.getElementById('notas').value.trim();
    const digits = telefone.replace(/\D/g, '');

    if (!especialidade) {
      feedback.textContent = 'Selecione a especialidade pretendida.';
      specialtySelect.focus();
      return;
    }

    if (nome.length < 3) {
      feedback.textContent = 'Indique o seu nome completo.';
      nameInput.focus();
      return;
    }

    if (digits.length < 9) {
      feedback.textContent = 'Indique um número de telefone válido (mínimo 9 dígitos).';
      document.getElementById('telefone').focus();
      return;
    }

    summary.textContent = `Pedido de ${nome} para ${especialidade} (${periodo}). Contacto: ${telefone}.`;

    const lines = [
      'Olá, gostaria de pedir uma marcação na Clínica da Praça.',
      `Nome: ${nome}`,
      `Especialidade: ${especialidade}`,
      `Período preferencial: ${periodo}`,
      `Contacto: ${telefone}`
    ];
    if (notas) {
      lines.push(`Observações: ${notas}`);
    }

    whatsappLink.href = `https://wa.me/351910000000?text=${encodeURIComponent(lines.join('\n'))}`;
    form.hidden = true;
    confirmation.hidden = false;
  });

  newBookingBtn.addEventListener('click', () => {
    form.reset();
    feedback.textContent = '';
    confirmation.hidden = true;
    form.hidden = false;
    specialtySelect.focus();
  });
});