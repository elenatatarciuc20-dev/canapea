// ===== CART SYSTEM =====

const Cart = {
  items: [],

  load() {
    const stored = localStorage.getItem('smashbro_cart');
    this.items = stored ? JSON.parse(stored) : [];
    this.updateUI();
  },

  save() {
    localStorage.setItem('smashbro_cart', JSON.stringify(this.items));
    this.updateUI();
  },

  add(productId) {
    const product = getProductById(productId);
    if (!product) return;
    const existing = this.items.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      this.items.push({ id: productId, name: product.name, price: product.price, image: product.image, qty: 1 });
    }
    this.save();
    showToast(`${product.name} adăugat în coș!`, 'success');
    this.openSidebar();
  },

  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.save();
  },

  updateQty(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) this.remove(productId);
    else this.save();
  },

  clear() {
    this.items = [];
    this.save();
  },

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  getCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  getDeliveryFee() {
    const total = this.getTotal();
    const user = User.get();
    if (user && user.tier === 'gold') return 0;
    return total >= 150 ? 0 : 10;
  },

  getLoyaltyDiscount() {
    const user = User.get();
    if (!user) return 0;
    const rates = { bronze: 0.05, silver: 0.10, gold: 0.15 };
    const rate = rates[user.tier] || 0;
    return Math.round(this.getTotal() * rate * 100) / 100;
  },

  getFinalTotal() {
    return this.getTotal() + this.getDeliveryFee() - this.getLoyaltyDiscount();
  },

  updateUI() {
    const count = this.getCount();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
    this.renderSidebar();
  },

  openSidebar() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    if (overlay) overlay.classList.add('open');
    if (sidebar) sidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeSidebar() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    if (overlay) overlay.classList.remove('open');
    if (sidebar) sidebar.classList.remove('open');
    document.body.style.overflow = '';
  },

  renderSidebar() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🍔</div>
          <p style="font-weight:700;margin-bottom:8px">Coșul tău e gol</p>
          <p style="font-size:0.85rem">Adaugă produse din meniu pentru a continua</p>
        </div>`;
    } else {
      container.innerHTML = this.items.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" loading="lazy">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${(item.price * item.qty).toFixed(0)} RON</div>
            <div class="cart-item-controls">
              <button class="qty-btn" onclick="Cart.updateQty('${item.id}', -1)">−</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn" onclick="Cart.updateQty('${item.id}', 1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="Cart.remove('${item.id}')" title="Elimină">✕</button>
        </div>`).join('');
    }

    const footer = document.getElementById('cartFooter');
    if (!footer) return;

    const delivery = this.getDeliveryFee();
    const discount = this.getLoyaltyDiscount();
    const user = User.get();

    footer.innerHTML = `
      ${user ? `<div class="loyalty-info">⭐ Nivel <strong>${user.tier.toUpperCase()}</strong> — reducere ${Math.round(discount / this.getTotal() * 100) || 0}% aplicată automat</div>` : ''}
      <div class="cart-totals">
        <div class="cart-total-row">
          <span>Subtotal</span>
          <span class="price">${this.getTotal().toFixed(0)} RON</span>
        </div>
        ${discount > 0 ? `<div class="cart-total-row"><span>Reducere loialitate</span><span class="loyalty-discount">−${discount.toFixed(0)} RON</span></div>` : ''}
        <div class="cart-total-row">
          <span>Livrare</span>
          <span class="${delivery === 0 ? 'loyalty-discount' : 'price'}">${delivery === 0 ? 'GRATUIT' : delivery + ' RON'}</span>
        </div>
        <div class="cart-total-row final">
          <span>TOTAL</span>
          <span class="price">${this.getFinalTotal().toFixed(0)} RON</span>
        </div>
      </div>
      ${this.items.length > 0 ? `
        <a href="order.html" class="btn btn-primary" style="width:100%;justify-content:center" onclick="Cart.closeSidebar()">
          Finalizează comanda →
        </a>
        <button onclick="Cart.clear()" style="width:100%;text-align:center;background:none;border:none;color:var(--gray);font-size:0.8rem;cursor:pointer;margin-top:12px">
          Golește coșul
        </button>` : ''}`;
  }
};

// ===== USER / LOYALTY SYSTEM =====

const User = {
  get() {
    const stored = localStorage.getItem('smashbro_user');
    return stored ? JSON.parse(stored) : null;
  },

  save(data) {
    localStorage.setItem('smashbro_user', JSON.stringify(data));
  },

  register(name, email, phone) {
    const existing = this.get();
    if (existing) return existing;
    const user = { name, email, phone, points: 0, tier: 'bronze', totalOrders: 0, joinDate: new Date().toISOString() };
    this.save(user);
    return user;
  },

  addPoints(amount) {
    const user = this.get();
    if (!user) return;
    user.points += amount;
    user.totalOrders++;
    user.tier = user.points >= 1000 ? 'gold' : user.points >= 500 ? 'silver' : 'bronze';
    this.save(user);
    return user;
  },

  getTierConfig(tier) {
    const configs = {
      bronze: { label: 'Bronze', icon: '🥉', discount: '5%', color: '#CD7F32', nextTier: 'Silver', pointsNeeded: 500 },
      silver: { label: 'Silver', icon: '🥈', discount: '10%', color: '#C0C0C0', nextTier: 'Gold', pointsNeeded: 1000 },
      gold: { label: 'Gold', icon: '🥇', discount: '15%', color: '#FFD700', nextTier: null, pointsNeeded: null }
    };
    return configs[tier] || configs.bronze;
  }
};

// ===== TOAST NOTIFICATIONS =====

function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span style="font-weight:700;font-size:1rem">${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ===== NAVBAR =====

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.5)' : 'none';
  });

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
  }

  const cartBtn = document.getElementById('cartBtn');
  const cartBtn2 = document.getElementById('cartBtnMobile');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = document.getElementById('cartClose');

  [cartBtn, cartBtn2].forEach(btn => {
    if (btn) btn.addEventListener('click', () => Cart.openSidebar());
  });
  if (cartOverlay) cartOverlay.addEventListener('click', () => Cart.closeSidebar());
  if (cartClose) cartClose.addEventListener('click', () => Cart.closeSidebar());
}

// ===== INTERSECTION OBSERVER (animate on scroll) =====

function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.menu-card, .feature-card, .tier-card, .testimonial-card, .delivery-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  Cart.load();
  initNavbar();
  setTimeout(initAnimations, 100);
});
