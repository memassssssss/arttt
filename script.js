document.addEventListener('DOMContentLoaded', () => {
  // ==================== CURRENCY & PRICING MATRIX (+25% BASE) ====================
  const PRICING = {
    en: {
      symbol: '$',
      prefix: true,
      headshot: 8,
      halfbody: 16,
      fullbody: 24,
      bgNone: 0,
      bgSimple: 4,
      bgDetailed: 12
    },
    ru: {
      symbol: '₽',
      prefix: false,
      headshot: 625,
      halfbody: 1250,
      fullbody: 1875,
      bgNone: 0,
      bgSimple: 315,
      bgDetailed: 940
    },
    ua: {
      symbol: '₴',
      prefix: false,
      headshot: 315,
      halfbody: 625,
      fullbody: 940,
      bgNone: 0,
      bgSimple: 160,
      bgDetailed: 470
    },
    kz: {
      symbol: '₸',
      prefix: false,
      headshot: 3750,
      halfbody: 7500,
      fullbody: 11250,
      bgNone: 0,
      bgSimple: 1900,
      bgDetailed: 5650
    }
  };

  const ADDON_RATES = {
    secondChar: 0.5,
    commercial: 0.35,
    privateComm: 0.25,
    extreme: 1.0
  };

  const HTML_LANG_MAP = {
    en: 'en',
    ru: 'ru',
    ua: 'uk',
    kz: 'kk'
  };

  // ==================== 4-LANGUAGE LOCALIZATION (NO EMOJIS, NO EM-DASHES) ====================
  const TRANSLATIONS = {
    en: {
      role: 'DIGITAL ILLUSTRATOR',
      statusOpen: 'commissions are open',
      statusSlots: 'slots available',
      btnPrice: 'Price and Examples',
      btnTerms: 'Terms and conditions',
      collageLabel1: 'Portrait',
      collageLabel2: 'Character',
      collageLabel3: 'Illustration',
      footerCredit: 'MemASS - Commissions',
      priceTitle: 'PRICE',
      priceSubtitle: 'Illustration',
      tierHead: 'Headshot - $8',
      tierHalf: 'HalfBody - $16',
      tierFull: 'Fullbody - $24',
      currencyNote: '(Payment accepted in any currency)',
      addonBg: 'Background +$4 - $12',
      addonChar: 'Second character +50% of the price',
      addonComm: 'Commercial use +35% of the price',
      addonPriv: 'Private commission (no posting) +25% of the price',
      addonExtreme: 'Gore / dismemberment / extreme sensitive content +100% of the price',
      complexityNote: 'price may increase depending on complexity',
      drawScopePrice:
        '<strong>I DRAW:</strong> Anything! Any ideas, OCs, furry, humanoids, creatures &amp; custom concepts are welcome',
      builderTitle: 'Order Builder',
      builderSubtitle: 'Configure your commission and send the ready summary straight to Telegram',
      builderFormatLabel: '1. Format',
      builderBgLabel: '2. Background',
      builderAddonsLabel: '3. Additional options',
      builderNotesLabel: '4. Optional details',
      optHeadshot: 'Headshot',
      optHalfbody: 'HalfBody',
      optFullbody: 'Fullbody',
      optBgNone: 'Without background',
      optBgSimple: 'Simple background',
      optBgDetailed: 'Detailed background',
      optAddonChar: 'Second character',
      optAddonComm: 'Commercial use',
      optAddonPriv: 'Private commission (no posting)',
      optAddonExtreme: 'Gore / dismemberment / extreme content',
      builderCharLabel: 'Character name',
      builderCharPlaceholder: 'Optional - e.g. Luna',
      builderIdeaLabel: 'Brief idea / pose',
      builderIdeaPlaceholder: 'Optional - pose, mood, lighting, or details',
      builderTotalLabel: 'Estimated total',
      builderOrderBtn: 'Order in Telegram',
      breakdownBase: 'Base',
      breakdownBg: 'Background',
      tgGreeting: 'Hi MemASS! I would like to order a commission:',
      tgFormat: 'Format',
      tgBg: 'Background',
      tgAddons: 'Additional options',
      tgAddonsNone: 'None',
      tgCharName: 'Character name',
      tgIdea: 'Idea / pose',
      tgTotal: 'Estimated total',
      orderTgLink: 'DM me on Telegram @meow_arttt_meow to order',
      btnHome: 'HOME',
      termsTitle: 'Commission info',
      termsSubtitle: 'Send a message with the necessary info:',
      checkType: '- Commission type: headshot / halfbody / fullbody',
      checkName: '- Character name:',
      checkVibe: '- Character personality / vibe:',
      checkRefs: '- References:',
      checkExtras:
        '- Extras: Pose, background, details, or any wild idea - whatever you think is important to tell me!',
      tosHeading: 'TERMS AND CONDITIONS',
      drawScopeTerms:
        '<strong>I DRAW:</strong> Anything! Any ideas, OCs, furry, humanoids, creatures, complex scenes - literally whatever you want.',
      tos1: 'I take a 100% prepayment and draw a sketch according to all your wishes.',
      tos2: 'Payment is accepted in any currency (USD, RUB, UAH, KZT, EUR, etc.).',
      tos3: 'I do not do refunds after the work is complete.',
      tos4:
        'Erasing my signature or claiming authorship is FORBIDDEN. Please credit me (<strong>MemASS</strong>) when using or posting the artwork.',
      tos5:
        'I have the right to post finished works on my social networks and portfolio. Prohibition of publication (private commission) is negotiated separately and has an additional fee of +25%.',
      tos6:
        'I will be sending you the stages of the work (WIPs). Timely corrections at the sketch stage are free; major edits later may require an extra fee.',
      tos7:
        'If you do not have a visual design or clear reference of the character, I can design one for you for an additional fee.',
      tos8: 'My maximum deadline is <strong>2 weeks</strong> (usually completed much faster!).',
      tos9:
        'Commissions featuring gore, dismemberment, or other extreme sensitive content include a +100% surcharge.',
      dmLabel: 'DM me on Telegram:',
      scamWarning:
        'Only this contact is official! If someone writes to you from another account with my name on it, remember - they are <span class="scam-red">SCAMMERS!</span>',
      closePreview: 'Close preview'
    },

    ru: {
      role: 'ЦИФРОВОЙ ХУДОЖНИК',
      statusOpen: 'коммишки открыты',
      statusSlots: 'есть свободные слоты',
      btnPrice: 'Прайс и примеры',
      btnTerms: 'Условия заказа',
      collageLabel1: 'Портрет',
      collageLabel2: 'Персонаж',
      collageLabel3: 'Иллюстрация',
      footerCredit: 'MemASS - Коммишки',
      priceTitle: 'ПРАЙС',
      priceSubtitle: 'Иллюстрация',
      tierHead: 'Хедшот (по плечи) - 625 ₽',
      tierHalf: 'Халфбоди (по пояс) - 1 250 ₽',
      tierFull: 'Фуллбоди (в полный рост) - 1 875 ₽',
      currencyNote: '(Оплата принимается в любой валюте)',
      addonBg: 'Фон +315 - 940 ₽',
      addonChar: 'Второй персонаж +50% от стоимости',
      addonComm: 'Коммерческое использование +35% от стоимости',
      addonPriv: 'Приватный заказ (без публикации) +25% от стоимости',
      addonExtreme: 'Гуро / расчлененка / экстремальный контент +100% от стоимости',
      complexityNote: 'цена может увеличиться в зависимости от сложности',
      drawScopePrice:
        '<strong>Я РИСУЮ:</strong> Вообще все! Любые идеи, ОС, фурри, гуманоидов, существ и нестандартные задумки',
      builderTitle: 'Конструктор заказа',
      builderSubtitle: 'Соберите параметры коммишки и отправьте готовый расчет сразу в Telegram',
      builderFormatLabel: '1. Формат',
      builderBgLabel: '2. Фон',
      builderAddonsLabel: '3. Дополнительные опции',
      builderNotesLabel: '4. Детали (необязательно)',
      optHeadshot: 'Хедшот',
      optHalfbody: 'Халфбоди',
      optFullbody: 'Фуллбоди',
      optBgNone: 'Без фона',
      optBgSimple: 'Простой фон',
      optBgDetailed: 'Детализированный фон',
      optAddonChar: 'Второй персонаж',
      optAddonComm: 'Коммерческое использование',
      optAddonPriv: 'Приватный заказ (без публикации)',
      optAddonExtreme: 'Гуро / расчлененка / экстремальный контент',
      builderCharLabel: 'Имя персонажа',
      builderCharPlaceholder: 'Необязательно - например, Луна',
      builderIdeaLabel: 'Краткое описание идеи / позы',
      builderIdeaPlaceholder: 'Необязательно - поза, настроение, освещение или детали',
      builderTotalLabel: 'Итоговая стоимость',
      builderOrderBtn: 'Заказать в Telegram',
      breakdownBase: 'База',
      breakdownBg: 'Фон',
      tgGreeting: 'Привет, MemASS! Хочу заказать коммишку:',
      tgFormat: 'Формат',
      tgBg: 'Фон',
      tgAddons: 'Дополнительные опции',
      tgAddonsNone: 'Нет',
      tgCharName: 'Имя персонажа',
      tgIdea: 'Идея / поза',
      tgTotal: 'Примерный итог',
      orderTgLink: 'Написать в Telegram @meow_arttt_meow для заказа',
      btnHome: 'НА ГЛАВНУЮ',
      termsTitle: 'Инфо для заказа',
      termsSubtitle: 'Отправьте сообщение с нужной информацией:',
      checkType: '- Тип заказа: хедшот / халфбоди / фуллбоди',
      checkName: '- Имя персонажа:',
      checkVibe: '- Характер / вайб персонажа:',
      checkRefs: '- Референсы:',
      checkExtras:
        '- Дополнительно: поза, фон, детали или любая безумная идея - все, что считаете важным!',
      tosHeading: 'ПРАВИЛА И УСЛОВИЯ',
      drawScopeTerms:
        '<strong>Я РИСУЮ:</strong> Вообще все! Любые идеи, ОС, фурри, гуманоидов, существ, сложные сцены - буквально что угодно.',
      tos1: 'Работаю по 100% предоплате и рисую скетч с учетом всех ваших пожеланий.',
      tos2: 'Оплата принимается в любой валюте (RUB, USD, UAH, KZT, EUR и др.).',
      tos3: 'Возврат средств после завершения работы не производится.',
      tos4:
        'Стирать мою подпись или присваивать авторство ЗАПРЕЩЕНО. Пожалуйста, указывайте меня (<strong>MemASS</strong>) при публикации арта.',
      tos5:
        'Я оставляю за собой право публиковать готовые работы в своих соцсетях и портфолио. Запрет на публикацию (приватный заказ) обсуждается отдельно и стоит +25%.',
      tos6:
        'Я отправляю этапы работы (WIP). Своевременные правки на этапе скетча бесплатны; крупные изменения на поздних этапах могут требовать доплаты.',
      tos7:
        'Если у персонажа нет готового дизайна или референса, я могу разработать дизайн с нуля за дополнительную плату.',
      tos8: 'Максимальный дедлайн - <strong>2 недели</strong> (обычно выполняю намного быстрее!).',
      tos9:
        'Заказы с гуро, расчлененкой и другим экстремальным контентом включают доплату +100%.',
      dmLabel: 'Написать в Telegram:',
      scamWarning:
        'Только этот контакт является официальным! Если вам пишут с другого аккаунта под моим именем, помните - это <span class="scam-red">МОШЕННИКИ!</span>',
      closePreview: 'Закрыть просмотр'
    },

    ua: {
      role: 'ЦИФРОВИЙ ХУДОЖНИК',
      statusOpen: 'комішени відкриті',
      statusSlots: 'є вільні слоти',
      btnPrice: 'Прайс і приклади',
      btnTerms: 'Умови замовлення',
      collageLabel1: 'Портрет',
      collageLabel2: 'Персонаж',
      collageLabel3: 'Ілюстрація',
      footerCredit: 'MemASS - Комішени',
      priceTitle: 'ПРАЙС',
      priceSubtitle: 'Ілюстрація',
      tierHead: 'Хедшот (до плечей) - 315 ₴',
      tierHalf: 'Халфбоді (до пояса) - 625 ₴',
      tierFull: 'Фуллбоді (на повний зріст) - 940 ₴',
      currencyNote: '(Оплата приймається в будь-якій валюті)',
      addonBg: 'Фон +160 - 470 ₴',
      addonChar: 'Другий персонаж +50% від вартості',
      addonComm: 'Комерційне використання +35% від вартості',
      addonPriv: 'Приватне замовлення (без публікації) +25% від вартості',
      addonExtreme: 'Гуро / розчленування / екстремальний контент +100% від вартості',
      complexityNote: 'ціна може зрости залежно від складності',
      drawScopePrice:
        '<strong>Я МАЛЮЮ:</strong> Усе що завгодно! Будь-які ідеї, ОС, фуррі, гуманоїдів, істот та нестандартні задуми',
      builderTitle: 'Конструктор замовлення',
      builderSubtitle: 'Оберіть параметри комішену та надішліть готовий розрахунок одразу в Telegram',
      builderFormatLabel: '1. Формат',
      builderBgLabel: '2. Фон',
      builderAddonsLabel: '3. Додаткові опції',
      builderNotesLabel: '4. Деталі (необов\'язково)',
      optHeadshot: 'Хедшот',
      optHalfbody: 'Халфбоді',
      optFullbody: 'Фуллбоді',
      optBgNone: 'Без фону',
      optBgSimple: 'Простий фон',
      optBgDetailed: 'Деталізований фон',
      optAddonChar: 'Другий персонаж',
      optAddonComm: 'Комерційне використання',
      optAddonPriv: 'Приватне замовлення (без публікації)',
      optAddonExtreme: 'Гуро / розчленування / екстремальний контент',
      builderCharLabel: 'Ім\'я персонажа',
      builderCharPlaceholder: 'Необов\'язково - наприклад, Луна',
      builderIdeaLabel: 'Короткий опис ідеї / пози',
      builderIdeaPlaceholder: 'Необов\'язково - поза, настрій, освітлення або деталі',
      builderTotalLabel: 'Орієнтовна сума',
      builderOrderBtn: 'Замовити в Telegram',
      breakdownBase: 'База',
      breakdownBg: 'Фон',
      tgGreeting: 'Привіт, MemASS! Хочу замовити комішен:',
      tgFormat: 'Формат',
      tgBg: 'Фон',
      tgAddons: 'Додаткові опції',
      tgAddonsNone: 'Немає',
      tgCharName: 'Ім\'я персонажа',
      tgIdea: 'Ідея / поза',
      tgTotal: 'Орієнтовна сума',
      orderTgLink: 'Написати в Telegram @meow_arttt_meow для замовлення',
      btnHome: 'НА ГОЛОВНУ',
      termsTitle: 'Інфо для замовлення',
      termsSubtitle: 'Надішліть повідомлення з потрібною інформацією:',
      checkType: '- Тип замовлення: хедшот / халфбоді / фуллбоді',
      checkName: '- Ім\'я персонажа:',
      checkVibe: '- Характер / вайб персонажа:',
      checkRefs: '- Референси:',
      checkExtras:
        '- Додатково: поза, фон, деталі або будь-яка смілива ідея - усе, що вважаєте важливим!',
      tosHeading: 'ПРАВИЛА ТА УМОВИ',
      drawScopeTerms:
        '<strong>Я МАЛЮЮ:</strong> Усе що завгодно! Будь-які ідеї, ОС, фуррі, гуманоїдів, істот, складні сцени - буквально що завгодно.',
      tos1: 'Працюю за 100% передоплатою та малюю скетч з урахуванням усіх ваших побажань.',
      tos2: 'Оплата приймається в будь-якій валюті (UAH, USD, RUB, KZT, EUR тощо).',
      tos3: 'Повернення коштів після завершення роботи не здійснюється.',
      tos4:
        'Стирати мій підпис або привласнювати авторство ЗАБОРОНЕНО. Будь ласка, вказуйте мене (<strong>MemASS</strong>) під час публікації арту.',
      tos5:
        'Я залишаю за собою право публікувати готові роботи у своїх соцмережах та портфоліо. Заборона публікації (приватне замовлення) обговорюється окремо і коштує +25%.',
      tos6:
        'Я надсилаю етапи роботи (WIP). Своєчасні правки на етапі скетчу безкоштовні; значні зміни на пізніх етапах можуть потребувати доплати.',
      tos7:
        'Якщо у персонажа немає готового дизайну або референсу, я можу розробити дизайн з нуля за додаткову оплату.',
      tos8: 'Максимальний дедлайн - <strong>2 тижні</strong> (зазвичай виконую набагато швидше!).',
      tos9:
        'Замовлення з гуро, розчленуванням та іншим екстремальним контентом включають доплату +100%.',
      dmLabel: 'Написати в Telegram:',
      scamWarning:
        'Лише цей контакт є офіційним! Якщо вам пишуть з іншого акаунту під моїм ім\'ям, пам\'ятайте - це <span class="scam-red">ШАХРАЇ!</span>',
      closePreview: 'Закрити перегляд'
    },

    kz: {
      role: 'ЦИФРЛЫҚ СУРЕТШІ',
      statusOpen: 'тапсырыстар ашық',
      statusSlots: 'бос орындар бар',
      btnPrice: 'Бағалар мен мысалдар',
      btnTerms: 'Тапсырыс шарттары',
      collageLabel1: 'Портрет',
      collageLabel2: 'Кейіпкер',
      collageLabel3: 'Иллюстрация',
      footerCredit: 'MemASS - Тапсырыстар',
      priceTitle: 'БАҒАЛАР',
      priceSubtitle: 'Иллюстрация',
      tierHead: 'Хедшот (иыққа дейін) - 3 750 ₸',
      tierHalf: 'Халфбоди (белге дейін) - 7 500 ₸',
      tierFull: 'Фуллбоди (толық бойымен) - 11 250 ₸',
      currencyNote: '(Төлем кез келген валютада қабылданады)',
      addonBg: 'Фон +1 900 - 5 650 ₸',
      addonChar: 'Екінші кейіпкер +50%',
      addonComm: 'Коммерциялық пайдалану +35%',
      addonPriv: 'Жеке тапсырыс (жариялаусыз) +25%',
      addonExtreme: 'Гуро / бөлшектеу / экстремалды контент +100%',
      complexityNote: 'баға жұмыстың күрделілігіне байланысты өсуі мүмкін',
      drawScopePrice:
        '<strong>МЕН САЛАМЫН:</strong> Бәрін! Кез келген идеялар, ОС, фурри, гуманоидтар, тіршілік иелері және ерекше ойлар',
      builderTitle: 'Тапсырыс конструкторы',
      builderSubtitle: 'Тапсырыс параметрлерін таңдап, дайын есепті бірден Telegram-ға жіберіңіз',
      builderFormatLabel: '1. Формат',
      builderBgLabel: '2. Фон',
      builderAddonsLabel: '3. Қосымша опциялар',
      builderNotesLabel: '4. Қосымша мәліметтер (міндетті емес)',
      optHeadshot: 'Хедшот',
      optHalfbody: 'Халфбоди',
      optFullbody: 'Фуллбоди',
      optBgNone: 'Фонсыз',
      optBgSimple: 'Қарапайым фон',
      optBgDetailed: 'Күрделі фон',
      optAddonChar: 'Екінші кейіпкер',
      optAddonComm: 'Коммерциялық пайдалану',
      optAddonPriv: 'Жеке тапсырыс (жариялаусыз)',
      optAddonExtreme: 'Гуро / бөлшектеу / экстремалды контент',
      builderCharLabel: 'Кейіпкердің аты',
      builderCharPlaceholder: 'Міндетті емес - мысалы, Луна',
      builderIdeaLabel: 'Идея / поза сипаттамасы',
      builderIdeaPlaceholder: 'Міндетті емес - поза, көңіл-күй, жарық немесе бөлшектер',
      builderTotalLabel: 'Шамамен сомасы',
      builderOrderBtn: 'Telegram арқылы тапсырыс беру',
      breakdownBase: 'Негізгі',
      breakdownBg: 'Фон',
      tgGreeting: 'Сәлем, MemASS! Комиссияға тапсырыс бергім келеді:',
      tgFormat: 'Формат',
      tgBg: 'Фон',
      tgAddons: 'Қосымша опциялар',
      tgAddonsNone: 'Жоқ',
      tgCharName: 'Кейіпкердің аты',
      tgIdea: 'Идея / поза',
      tgTotal: 'Шамамен сомасы',
      orderTgLink: 'Тапсырыс беру үшін Telegram @meow_arttt_meow жазыңыз',
      btnHome: 'БАСТЫ БЕТКЕ',
      termsTitle: 'Тапсырыс ақпараты',
      termsSubtitle: 'Қажетті мәліметтермен хабарлама жіберіңіз:',
      checkType: '- Тапсырыс түрі: хедшот / халфбоди / фуллбоди',
      checkName: '- Кейіпкердің аты:',
      checkVibe: '- Кейіпкердің мінезі / атмосферасы:',
      checkRefs: '- Референстер:',
      checkExtras:
        '- Қосымша: поза, фон, бөлшектер немесе кез келген ерекше идея - маңызды деп санайтын барлық ақпарат!',
      tosHeading: 'ЕРЕЖЕЛЕР МЕН ШАРТТАР',
      drawScopeTerms:
        '<strong>МЕН САЛАМЫН:</strong> Бәрін! Кез келген идеялар, ОС, фурри, гуманоидтар, тіршілік иелері, күрделі сахналар - қалағаныңыздың бәрі.',
      tos1: '100% алдын ала төлеммен жұмыс істеймін және барлық тілегіңізді ескеріп скетч саламын.',
      tos2: 'Төлем кез келген валютада қабылданады (KZT, USD, RUB, UAH, EUR және т.б.).',
      tos3: 'Жұмыс аяқталғаннан кейін ақша қайтарылмайды.',
      tos4:
        'Қолтаңбамды өшіруге немесе авторлықты иемденуге ТЫЙЫМ САЛЫНАДЫ. Артты жариялағанда мені (<strong>MemASS</strong>) көрсетіңіз.',
      tos5:
        'Дайын жұмыстарды өз әлеуметтік желілерім мен портфолиомда жариялауға құқығым бар. Жариялауға тыйым салу (жеке тапсырыс) бөлек келісіледі және +25% қосымша төлемді құрайды.',
      tos6:
        'Жұмыс кезеңдерін (WIP) жіберіп отырамын. Скетч кезеңіндегі уақтылы түзетулер тегін; кейінгі кезеңдегі ірі өзгерістер қосымша ақы талап етуі мүмкін.',
      tos7:
        'Егер кейіпкердің дайын дизайны немесе анық референсі болмаса, оны қосымша ақыға нөлден жасап бере аламын.',
      tos8: 'Ең ұзақ мерзім - <strong>2 апта</strong> (әдетте әлдеқайда тез орындаймын!).',
      tos9:
        'Гуро, бөлшектеу және басқа да экстремалды контенті бар тапсырыстарға +100% үстемеақы қосылады.',
      dmLabel: 'Telegram-ға жазу:',
      scamWarning:
        'Тек осы байланыс ресми! Егер сізге менің атымнан басқа аккаунттан жазса, есте сақтаңыз - олар <span class="scam-red">АЛАЯҚТАР!</span>',
      closePreview: 'Жабу'
    }
  };

  let currentLang = 'en';

  // ==================== FORMAT CURRENCY HELPER ====================
  function formatMoney(amount, lang, showPlus = false) {
    const cfg = PRICING[lang] || PRICING.en;
    const rounded = Math.round(amount);
    const formattedNumber = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const sign = showPlus && rounded > 0 ? '+' : '';
    return cfg.prefix
      ? `${sign}${cfg.symbol}${formattedNumber}`
      : `${sign}${formattedNumber} ${cfg.symbol}`;
  }

  // ==================== LANGUAGE DETECTION & SWITCHER ====================
  const langButtons = document.querySelectorAll('.lang-btn');
  const lightboxCloseBtn = document.querySelector('.lightbox-close');

  function detectInitialLanguage() {
    try {
      const stored = localStorage.getItem('memass_lang');
      if (stored && TRANSLATIONS[stored]) {
        return stored;
      }
    } catch (_) {}

    const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];

    for (const raw of browserLangs) {
      const code = String(raw).toLowerCase().slice(0, 2);
      if (code === 'ru') return 'ru';
      if (code === 'uk' || code === 'ua') return 'ua';
      if (code === 'kk' || code === 'kz') return 'kz';
      if (code === 'en') return 'en';
    }
    return 'en';
  }

  function applyLanguage(lang, persist = true) {
    const safeLang = TRANSLATIONS[lang] ? lang : 'en';
    currentLang = safeLang;
    const dict = TRANSLATIONS[safeLang];

    document.documentElement.lang = HTML_LANG_MAP[safeLang] || 'en';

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

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    if (lightboxCloseBtn && dict.closePreview) {
      lightboxCloseBtn.setAttribute('aria-label', dict.closePreview);
    }

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === safeLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if (persist) {
      try {
        localStorage.setItem('memass_lang', safeLang);
      } catch (_) {}
    }

    updateBuilderCurrencyLabels();
    updateOrderSummary();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'), true);
    });
  });

  // ==================== INTERACTIVE ORDER BUILDER ====================
  const formatRadios = document.querySelectorAll('input[name="order-format"]');
  const bgRadios = document.querySelectorAll('input[name="order-bg"]');
  const addonCheckboxes = document.querySelectorAll('input[name="order-addon"]');
  const charNameInput = document.getElementById('order-char-name');
  const ideaInput = document.getElementById('order-idea');
  const totalValueEl = document.getElementById('order-total-value');
  const breakdownEl = document.getElementById('order-breakdown');
  const tgOrderBtn = document.getElementById('order-tg-btn');

  function updateBuilderCurrencyLabels() {
    const prices = PRICING[currentLang] || PRICING.en;
    const formatPriceMap = {
      headshot: prices.headshot,
      halfbody: prices.halfbody,
      fullbody: prices.fullbody
    };
    const bgPriceMap = {
      none: prices.bgNone,
      simple: prices.bgSimple,
      detailed: prices.bgDetailed
    };

    document.querySelectorAll('[data-format-price]').forEach((el) => {
      const key = el.getAttribute('data-format-price');
      if (formatPriceMap[key] !== undefined) {
        el.textContent = formatMoney(formatPriceMap[key], currentLang, false);
      }
    });

    document.querySelectorAll('[data-bg-price]').forEach((el) => {
      const key = el.getAttribute('data-bg-price');
      if (bgPriceMap[key] !== undefined) {
        el.textContent = formatMoney(bgPriceMap[key], currentLang, key !== 'none');
      }
    });
  }

  function getSelectedRadioValue(nodeList, fallback) {
    for (const input of nodeList) {
      if (input.checked) return input.value;
    }
    return fallback;
  }

  function updateOrderSummary() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const prices = PRICING[currentLang] || PRICING.en;

    const formatKey = getSelectedRadioValue(formatRadios, 'headshot');
    const bgKey = getSelectedRadioValue(bgRadios, 'none');

    const basePrice = prices[formatKey] ?? prices.headshot;
    const bgPriceMap = {
      none: prices.bgNone,
      simple: prices.bgSimple,
      detailed: prices.bgDetailed
    };
    const bgPrice = bgPriceMap[bgKey] ?? 0;

    const selectedAddons = [];
    let percentSum = 0;

    const addonLabelKeyMap = {
      secondChar: { labelKey: 'optAddonChar', pct: '+50%' },
      commercial: { labelKey: 'optAddonComm', pct: '+35%' },
      privateComm: { labelKey: 'optAddonPriv', pct: '+25%' },
      extreme: { labelKey: 'optAddonExtreme', pct: '+100%' }
    };

    addonCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        const key = checkbox.value;
        percentSum += ADDON_RATES[key] || 0;
        const meta = addonLabelKeyMap[key];
        if (meta) {
          selectedAddons.push(`${dict[meta.labelKey]} (${meta.pct})`);
        }
      }
    });

    // Formula: Base * (1 + sum of selected percentages) + Background
    const total = Math.round(basePrice * (1 + percentSum) + bgPrice);
    const formattedTotal = formatMoney(total, currentLang, false);

    if (totalValueEl) {
      totalValueEl.textContent = formattedTotal;
    }

    if (breakdownEl) {
      const pctWhole = Math.round(percentSum * 100);
      const parts = [`${dict.breakdownBase} ${formatMoney(basePrice, currentLang, false)}`];
      if (pctWhole > 0) {
        parts.push(`+${pctWhole}%`);
      }
      if (bgPrice > 0) {
        parts.push(`${dict.breakdownBg} ${formatMoney(bgPrice, currentLang, true)}`);
      }
      breakdownEl.textContent = parts.join(' - ');
    }

    // Build structured Telegram message in active language (no emojis, no em-dashes)
    const formatLabelMap = {
      headshot: dict.optHeadshot,
      halfbody: dict.optHalfbody,
      fullbody: dict.optFullbody
    };
    const bgLabelMap = {
      none: dict.optBgNone,
      simple: dict.optBgSimple,
      detailed: dict.optBgDetailed
    };

    const lines = [
      dict.tgGreeting,
      `- ${dict.tgFormat}: ${formatLabelMap[formatKey]} (${formatMoney(basePrice, currentLang, false)})`,
      `- ${dict.tgBg}: ${bgLabelMap[bgKey]}${bgPrice > 0 ? ` (${formatMoney(bgPrice, currentLang, true)})` : ''}`,
      `- ${dict.tgAddons}: ${selectedAddons.length > 0 ? selectedAddons.join(', ') : dict.tgAddonsNone}`
    ];

    const charName = charNameInput ? charNameInput.value.trim() : '';
    if (charName) {
      lines.push(`- ${dict.tgCharName}: ${charName}`);
    }

    const ideaText = ideaInput ? ideaInput.value.trim() : '';
    if (ideaText) {
      lines.push(`- ${dict.tgIdea}: ${ideaText}`);
    }

    lines.push(`- ${dict.tgTotal}: ${formattedTotal}`);

    if (tgOrderBtn) {
      const encoded = encodeURIComponent(lines.join('\n'));
      tgOrderBtn.href = `https://t.me/meow_arttt_meow?text=${encoded}`;
    }
  }

  formatRadios.forEach((radio) => radio.addEventListener('change', updateOrderSummary));
  bgRadios.forEach((radio) => radio.addEventListener('change', updateOrderSummary));
  addonCheckboxes.forEach((cb) => cb.addEventListener('change', updateOrderSummary));
  if (charNameInput) charNameInput.addEventListener('input', updateOrderSummary);
  if (ideaInput) ideaInput.addEventListener('input', updateOrderSummary);

  // Initialize language (auto-detected if not stored)
  const initialLang = detectInitialLanguage();
  applyLanguage(initialLang, false);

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
    const width = isBanner ? 1080 : 500;
    const height = isBanner ? 560 : 560;
    const accent = isBanner
      ? `<circle cx="880" cy="140" r="180" fill="rgba(255,255,255,0.18)"/>
         <circle cx="200" cy="460" r="220" fill="rgba(255,255,255,0.14)"/>`
      : `<rect x="28" y="28" width="${width - 56}" height="${height - 56}" rx="18"
               fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-dasharray="8 8"/>
         <path d="M250 220L256 238L274 244L256 250L250 268L244 250L226 244L244 238L250 220Z"
               fill="rgba(255,255,255,0.75)"/>
         <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle"
               font-family="Montserrat, sans-serif" font-size="16" font-weight="600"
               fill="#875274" letter-spacing="2">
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
        ${accent}
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  document.querySelectorAll('img[data-placeholder]').forEach((img) => {
    const applyFallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      const label = img.getAttribute('data-placeholder') || 'art.jpg';
      img.src = createPlaceholderDataURI(label, label === 'banner.jpg');
    };

    img.addEventListener('error', applyFallback);

    // Handle already-failed images if they errored before script loaded
    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    }
  });

  // ==================== LIGHTBOX PREVIEW (HOME COLLAGE + PRICE GALLERY) ====================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  let lastFocusedEl = null;

  function openLightbox(src, altText, triggerEl) {
    if (!lightbox || !lightboxImg) return;
    lastFocusedEl = triggerEl || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = altText || 'Full size artwork';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    if (lightboxCloseBtn) {
      lightboxCloseBtn.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.gallery-img').forEach((img) => {
    img.addEventListener('click', () => {
      openLightbox(img.src, img.alt, img);
    });
  });

  document.querySelectorAll('[data-lightbox-card]').forEach((cardBtn) => {
    cardBtn.addEventListener('click', () => {
      const img = cardBtn.querySelector('img');
      if (img) {
        openLightbox(img.src, img.alt, cardBtn);
      }
    });
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
});