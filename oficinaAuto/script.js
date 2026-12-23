'use strict';

/* ==========================================================================
   CONFIGURAÇÃO RÁPIDA — substitui aqui os dados reais da oficina
   ========================================================================== */
const WORKSHOP = {
  name: 'Oficina Calibre',
  whatsapp: '351910000000', // formato internacional sem + nem espaços
  timezone: 'Europe/Lisbon',
  weekdayOpen: 8 * 60 + 30,   // 08:30
  weekdayClose: 18 * 60 + 30, // 18:30
  saturdayOpen: 9 * 60,       // 09:00
  saturdayClose: 13 * 60      // 13:00
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Estado real da oficina na barra utilitária (Europe/Lisbon)
  const updateLiveStatus = () => {
    const statusBox = document.getElementById('live-status');
    const statusText = document.getElementById('live-status-text');
    if (!statusBox || !statusText) return;

    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: WORKSHOP.timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const get = (type) => parts.find((p) => p.type === type)?.value || '';
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = dayMap[get('weekday')] ?? 1;
    const mins = Number(get('hour')) * 60 + Number(get('minute'));

    statusBox.classList.remove('is-closed');

    if (day >= 1 && day <= 5) {
      if (mins >= WORKSHOP.weekdayOpen && mins < WORKSHOP.weekdayClose) {
        statusText.textContent = 'Aberto agora · até 18h30';
        return;
      }
      statusBox.classList.add('is-closed');
      statusText.textContent = mins < WORKSHOP.weekdayOpen
        ? 'Abre hoje às 08h30'
        : day === 5 ? 'Abre sábado às 09h00' : 'Abre amanhã às 08h30';
      return;
    }

    if (day === 6) {
      if (mins >= WORKSHOP.saturdayOpen && mins < WORKSHOP.saturdayClose) {
        statusText.textContent = 'Aberto agora · até 13h00';
        return;
      }
      statusBox.classList.add('is-closed');
      statusText.textContent = mins < WORKSHOP.saturdayOpen
        ? 'Abre hoje às 09h00'
        : 'Abre segunda às 08h30';
      return;
    }

    statusBox.classList.add('is-closed');
    statusText.textContent = 'Encerrado · abre seg. 08h30';
  };
  updateLiveStatus();

  // 2. Borda mais marcada na navbar ao fazer scroll
  const header = document.getElementById('site-header');
  const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 36);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // 3. Fallback técnico SVG se alguma foto externa não carregar offline
  const buildBlueprintPlaceholder = (code, label) => {
    const safeCode = (code || 'FOTO').replace(/[<>&"]/g, '');
    const safeLabel = (label || 'Substituir por fotografia real da oficina').replace(/[<>&"]/g, '');
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#232830"/>
        <path d="M0 100H800M0 200H800M0 300H800M0 400H800M0 500H800M100 0V600M200 0V600M300 0V600M400 0V600M500 0V600M600 0V600M700 0V600" stroke="#343b46" stroke-width="1"/>
        <rect x="40" y="40" width="720" height="520" fill="none" stroke="#4b5563" stroke-width="1.5"/>
        <text x="400" y="275" fill="#e85d04" font-family="monospace" font-size="22" font-weight="600" text-anchor="middle">${safeCode}</text>
        <text x="400" y="320" fill="#e5e7eb" font-family="sans-serif" font-size="20" text-anchor="middle">${safeLabel}</text>
        <text x="400" y="355" fill="#9ca3af" font-family="monospace" font-size="14" text-anchor="middle">Placeholder técnico offline</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  document.querySelectorAll('.tech-img').forEach((img) => {
    img.addEventListener('error', () => {
      img.src = buildBlueprintPlaceholder(img.dataset.sceneCode, img.dataset.sceneLabel);
    }, { once: true });
  });

  // 4. Navegação mobile
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileNav = document.getElementById('mobile-nav');
  const navOverlay = document.getElementById('nav-overlay');

  const openMobileNav = () => {
    if (!mobileNav || !navOverlay) return;
    mobileNav.hidden = false;
    navOverlay.hidden = false;
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => menuClose?.focus(), 20);
  };

  const closeMobileNav = () => {
    if (!mobileNav || mobileNav.hidden) return;
    mobileNav.hidden = true;
    navOverlay.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };

  menuToggle?.addEventListener('click', openMobileNav);
  menuClose?.addEventListener('click', closeMobileNav);
  navOverlay?.addEventListener('click', closeMobileNav);
  mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });

  // 5. Botões "Pedir valor" nos serviços pré-preenchem o formulário
  const formPanel = document.querySelector('.form-panel');
  const quoteForm = document.getElementById('quote-form');
  const quoteResult = document.getElementById('quote-result');
  const reqName = document.getElementById('req-name');
  const reqPhone = document.getElementById('req-phone');
  const reqVehicle = document.getElementById('req-vehicle');
  const reqDetails = document.getElementById('req-details');
  const formError = document.getElementById('form-error');

  const showFormView = () => {
    if (quoteForm) quoteForm.hidden = false;
    if (quoteResult) quoteResult.hidden = true;
  };

  document.querySelectorAll('[data-service-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.serviceCode;
      const name = btn.dataset.serviceName;
      showFormView();

      const prefix = `[${code}] ${name} — `;
      if (reqDetails && !reqDetails.value.includes(`[${code}]`)) {
        reqDetails.value = reqDetails.value.trim()
          ? `${prefix}\n${reqDetails.value.trim()}`
          : prefix;
      }

      document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      formPanel?.classList.add('is-highlighted');
      window.setTimeout(() => {
        if (reqName && !reqName.value.trim()) {
          reqName.focus({ preventScroll: true });
        } else if (reqDetails) {
          reqDetails.focus({ preventScroll: true });
          reqDetails.setSelectionRange(reqDetails.value.length, reqDetails.value.length);
        }
      }, 360);
    });
  });

  // 6. Validação e submissão funcional do formulário (gera resumo + link WhatsApp)
  const quoteRefEl = document.getElementById('quote-ref');
  const summaryTextEl = document.getElementById('quote-summary-text');
  const waSendBtn = document.getElementById('wa-send-btn');
  const copySummaryBtn = document.getElementById('copy-summary-btn');
  const newQuoteBtn = document.getElementById('new-quote-btn');

  let currentSummaryText = '';

  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!formError) return;
    formError.textContent = '';

    const name = reqName.value.trim();
    const phone = reqPhone.value.trim();
    const digits = phone.replace(/\D/g, '');
    const vehicle = reqVehicle.value.trim();
    const details = reqDetails.value.trim();

    if (name.length < 2) {
      formError.textContent = 'Indica o teu nome para identificarmos o pedido.';
      reqName.focus();
      return;
    }

    if (digits.length < 9) {
      formError.textContent = 'Indica um número de telemóvel válido (mínimo 9 dígitos).';
      reqPhone.focus();
      return;
    }

    if (vehicle.length < 4) {
      formError.textContent = 'Indica a matrícula ou marca, modelo e ano do carro.';
      reqVehicle.focus();
      return;
    }

    if (details.length < 6) {
      formError.textContent = 'Descreve brevemente o serviço pretendido ou o sintoma que notas.';
      reqDetails.focus();
      return;
    }

    const refNumber = `ORC-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
    const summaryLines = [
      `PEDIDO DE ORÇAMENTO (${refNumber})`,
      `Oficina: ${WORKSHOP.name}`,
      `Nome: ${name}`,
      `Telemóvel: ${phone}`,
      `Viatura: ${vehicle.toUpperCase()}`,
      `Serviço / Sintoma: ${details}`
    ];

    currentSummaryText = summaryLines.join('\n');

    if (quoteRefEl) quoteRefEl.textContent = refNumber;
    if (summaryTextEl) summaryTextEl.textContent = currentSummaryText;
    if (waSendBtn) {
      waSendBtn.href = `https://wa.me/${WORKSHOP.whatsapp}?text=${encodeURIComponent(currentSummaryText)}`;
    }

    quoteForm.hidden = true;
    quoteResult.hidden = false;
    formPanel?.classList.add('is-highlighted');
  });

  copySummaryBtn?.addEventListener('click', async () => {
    if (!currentSummaryText) return;
    const original = copySummaryBtn.textContent;
    try {
      await navigator.clipboard.writeText(currentSummaryText);
      copySummaryBtn.textContent = 'Resumo copiado ✓';
    } catch {
      copySummaryBtn.textContent = 'Seleciona e copia manualmente';
    }
    window.setTimeout(() => {
      copySummaryBtn.textContent = original;
    }, 1800);
  });

  newQuoteBtn?.addEventListener('click', () => {
    showFormView();
    formPanel?.classList.remove('is-highlighted');
  });
});