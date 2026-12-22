'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mostrar fotografias reais suavemente quando existirem em img/
  document.querySelectorAll('.real-photo, .hero-photo').forEach((img) => {
    const show = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      show();
    } else {
      img.addEventListener('load', show, { once: true });
      img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
    }
  });

  // 2. Cabeçalho transparente sobre o banner, branco sólido ao fazer scroll
  const siteHeader = document.getElementById('site-header');
  const syncHeader = () => {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 48);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // 3. Estado Aberto / Encerrado (fuso Europe/Lisbon) dentro da gaveta do menu
  const statusEl = document.getElementById('clinic-status');
  const statusText = document.getElementById('clinic-status-text');

  const updateStatus = () => {
    if (!statusEl || !statusText) return;
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Lisbon',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const get = (t) => parts.find((p) => p.type === t)?.value || '';
    const day = get('weekday');
    const mins = Number(get('hour')) * 60 + Number(get('minute'));

    let open = false;
    if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day)) {
      open = mins >= 8 * 60 && mins < 20 * 60;
    } else if (day === 'Sat') {
      open = mins >= 8 * 60 && mins < 18 * 60;
    }

    statusEl.classList.toggle('is-open', open);
    statusEl.classList.toggle('is-closed', !open);
    statusText.textContent = open ? 'Aberto agora' : 'Encerrado';
  };
  updateStatus();

  // 4. Gestão partilhada da gaveta de menu e do modal
  const menuOpenBtn = document.getElementById('menu-open');
  const menuCloseBtn = document.getElementById('menu-close');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const bookingModal = document.getElementById('booking-modal');
  let lastDrawerFocus = null;
  let lastModalFocus = null;

  const syncBodyScroll = () => {
    const anyOpen = (navDrawer && !navDrawer.hidden) || (bookingModal && !bookingModal.hidden);
    document.body.classList.toggle('overlay-open', Boolean(anyOpen));
  };

  const openDrawer = () => {
    if (!navDrawer || !drawerBackdrop) return;
    lastDrawerFocus = document.activeElement;
    navDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    menuOpenBtn?.setAttribute('aria-expanded', 'true');
    syncBodyScroll();
    window.setTimeout(() => menuCloseBtn?.focus(), 40);
  };

  const closeDrawer = (restoreFocus = true) => {
    if (!navDrawer || navDrawer.hidden) return;
    navDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    menuOpenBtn?.setAttribute('aria-expanded', 'false');
    syncBodyScroll();
    if (restoreFocus && lastDrawerFocus && typeof lastDrawerFocus.focus === 'function') {
      lastDrawerFocus.focus();
    }
  };

  menuOpenBtn?.addEventListener('click', openDrawer);
  menuCloseBtn?.addEventListener('click', () => closeDrawer(true));
  drawerBackdrop?.addEventListener('click', () => closeDrawer(true));

  navDrawer?.querySelectorAll('.drawer-nav a').forEach((link) => {
    link.addEventListener('click', () => closeDrawer(false));
  });

  // 5. Separadores de filtro das especialidades
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const serviceRows = Array.from(document.querySelectorAll('.service-row'));

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      serviceRows.forEach((row) => {
        row.hidden = !(filter === 'todas' || row.dataset.cat === filter);
      });
    });
  });

  // 6. Testemunhos (adicione mais objetos ao array para ativar Anterior/Seguinte)
  const testimonials = [
    {
      quote: '“O atendimento é excelente, todos os profissionais são muito simpáticos e preocupados com os doentes. Recomendo vivamente.”',
      author: 'Sofia Marques'
    }
  ];

  const quoteNav = document.getElementById('quote-nav');
  const testiQuote = document.getElementById('testi-quote');
  const testiAuthor = document.getElementById('testi-author');
  let activeTesti = 0;

  if (testimonials.length > 1 && quoteNav && testiQuote && testiAuthor) {
    quoteNav.hidden = false;
    const renderTesti = (idx) => {
      activeTesti = (idx + testimonials.length) % testimonials.length;
      testiQuote.textContent = testimonials[activeTesti].quote;
      testiAuthor.textContent = testimonials[activeTesti].author;
    };
    document.getElementById('testi-prev')?.addEventListener('click', () => renderTesti(activeTesti - 1));
    document.getElementById('testi-next')?.addEventListener('click', () => renderTesti(activeTesti + 1));
  }

  // 7. Modal de marcação
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingError = document.getElementById('booking-error');
  const bEsp = document.getElementById('b-especialidade');
  const bProf = document.getElementById('b-profissional');
  const bNome = document.getElementById('b-nome');
  const bTel = document.getElementById('b-telefone');
  const bNotas = document.getElementById('b-notas');

  const openBooking = (specialty = '', doctor = '', trigger = null) => {
    closeDrawer(false);
    lastModalFocus = trigger || document.activeElement;
    bookingForm.hidden = false;
    bookingSuccess.hidden = true;
    bookingError.textContent = '';
    if (specialty) bEsp.value = specialty;
    if (doctor) bProf.value = doctor;
    bookingModal.hidden = false;
    syncBodyScroll();
    window.setTimeout(() => bNome.focus(), 40);
  };

  const closeBooking = () => {
    if (!bookingModal || bookingModal.hidden) return;
    bookingModal.hidden = true;
    syncBodyScroll();
    if (lastModalFocus && typeof lastModalFocus.focus === 'function') {
      lastModalFocus.focus();
    }
  };

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking('', '', btn));
  });
  document.querySelectorAll('[data-book-specialty]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(btn.dataset.bookSpecialty, '', btn));
  });
  document.querySelectorAll('[data-book-doctor]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(btn.dataset.bookSpecialty, btn.dataset.bookDoctor, btn));
  });

  document.getElementById('booking-close')?.addEventListener('click', closeBooking);
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBooking();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (bookingModal && !bookingModal.hidden) {
        closeBooking();
      } else {
        closeDrawer(true);
      }
    }
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingError.textContent = '';

    const esp = bEsp.value.trim();
    const prof = bProf.value.trim();
    const nome = bNome.value.trim();
    const tel = bTel.value.trim();
    const notas = bNotas.value.trim();

    if (!esp) {
      bookingError.textContent = 'Selecione a especialidade pretendida.';
      bEsp.focus();
      return;
    }
    if (nome.length < 3) {
      bookingError.textContent = 'Indique o seu nome completo.';
      bNome.focus();
      return;
    }
    if (tel.replace(/\D/g, '').length < 9) {
      bookingError.textContent = 'Indique um número de telefone válido.';
      bTel.focus();
      return;
    }

    const lines = [
      'Olá, gostaria de pedir uma marcação no Centro Médico do Cartaxo.',
      `Nome: ${nome}`,
      `Especialidade: ${esp}`
    ];
    if (prof) lines.push(`Profissional preferencial: ${prof}`);
    lines.push(`Telefone: ${tel}`);
    if (notas) lines.push(`Observações: ${notas}`);
    const bodyText = lines.join('\n');

    document.getElementById('booking-summary').textContent =
      `Pedido de ${nome} para ${esp}${prof ? ` (${prof})` : ''}. Contacto: ${tel}.`;
    document.getElementById('booking-mail').href =
      `mailto:info@centro-medico.pt?subject=${encodeURIComponent(`Pedido de marcação — ${esp}`)}&body=${encodeURIComponent(bodyText)}`;
    document.getElementById('booking-wa').href =
      `https://wa.me/351925773260?text=${encodeURIComponent(bodyText)}`;

    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
  });

  document.getElementById('booking-reset')?.addEventListener('click', () => {
    bookingForm.reset();
    bookingError.textContent = '';
    bookingSuccess.hidden = true;
    bookingForm.hidden = false;
    bEsp.focus();
  });
});