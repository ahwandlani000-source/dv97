/* ═══════════════════════════════════════════════
   DigiVault — script.js
═══════════════════════════════════════════════ */

/* ─── STATE ────────────────────────────────── */
const state = {
  coins: 0,
  currentScreen: 'screen-intro',
  obSlide: 0,
  bannerSlide: 0,
  bannerTimer: null,
  currentCategory: null,
  currentSubcat: null,
  currentProduct: null,
  pendingCoinPkg: null,
};

/* ─── DATA ─────────────────────────────────── */
const CATEGORIES = [
  { id: 'game',    name: 'Game Accounts',    emoji: '🎮', count: '248 Products', color: '#0f3460' },
  { id: 'web',     name: 'Website Templates',emoji: '🌐', count: '186 Products', color: '#1a2a4a' },
  { id: 'canva',   name: 'Canva Templates',  emoji: '🎨', count: '312 Products', color: '#2d0a3e' },
  { id: 'ai',      name: 'AI Tools',         emoji: '🤖', count: '94 Products',  color: '#0a1a0a' },
];

const SUBCATEGORIES = {
  'Game Accounts':     [
    { name:'PUBG',          emoji:'🎯', count:'82 Products'  },
    { name:'Fortnite',      emoji:'🏗️', count:'64 Products'  },
    { name:'EA FC',         emoji:'⚽', count:'57 Products'  },
    { name:'Clash Royale',  emoji:'⚔️', count:'45 Products'  },
  ],
  'Website Templates': [
    { name:'Ecommerce',  emoji:'🛒', count:'55 Products' },
    { name:'Portfolio',  emoji:'💼', count:'48 Products' },
    { name:'Agency',     emoji:'🏢', count:'39 Products' },
    { name:'Restaurant', emoji:'🍽️', count:'44 Products' },
  ],
  'Canva Templates':   [
    { name:'Instagram',  emoji:'📸', count:'98 Products' },
    { name:'Business',   emoji:'📊', count:'72 Products' },
    { name:'Resume',     emoji:'📄', count:'61 Products' },
    { name:'Menu',       emoji:'🍴', count:'81 Products' },
  ],
  'AI Tools':          [
    { name:'Prompts',    emoji:'💬', count:'30 Products' },
    { name:'Automation', emoji:'⚡', count:'22 Products' },
    { name:'Chatbots',   emoji:'🤖', count:'18 Products' },
    { name:'Video AI',   emoji:'🎬', count:'24 Products' },
  ],
};

const PRODUCTS = [
  { id:1,  title:'PUBG Diamond Account',      sub:'Game Accounts',     price:'$45.00',  emoji:'🎯', seller:'ProGamer99',   reviews:220, desc:'High-level PUBG account with Diamond rank, rare skins and battle pass. Fully verified account with email included. Instant delivery guaranteed.' },
  { id:2,  title:'Fortnite OG Account',        sub:'Game Accounts',     price:'$120.00', emoji:'🏗️', seller:'VaultDeals',   reviews:180, desc:'Original Fortnite account from Season 1 with exclusive OG skins. Very rare. Full access provided with original email transfer.' },
  { id:3,  title:'EA FC 25 Ultimate Team',     sub:'Game Accounts',     price:'$35.00',  emoji:'⚽', seller:'FCSeller',     reviews:95,  desc:'EA FC 25 account with 500k coins, multiple Icons, and active Ultimate Team squad. Ready to play.' },
  { id:4,  title:'Shopify Ecom Template',      sub:'Website Templates', price:'$29.00',  emoji:'🛒', seller:'WebCraft',     reviews:310, desc:'Professional Shopify-ready ecommerce template. Fully responsive, dark mode, product pages, cart. Easy to customize.' },
  { id:5,  title:'Portfolio Pro Template',     sub:'Website Templates', price:'$19.00',  emoji:'💼', seller:'DesignLab',    reviews:148, desc:'Clean, modern portfolio site template. Perfect for freelancers and creatives. Includes animations and contact form.' },
  { id:6,  title:'Instagram Pack 2024',        sub:'Canva Templates',   price:'$9.00',   emoji:'📸', seller:'CanvaQueen',   reviews:506, desc:'50 fully editable Instagram post & story templates. Modern minimal style. Suitable for all niches.' },
  { id:7,  title:'Business Branding Kit',      sub:'Canva Templates',   price:'$15.00',  emoji:'📊', seller:'BrandMaker',   reviews:230, desc:'Complete business branding kit in Canva: logo templates, business cards, letterheads, social media banners.' },
  { id:8,  title:'1000 ChatGPT Prompts',       sub:'AI Tools',          price:'$12.00',  emoji:'💬', seller:'AIVault',      reviews:412, desc:'1000 categorized ChatGPT prompts for marketing, writing, coding, SEO, business, and more. Instant PDF download.' },
  { id:9,  title:'N8N Automation Bundle',      sub:'AI Tools',          price:'$49.00',  emoji:'⚡', seller:'AutoBot',      reviews:88,  desc:'Complete N8N automation workflow bundle for lead gen, email campaigns, and social media scheduling.' },
  { id:10, title:'Clash Royale Max Account',   sub:'Game Accounts',     price:'$55.00',  emoji:'⚔️', seller:'ClashKing',    reviews:160, desc:'Level 14 Clash Royale account with all cards maxed. Legendary arena rank. Instant delivery.' },
  { id:11, title:'Agency Website Template',    sub:'Website Templates', price:'$39.00',  emoji:'🏢', seller:'AgencyHub',    reviews:200, desc:'Premium agency website template with animated hero, service pages, team section, and blog.' },
  { id:12, title:'Resume Canva Pack',          sub:'Canva Templates',   price:'$7.00',   emoji:'📄', seller:'ResumeAce',    reviews:340, desc:'10 modern Canva resume templates. ATS-friendly, easy to edit, professional fonts included.' },
];

const SELLERS = [
  { name:'ProGamer99',  meta:'Game Accounts · 4.9 ⭐ · 220 sales', initial:'P', color:'#0f3460' },
  { name:'CanvaQueen',  meta:'Canva Templates · 5.0 ⭐ · 506 sales', initial:'C', color:'#2d0a3e' },
  { name:'AIVault',     meta:'AI Tools · 4.8 ⭐ · 412 sales',       initial:'A', color:'#0a1a0a' },
  { name:'WebCraft',    meta:'Web Templates · 4.9 ⭐ · 310 sales',  initial:'W', color:'#1a2a4a' },
];

const COIN_PACKAGES = [
  { id:'c100',  coins:100,  price:'$1.99',  label:'Starter Pack',   bonus:''           },
  { id:'c500',  coins:500,  price:'$8.99',  label:'Basic Pack',     bonus:'+50 Bonus'  },
  { id:'c1500', coins:1500, price:'$24.99', label:'Pro Pack',       bonus:'+200 Bonus' },
  { id:'c5000', coins:5000, price:'$74.99', label:'Elite Pack',     bonus:'+800 Bonus' },
];

const NOTIFICATIONS = [
  { title:'Welcome to DigiVault!',    msg:'Your account is ready. Start exploring premium digital assets.',   time:'Just now',    read:false },
  { title:'New products added',       msg:'15 new game accounts just listed. Check them out now.',            time:'2 min ago',   read:false },
  { title:'🎉 Special Offer',         msg:'Buy any coin pack this week and get 10% bonus coins free.',        time:'1 hour ago',  read:true  },
  { title:'Trusted sellers updated',  msg:'4 new verified sellers have joined DigiVault marketplace.',        time:'3 hours ago', read:true  },
];

/* ═══════════════════════════════════════════
   SCREEN MANAGEMENT
═══════════════════════════════════════════ */
function showScreen(id) {
  const allScreens = document.querySelectorAll('.screen');
  const nav = document.getElementById('bottom-nav');
  const appScreens = ['screen-home','screen-categories','screen-subcategories','screen-products','screen-detail','screen-coins','screen-notifications','screen-profile'];

  allScreens.forEach(s => {
    if (s.id === id) {
      s.classList.add('active');
      s.classList.remove('slide-out');
    } else {
      s.classList.remove('active');
    }
  });

  if (appScreens.includes(id)) {
    nav.classList.add('visible');
  } else {
    nav.classList.remove('visible');
  }

  state.currentScreen = id;
}

function navTo(screenId, btn) {
  showScreen(screenId);
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const target = btn || document.querySelector(`.nav-btn[data-screen="${screenId}"]`);
  if (target) target.classList.add('active');
}

/* ═══════════════════════════════════════════
   INTRO AUTO-ADVANCE
═══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => showScreen('screen-auth'), 2200);
  buildHomeSections();
  buildCategoryGrid();
  buildCoinsPage();
  buildNotifications();
  startBannerAuto();
});

/* ═══════════════════════════════════════════
   ONBOARDING
═══════════════════════════════════════════ */
function initOnboarding() {
  state.obSlide = 0;
  updateOnboarding();
}

function obNext() {
  if (state.obSlide < 2) {
    state.obSlide++;
    updateOnboarding();
  } else {
    showScreen('screen-home');
  }
}

function updateOnboarding() {
  const track = document.getElementById('onboarding-slides');
  const dots  = document.querySelectorAll('#ob-dots .dot');
  const btn   = document.getElementById('ob-next-btn');

  track.style.transform = `translateX(-${state.obSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === state.obSlide));
  btn.textContent = state.obSlide === 2 ? 'Enter Marketplace' : 'Next';
}

/* ═══════════════════════════════════════════
   BANNER SLIDER
═══════════════════════════════════════════ */
function startBannerAuto() {
  if (state.bannerTimer) clearInterval(state.bannerTimer);
  state.bannerTimer = setInterval(() => advanceBanner(), 3500);
}

function advanceBanner() {
  state.bannerSlide = (state.bannerSlide + 1) % 3;
  updateBanner();
}

function updateBanner() {
  const track = document.getElementById('banner-track');
  const dots  = document.querySelectorAll('#banner-dots .b-dot');
  if (track) track.style.transform = `translateX(-${state.bannerSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === state.bannerSlide));
}

/* ═══════════════════════════════════════════
   BUILD HOME SECTIONS
═══════════════════════════════════════════ */
function buildHomeSections() {
  // Popular products (first 6)
  const pop = document.getElementById('popular-products');
  if (pop) {
    PRODUCTS.slice(0, 6).forEach(p => {
      pop.appendChild(makeProductCard(p));
    });
  }
  // Latest products (last 6)
  const lat = document.getElementById('latest-products');
  if (lat) {
    [...PRODUCTS].reverse().slice(0, 6).forEach(p => {
      lat.appendChild(makeProductCard(p));
    });
  }
  // Sellers
  const sl = document.getElementById('sellers-list');
  if (sl) {
    SELLERS.forEach(s => {
      const card = document.createElement('div');
      card.className = 'seller-card';
      card.innerHTML = `
        <div class="seller-card-avatar" style="background:${s.color}">${s.initial}</div>
        <div class="seller-card-info">
          <div class="seller-card-name">${s.name} ✓</div>
          <div class="seller-card-meta">${s.meta}</div>
        </div>
        <div class="seller-card-rating">View</div>
      `;
      sl.appendChild(card);
    });
  }
}

function makeProductCard(p) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-card-img" style="background:${cardBg(p.sub)}">
      <span>${p.emoji}</span>
      <button class="product-wish">♡</button>
    </div>
    <div class="product-card-body">
      <div class="product-card-title">${p.title}</div>
      <div class="product-card-sub">${p.seller}</div>
      <div class="product-card-price">${p.price}</div>
    </div>
  `;
  card.addEventListener('click', () => openProduct(p));
  return card;
}

function cardBg(sub) {
  const map = {
    'Game Accounts':     '#eef2ff',
    'Website Templates': '#eff6ff',
    'Canva Templates':   '#fdf4ff',
    'AI Tools':          '#f0fdf4',
  };
  return map[sub] || '#f5f5f7';
}

/* ═══════════════════════════════════════════
   CATEGORIES
═══════════════════════════════════════════ */
function buildCategoryGrid() {
  const grid = document.getElementById('cat-grid');
  if (!grid) return;
  CATEGORIES.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-grid-card';
    card.innerHTML = `
      <div class="cat-grid-img" style="background:${cat.color}">${cat.emoji}</div>
      <div class="cat-grid-label">
        <h4>${cat.name}</h4>
        <span>${cat.count}</span>
      </div>
    `;
    card.addEventListener('click', () => openCategory(cat.name));
    grid.appendChild(card);
  });
}

function openCategory(name) {
  state.currentCategory = name;
  document.getElementById('subcat-title').textContent = name;

  const list = document.getElementById('subcat-list');
  list.innerHTML = '';

  const subs = SUBCATEGORIES[name] || [];
  subs.forEach(sub => {
    const item = document.createElement('div');
    item.className = 'subcat-item';
    item.innerHTML = `
      <div class="subcat-emoji">${sub.emoji}</div>
      <div class="subcat-info">
        <div class="subcat-name">${sub.name}</div>
        <div class="subcat-count">${sub.count}</div>
      </div>
      <svg class="subcat-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
    item.addEventListener('click', () => openSubcat(name, sub.name));
    list.appendChild(item);
  });

  showScreen('screen-subcategories');
}

function openSubcat(cat, subcat) {
  state.currentSubcat = subcat;
  showCategoryProducts(cat, subcat);
}

/* ═══════════════════════════════════════════
   PRODUCT LIST
═══════════════════════════════════════════ */
function showCategoryProducts(cat, subcat) {
  let filtered;
  let title = subcat || cat;

  if (cat === 'popular') {
    filtered = PRODUCTS.slice(0, 8);
    title = 'Popular Now';
  } else if (cat === 'latest') {
    filtered = [...PRODUCTS].reverse().slice(0, 8);
    title = 'Latest Products';
  } else if (subcat) {
    filtered = PRODUCTS.filter(p => p.sub === cat);
    // further filter by keyword match
    const kw = subcat.toLowerCase();
    const refined = filtered.filter(p => p.title.toLowerCase().includes(kw));
    filtered = refined.length ? refined : filtered;
  } else {
    filtered = PRODUCTS.filter(p => p.sub === cat);
  }

  document.getElementById('prod-list-title').textContent = title;

  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';
  filtered.forEach(p => {
    const card = makeProductCard(p);
    card.style.minWidth = 'unset';
    grid.appendChild(card);
  });

  // back button
  const backBtn = document.getElementById('prod-back-btn');
  backBtn.onclick = () => {
    if (subcat) showScreen('screen-subcategories');
    else showScreen(state.currentScreen === 'screen-categories' ? 'screen-categories' : 'screen-home');
  };

  showScreen('screen-products');
}

/* ═══════════════════════════════════════════
   PRODUCT DETAIL
═══════════════════════════════════════════ */
function openProduct(p) {
  state.currentProduct = p;

  document.getElementById('detail-title').textContent    = p.title;
  document.getElementById('detail-subtitle').textContent = p.sub;
  document.getElementById('detail-price').textContent    = p.price;
  document.getElementById('detail-desc').textContent     = p.desc;
  document.getElementById('detail-seller-name').textContent = p.seller;
  document.getElementById('detail-reviews').textContent  = `(${p.reviews} Reviews)`;
  document.getElementById('detail-img-placeholder').textContent = p.emoji;

  // set seller avatar initial
  const av = document.getElementById('detail-seller-avatar');
  av.textContent = p.seller[0];
  av.style.background = cardBg(p.sub).replace(')', '').replace('rgb', 'rgb');

  // back
  document.getElementById('detail-back-btn').onclick = () => {
    showScreen('screen-products');
  };

  showScreen('screen-detail');
}

/* ═══════════════════════════════════════════
   COINS PAGE
═══════════════════════════════════════════ */
function buildCoinsPage() {
  const container = document.getElementById('coins-packages');
  if (!container) return;
  COIN_PACKAGES.forEach(pkg => {
    const el = document.createElement('div');
    el.className = 'coin-pkg';
    el.innerHTML = `
      <div class="coin-pkg-icon">🪙</div>
      <div class="coin-pkg-info">
        <div class="coin-pkg-name">${pkg.coins.toLocaleString()} Coins ${pkg.bonus ? `<span style="color:var(--gold);font-size:11px;">${pkg.bonus}</span>` : ''}</div>
        <div class="coin-pkg-desc">${pkg.label}</div>
      </div>
      <div class="coin-pkg-price">${pkg.price}</div>
    `;
    el.addEventListener('click', () => openCoinModal(pkg));
    container.appendChild(el);
  });
}

function openCoinModal(pkg) {
  state.pendingCoinPkg = pkg;
  document.getElementById('coin-modal-title').textContent = `Buy ${pkg.coins.toLocaleString()} Coins`;
  document.getElementById('coin-modal-desc').textContent  = `${pkg.label} — ${pkg.price}`;
  document.getElementById('coin-modal-amount').textContent = pkg.coins.toLocaleString();
  document.getElementById('coin-modal').classList.add('active');
}

function buyCoinPackage() {
  if (!state.pendingCoinPkg) return;
  state.coins += state.pendingCoinPkg.coins;
  updateCoinDisplay();
  document.getElementById('coin-modal').classList.remove('active');
  showToast(`🪙 ${state.pendingCoinPkg.coins.toLocaleString()} Coins added to your wallet!`);
  state.pendingCoinPkg = null;
}

function updateCoinDisplay() {
  const els = ['coin-count', 'coins-balance-display', 'profile-coins'];
  const vals = [state.coins, `${state.coins.toLocaleString()} Coins`, `${state.coins.toLocaleString()} Coins`];
  els.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.textContent = vals[i];
  });
}

/* ═══════════════════════════════════════════
   NOTIFICATIONS
═══════════════════════════════════════════ */
function buildNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;
  NOTIFICATIONS.forEach(n => {
    const el = document.createElement('div');
    el.className = 'notif-item';
    el.innerHTML = `
      <div class="notif-dot ${n.read ? 'read' : 'unread'}"></div>
      <div class="notif-text">
        <div class="notif-title">${n.title}</div>
        <div class="notif-msg">${n.msg}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

/* ═══════════════════════════════════════════
   SEARCH
═══════════════════════════════════════════ */
function toggleSearch() {
  const bar = document.getElementById('search-bar');
  if (!bar) return;
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    bar.querySelector('input').focus();
  }
}

/* ═══════════════════════════════════════════
   SIDE MENU
═══════════════════════════════════════════ */
function toggleMenu() {
  const menu    = document.getElementById('side-menu');
  const overlay = document.getElementById('side-overlay');
  menu.classList.toggle('open');
  overlay.classList.toggle('open');
}

/* ═══════════════════════════════════════════
   MODALS
═══════════════════════════════════════════ */
function showContactModal() {
  document.getElementById('contact-modal').classList.add('active');
}

function closeModal(e) {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.remove('active');
  }
}

/* ═══════════════════════════════════════════
   PASSWORD TOGGLE
═══════════════════════════════════════════ */
function togglePass(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.style.color = inp.type === 'text' ? 'var(--text-primary)' : 'var(--text-muted)';
}

/* ═══════════════════════════════════════════
   TOAST NOTIFICATION
═══════════════════════════════════════════ */
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  t.style.cssText = `
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: #0f0f0f; color: #fff; padding: 12px 22px;
    border-radius: 50px; font-size: 13px; font-weight: 500;
    z-index: 9999; white-space: nowrap;
    box-shadow: 0 8px 24px rgba(0,0,0,.3);
    animation: toast-in .3s ease;
  `;
  document.head.insertAdjacentHTML('beforeend',
    '<style>@keyframes toast-in{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}</style>'
  );
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transition = 'opacity .3s';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

/* ═══════════════════════════════════════════
   CAT CHIP ACTIVE STATE
═══════════════════════════════════════════ */
document.querySelectorAll('.cat-chip').forEach(chip => {
  chip.addEventListener('click', function() {
    document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ═══════════════════════════════════════════
   BANNER TOUCH SWIPE
═══════════════════════════════════════════ */
(function() {
  let startX = 0;
  const track = document.getElementById('banner-track');
  if (!track) return;

  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      state.bannerSlide = dx < 0
        ? Math.min(state.bannerSlide + 1, 2)
        : Math.max(state.bannerSlide - 1, 0);
      updateBanner();
      startBannerAuto(); // reset timer
    }
  }, { passive: true });
})();