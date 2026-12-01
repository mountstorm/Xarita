// @ts-check
// Words for the static pages (tools/build-pages.mjs). They aren't shipped with
// the app, so they live here rather than in js/data/i18n.js.

const UPDATED = { en: "30 November 2026", uz: "2026-yil 30-noyabr", ru: "30 ноября 2026 г." };
const ISSUES = "https://github.com/mountstorm/Xarita/issues/new";

/** @type {Record<string, Record<string, string>>} */
export const PAGE = {
  en: {
    skip: "Skip to the content",
    openMap: "Open the map",
    lang: "Language",
    toursTitle: "Guided tours",
    toursIntro:
      "Short walks through time. Each stop moves the map, sets the year and pulls up old maps of that place and period. Read them here, or open one on the map.",
    stops: "{n} stops",
    startTour: "Start this tour on the map →",
    openStop: "Open this stop on the map",
    otherTours: "More tours",
    tourDesc: "{blurb} A guided tour on Xarita, with year-accurate borders and old maps for every stop.",
    teachersTitle: "Xarita for teachers",
    teachersDesc: "How to share a Xarita view with a class, and lesson ideas using historical borders, old maps and quizzes.",
    teachersShare: "Share a view in three steps",
    teachersSteps:
      '<ol><li>Open <a href="/maps">the map</a>, choose the year on the timeline and move to the place you\'re teaching.</li><li>Optionally open an old map from the panel and press <b>Overlay</b>, or press <b>C</b> to compare two years.</li><li>Copy the address bar (or press the share button). Anyone who opens the link sees the same year, place and overlay. Add <code>?lang=uz</code> or <code>?lang=ru</code> for Uzbek or Russian.</li></ol>',
    teachersTours: "Ready-made tours",
    aboutTitle: "About Xarita",
    aboutDesc:
      "Why two brothers from Tashkent built an open atlas of historical borders and old maps, who it's for, and where the data comes from.",
    privacyTitle: "Privacy",
    privacyDesc: "What Xarita stores, what it doesn't, and which services your browser talks to.",
    privacy: `<p>Short version: no accounts, no cookies, no ads, and nothing you save leaves your device.</p>
<h2>What stays on your device</h2>
<p>Your saved maps, your notes, your language and theme, and cached catalogue records are kept in your browser's local storage. The service worker keeps copies of the app and the border data you've viewed so Xarita works offline. We never receive any of it. Clearing your browser's site data deletes it.</p>
<h2>Visitor counts</h2>
<p>We use <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> to count page views and see which features are used. It sets no cookies and stores no IP addresses: a visitor is recognised for one day by a hash of the request, which is then discarded. We can't identify you from it.</p>
<h2>Services your browser contacts</h2>
<p>The map and the old maps come straight from their sources, so these services see your IP address like any website you visit:</p>
<ul><li><b>OpenFreeMap</b> (today's map; the typefaces are served by Xarita itself)</li><li><b>OpenHistoricalMap</b> borders, fetched through our own server and cached</li><li><b>Allmaps</b> and the libraries that hold the scans (David Rumsey, NYPL, the National Library of Scotland, BnF and others), and the <b>Library of Congress</b></li><li><b>Wikipedia</b> for region summaries, and <b>Nominatim</b> (OpenStreetMap) when you search or the panel looks up the place on screen</li></ul>
<h2>Hosting</h2>
<p>Xarita is hosted on Vercel, which keeps standard server logs for security and reliability.</p>
<h2>Questions</h2>
<p>Open an issue at <a href="${ISSUES}">github.com/mountstorm/Xarita</a>. Last updated ${UPDATED.en}.</p>`,
    termsTitle: "Terms of use",
    termsDesc:
      "Using Xarita and the maps in it: free for learning and teaching, with credit to the libraries and open-data projects behind it.",
    terms: `<p>Xarita is free to use for learning, teaching and research. There's nothing to sign up for.</p>
<h2>The code</h2>
<p>Xarita's source code is open under the <a href="https://github.com/mountstorm/Xarita/blob/main/LICENSE">MIT licence</a>.</p>
<h2>The maps and data</h2>
<p>Scanned maps belong to the libraries that hold them. Before you republish a scan, check its rights on the library's own page (the viewer links to it). Borders come from <a href="https://www.openhistoricalmap.org/copyright">OpenHistoricalMap</a> (CC0) and <a href="https://github.com/aourednik/historical-basemaps">historical-basemaps</a> (GPL-3.0); today's map is © OpenMapTiles © OpenStreetMap contributors. Region summaries are from Wikipedia (CC BY-SA).</p>
<h2>Accuracy</h2>
<p>Historical borders are approximate and partly crowd-mapped; many were disputed at the time. Xarita is a learning tool, provided as is, without warranty. Don't use it for legal or navigation purposes.</p>
<h2>Fair use of the libraries</h2>
<p>Xarita asks library catalogues for records on your behalf. Please don't scrape them through Xarita; use the libraries' own APIs instead.</p>
<h2>Changes and contact</h2>
<p>If these terms change, this page will say so. Questions: <a href="${ISSUES}">open an issue on GitHub</a>. Last updated ${UPDATED.en}.</p>`,
    notFoundTitle: "This page isn't on any map",
    notFoundBody: "The link may be old, or mistyped. Try one of these instead:",
    year: "{y}",
  },
  uz: {
    skip: "Asosiy matnga oʻtish",
    openMap: "Xaritani ochish",
    lang: "Til",
    toursTitle: "Yoʻlboshchili sayohatlar",
    toursIntro:
      "Vaqt boʻylab qisqa sayrlar. Har bir bekat xaritani suradi, yilni tanlaydi va oʻsha joy hamda davrning eski xaritalarini ochadi. Bu yerda oʻqing yoki xaritada oching.",
    stops: "{n} ta bekat",
    startTour: "Sayohatni xaritada boshlash →",
    openStop: "Bu bekatni xaritada ochish",
    otherTours: "Boshqa sayohatlar",
    tourDesc: "{blurb} Xarita’dagi yoʻlboshchili sayohat: har bir bekat uchun aniq yil chegaralari va eski xaritalar.",
    teachersTitle: "Xarita oʻqituvchilar uchun",
    teachersDesc:
      "Xarita koʻrinishini sinf bilan qanday ulashish va tarixiy chegaralar, eski xaritalar hamda viktorinalar bilan dars gʻoyalari.",
    teachersShare: "Koʻrinishni uch qadamda ulashing",
    teachersSteps:
      '<ol><li><a href="/maps?lang=uz">Xaritani</a> oching, vaqt chizigʻida yilni tanlang va dars mavzusidagi joyga oʻting.</li><li>Xohlasangiz, paneldan eski xaritani ochib <b>Ustiga qoʻyish</b> tugmasini bosing yoki ikki yilni solishtirish uchun <b>C</b> tugmasini bosing.</li><li>Manzil satridan nusxa oling (yoki ulashish tugmasini bosing). Havolani ochgan har kim xuddi shu yil, joy va xaritani koʻradi.</li></ol>',
    teachersTours: "Tayyor sayohatlar",
    aboutTitle: "Xarita haqida",
    aboutDesc:
      "Toshkentlik ikki aka-uka nega tarixiy chegaralar va eski xaritalarning ochiq atlasini yaratgani, u kim uchun va maʼlumotlar qayerdan olingani.",
    privacyTitle: "Maxfiylik",
    privacyDesc: "Xarita nimani saqlaydi, nimani saqlamaydi va brauzeringiz qaysi xizmatlarga murojaat qiladi.",
    privacy: `<p>Qisqasi: roʻyxatdan oʻtish yoʻq, cookie yoʻq, reklama yoʻq, saqlaganlaringiz qurilmangizdan chiqmaydi.</p>
<h2>Qurilmangizda nima saqlanadi</h2>
<p>Saqlangan xaritalar, eslatmalaringiz, til va mavzu hamda katalog yozuvlari brauzeringizning mahalliy xotirasida turadi. Xarita internetsiz ham ishlashi uchun service worker ilova va siz koʻrgan chegara maʼlumotlarining nusxasini saqlaydi. Bularning hech biri bizga yuborilmaydi. Brauzerda sayt maʼlumotlarini tozalasangiz, ular oʻchadi.</p>
<h2>Tashriflar hisobi</h2>
<p>Sahifa koʻrishlar sonini va qaysi imkoniyatlardan foydalanilishini bilish uchun <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> ishlatamiz. U cookie qoʻymaydi va IP manzillarni saqlamaydi: tashrif buyuruvchi bir kun davomida soʻrovdan olingan xesh orqali tanib olinadi, soʻng u oʻchiriladi. Bu orqali sizni aniqlab boʻlmaydi.</p>
<h2>Brauzeringiz murojaat qiladigan xizmatlar</h2>
<p>Xarita va eski xaritalar toʻgʻridan-toʻgʻri manbalaridan olinadi, shuning uchun bu xizmatlar har qanday sayt kabi IP manzilingizni koʻradi:</p>
<ul><li><b>OpenFreeMap</b> (bugungi xarita; shriftlar Xarita’ning oʻzidan yuklanadi)</li><li><b>OpenHistoricalMap</b> chegaralari, oʻz serverimiz orqali olinadi va keshlanadi</li><li><b>Allmaps</b> va skanlarni saqlovchi kutubxonalar (David Rumsey, NYPL, Shotlandiya milliy kutubxonasi, BnF va boshqalar) hamda <b>AQSh Kongress kutubxonasi</b></li><li>Hudud tavsiflari uchun <b>Vikipediya</b>, qidiruv va ekrandagi joyni aniqlash uchun <b>Nominatim</b> (OpenStreetMap)</li></ul>
<h2>Xosting</h2>
<p>Xarita Vercel’da joylashgan; u xavfsizlik va barqarorlik uchun odatiy server jurnallarini yuritadi.</p>
<h2>Savollar</h2>
<p><a href="${ISSUES}">github.com/mountstorm/Xarita</a> sahifasida murojaat qoldiring. Oxirgi yangilanish: ${UPDATED.uz}.</p>`,
    termsTitle: "Foydalanish shartlari",
    termsDesc:
      "Xarita va undagi xaritalardan foydalanish: oʻqish va oʻqitish uchun bepul, kutubxonalar va ochiq maʼlumot loyihalarini koʻrsatgan holda.",
    terms: `<p>Xarita’dan oʻqish, oʻqitish va tadqiqot uchun bepul foydalanish mumkin. Roʻyxatdan oʻtish shart emas.</p>
<h2>Kod</h2>
<p>Xarita’ning manba kodi <a href="https://github.com/mountstorm/Xarita/blob/main/LICENSE">MIT litsenziyasi</a> ostida ochiq.</p>
<h2>Xaritalar va maʼlumotlar</h2>
<p>Skanerlangan xaritalar ularni saqlayotgan kutubxonalarga tegishli. Skanni qayta nashr qilishdan oldin kutubxonaning oʻz sahifasida huquqlarni tekshiring (koʻruvchida havola bor). Chegaralar <a href="https://www.openhistoricalmap.org/copyright">OpenHistoricalMap</a> (CC0) va <a href="https://github.com/aourednik/historical-basemaps">historical-basemaps</a> (GPL-3.0) dan olingan; bugungi xarita © OpenMapTiles © OpenStreetMap hissa qoʻshuvchilari. Hudud tavsiflari Vikipediyadan (CC BY-SA).</p>
<h2>Aniqlik</h2>
<p>Tarixiy chegaralar taxminiy va qisman koʻngillilar tomonidan chizilgan; ularning koʻpi oʻz davrida bahsli boʻlgan. Xarita oʻquv vositasi boʻlib, “boricha” taqdim etiladi, hech qanday kafolatsiz. Uni huquqiy yoki navigatsiya maqsadlarida ishlatmang.</p>
<h2>Kutubxonalardan insof bilan foydalanish</h2>
<p>Xarita siz uchun kutubxona kataloglaridan yozuvlarni soʻraydi. Iltimos, ularni Xarita orqali ommaviy yuklab olmang; buning uchun kutubxonalarning oʻz API’laridan foydalaning.</p>
<h2>Oʻzgarishlar va aloqa</h2>
<p>Shartlar oʻzgarsa, bu sahifada aytiladi. Savollar uchun: <a href="${ISSUES}">GitHub’da murojaat qoldiring</a>. Oxirgi yangilanish: ${UPDATED.uz}.</p>`,
    notFoundTitle: "Bu sahifa hech qaysi xaritada yoʻq",
    notFoundBody: "Havola eskirgan yoki notoʻgʻri yozilgan boʻlishi mumkin. Bulardan birini sinab koʻring:",
    year: "{y}",
  },
  ru: {
    skip: "Перейти к содержанию",
    openMap: "Открыть карту",
    lang: "Язык",
    toursTitle: "Туры с гидом",
    toursIntro:
      "Короткие прогулки во времени. Каждая остановка сдвигает карту, выбирает год и открывает старые карты этого места и эпохи. Прочитайте их здесь или откройте на карте.",
    stops: "остановок: {n}",
    startTour: "Начать тур на карте →",
    openStop: "Открыть эту остановку на карте",
    otherTours: "Другие туры",
    tourDesc: "{blurb} Тур с гидом на Xarita: точные по годам границы и старые карты для каждой остановки.",
    teachersTitle: "Xarita для учителей",
    teachersDesc: "Как поделиться видом Xarita с классом, и идеи уроков с историческими границами, старыми картами и викторинами.",
    teachersShare: "Поделиться видом в три шага",
    teachersSteps:
      '<ol><li>Откройте <a href="/maps?lang=ru">карту</a>, выберите год на шкале времени и перейдите к месту, о котором урок.</li><li>При желании откройте старую карту в панели и нажмите <b>Наложить</b> или нажмите <b>C</b>, чтобы сравнить два года.</li><li>Скопируйте адресную строку (или нажмите кнопку «поделиться»). Любой, кто откроет ссылку, увидит тот же год, место и наложенную карту.</li></ol>',
    teachersTours: "Готовые туры",
    aboutTitle: "О проекте Xarita",
    aboutDesc: "Зачем два брата из Ташкента сделали открытый атлас исторических границ и старых карт, для кого он и откуда данные.",
    privacyTitle: "Конфиденциальность",
    privacyDesc: "Что Xarita хранит, чего не хранит и к каким сервисам обращается ваш браузер.",
    privacy: `<p>Коротко: без регистрации, без cookie, без рекламы, и всё, что вы сохраняете, остаётся на вашем устройстве.</p>
<h2>Что хранится на вашем устройстве</h2>
<p>Сохранённые карты, заметки, язык и тема, а также кэш каталожных записей хранятся в локальном хранилище браузера. Service worker хранит копии приложения и просмотренных данных о границах, чтобы Xarita работала без интернета. Мы ничего из этого не получаем. Очистка данных сайта в браузере всё удаляет.</p>
<h2>Подсчёт посещений</h2>
<p>Мы используем <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a>, чтобы считать просмотры страниц и понимать, какими функциями пользуются. Он не ставит cookie и не хранит IP-адреса: посетитель распознаётся в течение одного дня по хешу запроса, который затем удаляется. Установить вашу личность по этим данным нельзя.</p>
<h2>Сервисы, к которым обращается браузер</h2>
<p>Карта и старые карты загружаются прямо из источников, поэтому эти сервисы видят ваш IP-адрес, как любой сайт:</p>
<ul><li><b>OpenFreeMap</b> (современная карта; шрифты загружаются с самого Xarita)</li><li>Границы <b>OpenHistoricalMap</b>, через наш сервер и с кэшем</li><li><b>Allmaps</b> и библиотеки, хранящие сканы (David Rumsey, NYPL, Национальная библиотека Шотландии, BnF и другие), а также <b>Библиотека Конгресса США</b></li><li><b>Википедия</b> для описаний регионов и <b>Nominatim</b> (OpenStreetMap) для поиска и определения места на экране</li></ul>
<h2>Хостинг</h2>
<p>Xarita размещена на Vercel, который ведёт обычные серверные журналы для безопасности и надёжности.</p>
<h2>Вопросы</h2>
<p>Создайте обращение на <a href="${ISSUES}">github.com/mountstorm/Xarita</a>. Обновлено ${UPDATED.ru}.</p>`,
    termsTitle: "Условия использования",
    termsDesc: "Как пользоваться Xarita и картами в ней: бесплатно для учёбы и преподавания, с указанием библиотек и открытых проектов.",
    terms: `<p>Xarita бесплатна для учёбы, преподавания и исследований. Регистрация не нужна.</p>
<h2>Код</h2>
<p>Исходный код Xarita открыт по <a href="https://github.com/mountstorm/Xarita/blob/main/LICENSE">лицензии MIT</a>.</p>
<h2>Карты и данные</h2>
<p>Сканы карт принадлежат библиотекам, которые их хранят. Прежде чем публиковать скан, проверьте права на странице библиотеки (ссылка есть в просмотрщике). Границы взяты из <a href="https://www.openhistoricalmap.org/copyright">OpenHistoricalMap</a> (CC0) и <a href="https://github.com/aourednik/historical-basemaps">historical-basemaps</a> (GPL-3.0); современная карта © OpenMapTiles © участники OpenStreetMap. Описания регионов — из Википедии (CC BY-SA).</p>
<h2>Точность</h2>
<p>Исторические границы приблизительны и частично нанесены добровольцами; многие из них в своё время были спорными. Xarita — учебный инструмент, предоставляется «как есть», без каких-либо гарантий. Не используйте её в юридических целях или для навигации.</p>
<h2>Бережно к библиотекам</h2>
<p>Xarita запрашивает записи в библиотечных каталогах от вашего имени. Пожалуйста, не выкачивайте их массово через Xarita; для этого есть API самих библиотек.</p>
<h2>Изменения и связь</h2>
<p>Если условия изменятся, об этом будет сказано здесь. Вопросы: <a href="${ISSUES}">создайте обращение на GitHub</a>. Обновлено ${UPDATED.ru}.</p>`,
    notFoundTitle: "Этой страницы нет ни на одной карте",
    notFoundBody: "Ссылка могла устареть или содержать опечатку. Попробуйте одно из этого:",
    year: "{y}",
  },
};
