document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    en: {
      role: 'DIGITAL ILLUSTRATOR',
      statusOpen: 'commissions are open',
      statusSlots: 'slots available',
      btnPrice: 'Price and Examples',
      btnTerms: 'Terms and conditions',
      priceTitle: 'PRICE',
      priceSubtitle: 'Illustration',
      tierHead: 'Headshot - 1,000 RUB',
      tierHalf: 'HalfBody - 2,000 RUB',
      tierFull: 'Fullbody - 3,000 RUB',
      currencyNote: '(Payment accepted in any currency)',
      addonBg: 'Background +500 - 1,500 RUB',
      addonChar: 'Second character +100% of the price',
      addonComm: 'Commercial use +70% of the price',
      addonPriv: 'Private commission +50% of the price',
      complexityNote: 'price may increase depending on complexity',
      drawScopePrice:
        '<strong>I DRAW:</strong> Anything! Any ideas, OCs, furry, humanoids, creatures &amp; custom concepts are welcome',
      orderTgLink: 'DM me on Telegram @meemASSss to order',
      btnHome: 'HOME',
      termsTitle: 'Commission info',
      termsSubtitle: 'Send a message with the necessary info:',
      checkType: '• Commission type: headshot / halfbody / fullbody',
      checkName: '• Character name:',
      checkVibe: '• Character personality / vibe:',
      checkRefs: '• References:',
      checkExtras:
        '• Extras: Pose, background, details, or any wild idea — whatever you think is important to tell me!',
      tosHeading: 'TERMS AND CONDITIONS',
      drawScopeTerms:
        '<strong>I DRAW:</strong> Anything! Any ideas, OCs, furry, humanoids, creatures, complex scenes — literally whatever you want.',
      tos1: 'I take a 100% prepayment and draw a sketch according to all your wishes.',
      tos2: 'Payment is accepted in any currency (RUB, USD, EUR, etc.).',
      tos3: "I don't do refunds after the work is complete.",
      tos4:
        'Erasing my signature or claiming authorship is FORBIDDEN. Please credit me (<strong>MemASS</strong>) when using or posting the artwork.',
      tos5:
        'I have the right to post finished works on my social networks and portfolio. Prohibition of publication (private commission) is negotiated separately and has an additional fee of 50%.',
      tos6:
        "I'll be sending you the stages of the work (WIPs). Timely corrections at the sketch stage are free; major edits later may require an extra fee.",
      tos7:
        "If you don't have a visual design or clear reference of the character, I can design one for you for an additional fee.",
      tos8: 'My maximum deadline is <strong>2 weeks</strong> (usually completed much faster!).',
      dmLabel: 'DM me on Telegram:',
      scamWarning:
        'Only this contact is official! If someone writes to you from another account with my name on it, remember — they are <span class="scam-red">SCAMMERS!</span>'
    },
    ru: {
      role: 'ЦИФРОВОЙ ХУДОЖНИК',
      statusOpen: 'коммишки открыты',
      statusSlots: 'есть свободные слоты',
      btnPrice: 'Прайс и примеры',
      btnTerms: 'Условия заказа',
      priceTitle: 'ПРАЙС',
      priceSubtitle: 'Иллюстрация',
      tierHead: 'Хедшот (по плечи) — 1 000 RUB',
      tierHalf: 'Халфбоди (по пояс) — 2 000 RUB',
      tierFull: 'Фуллбоди (в полный рост) — 3 000 RUB',
      currencyNote: '(Оплата принимается в любой валюте)',
      addonBg: 'Фон +500 – 1 500 RUB',
      addonChar: 'Второй персонаж +100% от стоимости',
      addonComm: 'Коммерческое использование +70% от стоимости',
      addonPriv: 'Приватный заказ (без публикации) +50% от стоимости',
      complexityNote: 'цена может увеличиться в зависимости от сложности',
      drawScopePrice:
        '<strong>Я РИСУЮ:</strong> Вообще всё! Любые идеи, ОС, фурри, гуманоидов, существ и нестандартные задумки',
      orderTgLink: 'Написать в Telegram @meemASSss для заказа',
      btnHome: 'НА ГЛАВНУЮ',
      termsTitle: 'Инфо для заказа',
      termsSubtitle: 'Отправьте сообщение с нужной информацией:',
      checkType: '• Тип заказа: хедшот / халфбоди / фуллбоди',
      checkName: '• Имя персонажа:',
      checkVibe: '• Характер / вайб персонажа:',
      checkRefs: '• Референсы:',
      checkExtras:
        '• Дополнительно: поза, фон, детали или любая безумная идея — всё, что считаете важным!',
      tosHeading: 'ПРАВИЛА И УСЛОВИЯ',
      drawScopeTerms:
        '<strong>Я РИСУЮ:</strong> Вообще всё! Любые идеи, ОС, фурри, гуманоидов, существ, сложные сцены — буквально что угодно.',
      tos1: 'Работаю по 100% предоплате и рисую скетч с учётом всех ваших пожеланий.',
      tos2: 'Оплата принимается в любой валюте (RUB, USD, EUR и др.).',
      tos3: 'Возврат средств после завершения работы не производится.',
      tos4:
        'Стирать мою подпись или присваивать авторство ЗАПРЕЩЕНО. Пожалуйста, указывайте меня (<strong>MemASS</strong>) при публикации арта.',
      tos5:
        'Я оставляю за собой право публиковать готовые работы в своих соцсетях и портфолио. Запрет на публикацию (приватный заказ) обсуждается отдельно и стоит +50%.',
      tos6:
        'Я отправляю этапы работы (WIP). Своевременные правки на этапе скетча бесплатны; крупные изменения на поздних этапах могут требовать доплаты.',
      tos7:
        'Если у персонажа нет готового дизайна или референса, я могу разработать дизайн с нуля за дополнительную плату.',
      tos8: 'Максимальный дедлайн — <strong>2 недели</strong> (обычно выполняю намного быстрее!).',
      dmLabel: 'Написать в Telegram:',
      scamWarning:
        'Только этот контакт является официальным! Если вам пишут с другого аккаунта под моим именем, помните — это <span class="scam-red">МОШЕННИКИ!</span>'
    }
  };

  const langButtons = document.querySelectorAll('.lang-btn');

  function applyLanguage(lang) {
    const dict = translations[lang] ? translations[lang] : translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    try {
      localStorage.setItem('memass_lang', lang);
    } catch (_) {}
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  let savedLang = 'en';
  try {
    const stored = localStorage.getItem('memass_lang');
    if (stored === 'ru' || stored === 'en') savedLang = stored;
  } catch (_) {}
  applyLanguage(savedLang);

  // ==================== VIEW NAVIGATION ====================
  const views = {
    home: document.getElementById('view-home'),
    price: document.getElementById('view-price'),
    terms: document.getElementById('view-terms')
  };

  function showView(targetName, updateHash = true) {
    const validTarget = views[targetName] ? targetName : 'home';

    Object.entries(views).forEach(([key, section]) => {
      if (!section) return;
      section.classList.toggle('active', key === validTarget);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (updateHash) {
      history.pushState(null, '', validTarget === 'home' ? '#home' : `#${validTarget}`);
    }
  }

  document.querySelectorAll('[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      showView(target);
    });
  });

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    showView(views[hash] ? hash : 'home', false);
  }

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();

  // ==================== PASTEL SVG PLACEHOLDERS ====================
  function createPlaceholderDataURI(label, isBanner = false) {
    const width = isBanner ? 1040 : 500;
    const height = isBanner ? 520 : 560;
    const textMarkup = isBanner
      ? ''
      : `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
              font-family="Montserrat, sans-serif" font-size="16" fill="#9a6484" letter-spacing="2">
          images/${label}
        </text>`;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f7cadc"/>
            <stop offset="50%" stop-color="#e3c7ee"/>
            <stop offset="100%" stop-color="#fad5c5"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        ${textMarkup}
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  document.querySelectorAll('img[data-placeholder]').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      const label = img.getAttribute('data-placeholder') || 'art.jpg';
      img.src = createPlaceholderDataURI(label, label === 'banner.jpg');
    });
  });

  // ==================== LIGHTBOX PREVIEW ====================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');

  document.querySelectorAll('.gallery-img').forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
});