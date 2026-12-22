const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

const arabicCopy = {
  'Skip to content':'تخطَّ إلى المحتوى', 'Home':'الرئيسية', 'About':'من نحن', 'Services':'الخدمات', 'Selected work':'أعمال مختارة', 'Pricing':'الأسعار', 'FAQ':'الأسئلة الشائعة', 'Let’s talk':'لنتحدث',
  ' DIGITAL STUDIO · EGYPT':' استوديو رقمي · مصر', 'Build':'نبني', 'Beyond':'بلا', 'Limits':'حدود',
  'Start a project ':'ابدأ مشروعك ', 'Explore our work ':'استكشف أعمالنا ', 'Design with purpose.':'تصميم له هدف.', 'Built to move your business forward.':'حلول رقمية تدفع أعمالك إلى الأمام.', 'SCROLL TO EXPLORE ':'تصفح الموقع ', 'FIG. 01':'شكل 01', 'FORM / FUNCTION':'تصميم / وظيفة',
  'STRATEGY':'استراتيجية', 'DESIGN':'تصميم', 'DEVELOPMENT':'تطوير', 'GROWTH':'نمو',
  '01 / A LITTLE ABOUT US':'01 / نبذة عنا', 'Good work starts':'العمل الجيد يبدأ', 'with ':'بـ', 'good questions.':'أسئلة جيدة.',
  'VORTEX DEV is a digital studio helping businesses show up clearly online. We bring design and development together to make digital tools that feel considered, work smoothly and make everyday business a little easier.':'فورتكس ديف استوديو رقمي يساعد الشركات على بناء حضور واضح عبر الإنترنت. نجمع بين التصميم والتطوير لنقدم أدوات رقمية عملية وسلسة تسهّل أعمالك اليومية.',
  'Whether you’re opening your first online store or giving customers a simpler way to order, we’ll shape the right solution with you.':'سواء كنت تطلق متجرك الإلكتروني الأول أو تريد تسهيل الطلب على عملائك، سنعمل معك لاختيار الحل المناسب.',
  'Tell us what you have in mind ':'أخبرنا عن فكرتك ', 'IDEAS IN':'أفكارك', 'GOOD HANDS':'في أيدٍ أمينة', 'CAIRO · EST. 2024':'القاهرة · منذ 2024',
  '02 / WHAT WE DO':'02 / خدماتنا', 'Digital, made':'حلول رقمية', 'practical.':'عملية.',
  'A thoughtful online presence can do more than look good. It can help people find you, understand you and take the next step.':'الحضور الرقمي المصمم بعناية لا يقتصر على المظهر؛ بل يساعد العملاء على اكتشافك وفهم خدماتك واتخاذ الخطوة التالية.',
  'Business websites':'مواقع الأعمال', '& landing pages':'وصفحات الهبوط', 'E-commerce':'التجارة الإلكترونية', 'stores':'والمتاجر', 'QR restaurant':'المطاعم عبر QR', 'ordering':'والطلب الذكي',
  'A clear, polished home for your business online. Made to share what you do and guide visitors toward action.':'موقع أنيق وواضح يعرّف بنشاطك ويوجه الزوار لاتخاذ خطوة.',
  'A straightforward shopping experience that helps customers browse, choose and order with confidence.':'متجر إلكتروني سهل الاستخدام يساعد عملاءك على التصفح والاختيار والطلب بثقة.',
  'Let guests open your menu and place an order from their phone, with less friction at the table.':'امنح ضيوفك إمكانية فتح المنيو والطلب من الهاتف بسهولة عبر رمز QR.',
  'See Landing Page package ':'تفاصيل باقة صفحة الهبوط ', 'See Digital Shop package ':'تفاصيل باقة المتجر الرقمي ', 'See Smart Restaurant package ':'تفاصيل باقة المطعم الذكي ',
  '03 / CONCEPTS & DEMOS':'03 / نماذج تجريبية', 'Made to show':'أفكار تعرض', 'what’s possible.':'ما يمكننا تنفيذه.',
  'These are original concept projects created to explore ideas and demonstrate our approach. They are not client work.':'هذه نماذج أصلية لاستعراض الأفكار وطريقة عملنا، وليست مشاريع منفذة لعملاء.',
  'CONCEPT DEMO · LANDING PAGE':'نموذج تجريبي · صفحة هبوط', 'CONCEPT DEMO · E-COMMERCE':'نموذج تجريبي · متجر إلكتروني', 'CONCEPT DEMO · QR RESTAURANT':'نموذج تجريبي · مطعم QR', 'Open live demo ':'افتح النسخة التجريبية ', 'Hover to preview':'مرّر المؤشر للمعاينة',
  'Arabic-first café landing page demo':'نموذج صفحة مقهى عربي أولاً', 'Arabic-first ecommerce shop demo':'نموذج متجر إلكتروني عربي أولاً', 'Smart QR menu and table ordering demo':'نموذج منيو QR وطلب للطاولات',
  'Find your':'خد وقتك', 'slow moment.':'على رواق.', 'A little story':'حكاية صغيرة', 'in every cup.':'في كل فنجان.', 'EXPLORE THE MENU ↗':'شوف المنيو ↗', 'SHOP NEW ARRIVALS ↗':'تسوق الجديد ↗', 'ORDER FROM YOUR TABLE +':'اطلب من طاولتك +', 'أكل بيجمعنا':'Good food, shared',
  '04 / PRICING':'04 / الأسعار', 'A good fit for':'الباقة المناسبة', 'your next step.':'لخطوتك القادمة.',
  'We’ll talk through what you need and recommend a package that fits. Every project starts with a real conversation.':'نناقش احتياجاتك ونقترح الباقة الأنسب. كل مشروع يبدأ بحوار واضح.',
  '01 / FOR YOUR FIRST IMPRESSION':'01 / لحضورك الأول', 'Landing Page':'صفحة هبوط', 'One-time project · 3–5 days':'تنفيذ لمرة واحدة · 3–5 أيام', 'Premium, polished design':'تصميم احترافي أنيق', 'Responsive on mobile':'متوافق مع الهواتف', 'Direct WhatsApp buttons':'أزرار واتساب مباشرة', 'Fast loading performance':'سرعة تحميل عالية', 'Choose Landing Page ':'اختر صفحة الهبوط ',
  'ONLINE STORE':'متجر إلكتروني', '02 / FOR SELLING ONLINE':'02 / للبيع عبر الإنترنت', 'Digital Shop':'المتجر الرقمي', 'One-time project · 7–10 days':'تنفيذ لمرة واحدة · 7–10 أيام', 'Up to 50 product listings':'عرض حتى 50 منتجاً', 'Product management dashboard':'لوحة لإدارة المنتجات', 'Cash on delivery and e-wallets':'الدفع عند الاستلام والمحافظ الإلكترونية', 'No commission on sales':'بدون عمولة على المبيعات', 'Choose Digital Shop ':'اختر المتجر الرقمي ',
  '03 / FOR RESTAURANTS':'03 / للمطاعم', 'Smart Restaurant':'المطعم الذكي', 'setup':'إعداد', '+ EGP 500/month · 7–14 days':'+ 500 ج.م شهرياً · 7–14 يوماً', 'Monthly maintenance and hosting':'صيانة واستضافة شهرية', 'Digital menu for every table':'منيو رقمي لكل طاولة', 'Live kitchen and cashier screens':'شاشات مباشرة للمطبخ والكاشير', 'Instant sound order alerts':'تنبيهات صوتية فورية للطلبات', 'Choose Smart Restaurant ':'اختر نظام المطعم الذكي ',
  'EGP 2,500 ':'2,500 ج.م ', ' 4,000':' 4,000 ج.م', 'EGP 5,000 ':'5,000 ج.م ', ' 7,500':' 7,500 ج.م', 'EGP 8,000 ':'8,000 ج.م ',
  'Simple terms:':'شروط واضحة:', ' 50% deposit to begin, 50% on final delivery. Every project includes one month of free technical support.':' دفعة 50% عند الاتفاق و50% عند التسليم النهائي. يشمل كل مشروع شهراً من الدعم الفني المجاني.',
  '05 / FAQ':'05 / الأسئلة الشائعة', 'A few things':'إجابات عن', 'you might be wondering.':'أسئلتك المتوقعة.', 'Still have a question? Ask our chat assistant or message us directly.':'لديك سؤال آخر؟ اسأل المساعد أو تواصل معنا مباشرة.',
  'How do payments work?':'كيف يتم الدفع؟', 'We take 50% upfront when we agree to start and 50% when the finished project is delivered.':'يتم دفع 50% مقدماً عند الاتفاق و50% عند تسليم المشروع النهائي.',
  'How long will my project take?':'كم يستغرق تنفيذ المشروع؟', 'The Landing Page takes 3–5 days, Digital Shop 7–10 days, and Smart Restaurant 7–14 days. Timing starts once we have the agreed content and project details.':'تستغرق صفحة الهبوط 3–5 أيام، والمتجر الرقمي 7–10 أيام، ونظام المطعم الذكي 7–14 يوماً. تبدأ المدة بعد استلام المحتوى والتفاصيل المتفق عليها.',
  'What does the monthly restaurant fee cover?':'ماذا تشمل رسوم المطعم الشهرية؟', 'The Smart Restaurant system has an EGP 8,000 first-time setup fee, then EGP 500 per month for maintenance and hosting.':'تبلغ رسوم إعداد نظام المطعم الذكي 8,000 ج.م لمرة واحدة، ثم 500 ج.م شهرياً للصيانة والاستضافة.',
  'Are there sales commissions on the Digital Shop?':'هل توجد عمولة على مبيعات المتجر الرقمي؟', 'No. The package includes cash on delivery and e-wallet payment options, with no commission on your sales.':'لا. تشمل الباقة الدفع عند الاستلام والمحافظ الإلكترونية، ولا توجد عمولة على مبيعاتك.',
  'Is support included?':'هل يشمل المشروع الدعم الفني؟', 'Yes. Every project includes one month of free technical support after delivery.':'نعم، يشمل كل مشروع شهراً من الدعم الفني المجاني بعد التسليم.',
  '06 / HOW WE WORK':'06 / آلية العمل', 'Clear steps.':'خطوات واضحة.', 'Good momentum.':'وتقدم مستمر.', 'We listen':'نستمع إليك', 'We learn about your business, your customers and what you want to make easier.':'نتعرف على نشاطك وعملائك وما تريد تطويره.', 'We shape it':'نحدد الحل', 'We agree on a direction, scope and timeline before the build begins.':'نتفق على التصور والنطاق والجدول الزمني قبل التنفيذ.', 'We build together':'نعمل معاً', 'You see the work as it takes shape, with clear chances to share feedback.':'تتابع تقدم العمل وتشارك ملاحظاتك في كل مرحلة.', 'We launch':'نطلق مشروعك', 'We prepare your project for launch and help you take the next step with confidence.':'نجهز مشروعك للإطلاق ونساعدك على الانطلاق بثقة.',
  '07 / HAVE A PROJECT IN MIND?':'07 / هل لديك مشروع؟', 'Let’s make':'لنصنع شيئاً', 'matter.':'يستحق الاهتمام.', 'Tell us a little about what you’re working on. We’ll take it from there.':'أخبرنا باختصار عن فكرتك، وسنتولى الخطوة التالية معك.', 'Chat with us on WhatsApp ':'تواصل معنا عبر واتساب ', 'Good things start':'البدايات الجيدة تبدأ', 'with a conversation.':'بمحادثة.', 'EGYPT · WORKING WORLDWIDE':'مصر · نعمل حول العالم',
  'BACK TO TOP ↑':'العودة للأعلى ↑', 'VORTEX DEV. Build Beyond Limits.':'VORTEX DEV. نبني بلا حدود.',
  'Vortex assistant':'مساعد فورتكس', 'Quick answers about our services':'إجابات سريعة عن خدماتنا', 'Close chat':'إغلاق المحادثة', 'Hi! Ask me about package prices, delivery times, or how to get started.':'أهلاً! اسألني عن الأسعار أو مدة التنفيذ أو طريقة البدء.', 'Suggested questions':'أسئلة مقترحة', 'Show prices':'اعرض الأسعار', 'Delivery times?':'ما مدة التنفيذ؟', 'Payment terms?':'ما شروط الدفع؟', 'Type your question':'اكتب سؤالك', 'Type your question…':'اكتب سؤالك…', 'Send message':'إرسال الرسالة', 'Automated answers ·':'إجابات تلقائية ·', 'Talk to us on WhatsApp':'تحدث معنا عبر واتساب', 'Ask us':'اسألنا', 'WhatsApp us':'راسلنا عبر واتساب',
  'Find your':'اعثر على', 'slow moment.':'لحظتك الهادئة.', 'EXPLORE THE MENU ↗':'تصفح القائمة ↗', 'OBJECTS FOR':'أدوات لـ', 'EVERYDAY LIVING':'الحياة اليومية', 'SHOP NEW ARRIVALS ↗':'تسوق أحدث المنتجات ↗', 'GOOD FOOD, NO FUSS':'طعام لذيذ ببساطة', 'Roasted garden bowl':'طبق خضار مشوي', 'Charred chicken plate':'طبق دجاج مشوي', 'Seasonal lemonade':'ليمونادة موسمية', 'ADD TO ORDER +':'أضف إلى الطلب +'
};

let currentLanguage = 'en';
const sourceTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  if (node.nodeValue.trim()) sourceTextNodes.push({ node, english: node.nodeValue });
}

function localizeText(language) {
  currentLanguage = language;
  const isArabic = language === 'ar';
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  sourceTextNodes.forEach(({node, english}) => {
    const key = english.trim();
    const translated = isArabic ? (arabicCopy[key] ?? arabicCopy[english]) : undefined;
    if (isArabic && translated) {
      const leading = english.match(/^\s*/)?.[0] || '';
      const trailing = english.match(/\s*$/)?.[0] || '';
      node.nodeValue = `${leading}${translated}${trailing}`;
    } else if (!isArabic) node.nodeValue = english;
  });

  document.title = isArabic ? 'VORTEX DEV — نبني بلا حدود' : 'VORTEX DEV — Build Beyond Limits';
  document.querySelector('meta[name="description"]').content = isArabic
    ? 'فورتكس ديف تبني مواقع الأعمال والمتاجر الإلكترونية وأنظمة الطلب عبر QR للمطاعم في مصر.'
    : 'VORTEX DEV builds modern business websites, online stores and QR ordering systems for restaurants in Egypt.';
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = isArabic ? 'تجارب رقمية مصممة حول احتياجات أعمالك.' : 'Digital experiences designed around your business.';
  document.querySelectorAll('.language-switch button').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  document.querySelector('.skip-link').textContent = isArabic ? 'تخطَّ إلى المحتوى' : 'Skip to content';
  document.querySelector('.brand').setAttribute('aria-label', isArabic ? 'VORTEX DEV — العودة للأعلى' : 'VORTEX DEV — back to top');
  document.querySelector('.brand').title = isArabic ? 'العودة للأعلى' : 'Back to top';
  menuButton.setAttribute('aria-label', navigation.classList.contains('is-open') ? (isArabic ? 'إغلاق القائمة' : 'Close navigation') : (isArabic ? 'فتح القائمة' : 'Open navigation'));
  navigation.setAttribute('aria-label', isArabic ? 'التنقل الرئيسي' : 'Main navigation');
  document.querySelector('.language-switch').setAttribute('aria-label', isArabic ? 'اختر اللغة' : 'Select language');
  document.querySelector('.hero-art').setAttribute('aria-label', isArabic ? 'شعار فورتكس الهندسي' : 'Abstract geometric Vortex symbol');
  document.querySelector('.hero-emblem img').alt = isArabic ? 'شعار VORTEX DEV' : 'VORTEX DEV metallic logo';
  document.querySelector('.scroll-cue').setAttribute('aria-label', isArabic ? 'انتقل إلى قسم نبذة عنا' : 'Scroll to about section');
  document.querySelectorAll('.service-card').forEach((card, index) => card.querySelector('a').setAttribute('aria-label', isArabic ? ['عرض باقة صفحة الهبوط','عرض باقة المتجر الرقمي','عرض باقة المطعم الذكي'][index] : ['See Landing Page package','See Digital Shop package','See Smart Restaurant package'][index]));
  document.querySelector('.chat-widget').setAttribute('aria-label', isArabic ? 'مساعد VORTEX DEV للدردشة' : 'VORTEX DEV chat assistant');
  document.querySelector('.chat-close').setAttribute('aria-label', isArabic ? 'إغلاق المحادثة' : 'Close chat');
  document.querySelector('.chat-suggestions').setAttribute('aria-label', isArabic ? 'أسئلة مقترحة' : 'Suggested questions');
  document.querySelector('#chat-input').placeholder = isArabic ? 'اكتب سؤالك…' : 'Type your question…';
  document.querySelector('label[for="chat-input"]').textContent = isArabic ? 'اكتب سؤالك' : 'Type your question';
  document.querySelector('.chat-form button').setAttribute('aria-label', isArabic ? 'إرسال الرسالة' : 'Send message');
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    const url = new URL(link.href);
    if (!url.searchParams.has('text')) return;
    let message = 'Hi VORTEX DEV, I’d like to talk about a project.';
    if (link.closest('#landing-package')) message = isArabic ? 'مرحباً VORTEX DEV، أنا مهتم بباقة صفحة الهبوط.' : 'Hi VORTEX DEV, I’m interested in the Landing Page package.';
    else if (link.closest('#shop-package')) message = isArabic ? 'مرحباً VORTEX DEV، أنا مهتم بباقة المتجر الرقمي.' : 'Hi VORTEX DEV, I’m interested in the Digital Shop package.';
    else if (link.closest('#restaurant-package')) message = isArabic ? 'مرحباً VORTEX DEV، أنا مهتم بنظام المطعم الذكي.' : 'Hi VORTEX DEV, I’m interested in the Smart Restaurant system.';
    else if (isArabic) message = 'مرحباً VORTEX DEV، أود التحدث عن مشروع.';
    url.searchParams.set('text', message);
    link.href = url.toString();
  });
  try { localStorage.setItem('vortex-language', language); } catch {}
}

document.querySelectorAll('.language-switch button').forEach((button) => button.addEventListener('click', () => localizeText(button.dataset.language)));
let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('vortex-language') || 'en'; } catch {}
localizeText(savedLanguage);

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? (currentLanguage === 'ar' ? 'فتح القائمة' : 'Open navigation') : (currentLanguage === 'ar' ? 'إغلاق القائمة' : 'Close navigation'));
  navigation.classList.toggle('is-open', !expanded);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', currentLanguage === 'ar' ? 'فتح القائمة' : 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

document.querySelectorAll('a.brand').forEach((brandLink) => {
  brandLink.addEventListener('click', (event) => {
    event.preventDefault();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (chatPanel?.classList.contains('is-open')) {
    setChatOpen(false);
    chatLauncher.focus();
  } else if (navigation.classList.contains('is-open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', currentLanguage === 'ar' ? 'فتح القائمة' : 'Open navigation');
    navigation.classList.remove('is-open');
    menuButton.focus();
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const progressBar = document.querySelector('#scroll-progress-bar');
let progressFrame = 0;
let previousScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  if (Math.abs(currentScrollY - previousScrollY) >= 2) {
    document.body.classList.toggle('scrolling-up', currentScrollY < previousScrollY && currentScrollY > 2);
    previousScrollY = currentScrollY;
  }
  if (currentScrollY <= 2) document.body.classList.remove('scrolling-up');
}, { passive: true });

function updateScrollProgress() {
  progressFrame = 0;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progressBar.style.width = `${progress * 100}%`;
}
function queueScrollProgress() {
  if (!progressFrame) progressFrame = window.requestAnimationFrame(updateScrollProgress);
}
window.addEventListener('scroll', queueScrollProgress, { passive: true });
window.addEventListener('resize', queueScrollProgress, { passive: true });
updateScrollProgress();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelectorAll('.project-preview').forEach((preview) => {
  preview.playbackRate = 2;
  const startPreview = () => {
    const playback = preview.play();
    if (playback && typeof playback.catch === 'function') playback.catch(() => {});
  };
  const stopPreview = () => {
    preview.pause();
    preview.currentTime = 0;
  };
  preview.closest('.project-video-visual').addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') startPreview();
  });
  preview.closest('.project-video-visual').addEventListener('pointerleave', stopPreview);
  preview.addEventListener('focus', startPreview);
  preview.addEventListener('blur', stopPreview);
});

const chatPanel = document.querySelector('#chat-panel');
const chatLauncher = document.querySelector('.chat-launcher');
const chatClose = document.querySelector('.chat-close');
const chatForm = document.querySelector('#chat-form');
const chatInput = document.querySelector('#chat-input');
const chatMessages = document.querySelector('#chat-messages');

function setChatOpen(open) {
  chatPanel.classList.toggle('is-open', open);
  chatPanel.setAttribute('aria-hidden', String(!open));
  chatLauncher.setAttribute('aria-expanded', String(open));
  if (open) chatInput.focus();
}

chatLauncher.addEventListener('click', () => {
  setChatOpen(chatLauncher.getAttribute('aria-expanded') !== 'true');
});
chatClose.addEventListener('click', () => setChatOpen(false));

function addChatMessage(text, kind) {
  const message = document.createElement('p');
  message.className = `chat-bubble ${kind}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function answerQuestion(question) {
  const q = question.toLowerCase();
  const ar = currentLanguage === 'ar';
  if (/price|pricing|cost|how much|package|packages|سعر|اسعار|أسعار|تكلف|بكام|جنيه|باقة|باقه/.test(q)) {
    return ar ? 'باقاتنا: صفحة الهبوط من 2,500 إلى 4,000 ج.م. المتجر الرقمي من 5,000 إلى 7,500 ج.م. المطعم الذكي 8,000 ج.م للإعداد + 500 ج.م شهرياً للصيانة والاستضافة.' : 'Our packages: Landing Page: EGP 2,500–4,000. Digital Shop: EGP 5,000–7,500. Smart Restaurant: EGP 8,000 setup + EGP 500/month for maintenance and hosting.';
  }
  if (/landing|page|صفحة|هبوط/.test(q)) {
    return ar ? 'باقة صفحة الهبوط من 2,500 إلى 4,000 ج.م، ومدة تنفيذها 3–5 أيام. تشمل تصميماً احترافياً، توافقاً مع الهاتف، أزرار واتساب مباشرة وسرعة تحميل عالية.' : 'The Landing Page package is EGP 2,500–4,000 and takes 3–5 days. It includes premium design, mobile responsiveness, direct WhatsApp buttons, and fast loading.';
  }
  if (/shop|store|e-commerce|ecommerce|متجر|تجار|منتج/.test(q)) {
    return ar ? 'باقة المتجر الرقمي من 5,000 إلى 7,500 ج.م، ومدة تنفيذها 7–10 أيام. تشمل حتى 50 منتجاً، ولوحة إدارة، والدفع عند الاستلام والمحافظ الإلكترونية، بدون عمولة على المبيعات.' : 'The Digital Shop package is EGP 5,000–7,500 and takes 7–10 days. It supports up to 50 products, a management dashboard, cash on delivery and e-wallets, with no commission on sales.';
  }
  if (/restaurant|qr|menu|مطبخ|مطعم|مطاعم|منيو/.test(q)) {
    return ar ? 'نظام المطعم الذكي: 8,000 ج.م للإعداد + 500 ج.م شهرياً للصيانة والاستضافة. يشمل منيو رقمياً لكل طاولة، وشاشات مباشرة للمطبخ والكاشير، وتنبيهات صوتية فورية. مدة التنفيذ 7–14 يوماً.' : 'Smart Restaurant is EGP 8,000 for setup, plus EGP 500/month for maintenance and hosting. It includes a digital menu for each table, live kitchen and cashier screens, and instant sound alerts. Delivery: 7–14 days.';
  }
  if (/time|delivery|long|days|مدة|تسليم|وقت|يوم/.test(q)) {
    return ar ? 'مدة التنفيذ المتوقعة: صفحة الهبوط 3–5 أيام، المتجر الرقمي 7–10 أيام، والمطعم الذكي 7–14 يوماً.' : 'Estimated delivery: Landing Page 3–5 days, Digital Shop 7–10 days, Smart Restaurant 7–14 days.';
  }
  if (/payment|pay|deposit|support|terms|مقدم|دفع|دعم|تعاقد|شروط/.test(q)) {
    return ar ? 'الدفع 50% مقدماً عند الاتفاق و50% عند التسليم النهائي. يشمل كل مشروع شهراً من الدعم الفني المجاني.' : 'Payment is 50% upfront when we agree to start and 50% on final delivery. Each project includes one month of free technical support.';
  }
  if (/service|website|build|خدمات|موقع|ويب/.test(q)) {
    return ar ? 'نصمم صفحات هبوط ومواقع أعمال ومتاجر إلكترونية وأنظمة طلب للمطاعم عبر QR. أخبرني بما تحتاجه أو اسأل عن الأسعار.' : 'We build landing pages and business websites, e-commerce stores, and QR restaurant ordering systems. Tell me which one you have in mind, or ask for the package prices.';
  }
  if (/hello|hi|hey|مرحبا|اهلا|أهلا|سلام/.test(q)) {
    return ar ? 'أهلاً! يمكنني الإجابة عن الباقات والأسعار ومدة التنفيذ وشروط الدفع. ما الذي تود معرفته؟' : 'Hello! I can answer questions about our packages, prices, delivery times, and payment terms. What would you like to know?';
  }
  return ar ? 'لا تتوفر لدي هذه المعلومة الآن. راسل فريقنا عبر واتساب وسيساعدك: +20 10 6223 4679.' : 'I don’t have that detail in my quick answers. Send us a message on WhatsApp and our team can help you: +20 10 6223 4679.';
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addChatMessage(question, 'user');
  chatInput.value = '';
  window.setTimeout(() => addChatMessage(answerQuestion(question), 'bot'), 280);
});

document.querySelectorAll('.chat-suggestions button').forEach((button) => {
  button.addEventListener('click', () => {
    const question = button.textContent;
    addChatMessage(question, 'user');
    window.setTimeout(() => addChatMessage(answerQuestion(question), 'bot'), 180);
  });
});

chatForm.addEventListener('submit', () => {
  document.querySelector('.chat-suggestions').hidden = true;
});
document.querySelectorAll('.chat-suggestions button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.chat-suggestions').hidden = true;
  });
});
