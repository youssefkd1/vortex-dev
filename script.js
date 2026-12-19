const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !expanded);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (chatPanel?.classList.contains('is-open')) {
    setChatOpen(false);
    chatLauncher.focus();
  } else if (navigation.classList.contains('is-open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
    menuButton.focus();
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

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
  if (/price|pricing|cost|how much|package|packages|سعر|اسعار|أسعار|تكلف|بكام|جنيه|باقة|باقه/.test(q)) {
    return 'Our packages: Landing Page: EGP 2,500–4,000. Digital Shop: EGP 5,000–7,500. Smart Restaurant: EGP 8,000 setup + EGP 500/month for maintenance and hosting.';
  }
  if (/landing|page|صفحة|هبوط/.test(q)) {
    return 'The Landing Page package is EGP 2,500–4,000 and takes 3–5 days. It includes premium design, mobile responsiveness, direct WhatsApp buttons, and fast loading.';
  }
  if (/shop|store|e-commerce|ecommerce|متجر|تجار|منتج/.test(q)) {
    return 'The Digital Shop package is EGP 5,000–7,500 and takes 7–10 days. It supports up to 50 products, a management dashboard, cash on delivery and e-wallets, with no commission on sales.';
  }
  if (/restaurant|qr|menu|مطبخ|مطعم|مطاعم|منيو/.test(q)) {
    return 'Smart Restaurant is EGP 8,000 for setup, plus EGP 500/month for maintenance and hosting. It includes a digital menu for each table, live kitchen and cashier screens, and instant sound alerts. Delivery: 7–14 days.';
  }
  if (/time|delivery|long|days|مدة|تسليم|وقت|يوم/.test(q)) {
    return 'Estimated delivery: Landing Page 3–5 days, Digital Shop 7–10 days, Smart Restaurant 7–14 days.';
  }
  if (/payment|pay|deposit|support|terms|مقدم|دفع|دعم|تعاقد|شروط/.test(q)) {
    return 'Payment is 50% upfront when we agree to start and 50% on final delivery. Each project includes one month of free technical support.';
  }
  if (/service|website|build|خدمات|موقع|ويب/.test(q)) {
    return 'We build landing pages and business websites, e-commerce stores, and QR restaurant ordering systems. Tell me which one you have in mind, or ask for the package prices.';
  }
  if (/hello|hi|hey|مرحبا|اهلا|أهلا|سلام/.test(q)) {
    return 'Hello! I can answer questions about our packages, prices, delivery times, and payment terms. What would you like to know?';
  }
  return 'I don’t have that detail in my quick answers. Send us a message on WhatsApp and our team can help you: +20 10 6223 4679.';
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
