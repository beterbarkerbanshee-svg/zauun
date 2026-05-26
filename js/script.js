const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const languageToggle = document.getElementById('languageToggle');
const languageMenu = document.getElementById('languageMenu');
const languageMenuOptions = document.querySelectorAll('.lang-option');
const i18nElements = document.querySelectorAll('[data-i18n-key]');
const i18nPlaceholderElements = document.querySelectorAll('[data-i18n-placeholder]');
const navLinks = document.querySelectorAll('.site-nav a');

const translations = {
  en: {
    brand: 'Zaun Tech',
    navHome: 'Home',
    navServices: 'Services',
    navDashboard: 'My project',
    navContact: 'Contact',
    heroBadge: 'Zaun Tech',
    heroHeading: 'Build modern apps and websites with precision.',
    heroText: 'Flutter mobile apps and polished web experiences using HTML, CSS, and TypeScript — designed to launch fast and scale cleanly.',
    heroServicesBtn: 'Our services',
    heroContactBtn: 'Start a project',
    heroFeatured: 'Featured',
    heroFeaturedProject: 'gov_guide',
    heroFeaturedText: 'A mobile app designed to help citizens discover government services, access information, and complete tasks quickly.',
    servicesLabel: 'Services',
    servicesHeading: 'Focused mobile and web development.',
    service1Title: 'Flutter App Development',
    service1Text: 'Build polished mobile apps with responsive UI, fast performance, and a strong usability focus.',
    service2Title: 'Web Development',
    service2Text: 'Create modern websites with HTML, CSS, and TypeScript that are clean, fast, and easy to maintain.',
    service3Title: 'Payment Integration',
    service3Text: 'Add trusted local payment methods like Sham Cash alongside web and mobile delivery.',
    workLabel: 'Work',
    workHeading: 'Current focus',
    workProjectTitle: 'gov_guide',
    workProjectText: 'A citizen-focused government guide app that helps people find services, read instructions, and complete tasks with confidence.',
    aboutLabel: 'About',
    aboutHeading: 'Zaun Tech builds focused digital products.',
    aboutText: 'I keep the scope simple and professional: mobile app development in Flutter, and web development using core front-end tools. This helps deliver polished results without distraction.',
    stat1Text: 'Mobile-first development',
    stat2Text: 'Web craftsmanship',
    stat3Title: 'Payment Ready',
    stat3Text: 'Sham Cash and local payment support',
    paymentLabel: 'Payment',
    paymentHeading: 'Easy local payment methods.',
    payment1Title: 'Sham Cash',
    payment1Text: 'Support for Sham Cash to make payments easy for local customers.',
    payment2Title: 'Card & Bank',
    payment2Text: 'Add credit card, bank transfer, or mobile wallet options as needed.',
    payment3Title: 'Trusted checkout',
    payment3Text: 'A smooth checkout flow to keep customers confident and converting.',
    contactLabel: 'Contact',
    contactHeading: 'Ready to start your app or website?',
    contactText: 'Send a short brief and I will create a polished solution with fast delivery and clean execution.',
    contactBtn: 'Email Zaun Tech',
    footerText: '© 2026 Zaun Tech. Modern mobile and web development.',
    accountLabel: 'Account',
    dashboardHeading: 'My project',
    dashboardText: 'View requested work, check project status, and ask for support.',
    purchaseLabel: 'Request',
    purchaseSubtitle: 'Submit a request and I will contact you to discuss your project and support.',
    serviceLabel: 'Service',
    priceLabel: 'Price',
    orderIdLabel: 'Order ID',
    statusLabel: 'Status',
    buyerLabel: 'Buyer',
    supportLabel: 'Support',
    nameLabel: 'Name',
    emailLabel: 'Email',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@example.com',
    themeLight: 'Light',
    themeDark: 'Dark',
    buyNow: 'Request now',
    backButton: 'Back',
    orderDetailsLabel: 'Order details',
    orderDetailsSubtitle: 'Review your purchase and support options.',
    orderBack: 'Back to purchases',
    emailSupport: 'Email support',
    telegramSupport: 'Telegram Support',
    noPurchases: 'No purchases yet. Browse services to buy.',
    browseServices: 'Browse services',
    requestService: 'Request service',
  },
  ar: {
    brand: 'Zaun Tech',
     requestService: 'اطلب الخدمة',
    navHome: 'الصفحة الرئيسية',
    navServices: 'الخدمات',
    navDashboard: 'مشروعي',
    navContact: 'اتصل',
    heroBadge: 'Zaun Tech',
    heroHeading: 'نبني تطبيقات ومواقع حديثة بدقة.',
    heroText: 'تطوير تطبيقات Flutter وتجارب ويب مصقولة باستخدام HTML و CSS و TypeScript — مصممة للإطلاق بسرعة والنمو بسهولة.',
    heroServicesBtn: 'خدماتنا',
    heroContactBtn: 'ابدأ مشروعك',
    heroFeatured: 'مميز',
    heroFeaturedProject: 'gov_guide',
    heroFeaturedText: 'تطبيق مخصص لمساعدة المواطنين في اكتشاف الخدمات الحكومية والوصول إلى المعلومات بسرعة.',
    servicesLabel: 'الخدمات',
    servicesHeading: 'تطوير موجه للهواتف وتطبيقات الويب.',
    service1Title: 'تطوير تطبيقات Flutter',
    service1Text: 'بناء تطبيقات موبايل مصقولة بواجهة متجاوبة وأداء سريع وتركيز قوي على سهولة الاستخدام.',
    service2Title: 'تطوير الويب',
    service2Text: 'إنشاء مواقع حديثة باستخدام HTML و CSS و TypeScript تكون نظيفة وسريعة وسهلة الصيانة.',
    service3Title: 'تكامل الدفع',
    service3Text: 'إضافة طرق دفع محلية موثوقة مثل شام كاش إلى جانب تسليم الويب والموبايل.',
    workLabel: 'العمل',
    workHeading: 'التركيز الحالي',
    workProjectTitle: 'gov_guide',
    workProjectText: 'تطبيق يركز على المواطنين يساعد الناس في العثور على الخدمات وقراءة التعليمات وإتمام المهام بثقة.',
    aboutLabel: 'حول',
    aboutHeading: 'Zaun Tech تبني منتجات رقمية موجهة.',
    aboutText: 'أبقي النطاق بسيطاً ومهنياً: تطوير تطبيقات الموبايل بـ Flutter، وتطوير الويب باستخدام أدوات الواجهة الأمامية الأساسية. هذا يساعد في تقديم نتائج مصقولة بدون تشتيت.',
    stat1Text: 'تطوير موجه للموبايل',
    stat2Text: 'إتقان الويب',
    stat3Title: 'جاهز للدفع',
    stat3Text: 'شام كاش ودعم طرق الدفع المحلية',
    paymentLabel: 'الدفع',
    paymentHeading: 'طرق دفع محلية سهلة.',
    payment1Title: 'شام كاش',
    payment1Text: 'دعم شام كاش لجعل الدفع سهلاً للعملاء المحليين.',
    payment2Title: 'بطاقة وبنك',
    payment2Text: 'إضافة خيارات بطاقة الائتمان أو التحويل المصرفي أو المحفظة الإلكترونية حسب الحاجة.',
    payment3Title: 'الدفع الآمن',
    payment3Text: 'تجربة دفع سلسة تبقي العملاء واثقين وتزيد التحويل.',
    contactLabel: 'اتصل',
    contactHeading: 'هل أنت مستعد لبدء تطبيقك أو موقعك؟',
    contactText: 'أرسل ملخصاً قصيراً وسأبني حلاً مصقولاً بسرعة وتنفيذ نظيف.',
    contactBtn: 'راسل Zaun Tech',
    footerText: '© 2026 Zaun Tech. تطوير موبايل وويب حديث.',
    accountLabel: 'الحساب',
    dashboardHeading: 'مشروعي',
    dashboardText: 'عرض طلبات المشروع، والتحقق من حالة المشروع، وطلب الدعم.',
    purchaseLabel: 'طلب',
    purchaseSubtitle: 'أرسل طلباً وسأقوم بالتواصل معك لمناقشة مشروعك والدعم.',
    serviceLabel: 'الخدمة',
    priceLabel: 'السعر',
    orderIdLabel: 'رقم الطلب',
    statusLabel: 'الحالة',
    buyerLabel: 'المشتري',
    supportLabel: 'الدعم',
    nameLabel: 'الاسم',
    emailLabel: 'البريد الإلكتروني',
    namePlaceholder: 'اسمك',
    emailPlaceholder: 'you@example.com',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    buyNow: 'اطلب الآن',
    backButton: 'رجوع',
    orderDetailsLabel: 'تفاصيل الطلب',
    orderDetailsSubtitle: 'راجع عملية الشراء وخيارات الدعم.',
    orderBack: 'العودة إلى مشروعي',
    emailSupport: 'دعم عبر البريد',
    telegramSupport: 'دعم تيليجرام',
    noPurchases: 'لا توجد طلبات بعد. تصفح الخدمات لطلب الدعم.',
    browseServices: 'تصفح الخدمات',
    requestService: 'طلب خدمة',
  },
};

function applyTheme(theme) {
  const isDark = theme === 'dark';
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  if (themeToggle) {
    themeToggle.checked = isDark;
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }
}

function updateLanguageMenuState(language) {
  if (languageToggle) {
    languageToggle.textContent = language === 'ar' ? 'AR' : 'EN';
    languageToggle.setAttribute('aria-expanded', 'false');
  }
  languageMenuOptions.forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === language);
  });
}

function applyLanguage(language) {
  const dir = language === 'ar' ? 'rtl' : 'ltr';
  root.setAttribute('lang', language);
  root.setAttribute('dir', dir);
  updateLanguageMenuState(language);
  i18nElements.forEach((element) => {
    const key = element.dataset.i18nKey;
    if (translations[language]?.[key]) {
      element.textContent = translations[language][key];
    }
  });
  i18nPlaceholderElements.forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language]?.[key]) {
      element.placeholder = translations[language][key];
    }
  });
}

function toggleLanguageMenu() {
  if (!languageMenu || !languageToggle) return;
  const isOpen = languageMenu.classList.toggle('open');
  languageToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeLanguageMenu() {
  if (!languageMenu || !languageToggle) return;
  languageMenu.classList.remove('open');
  languageToggle.setAttribute('aria-expanded', 'false');
}

function getPreferredTheme() {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme) return storedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getPreferredLanguage() {
  return localStorage.getItem('language') || 'en';
}

languageMenuOptions.forEach((button) => {
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    const selectedLanguage = button.dataset.lang;
    applyLanguage(selectedLanguage);
    localStorage.setItem('language', selectedLanguage);
    closeLanguageMenu();
  });
});

if (languageToggle) {
  languageToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleLanguageMenu();
  });
}

document.addEventListener('click', () => {
  closeLanguageMenu();
});

if (themeToggle) {
  themeToggle.addEventListener('change', () => {
    const nextTheme = themeToggle.checked ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  });
}

const services = [
  { id: 'flutter', titleKey: 'service1Title', descKey: 'service1Text', price: 1200 },
  { id: 'web', titleKey: 'service2Title', descKey: 'service2Text', price: 800 },
  { id: 'payment', titleKey: 'service3Title', descKey: 'service3Text', price: 300 },
];

function parseQueryParams() {
  return Object.fromEntries(new URLSearchParams(window.location.search).entries());
}

function getPurchases() {
  try {
    return JSON.parse(localStorage.getItem('purchases') || '[]');
  } catch (e) {
    return [];
  }
}

function savePurchases(list) {
  localStorage.setItem('purchases', JSON.stringify(list));
}

function getStatusClass(status) {
  return status === 'Processing' ? 'badge-processing' : status === 'Done' ? 'badge-done' : 'badge-other';
}

function renderPurchases() {
  const container = document.getElementById('purchasesList');
  if (!container) return;

  const purchases = getPurchases();
  container.innerHTML = '';

  if (!purchases.length) {
    const language = getPreferredLanguage();
    const noPurchasesText = translations[language]?.noPurchases || 'No purchases yet. Browse services to buy.';
    const browseServicesText = translations[language]?.browseServices || 'Browse services';
    container.innerHTML = `
      <div class="empty-state">
        <p>${noPurchasesText}</p>
        <a class="btn primary" href="services.html">${browseServicesText}</a>
      </div>
    `;
    return;
  }

  purchases.forEach((order) => {
    const card = document.createElement('article');
    card.className = 'project-card purchase-card';
    const statusClass = getStatusClass(order.status);
    card.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <h3 style="margin:0">${order.title}</h3>
        <span class="status-badge ${statusClass}">${order.status}</span>
      </div>
      <p style="margin:8px 0 0">Order: ${order.id}</p>
      <p style="margin:6px 0 0;color:var(--text-secondary)">Customer: ${order.buyerName || order.buyerEmail || '—'}</p>
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn" href="order-details.html?orderId=${order.id}">View details</a>
        <a class="btn" href="mailto:${order.buyerEmail || ''}?subject=Support%20for%20order%20${order.id}" target="_blank">Email support</a>
        <a class="btn" href="https://t.me/your_telegram" target="_blank">Telegram</a>
      </div>
    `;
    container.appendChild(card);
  });
}

function getServiceById(id) {
  return services.find((service) => service.id === id);
}

function populatePurchasePage() {
  const purchaseTitle = document.getElementById('purchaseTitle');
  const purchaseService = document.getElementById('purchaseService');
  const purchaseDesc = document.getElementById('purchaseDesc');
  const purchasePrice = document.getElementById('purchasePrice');
  const purchaseForm = document.getElementById('purchaseForm');
  const purchaseSubtitle = document.getElementById('purchaseSubtitle');

  if (!purchaseForm || !purchaseTitle || !purchaseService || !purchaseDesc || !purchasePrice) return;

  const params = parseQueryParams();
  const service = getServiceById(params.serviceId);
  const language = getPreferredLanguage();

  if (!service) {
    purchaseTitle.textContent = 'Service not found';
    purchaseService.textContent = 'Unknown service';
    purchaseDesc.textContent = 'Please go back to services and select an available package.';
    purchasePrice.textContent = '—';
    purchaseForm.querySelector('button[type="submit"]').disabled = true;
    return;
  }

  purchaseTitle.textContent = translations[language]?.[service.titleKey] || 'Buy service';
  purchaseService.textContent = translations[language]?.[service.titleKey] || service.id;
  purchaseDesc.textContent = translations[language]?.[service.descKey] || '';
  purchasePrice.textContent = `$${service.price}`;
  purchaseForm.dataset.serviceId = service.id;

  if (purchaseSubtitle && !purchaseSubtitle.dataset.i18nKey) {
    purchaseSubtitle.textContent = translations[language]?.purchaseSubtitle || 'Complete the form to start your project.';
  }
}

function populateOrderDetailsPage() {
  const params = parseQueryParams();
  const orderId = params.orderId;
  const order = getPurchases().find((item) => item.id === orderId);
  const detailTitle = document.getElementById('detailTitle');
  const detailService = document.getElementById('detailService');
  const detailStatus = document.getElementById('detailStatus');
  const detailOrderId = document.getElementById('detailOrderId');
  const detailMethod = document.getElementById('detailMethod');
  const detailBuyer = document.getElementById('detailBuyer');
  const detailEmail = document.getElementById('detailEmail');
  const detailSubtitle = document.getElementById('detailSubtitle');

  if (!detailTitle || !detailService || !detailStatus || !detailOrderId || !detailMethod || !detailBuyer || !detailEmail) return;

  const language = getPreferredLanguage();

  if (!order) {
    detailTitle.textContent = 'Order not found';
    if (detailSubtitle) {
      detailSubtitle.textContent = 'We could not find that order. Please check your order link or return to your purchases.';
    }
    detailService.textContent = '—';
    detailStatus.textContent = 'Unknown';
    detailOrderId.textContent = orderId || '—';
    detailMethod.textContent = '—';
    detailBuyer.textContent = '—';
    detailEmail.href = 'mailto:locas.hood.banshee@gmail.com?subject=Support%20request%20for%20unknown%20order';
    detailEmail.textContent = translations[language]?.emailSupport || 'Email support';
    return;
  }

  detailTitle.textContent = `Order ${order.id}`;
  if (detailSubtitle) {
    detailSubtitle.textContent = translations[language]?.orderDetailsSubtitle || 'Review your purchase and support options.';
  }
  detailService.textContent = order.title;
  detailStatus.textContent = order.status;
  detailOrderId.textContent = order.id;
  detailMethod.textContent = order.method || '—';
  detailBuyer.textContent = order.buyerName || order.buyerEmail || '—';
  detailEmail.href = `mailto:${order.buyerEmail || 'locas.hood.banshee@gmail.com'}?subject=Support%20for%20order%20${order.id}`;
  detailEmail.textContent = translations[language]?.emailSupport || 'Email support';
}

function setActiveNavLink() {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const targetFile = href.split('/').pop().split('?')[0];
    link.classList.toggle('active', targetFile === currentFile);
  });
}

function handlePurchaseSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const serviceId = form.dataset.serviceId;
  const service = getServiceById(serviceId);
  if (!service) return;

  const buyerName = document.getElementById('purchaseName').value.trim();
  const buyerEmail = document.getElementById('purchaseEmail').value.trim();
  const method = document.getElementById('purchaseMethod').value;

  if (!buyerName || !buyerEmail) {
    alert('Please enter name and email.');
    return;
  }

  const purchases = getPurchases();
  const order = {
    id: `ord_${Date.now()}`,
    serviceId: service.id,
    title: translations[getPreferredLanguage()]?.[service.titleKey] || service.id,
    buyerName,
    buyerEmail,
    method,
    status: 'Processing',
    createdAt: Date.now(),
  };
  purchases.unshift(order);
  savePurchases(purchases);
  window.location.href = 'dashboard.html';
}

function initializePage() {
  applyTheme(getPreferredTheme());
  applyLanguage(getPreferredLanguage());
  setActiveNavLink();
  renderPurchases();
  populatePurchasePage();
  populateOrderDetailsPage();

  const purchaseForm = document.getElementById('purchaseForm');
  if (purchaseForm) {
    purchaseForm.addEventListener('submit', handlePurchaseSubmit);
  }

  const purchaseBack = document.getElementById('purchaseBack');
  if (purchaseBack) {
    purchaseBack.addEventListener('click', () => {
      window.location.href = 'dashboard.html';
    });
  }

  const detailBack = document.getElementById('detailBack');
  if (detailBack) {
    detailBack.addEventListener('click', () => {
      window.location.href = 'dashboard.html';
    });
  }
}

document.addEventListener('DOMContentLoaded', initializePage);
