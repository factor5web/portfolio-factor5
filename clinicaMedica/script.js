'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mostrar fotos reais suavemente quando existirem em img/
  document.querySelectorAll('.real-photo').forEach((img) => {
    const show = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      show();
    } else {
      img.addEventListener('load', show, { once: true });
      img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
    }
  });

  // 2. Estado Aberto / Encerrado (fuso Europe/Lisbon: Seg-Sex 8h-20h, Sáb 8h-18h)
  const statusBadge = document.getElementById('clinic-status');
  const statusText = document.getElementById('clinic-status-text');

  const updateStatus = () => {
    if (!statusBadge || !statusText) return;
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

    statusBadge.classList.toggle('is-open', open);
    statusBadge.classList.toggle('is-closed', !open);
    statusText.textContent = open ? 'Aberto agora' : 'Encerrado';
  };
  updateStatus();

  // 3. Menu móvel
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const opening = mobileNav.hidden;
      mobileNav.hidden = !opening;
      menuToggle.setAttribute('aria-expanded', String(opening));
      menuToggle.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });
  }

  // 4. Slider do hero
  const slider = document.getElementById('hero-slider');
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const tabs = Array.from(document.querySelectorAll('.hero-tab'));
  let activeSlide = 0;
  let sliderTimer = null;

  const goToSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));
    tabs.forEach((t, i) => {
      const on = i === activeSlide;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
  };

  const startAutoplay = () => {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoplay();
    sliderTimer = window.setInterval(() => goToSlide(activeSlide + 1), 6500);
  };

  const stopAutoplay = () => {
    if (sliderTimer) {
      window.clearInterval(sliderTimer);
      sliderTimer = null;
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      goToSlide(Number(tab.dataset.slideTo));
      startAutoplay();
    });
  });

  if (slider) {
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
    startAutoplay();
  }

  // 5. Dropdowns dos cartões azuis (navegam e destacam o cartão correspondente)
  const highlightCard = (el) => {
    if (!el) return;
    document.querySelectorAll('.is-highlight').forEach((n) => n.classList.remove('is-highlight'));
    el.classList.add('is-highlight');
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    window.setTimeout(() => el.classList.remove('is-highlight'), 2400);
  };

  const quickDoctorForm = document.getElementById('quick-doctor-form');
  const quickDoctor = document.getElementById('quick-doctor');
  if (quickDoctorForm && quickDoctor) {
    quickDoctorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quickDoctor.value) return;
      const target = document.querySelector(`.doctor-card[data-doctor="${quickDoctor.value}"]`);
      highlightCard(target);
    });
  }

  const quickSpecialtyForm = document.getElementById('quick-specialty-form');
  const quickSpecialty = document.getElementById('quick-specialty');
  const specFilterBtns = document.querySelectorAll('.spec-filter');
  const specCards = document.querySelectorAll('.spec-card');

  const applySpecFilter = (filter) => {
    specFilterBtns.forEach((b) => {
      const on = b.dataset.filter === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    specCards.forEach((card) => {
      card.hidden = !(filter === 'todas' || card.dataset.cat === filter);
    });
  };

  specFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applySpecFilter(btn.dataset.filter));
  });

  if (quickSpecialtyForm && quickSpecialty) {
    quickSpecialtyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quickSpecialty.value) return;
      applySpecFilter('todas');
      const target = document.querySelector(`.spec-card[data-specialty="${quickSpecialty.value}"]`);
      highlightCard(target);
    });
  }

  // 6. Testemunhos (primeiro é o real das capturas; substitui/adiciona os restantes)
  const testimonials = [
    {
      quote: 'O atendimento é excelente, todos os profissionais são muito simpáticos e preocupados com os doentes. Recomendo vivamente.',
      author: 'Sofia Marques'
    },
    {
      quote: 'Substitua este texto por outro testemunho real de um utente do Centro Médico do Cartaxo.',
      author: 'Testemunho de exemplo'
    }
  ];

  const testiQuote = document.getElementById('testi-quote');
  const testiAuthor = document.getElementById('testi-author');
  const testiDots = document.getElementById('testi-dots');
  let activeTesti = 0;

  const renderTesti = (index) => {
    activeTesti = (index + testimonials.length) % testimonials.length;
    testiQuote.textContent = testimonials[activeTesti].quote;
    testiAuthor.textContent = testimonials[activeTesti].author;
    testiDots.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === activeTesti);
      d.setAttribute('aria-selected', String(i === activeTesti));
    });
  };

  if (testiDots && testiQuote && testiAuthor) {
    testimonials.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'testi-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Ver testemunho ${i + 1}`);
      dot.addEventListener('click', () => renderTesti(i));
      testiDots.appendChild(dot);
    });

    document.getElementById('testi-prev')?.addEventListener('click', () => renderTesti(activeTesti - 1));
    document.getElementById('testi-next')?.addEventListener('click', () => renderTesti(activeTesti + 1));
    renderTesti(0);
  }

  // 7. Modais (Marcação + Blog)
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

  const openModal = (modal) => {
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('modal-open');
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.hidden = true;
    if (bookingModal.hidden && blogModal.hidden) {
      document.body.classList.remove('modal-open');
    }
  };

  const openBooking = (specialty = '', doctor = '') => {
    bookingForm.hidden = false;
    bookingSuccess.hidden = true;
    bookingError.textContent = '';
    if (specialty) bEsp.value = specialty;
    if (doctor) bProf.value = doctor;
    openModal(bookingModal);
    window.setTimeout(() => bNome.focus(), 50);
  };

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking());
  });
  document.querySelectorAll('[data-book-specialty]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(btn.dataset.bookSpecialty, ''));
  });
  document.querySelectorAll('[data-book-doctor]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(btn.dataset.bookSpecialty, btn.dataset.bookDoctor));
  });

  document.getElementById('booking-close')?.addEventListener('click', () => closeModal(bookingModal));
  document.getElementById('blog-close')?.addEventListener('click', () => closeModal(blogModal));
  document.getElementById('blog-ok')?.addEventListener('click', () => closeModal(blogModal));
  document.querySelectorAll('[data-open-blog]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(blogModal));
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
    }
  });

  // Submissão simulada + atalhos Email e WhatsApp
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