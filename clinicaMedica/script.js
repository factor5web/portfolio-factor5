'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  // 1. Mostrar fotografias reais quando existirem em img/
  document.querySelectorAll('.real-photo').forEach((img) => {
    const show = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      show();
    } else {
      img.addEventListener('load', show, { once: true });
      img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
    }
  });

  // 2. Estado Aberto / Encerrado (fuso Europe/Lisbon)
  const statusPill = document.getElementById('clinic-status');
  const statusText = document.getElementById('clinic-status-text');

  const updateStatus = () => {
    if (!statusPill || !statusText) return;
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

    statusPill.classList.toggle('is-open', open);
    statusPill.classList.toggle('is-closed', !open);
    statusText.textContent = open ? 'Aberto agora' : 'Encerrado';
  };
  updateStatus();

  // 3. Menu móvel
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const closeMobileNav = () => {
    if (!menuToggle || !mobileNav) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  };

  menuToggle?.addEventListener('click', () => {
    const opening = mobileNav.hidden;
    mobileNav.hidden = !opening;
    menuToggle.setAttribute('aria-expanded', String(opening));
    menuToggle.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu');
  });

  mobileNav?.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', closeMobileNav);
  });

  // 4. Utilitário para normalizar acentos nas pesquisas
  const normalize = (str) =>
    str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  const highlightElement = (el) => {
    if (!el) return;
    document.querySelectorAll('.is-highlight').forEach((n) => n.classList.remove('is-highlight'));
    el.classList.add('is-highlight');
    el.scrollIntoView({ behavior: scrollBehavior, block: 'center' });
    window.setTimeout(() => el.classList.remove('is-highlight'), 2400);
  };

  // 5. Diretório editorial de especialidades (filtros + pesquisa + acordeão)
  const filterBtns = Array.from(document.querySelectorAll('.spec-filter'));
  const specRows = Array.from(document.querySelectorAll('.spec-row'));
  const specSearchInput = document.getElementById('spec-list-search');
  const specEmpty = document.getElementById('spec-empty');
  let activeFilter = 'todas';

  const applySpecFilters = () => {
    const term = normalize(specSearchInput?.value || '');
    let visible = 0;

    specRows.forEach((row) => {
      const catOk = activeFilter === 'todas' || row.dataset.cat === activeFilter;
      const haystack = normalize(`${row.dataset.specialty} ${row.dataset.keywords} ${row.textContent}`);
      const termOk = !term || haystack.includes(term);
      const show = catOk && termOk;
      row.hidden = !show;
      if (show) visible += 1;
    });

    if (specEmpty) specEmpty.hidden = visible > 0;
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applySpecFilters();
    });
  });

  specSearchInput?.addEventListener('input', applySpecFilters);

  document.querySelectorAll('.acc-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.spec-row');
      const panel = row?.querySelector('.spec-extra');
      if (!panel) return;
      const opening = panel.hidden;
      panel.hidden = !opening;
      btn.setAttribute('aria-expanded', String(opening));
    });
  });

  // 6. Pesquisa rápida e chips no hero (procura em especialidades e médicos)
  const heroSearchForm = document.getElementById('hero-search-form');
  const heroSearchInput = document.getElementById('hero-search-input');
  const heroFeedback = document.getElementById('hero-search-feedback');
  const doctorCards = Array.from(document.querySelectorAll('.doctor-item'));

  const resetSpecialtyView = () => {
    activeFilter = 'todas';
    filterBtns.forEach((b) => {
      const on = b.dataset.filter === 'todas';
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (specSearchInput) specSearchInput.value = '';
    applySpecFilters();
  };

  document.querySelectorAll('[data-jump-specialty]').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (heroFeedback) heroFeedback.textContent = '';
      resetSpecialtyView();
      const target = specRows.find((r) => r.dataset.specialty === chip.dataset.jumpSpecialty);
      highlightElement(target);
    });
  });

  heroSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = normalize(heroSearchInput?.value || '');
    if (heroFeedback) heroFeedback.textContent = '';

    if (!query) {
      document.getElementById('especialidades')?.scrollIntoView({ behavior: scrollBehavior });
      return;
    }

    const docMatch = doctorCards.find((card) => normalize(card.textContent).includes(query));
    if (docMatch) {
      highlightElement(docMatch);
      return;
    }

    resetSpecialtyView();
    const specMatch = specRows.find((row) =>
      normalize(`${row.dataset.specialty} ${row.dataset.keywords} ${row.textContent}`).includes(query)
    );
    if (specMatch) {
      highlightElement(specMatch);
      return;
    }

    if (heroFeedback) {
      heroFeedback.textContent = 'Sem correspondência direta nos destaques. Ligue 925 773 260 para confirmar entre as 22 especialidades.';
    }
  });

  // 7. Testemunhos (acrescente mais objetos ao array para ativar as setas)
  const testimonials = [
    {
      quote: '“O atendimento é excelente, todos os profissionais são muito simpáticos e preocupados com os doentes. Recomendo vivamente.”',
      author: 'Sofia Marques'
    }
  ];

  const testiControls = document.getElementById('testi-controls');
  const testiQuote = document.getElementById('testi-quote');
  const testiAuthor = document.getElementById('testi-author');
  const testiDots = document.getElementById('testi-dots');
  let activeTesti = 0;

  if (testimonials.length > 1 && testiControls && testiDots && testiQuote && testiAuthor) {
    testiControls.hidden = false;

    const renderTesti = (idx) => {
      activeTesti = (idx + testimonials.length) % testimonials.length;
      testiQuote.textContent = testimonials[activeTesti].quote;
      testiAuthor.textContent = testimonials[activeTesti].author;
      testiDots.querySelectorAll('.testi-dot').forEach((dot, i) => {
        dot.classList.toggle('is-active', i === activeTesti);
        dot.setAttribute('aria-selected', String(i === activeTesti));
      });
    };

    testimonials.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'testi-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testemunho ${i + 1}`);
      dot.addEventListener('click', () => renderTesti(i));
      testiDots.appendChild(dot);
    });

    document.getElementById('testi-prev')?.addEventListener('click', () => renderTesti(activeTesti - 1));
    document.getElementById('testi-next')?.addEventListener('click', () => renderTesti(activeTesti + 1));
    renderTesti(0);
  }

  // 8. Modais (Marcação + Blog) com reposição de foco
  const bookingModal = document.getElementById('booking-modal');
  const blogModal = document.getElementById('blog-modal');
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingError = document.getElementById('booking-error');
  const bEsp = document.getElementById('b-especialidade');
  const bProf = document.getElementById('b-profissional');
  const bNome = document.getElementById('b-nome');
  const bTel = document.getElementById('b-telefone');
  const bNotas = document.getElementById('b-notas');
  let lastTrigger = null;

  const openModal = (modal, trigger = null) => {
    if (!modal) return;
    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
  };

  const closeModal = (modal) => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (bookingModal.hidden && blogModal.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  const openBooking = (specialty = '', doctor = '', trigger = null) => {
    bookingForm.hidden = false;
    bookingSuccess.hidden = true;
    bookingError.textContent = '';
    if (specialty) bEsp.value = specialty;
    if (doctor) bProf.value = doctor;
    openModal(bookingModal, trigger);
    window.setTimeout(() => bNome.focus(), 50);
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

  document.getElementById('booking-close')?.addEventListener('click', () => closeModal(bookingModal));
  document.getElementById('blog-close')?.addEventListener('click', () => closeModal(blogModal));
  document.getElementById('blog-ok')?.addEventListener('click', () => closeModal(blogModal));
  document.querySelectorAll('[data-open-blog]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(blogModal, btn));
  });

  [bookingModal, blogModal].forEach((m) => {
    m?.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(bookingModal);
      closeModal(blogModal);
      closeMobileNav();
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