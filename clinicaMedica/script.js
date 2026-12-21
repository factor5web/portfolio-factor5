'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const menuLabel = document.getElementById('menu-label');
  const menuOverlay = document.getElementById('menu-overlay');
  const hero = document.getElementById('hero');
  const heroPhoto = document.querySelector('.hero-photo');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Esconde ícones de imagem partida caso ainda não existam ficheiros na pasta img/
  document.querySelectorAll('[data-fallback-photo]').forEach((img) => {
    const hideMissing = () => img.classList.add('is-missing');
    if (img.complete && img.naturalWidth === 0) {
      hideMissing();
    } else {
      img.addEventListener('error', hideMissing, { once: true });
    }
  });

  // 2. Estado do cabeçalho ao fazer scroll
  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // 3. Menu overlay de ecrã inteiro
  const setMenuOpen = (isOpen) => {
    menuOverlay.classList.toggle('is-open', isOpen);
    menuOverlay.setAttribute('aria-hidden', String(!isOpen));
    header.classList.toggle('is-menu-open', isOpen);
    document.body.classList.toggle('menu-lock', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuLabel.textContent = isOpen ? 'Fechar' : 'Menu';
  };

  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = menuOverlay.classList.contains('is-open');
    setMenuOpen(!isCurrentlyOpen);
  });

  menuOverlay.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOverlay.classList.contains('is-open')) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // 4. Parallax discreto na fotografia principal
  if (!prefersReducedMotion && hero && heroPhoto) {
    let ticking = false;
    const applyParallax = () => {
      const y = Math.min(window.scrollY, hero.offsetHeight);
      heroPhoto.style.setProperty('--parallax-y', `${Math.round(y * 0.16)}px`);
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(applyParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 5. Filtros da tabela de especialidades
  const filterButtons = document.querySelectorAll('.filter-btn');
  const specialtyItems = document.querySelectorAll('.specialty-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      specialtyItems.forEach((item) => {
        const matches = filter === 'todas' || item.dataset.category === filter;
        item.hidden = !matches;
        if (!matches) {
          item.classList.remove('is-open');
          item.querySelector('.specialty-trigger').setAttribute('aria-expanded', 'false');
          item.querySelector('.specialty-panel').setAttribute('aria-hidden', 'true');
        }
      });
    });
  });

  // 6. Acordeão nas linhas das especialidades
  specialtyItems.forEach((item) => {
    const trigger = item.querySelector('.specialty-trigger');
    const panel = item.querySelector('.specialty-panel');

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');

      // Fecha outras linhas abertas para manter a leitura limpa
      specialtyItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.specialty-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.specialty-panel').setAttribute('aria-hidden', 'true');
      });

      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      panel.setAttribute('aria-hidden', String(!willOpen));
    });
  });

  // 7. Botões "Marcar" pré-selecionam a especialidade no formulário
  const specialtySelect = document.getElementById('especialidade');
  const nameInput = document.getElementById('nome');
  const bookingSection = document.getElementById('marcacao');

  document.querySelectorAll('[data-book]').forEach((bookBtn) => {
    bookBtn.addEventListener('click', () => {
      const value = bookBtn.dataset.book;
      if (specialtySelect) {
        specialtySelect.value = value;
      }
      bookingSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
    });
  });

  // 8. Validação e submissão simulada do formulário + link WhatsApp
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

    const summaryText = `Pedido de ${nome} para ${especialidade} — período preferencial: ${periodo}. Contacto: ${telefone}.`;
    summary.textContent = summaryText;

    const waLines = [
      'Olá, gostaria de pedir uma marcação na Clínica da Praça.',
      `Nome: ${nome}`,
      `Especialidade: ${especialidade}`,
      `Período preferencial: ${periodo}`,
      `Contacto: ${telefone}`
    ];
    if (notas) {
      waLines.push(`Observações: ${notas}`);
    }

    whatsappLink.href = `https://wa.me/351910000000?text=${encodeURIComponent(waLines.join('\n'))}`;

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