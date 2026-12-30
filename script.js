/* ==========================================
   LIBAAS FAMILY WEAR - Storefront Script
   ========================================== */
(() => {
  'use strict';

  // ---------------------------
  // Utilities
  // ---------------------------
  const INR = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const $ = (id) => document.getElementById(id);
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const STORAGE_KEYS = {
    cart: 'libaas_cart',
    wishlist: 'libaas_wishlist',
    user: 'libaas_user',
    newsletter: 'libaas_newsletter'
  };

  const load = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const save = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const uid = () => 'LB' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);

  const toast = (msg, type = '') => {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  };

  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  // ---------------------------
  // Product Data
  // ---------------------------
  const PRODUCTS = [
    // MEN
    {
      id: 'm1',
      name: "Men's Cotton Casual Shirt",
      category: 'men',
      type: 'daily',
      price: 999,
      originalPrice: 1499,
      rating: 4.6,
      reviews: 52,
      badge: 'Bestseller',
      badgeType: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=900&auto=format&fit=crop',
      description: "A smart and comfortable cotton shirt for everyday wear. Perfect for office, outings and casual use. Easy to pair with jeans or formal pants."
    },
    {
      id: 'm2',
      name: "Men's Denim Jeans (Mufti / Killer)",
      category: 'men',
      type: 'daily',
      price: 1799,
      originalPrice: 2399,
      rating: 4.5,
      reviews: 44,
      badge: 'Mufti / Killer',
      badgeType: '',
      sizes: ['28', '30', '32', '34', '36', '38'],
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=900&auto=format&fit=crop',
      description: "Premium denim jeans with a modern fit and durable fabric. A great choice for daily and casual wear. Branded options from Mufti and Killer available in store."
    },
    {
      id: 'm3',
      name: "Men's T-Shirt & Lower Combo",
      category: 'men',
      type: 'daily',
      price: 899,
      originalPrice: 1299,
      rating: 4.4,
      reviews: 61,
      badge: 'Value Pick',
      badgeType: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop',
      description: "Comfortable t-shirt and lower combo for daily wear, lounging and casual outings. Soft fabric with a relaxed fit. Shorts and lowers also available."
    },
    {
      id: 'm4',
      name: "Men's Formal Pant & Shirt (Cento / Raymond)",
      category: 'men',
      type: 'daily',
      price: 2499,
      originalPrice: 3299,
      rating: 4.7,
      reviews: 29,
      badge: 'Raymond',
      badgeType: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=900&auto=format&fit=crop',
      description: "A sharp formal pant and shirt combination for office and formal occasions. Premium look with comfortable fit. Cento shirts and Raymond quality options available."
    },
    {
      id: 'm5',
      name: "Men's Kurta Pajama Set (Ramraj)",
      category: 'men',
      type: 'party',
      price: 2199,
      originalPrice: 2899,
      rating: 4.8,
      reviews: 73,
      badge: 'Ramraj',
      badgeType: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=900&auto=format&fit=crop',
      description: "Classic Ramraj kurta pajama set with premium fabric and elegant finish. Perfect for festivals, pooja, family functions and traditional occasions."
    },
    {
      id: 'm6',
      name: "Men's Indo-Western Set",
      category: 'men',
      type: 'party',
      price: 4599,
      originalPrice: 5999,
      rating: 4.7,
      reviews: 21,
      badge: 'Trending',
      badgeType: 'new',
      sizes: ['M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=900&auto=format&fit=crop',
      description: "A stylish Indo-Western outfit for weddings, receptions and parties. Modern design with a premium festive look."
    },
    {
      id: 'm7',
      name: "Men's Coat Suit 3 Piece",
      category: 'men',
      type: 'party',
      price: 6999,
      originalPrice: 8999,
      rating: 4.8,
      reviews: 18,
      badge: 'Premium',
      badgeType: '',
      sizes: ['36', '38', '40', '42', '44'],
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=900&auto=format&fit=crop',
      description: "Premium 3-piece coat suit (blazer, waistcoat, trouser) for weddings and formal celebrations. Sharp tailoring and a rich, confident look."
    },
    {
      id: 'm8',
      name: "Men's Coat Suit 5 Piece (Wedding)",
      category: 'men',
      type: 'party',
      price: 9499,
      originalPrice: 11999,
      rating: 4.9,
      reviews: 12,
      badge: 'Wedding Pick',
      badgeType: '',
      sizes: ['36', '38', '40', '42', '44'],
      image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=900&auto=format&fit=crop',
      description: "Complete 5-piece wedding coat suit set for a grand look. Ideal for groom, reception and special occasions. 3 piece and 4 piece options also available in store."
    },

    // WOMEN
    {
      id: 'w1',
      name: "Women's Daily Wear Suit",
      category: 'women',
      type: 'daily',
      price: 1299,
      originalPrice: 1799,
      rating: 4.6,
      reviews: 58,
      badge: 'Bestseller',
      badgeType: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=900&auto=format&fit=crop',
      description: "Comfortable and elegant daily wear suit for women. Soft fabric, beautiful print and a perfect fit for everyday comfort."
    },
    {
      id: 'w2',
      name: "Women's Party Wear Suit",
      category: 'women',
      type: 'party',
      price: 2999,
      originalPrice: 3999,
      rating: 4.7,
      reviews: 34,
      badge: 'New',
      badgeType: 'new',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=900&auto=format&fit=crop',
      description: "A beautiful party wear suit with elegant detailing. Perfect for family functions, festivals and celebrations."
    },
    {
      id: 'w3',
      name: "Women's Lehenga Set",
      category: 'women',
      type: 'party',
      price: 5499,
      originalPrice: 6999,
      rating: 4.8,
      reviews: 26,
      badge: 'Wedding Pick',
      badgeType: '',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=900&auto=format&fit=crop',
      description: "Stunning lehenga set for weddings and festive occasions. Rich look, graceful flare and beautiful finishing for your special moments."
    },
    {
      id: 'w4',
      name: "Women's Sharara / Gown Set",
      category: 'women',
      type: 'party',
      price: 3999,
      originalPrice: 5199,
      rating: 4.6,
      reviews: 19,
      badge: 'Trending',
      badgeType: 'new',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=900&auto=format&fit=crop',
      description: "Elegant sharara and gown styles for parties and weddings. A stylish choice with comfortable fit and festive appeal. Multiple designs available in store."
    },

    // KIDS
    {
      id: 'k1',
      name: "Boys Pant & Shirt Set",
      category: 'kids',
      type: 'daily',
      price: 999,
      originalPrice: 1399,
      rating: 4.5,
      reviews: 37,
      badge: 'Popular',
      badgeType: '',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=900&auto=format&fit=crop',
      description: "Smart pant and shirt set for boys. Comfortable fabric and a neat look for daily wear, outings and small functions."
    },
    {
      id: 'k2',
      name: "Boys 3 Piece / 5 Piece Party Set",
      category: 'kids',
      type: 'party',
      price: 1899,
      originalPrice: 2499,
      rating: 4.7,
      reviews: 24,
      badge: 'Party Pick',
      badgeType: '',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=900&auto=format&fit=crop',
      description: "Adorable 3-piece and 5-piece sets for boys. Perfect for weddings, birthdays and festive occasions. Cute, comfortable and photo-ready."
    },
    {
      id: 'k3',
      name: "Girls Top, Jeans / Short Kurti Set",
      category: 'kids',
      type: 'daily',
      price: 849,
      originalPrice: 1199,
      rating: 4.6,
      reviews: 31,
      badge: 'Bestseller',
      badgeType: '',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
      image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=900&auto=format&fit=crop',
      description: "Trendy and comfortable daily wear for girls including tops, jeans, short kurtis, t-shirts and lowers. Soft fabric for all-day comfort."
    },
    {
      id: 'k4',
      name: "Kids Winter Collection",
      category: 'kids',
      type: 'daily',
      price: 1199,
      originalPrice: 1699,
      rating: 4.5,
      reviews: 20,
      badge: 'Winter',
      badgeType: 'new',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
      image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=900&auto=format&fit=crop',
      description: "Warm and comfortable winter wear for kids. Jackets, warm lowers and cozy sets to keep your little ones comfortable in the season."
    },
    {
      id: 'k5',
      name: "Girls Lehenga / Sharara / Gown",
      category: 'kids',
      type: 'party',
      price: 1699,
      originalPrice: 2299,
      rating: 4.8,
      reviews: 28,
      badge: 'Festive',
      badgeType: '',
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
      image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=900&auto=format&fit=crop',
      description: "Beautiful lehenga, sharara and gown options for girls. Perfect for weddings, parties and festive family functions."
    }
  ];

  // ---------------------------
  // State
  // ---------------------------
  let cart = load(STORAGE_KEYS.cart, []);
  let wishlist = load(STORAGE_KEYS.wishlist, []);
  let currentUser = load(STORAGE_KEYS.user, null);

  let activeFilter = 'all';
  let activeSort = 'featured';
  let searchQuery = '';
  let visibleCount = 8;
  let quickViewProduct = null;
  let quickViewSize = null;
  let quickViewQty = 1;
  // ---------------------------
  // Helpers
  // ---------------------------
  const getProduct = (id) => PRODUCTS.find(p => p.id === id);

  const cartCount = () => cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = () => cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const getShipping = (subtotal) => {
    if (subtotal === 0) return 0;
    if (subtotal >= 1999) return 0;
    return 99;
  };

  const getDiscountPercent = (p) => {
    if (!p.originalPrice || p.originalPrice <= p.price) return 0;
    return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  };

  const starHtml = (rating) => {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    let html = '';
    for (let i = 0; i < 5; i++) {
      if (i < full) html += '<i class="fa-solid fa-star"></i>';
      else if (i === full && half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
      else html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
  };

  const categoryLabel = (cat) => {
    const map = { women: "Women's Wear", men: "Men's Wear", kids: "Kids' Wear" };
    return map[cat] || cat;
  };

  const typeLabel = (type) => type === 'party' ? 'Party & Wedding' : 'Daily / Casual';

  // ---------------------------
  // Rendering: Products
  // ---------------------------
  function getFilteredProducts() {
    let list = PRODUCTS.slice();

    // filter
    if (activeFilter !== 'all') {
      if (activeFilter === 'women' || activeFilter === 'men' || activeFilter === 'kids') {
        list = list.filter(p => p.category === activeFilter);
      } else if (activeFilter === 'daily') {
        list = list.filter(p => p.type === 'daily');
      } else if (activeFilter === 'party') {
        list = list.filter(p => p.type === 'party');
      } else if (activeFilter === 'wedding') {
        // wedding alias for party
        list = list.filter(p => p.type === 'party');
      }
    }

    // search
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(p => {
        const hay = [p.name, p.category, p.type, p.description, categoryLabel(p.category), typeLabel(p.type)].join(' ').toLowerCase();
        return hay.includes(q);
      });
    }

    // sort
    if (activeSort === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (activeSort === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (activeSort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else if (activeSort === 'newest') list.sort((a, b) => (b.badgeType === 'new' ? 1 : 0) - (a.badgeType === 'new' ? 1 : 0) || b.price - a.price);
    // featured: default order

    return list;
  }

  function renderProducts() {
    const grid = $('productGrid');
    const list = getFilteredProducts();
    const shown = list.slice(0, visibleCount);

    if (shown.length === 0) {
      grid.innerHTML = `
        <div class="no-products">
          <i class="fa-solid fa-shirt"></i>
          <h3>No products found</h3>
          <p>Try a different filter or search term to explore more styles.</p>
        </div>`;
      $('loadMoreBtn').style.display = 'none';
      return;
    }

    grid.innerHTML = shown.map(p => {
      const discount = getDiscountPercent(p);
      const wished = wishlist.includes(p.id);
      const badgeClass = p.badgeType === 'new' ? 'new' : (discount >= 25 ? 'sale' : '');
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
            ${p.badge ? `<span class="product-badge ${badgeClass}">${escapeHtml(p.badge)}</span>` : ''}
            <button class="wish-btn ${wished ? 'active' : ''}" data-wish-id="${p.id}" aria-label="Add to wishlist" aria-pressed="${wished ? 'true' : 'false'}">
              <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <div class="product-actions-hover">
              <button class="quick-add-btn" data-add-id="${p.id}">Add to Cart</button>
              <button class="quick-view-btn" data-view-id="${p.id}">Quick View</button>
            </div>
          </div>
          <div class="product-info">
            <p class="product-category">${categoryLabel(p.category)}</p>
            <h3 class="product-name">${escapeHtml(p.name)}</h3>
            <div class="product-rating">
              <span class="stars">${starHtml(p.rating)}</span>
              <span>(${p.reviews})</span>
            </div>
            <div class="product-price-row">
              <span class="product-price">${INR(p.price)}</span>
              ${p.originalPrice ? `<span class="product-original">${INR(p.originalPrice)}</span>` : ''}
              ${discount > 0 ? `<span class="product-discount">${discount}% off</span>` : ''}
            </div>
          </div>
        </article>`;
    }).join('');

    const loadMoreBtn = $('loadMoreBtn');
    loadMoreBtn.style.display = list.length > visibleCount ? 'inline-flex' : 'none';
  }

  // ---------------------------
  // Cart
  // ---------------------------
  function saveCart() {
    save(STORAGE_KEYS.cart, cart);
  }

  function addToCart(productId, size, qty = 1) {
    const product = getProduct(productId);
    if (!product) return;
    const chosenSize = size || product.sizes[0];
    const existing = cart.find(item => item.id === productId && item.size === chosenSize);
    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: chosenSize,
        qty: Math.min(10, qty),
        category: product.category
      });
    }
    saveCart();
    renderCart();
    updateBadges();
    toast(`${product.name} added to cart.`, 'success');
  }

  function updateCartQty(productId, size, delta) {
    const item = cart.find(i => i.id === productId && i.size === size);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(i => !(i.id === productId && i.size === size));
    } else if (item.qty > 10) {
      item.qty = 10;
    }
    saveCart();
    renderCart();
    updateBadges();
  }

  function removeFromCart(productId, size) {
    cart = cart.filter(i => !(i.id === productId && i.size === size));
    saveCart();
    renderCart();
    updateBadges();
  }

  function renderCart() {
    const container = $('cartItems');
    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-bag-shopping"></i>
          <h4>Your cart is empty</h4>
          <p>Looks like you haven't added anything yet. Explore our collection and find something you love.</p>
          <a href="#shop" class="btn btn-primary" id="emptyCartShop">Start Shopping</a>
        </div>`;
      const emptyBtn = $('emptyCartShop');
      if (emptyBtn) emptyBtn.addEventListener('click', (e) => { e.preventDefault(); closeCart(); scrollToShop(); });
    } else {
      container.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img class="cart-item-img" src="${item.image}" alt="${escapeHtml(item.name)}" />
          <div class="cart-item-details">
            <p class="cart-item-name">${escapeHtml(item.name)}</p>
            <p class="cart-item-meta">Size: ${escapeHtml(item.size)} &nbsp;|&nbsp; ${categoryLabel(item.category)}</p>
            <p class="cart-item-price">${INR(item.price * item.qty)}</p>
            <div class="cart-item-controls">
              <div class="qty-control">
                <button class="qty-btn" data-cart-dec="${item.id}" data-cart-size="${escapeHtml(item.size)}" aria-label="Decrease quantity">-</button>
                <input type="number" value="${item.qty}" min="1" max="10" readonly aria-label="Quantity" />
                <button class="qty-btn" data-cart-inc="${item.id}" data-cart-size="${escapeHtml(item.size)}" aria-label="Increase quantity">+</button>
              </div>
              <button class="cart-remove" data-cart-remove="${item.id}" data-cart-size="${escapeHtml(item.size)}">Remove</button>
            </div>
          </div>
        </div>`).join('');
    }

    const subtotal = cartSubtotal();
    const shipping = getShipping(subtotal);
    const total = subtotal + shipping;
    $('cartSubtotal').textContent = INR(subtotal);
    $('cartShipping').textContent = subtotal === 0 ? 'Calculated at checkout' : (shipping === 0 ? 'FREE' : INR(shipping));
    $('cartTotal').textContent = INR(total);

    const note = $('cartFreeNote');
    if (subtotal === 0) {
      note.textContent = '';
    } else if (shipping === 0) {
      note.textContent = 'You qualify for free delivery in Morena!';
    } else {
      const remaining = 1999 - subtotal;
      note.textContent = `Add ${INR(remaining)} more for free delivery in Morena.`;
    }

    // mobile bar
    const bar = $('mobileCartBar');
    const count = cartCount();
    if (count > 0) {
      bar.classList.add('show');
      $('mobileCartBarCount').textContent = count + (count === 1 ? ' item' : ' items');
      $('mobileCartBarTotal').textContent = INR(total);
      $('backToTop').classList.add('lift');
    } else {
      bar.classList.remove('show');
      $('backToTop').classList.remove('lift');
    }
  }

  function updateBadges() {
    const c = cartCount();
    const w = wishlist.length;
    const cartBadge = $('cartCount');
    const wishBadge = $('wishlistCount');
    cartBadge.textContent = c;
    wishBadge.textContent = w;
    cartBadge.classList.toggle('show', c > 0);
    wishBadge.classList.toggle('show', w > 0);
  }
  // ---------------------------
  // Wishlist
  // ---------------------------
  function saveWishlist() {
    save(STORAGE_KEYS.wishlist, wishlist);
  }

  function toggleWishlist(productId) {
    const product = getProduct(productId);
    if (!product) return;
    const idx = wishlist.indexOf(productId);
    if (idx === -1) {
      wishlist.push(productId);
      toast(`${product.name} saved to wishlist.`, 'success');
    } else {
      wishlist.splice(idx, 1);
      toast(`${product.name} removed from wishlist.`);
    }
    saveWishlist();
    updateBadges();
    renderProducts();
    renderWishlist();
    syncQuickViewWish();
  }

  function renderWishlist() {
    const container = $('wishlistItems');
    if (wishlist.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i class="fa-regular fa-heart"></i>
          <h4>Your wishlist is empty</h4>
          <p>Save your favourite styles here and come back to them anytime.</p>
          <a href="#shop" class="btn btn-primary" id="emptyWishShop">Explore Collection</a>
        </div>`;
      const btn = $('emptyWishShop');
      if (btn) btn.addEventListener('click', (e) => { e.preventDefault(); closeWishlist(); scrollToShop(); });
      return;
    }

    const items = wishlist.map(id => getProduct(id)).filter(Boolean);
    container.innerHTML = items.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${escapeHtml(item.name)}" />
        <div class="cart-item-details">
          <p class="cart-item-name">${escapeHtml(item.name)}</p>
          <p class="cart-item-meta">${categoryLabel(item.category)}</p>
          <p class="cart-item-price">${INR(item.price)}</p>
          <div class="cart-item-controls">
            <button class="btn btn-primary" style="padding:10px 14px;font-size:12px;" data-wish-move="${item.id}">Move to Cart</button>
            <button class="cart-remove" data-wish-remove="${item.id}">Remove</button>
          </div>
        </div>
      </div>`).join('');
  }

  // ---------------------------
  // Drawer / Modal controls
  // ---------------------------
  function openOverlay(el) {
    el.classList.add('open');
    document.body.classList.add('modal-open');
  }
  function closeOverlay(el) {
    el.classList.remove('open');
    // only remove modal-open if no other overlay is open
    if (!qsa('.drawer-overlay.open, .modal-overlay.open').length) {
      document.body.classList.remove('modal-open');
    }
  }

  function openCart() { renderCart(); openOverlay($('cartOverlay')); closeWishlist(); }
  function closeCart() { closeOverlay($('cartOverlay')); }
  function openWishlist() { renderWishlist(); openOverlay($('wishlistOverlay')); closeCart(); }
  function closeWishlist() { closeOverlay($('wishlistOverlay')); }

  function openQuickView(productId) {
    const p = getProduct(productId);
    if (!p) return;
    quickViewProduct = p;
    quickViewSize = p.sizes[0];
    quickViewQty = 1;

    $('qvImage').src = p.image;
    $('qvImage').alt = p.name;
    $('qvCategory').textContent = categoryLabel(p.category) + ' • ' + typeLabel(p.type);
    $('qvName').textContent = p.name;
    $('qvRating').innerHTML = `<span class="stars">${starHtml(p.rating)}</span><span>${p.rating} (${p.reviews} reviews)</span>`;
    $('qvPrice').textContent = INR(p.price);
    $('qvOriginal').textContent = p.originalPrice ? INR(p.originalPrice) : '';
    $('qvOriginal').style.display = p.originalPrice ? 'inline' : 'none';
    const disc = getDiscountPercent(p);
    $('qvDiscount').textContent = disc > 0 ? `${disc}% OFF` : '';
    $('qvDiscount').style.display = disc > 0 ? 'inline-flex' : 'none';
    $('qvDescription').textContent = p.description;
    $('qvBadge').textContent = p.badge || '';
    $('qvBadge').className = 'product-badge ' + (p.badgeType === 'new' ? 'new' : (disc >= 25 ? 'sale' : ''));
    $('qvBadge').style.display = p.badge ? 'inline-block' : 'none';
    $('qvQty').value = 1;

    renderQuickViewSizes();
    syncQuickViewWish();
    openOverlay($('quickViewOverlay'));
  }

  function closeQuickView() {
    closeOverlay($('quickViewOverlay'));
    quickViewProduct = null;
  }

  function renderQuickViewSizes() {
    const wrap = $('qvSizes');
    if (!quickViewProduct) { wrap.innerHTML = ''; return; }
    wrap.innerHTML = quickViewProduct.sizes.map(size => `
      <button class="size-btn ${size === quickViewSize ? 'active' : ''}" data-size="${escapeHtml(size)}">${escapeHtml(size)}</button>
    `).join('');
  }

  function syncQuickViewWish() {
    const btn = $('qvWishlistBtn');
    if (!quickViewProduct) return;
    const active = wishlist.includes(quickViewProduct.id);
    btn.classList.toggle('active', active);
    btn.innerHTML = `<i class="${active ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  // ---------------------------
  // Checkout
  // ---------------------------
  function openCheckout() {
    if (cart.length === 0) {
      toast('Your cart is empty. Add some products first.');
      openCart();
      return;
    }
    closeCart();
    renderCheckoutSummary();
    prefillCheckout();
    openOverlay($('checkoutOverlay'));
  }

  function closeCheckout() {
    closeOverlay($('checkoutOverlay'));
  }

  function renderCheckoutSummary() {
    const container = $('checkoutItems');
    container.innerHTML = cart.map(item => `
      <div class="checkout-item">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" />
        <div class="checkout-item-info">
          <p class="checkout-item-name">${escapeHtml(item.name)}</p>
          <p class="checkout-item-meta">Size: ${escapeHtml(item.size)} &nbsp;|&nbsp; Qty: ${item.qty}</p>
          <p class="checkout-item-price">${INR(item.price * item.qty)}</p>
        </div>
      </div>
    `).join('');

    const subtotal = cartSubtotal();
    const shipping = getShipping(subtotal);
    $('checkoutSubtotal').textContent = INR(subtotal);
    $('checkoutShipping').textContent = shipping === 0 ? 'FREE' : INR(shipping);
    $('checkoutTotal').textContent = INR(subtotal + shipping);
  }

  function prefillCheckout() {
    if (!currentUser) return;
    if (currentUser.name && !$('chkName').value) $('chkName').value = currentUser.name;
    if (currentUser.phone && !$('chkPhone').value) $('chkPhone').value = currentUser.phone;
    if (currentUser.email && !$('chkEmail').value) $('chkEmail').value = currentUser.email;
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
    if (cart.length === 0) {
      toast('Your cart is empty.', 'error');
      return;
    }

    const name = $('chkName').value.trim();
    const phone = $('chkPhone').value.trim();
    const address = $('chkAddress').value.trim();
    const city = $('chkCity').value.trim();
    const pincode = $('chkPincode').value.trim();
    const note = $('chkNote').value.trim();
    const payment = (qs('input[name="payment"]:checked') || {}).value || 'Cash on Delivery';

    if (!name || !phone || !address || !city || !pincode) {
      toast('Please fill all required delivery details.', 'error');
      return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      toast('Please enter a valid 10-digit mobile number.', 'error');
      $('chkPhone').focus();
      return;
    }
    if (!/^[0-9]{6}$/.test(pincode)) {
      toast('Please enter a valid 6-digit pincode.', 'error');
      $('chkPincode').focus();
      return;
    }

    const subtotal = cartSubtotal();
    const shipping = getShipping(subtotal);
    const total = subtotal + shipping;
    const orderId = uid();

    // Build WhatsApp confirmation message
    const itemLines = cart.map(i => `- ${i.name} (${i.size}) x${i.qty} = ${INR(i.price * i.qty)}`).join('%0A');
    const waMessage =
      `Hello Libaas Family Wear,%0A%0AI have placed an order on your website.%0A%0A` +
      `*Order ID:* ${orderId}%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Address:* ${encodeURIComponent(address + ', ' + city + ' - ' + pincode)}%0A` +
      `*Payment:* ${encodeURIComponent(payment)}%0A%0A` +
      `*Items:*%0A${itemLines}%0A%0A` +
      `*Total:* ${INR(total)}` +
      (note ? `%0A*Note:* ${encodeURIComponent(note)}` : '') +
      `%0A%0APlease confirm my order.`;

    // Save last order (local demo record)
    const order = {
      id: orderId,
      date: new Date().toISOString(),
      customer: { name, phone, address, city, pincode, note },
      payment,
      items: cart.slice(),
      subtotal,
      shipping,
      total
    };
    const orders = load('libaas_orders', []);
    orders.unshift(order);
    save('libaas_orders', orders.slice(0, 20));

    // Clear cart
    cart = [];
    saveCart();
    renderCart();
    updateBadges();
    closeCheckout();
    $('checkoutForm').reset();
    $('chkCity').value = 'Morena';

    // Show success
    $('successOrderId').textContent = orderId;
    $('successPayment').textContent = payment;
    $('successTotal').textContent = INR(total);
    $('successWhatsapp').href = `https://wa.me/919981410171?text=${waMessage}`;
    openOverlay($('successOverlay'));
  }
  // ---------------------------
  // Account (demo local)
  // ---------------------------
  function openAccount() {
    $('accountNote').textContent = '';
    $('accountNote').className = 'account-note';
    openOverlay($('accountOverlay'));
  }
  function closeAccount() { closeOverlay($('accountOverlay')); }

  function setAccountTab(tab) {
    qsa('.account-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.accountTab === tab));
    $('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    $('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
    $('accountNote').textContent = '';
    $('accountNote').className = 'account-note';
  }

  function handleLogin(e) {
    e.preventDefault();
    const id = $('loginId').value.trim();
    const pass = $('loginPass').value.trim();
    if (!id || !pass) return;
    // Demo: accept any credentials. If a stored user exists and phone/email matches, use it.
    const stored = load(STORAGE_KEYS.user, null);
    if (stored && (stored.phone === id || stored.email === id)) {
      currentUser = stored;
    } else {
      currentUser = { name: id.includes('@') ? id.split('@')[0] : 'Customer', phone: /^\d{10}$/.test(id) ? id : '', email: id.includes('@') ? id : '' };
      save(STORAGE_KEYS.user, currentUser);
    }
    $('accountNote').textContent = `Welcome back, ${currentUser.name.split(' ')[0]}! You are signed in.`;
    $('accountNote').className = 'account-note success';
    toast('Signed in successfully.', 'success');
    updateAccountIcon();
    setTimeout(closeAccount, 900);
  }

  function handleSignup(e) {
    e.preventDefault();
    const name = $('signupName').value.trim();
    const phone = $('signupPhone').value.trim();
    const pass = $('signupPass').value.trim();
    if (!name || !phone || !pass) return;
    if (!/^[0-9]{10}$/.test(phone)) {
      $('accountNote').textContent = 'Please enter a valid 10-digit mobile number.';
      $('accountNote').className = 'account-note error';
      return;
    }
    currentUser = { name, phone, email: '' };
    save(STORAGE_KEYS.user, currentUser);
    $('accountNote').textContent = `Account created. Welcome, ${name.split(' ')[0]}!`;
    $('accountNote').className = 'account-note success';
    toast('Account created successfully.', 'success');
    updateAccountIcon();
    setTimeout(closeAccount, 900);
  }

  function updateAccountIcon() {
    const btn = $('accountBtn');
    if (currentUser && currentUser.name) {
      btn.title = 'Signed in as ' + currentUser.name;
      btn.style.color = 'var(--green-700)';
    } else {
      btn.title = 'Account';
      btn.style.color = '';
    }
  }

  // ---------------------------
  // Filters / Search / Sort
  // ---------------------------
  function setFilter(filter) {
    activeFilter = filter;
    visibleCount = 8;
    qsa('.filter-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderProducts();
  }

  function scrollToShop() {
    const shop = $('shop');
    if (shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleGlobalSearch(value) {
    searchQuery = value.trim();
    $('shopSearch').value = value;
    visibleCount = 8;
    // If searching, show all categories so results aren't hidden
    if (searchQuery) {
      activeFilter = 'all';
      qsa('.filter-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === 'all'));
    }
    renderProducts();
    if (searchQuery) scrollToShop();
  }

  // ---------------------------
  // Info / Policy modal
  // ---------------------------
  const INFO_CONTENT = {
    shipping: {
      title: 'Shipping & Delivery',
      body: `
        <p>We offer fast and reliable local delivery across Morena.</p>
        <h4>Delivery</h4>
        <ul>
          <li><strong>Free delivery</strong> on orders above ₹1999 within Morena.</li>
          <li>A flat delivery charge of ₹99 applies to orders below ₹1999.</li>
          <li>Local orders are typically delivered within 1-3 working days.</li>
        </ul>
        <h4>Order Confirmation</h4>
        <p>After placing your order, our team will contact you on phone/WhatsApp to confirm availability, size, and delivery details.</p>
      `
    },
    returns: {
      title: 'Exchange & Returns',
      body: `
        <p>We want you to love what you buy from Libaas.</p>
        <h4>Exchange</h4>
        <ul>
          <li>Size exchange is available within 3 days of purchase/delivery.</li>
          <li>Items must be unused, unwashed, and with original tags.</li>
        </ul>
        <h4>Returns</h4>
        <ul>
          <li>Returns are accepted for defective or incorrect items.</li>
          <li>Please contact us within 48 hours of receiving the item.</li>
        </ul>
        <p>For help, call or WhatsApp us at <a href="tel:9981410171" style="color:var(--green-700);font-weight:600;">9981410171</a>.</p>
      `
    },
    privacy: {
      title: 'Privacy Policy',
      body: `
        <p>Libaas Family Wear Showroom respects your privacy.</p>
        <h4>Information We Collect</h4>
        <p>When you place an order or contact us, we may collect your name, phone number, email, and delivery address to process your order and communicate with you.</p>
        <h4>How We Use It</h4>
        <ul>
          <li>To confirm and deliver your orders.</li>
          <li>To respond to your enquiries.</li>
          <li>To share updates if you subscribe to our newsletter.</li>
        </ul>
        <p>We do not sell your personal information. This demo website stores cart/wishlist data locally in your browser.</p>
      `
    }
  };

  function openInfo(key) {
    const info = INFO_CONTENT[key];
    if (!info) return;
    $('infoTitle').textContent = info.title;
    $('infoBody').innerHTML = info.body;
    openOverlay($('infoOverlay'));
  }
  function closeInfo() { closeOverlay($('infoOverlay')); }
  // ---------------------------
  // Events
  // ---------------------------
  function bindEvents() {
    // Header / nav
    $('searchToggle').addEventListener('click', () => {
      const bar = $('searchBar');
      bar.classList.toggle('open');
      if (bar.classList.contains('open')) $('globalSearch').focus();
    });
    $('searchClose').addEventListener('click', () => {
      $('searchBar').classList.remove('open');
      $('globalSearch').value = '';
      handleGlobalSearch('');
    });
    $('globalSearch').addEventListener('input', (e) => handleGlobalSearch(e.target.value));
    $('globalSearch').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('searchBar').classList.remove('open');
        $('globalSearch').value = '';
        handleGlobalSearch('');
      }
    });

    $('cartBtn').addEventListener('click', openCart);
    $('cartClose').addEventListener('click', closeCart);
    $('continueShopping').addEventListener('click', () => { closeCart(); scrollToShop(); });
    $('cartOverlay').addEventListener('click', (e) => { if (e.target === $('cartOverlay')) closeCart(); });

    $('wishlistBtn').addEventListener('click', openWishlist);
    $('wishlistClose').addEventListener('click', closeWishlist);
    $('wishlistContinue').addEventListener('click', () => { closeWishlist(); scrollToShop(); });
    $('wishlistOverlay').addEventListener('click', (e) => { if (e.target === $('wishlistOverlay')) closeWishlist(); });

    $('mobileCartBarBtn').addEventListener('click', openCart);

    // Mobile nav
    $('mobileMenuBtn').addEventListener('click', () => {
      $('mainNav').classList.add('open');
      document.body.classList.add('modal-open');
    });
    $('mobileNavClose').addEventListener('click', closeMobileNav);
    qsa('.nav-link').forEach(link => link.addEventListener('click', closeMobileNav));

    function closeMobileNav() {
      $('mainNav').classList.remove('open');
      if (!qsa('.drawer-overlay.open, .modal-overlay.open').length) {
        document.body.classList.remove('modal-open');
      }
    }

    // Close mobile nav when clicking outside (on the nav backdrop area)
    document.addEventListener('click', (e) => {
      const nav = $('mainNav');
      const btn = $('mobileMenuBtn');
      if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) {
        closeMobileNav();
      }
    });

    // Category cards
    qsa('.category-card[data-filter-category]').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.dataset.filterCategory;
        // "wedding" maps to party filter
        setFilter(cat === 'wedding' ? 'party' : cat);
        scrollToShop();
      });
    });

    // Footer filter links
    qsa('[data-footer-filter]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        setFilter(link.dataset.footerFilter);
        scrollToShop();
      });
    });

    // Promo / occasion buttons
    $('exploreWeddingBtn').addEventListener('click', (e) => {
      e.preventDefault();
      setFilter('party');
      scrollToShop();
    });
    $('shopOccasionBtn').addEventListener('click', (e) => {
      e.preventDefault();
      setFilter('party');
      scrollToShop();
    });

    // Filter tabs
    qsa('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => setFilter(tab.dataset.filter));
    });

    // Sort
    $('sortSelect').addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderProducts();
    });

    // Shop search
    $('shopSearch').addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      $('globalSearch').value = e.target.value;
      visibleCount = 8;
      if (searchQuery) {
        activeFilter = 'all';
        qsa('.filter-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === 'all'));
      }
      renderProducts();
    });

    // Load more
    $('loadMoreBtn').addEventListener('click', () => {
      visibleCount += 8;
      renderProducts();
    });

    // Product grid delegation
    $('productGrid').addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-id]');
      if (addBtn) {
        addToCart(addBtn.dataset.addId);
        return;
      }
      const viewBtn = e.target.closest('[data-view-id]');
      if (viewBtn) {
        openQuickView(viewBtn.dataset.viewId);
        return;
      }
      const wishBtn = e.target.closest('[data-wish-id]');
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wishId);
        return;
      }
      // Click on image/name opens quick view
      const card = e.target.closest('.product-card');
      if (card && !e.target.closest('button')) {
        openQuickView(card.dataset.productId);
      }
    });

    // Cart delegation
    $('cartItems').addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) { updateCartQty(inc.dataset.cartInc, inc.dataset.cartSize, 1); return; }
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) { updateCartQty(dec.dataset.cartDec, dec.dataset.cartSize, -1); return; }
      const rem = e.target.closest('[data-cart-remove]');
      if (rem) { removeFromCart(rem.dataset.cartRemove, rem.dataset.cartSize); return; }
    });

    // Wishlist delegation
    $('wishlistItems').addEventListener('click', (e) => {
      const move = e.target.closest('[data-wish-move]');
      if (move) {
        const p = getProduct(move.dataset.wishMove);
        if (p) {
          addToCart(p.id, p.sizes[0], 1);
          // keep in wishlist? remove it for a cleaner flow
          wishlist = wishlist.filter(id => id !== p.id);
          saveWishlist();
          updateBadges();
          renderWishlist();
          renderProducts();
        }
        return;
      }
      const rem = e.target.closest('[data-wish-remove]');
      if (rem) { toggleWishlist(rem.dataset.wishRemove); return; }
    });

    // Quick view
    $('quickViewClose').addEventListener('click', closeQuickView);
    $('quickViewOverlay').addEventListener('click', (e) => { if (e.target === $('quickViewOverlay')) closeQuickView(); });

    $('qvSizes').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size]');
      if (!btn) return;
      quickViewSize = btn.dataset.size;
      renderQuickViewSizes();
    });

    $('qvQtyMinus').addEventListener('click', () => {
      quickViewQty = Math.max(1, quickViewQty - 1);
      $('qvQty').value = quickViewQty;
    });
    $('qvQtyPlus').addEventListener('click', () => {
      quickViewQty = Math.min(10, quickViewQty + 1);
      $('qvQty').value = quickViewQty;
    });
    $('qvQty').addEventListener('input', () => {
      let v = parseInt($('qvQty').value, 10);
      if (isNaN(v) || v < 1) v = 1;
      if (v > 10) v = 10;
      quickViewQty = v;
      $('qvQty').value = v;
    });

    $('qvAddToCart').addEventListener('click', () => {
      if (!quickViewProduct) return;
      addToCart(quickViewProduct.id, quickViewSize, quickViewQty);
    });
    $('qvBuyNow').addEventListener('click', () => {
      if (!quickViewProduct) return;
      addToCart(quickViewProduct.id, quickViewSize, quickViewQty);
      closeQuickView();
      openCheckout();
    });
    $('qvWishlistBtn').addEventListener('click', () => {
      if (!quickViewProduct) return;
      toggleWishlist(quickViewProduct.id);
    });

    // Checkout
    $('checkoutBtn').addEventListener('click', openCheckout);
    $('checkoutClose').addEventListener('click', closeCheckout);
    $('checkoutOverlay').addEventListener('click', (e) => { if (e.target === $('checkoutOverlay')) closeCheckout(); });
    $('checkoutForm').addEventListener('submit', handlePlaceOrder);

    // Success
    $('successClose').addEventListener('click', () => { closeOverlay($('successOverlay')); scrollToShop(); });
    $('successOverlay').addEventListener('click', (e) => { if (e.target === $('successOverlay')) closeOverlay($('successOverlay')); });

    // Account
    $('accountBtn').addEventListener('click', openAccount);
    $('accountClose').addEventListener('click', closeAccount);
    $('accountOverlay').addEventListener('click', (e) => { if (e.target === $('accountOverlay')) closeAccount(); });
    qsa('.account-tab').forEach(btn => btn.addEventListener('click', () => setAccountTab(btn.dataset.accountTab)));
    $('loginForm').addEventListener('submit', handleLogin);
    $('signupForm').addEventListener('submit', handleSignup);

    // Contact form
    $('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('contactName').value.trim();
      const phone = $('contactPhone').value.trim();
      const interest = $('contactInterest').value;
      const message = $('contactMessage').value.trim();
      const note = $('contactNote');
      if (!name || !phone || !message) return;
      // Build WhatsApp link as a practical action
      const wa = `https://wa.me/919981410171?text=${encodeURIComponent(`Hello Libaas Family Wear,\n\nName: ${name}\nPhone: ${phone}\nInterest: ${interest}\nMessage: ${message}`)}`;
      note.textContent = 'Thank you! Opening WhatsApp so you can send your message directly to us.';
      note.className = 'form-note success';
      window.open(wa, '_blank');
      $('contactForm').reset();
      setTimeout(() => { note.textContent = ''; note.className = 'form-note'; }, 6000);
    });

    // Newsletter
    $('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('newsletterEmail').value.trim();
      const note = $('newsletterNote');
      if (!email) return;
      const list = load(STORAGE_KEYS.newsletter, []);
      if (!list.includes(email.toLowerCase())) {
        list.push(email.toLowerCase());
        save(STORAGE_KEYS.newsletter, list);
      }
      note.textContent = 'Thank you for subscribing! We\'ll keep you updated on new arrivals and offers.';
      note.className = 'newsletter-note success';
      $('newsletterForm').reset();
      setTimeout(() => { note.textContent = ''; note.className = 'newsletter-note'; }, 5000);
    });

    // Info modal
    $('infoClose').addEventListener('click', closeInfo);
    $('infoOverlay').addEventListener('click', (e) => { if (e.target === $('infoOverlay')) closeInfo(); });

    // Footer policy links (delegated)
    document.addEventListener('click', (e) => {
      const policyLink = e.target.closest('[data-info]');
      if (policyLink) {
        e.preventDefault();
        openInfo(policyLink.dataset.info);
      }
    });

    // Back to top
    $('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
      $('backToTop').classList.toggle('show', window.scrollY > 600);
    }, { passive: true });

    // Close overlays on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if ($('quickViewOverlay').classList.contains('open')) closeQuickView();
      else if ($('checkoutOverlay').classList.contains('open')) closeCheckout();
      else if ($('successOverlay').classList.contains('open')) closeOverlay($('successOverlay'));
      else if ($('accountOverlay').classList.contains('open')) closeAccount();
      else if ($('infoOverlay').classList.contains('open')) closeInfo();
      else if ($('cartOverlay').classList.contains('open')) closeCart();
      else if ($('wishlistOverlay').classList.contains('open')) closeWishlist();
      else if ($('searchBar').classList.contains('open')) { $('searchBar').classList.remove('open'); }
      else if ($('mainNav').classList.contains('open')) { $('mainNav').classList.remove('open'); document.body.classList.remove('modal-open'); }
    });

    // Smooth anchor handling for in-page links (with header offset)
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = qs(id);
      if (!target) return;
      e.preventDefault();
      const headerH = $('header').offsetHeight + 10;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      // update active nav
      qsa('.nav-link').forEach(n => n.classList.toggle('active', n.getAttribute('href') === id));
    });
  }
  // ---------------------------
  // Init
  // ---------------------------
  function init() {
    // Footer year
    $('year').textContent = new Date().getFullYear();

    // Insert policy links into footer bottom (small, unobtrusive)
    const footerBottomInner = qs('.footer-bottom-inner');
    if (footerBottomInner) {
      const policyWrap = document.createElement('p');
      policyWrap.style.display = 'flex';
      policyWrap.style.gap = '14px';
      policyWrap.style.flexWrap = 'wrap';
      policyWrap.innerHTML = `
        <a href="#" data-info="shipping" style="color:#b9cbc3;text-decoration:underline;text-underline-offset:3px;">Shipping</a>
        <a href="#" data-info="returns" style="color:#b9cbc3;text-decoration:underline;text-underline-offset:3px;">Exchange & Returns</a>
        <a href="#" data-info="privacy" style="color:#b9cbc3;text-decoration:underline;text-underline-offset:3px;">Privacy Policy</a>
      `;
      footerBottomInner.appendChild(policyWrap);
    }

    renderProducts();
    renderCart();
    renderWishlist();
    updateBadges();
    updateAccountIcon();
    bindEvents();

    // Handle hash on load (e.g. #shop)
    if (location.hash) {
      const target = qs(location.hash);
      if (target) {
        setTimeout(() => {
          const headerH = $('header').offsetHeight + 10;
          const top = target.getBoundingClientRect().top + window.scrollY - headerH;
          window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        }, 100);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
