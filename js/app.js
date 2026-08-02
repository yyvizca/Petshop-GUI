/* ============================================
   DJ's Petshop - Inventory Management System
   Application Logic
   ============================================ */

// =============================================
// Navigation
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSidebarToggle();
    initSettingsNav();
    initPOS();
    initLoginForm();
});

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    const pageSections = document.querySelectorAll('.page-section');
    const pageTitle = document.getElementById('page-title');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            navigateTo(page);
        });
    });

    // Make navigateTo globally accessible
    window.navigateTo = function(page) {
        // Update nav items
        document.querySelectorAll('.nav-item[data-page]').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === page) {
                item.classList.add('active');
            }
        });

        // Update page sections
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById('page-' + page);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Update page title
        const activeNav = document.querySelector('.nav-item.active');
        if (activeNav) {
            const navText = activeNav.querySelector('span');
            if (navText) {
                pageTitle.textContent = navText.textContent;
            }
        }

        // Close mobile sidebar
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('open');

        // Scroll to top
        document.getElementById('page-content').scrollTop = 0;
    };
}

function initSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const mobileToggle = document.getElementById('mobile-sidebar-toggle');
    const sidebar = document.getElementById('sidebar');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar on outside click (mobile)
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

function initSettingsNav() {
    const settingsNavItems = document.querySelectorAll('.settings-nav-item');
    const settingsPanels = document.querySelectorAll('.settings-panel');

    settingsNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.dataset.settings;

            settingsNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            settingsPanels.forEach(panel => panel.classList.remove('active'));
            const targetPanel = document.getElementById('settings-' + target);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// =============================================
// Login / Logout
// =============================================
const DEMO_USERS = [
    { email: 'admin@djpetshop.com', password: 'admin123', name: 'Admin User', role: 'Administrator' },
    { email: 'cashier@djpetshop.com', password: 'cashier123', name: 'Cashier 1', role: 'Cashier' },
    { email: 'inventory@djpetshop.com', password: 'inventory123', name: 'Inventory Staff', role: 'Inventory Staff' }
];

function handleLogin(e) {
    e.preventDefault();
    e.stopPropagation();
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    const errorBox = document.getElementById('login-error');

    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    // Validate against demo accounts
    const user = DEMO_USERS.find(u => u.email === email && u.password === password);

    if (user) {
        // Hide error if previously shown
        if (errorBox) errorBox.style.display = 'none';

        // Update sidebar user info
        const userNameEl = document.querySelector('.user-name');
        const userRoleEl = document.querySelector('.user-role');
        if (userNameEl) userNameEl.textContent = user.name;
        if (userRoleEl) userRoleEl.textContent = user.role;

        // Update topbar avatar
        const avatarImg = document.querySelector('.topbar-user img');
        if (avatarImg) {
            avatarImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=e0e0e0&color=333&size=32`;
        }

        loginScreen.classList.remove('active');
        mainApp.classList.add('active');
    } else {
        // Show error message
        if (errorBox) errorBox.style.display = 'flex';
        document.getElementById('password').value = '';
        document.getElementById('password').focus();
    }
    return false;
}

function fillCredentials(email, password) {
    document.getElementById('email').value = email;
    document.getElementById('password').value = password;
    const errorBox = document.getElementById('login-error');
    if (errorBox) errorBox.style.display = 'none';
}

function showForgotHint(e) {
    e.preventDefault();
    const hint = document.getElementById('forgot-hint');
    if (hint) {
        hint.style.display = hint.style.display === 'none' ? 'block' : 'none';
    }
}

function handleLogout() {
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');

    mainApp.classList.remove('active');
    loginScreen.classList.add('active');

    // Clear form
    document.getElementById('login-form').reset();
}

// Bind the login form submit event reliably
function initLoginForm() {
    const form = document.getElementById('login-form');
    if (form) {
        // Remove any existing handlers and attach a fresh one
        form.onsubmit = function(e) {
            e.preventDefault(); // Always stop the page refresh
            handleLogin(e);
            return false;
        };
    }

    // Also handle the Sign In button click directly (belt & suspenders)
    const signInBtn = form ? form.querySelector('button[type="submit"]') : null;
    if (signInBtn) {
        signInBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            handleLogin(e);
            return false;
        });
    }
}

// =============================================
// Modal Management
// =============================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
        });
        document.body.style.overflow = '';
    }
});

// =============================================
// POS System (Poultry Shop Style Calculator)
// =============================================
let posCart = {}; // { id: { id, name, price, qty, unit_type, max_stock } }
let modalProduct = { id: 0, name: '', pricePiece: 0, priceKg: 0, maxStock: 0 };

const posProducts = [
    { id: 1, name: 'Pediree Adult 1kg', category: 'Dog Food', pricePiece: 0, priceKg: 140, stock: 45 },
    { id: 2, name: 'Whiskas Cat Food 1kg', category: 'Cat Food', pricePiece: 0, priceKg: 150, stock: 2 },
    { id: 3, name: 'Bird Seed Mix 1kg', category: 'Bird Food', pricePiece: 0, priceKg: 65, stock: 10 },
    { id: 4, name: 'Tetra Fish Flakes 1kg', category: 'Fish Food', pricePiece: 0, priceKg: 95, stock: 8 },
    { id: 5, name: 'Multivitamin for Dogs 1kg', category: 'Pet Vitamins', pricePiece: 0, priceKg: 140, stock: 25 },
    { id: 6, name: 'Dog Chew Toy', category: 'Toys', pricePiece: 75, priceKg: 0, stock: 34 },
    { id: 7, name: 'Pet Shampoo 250ml', category: 'Shampoo', pricePiece: 180, priceKg: 0, stock: 15 },
    { id: 8, name: 'Cat Litter 10L', category: 'Accessories', pricePiece: 220, priceKg: 0, stock: 22 },
    { id: 9, name: 'Aozi Dog Adult 1kg', category: 'Dog Food', pricePiece: 0, priceKg: 170, stock: 28 },
    { id: 10, name: 'Aozi Dog Puppy 1kg', category: 'Dog Food', pricePiece: 0, priceKg: 180, stock: 16 },
    { id: 11, name: 'Aozi Cat Adult 1kg', category: 'Cat Food', pricePiece: 0, priceKg: 160, stock: 31 },
    { id: 12, name: 'Top Breed Puppy 1kg', category: 'Dog Food', pricePiece: 0, priceKg: 85, stock: 42 },
    { id: 13, name: 'Top Breed Adult 1kg', category: 'Dog Food', pricePiece: 0, priceKg: 90, stock: 37 },
    { id: 14, name: 'Toie Cat 1kg', category: 'Cat Food', pricePiece: 0, priceKg: 100, stock: 19 },
    { id: 15, name: 'Nutricare Tuna 1kg', category: 'Cat Food', pricePiece: 0, priceKg: 100, stock: 24 }
];

function initPOS() {
    if (document.getElementById('posProductsGrid')) {
        renderPosProducts();
        initPosFilters();
        renderPosCart();
    }
}

function renderPosProducts() {
    const grid = document.getElementById('posProductsGrid');
    if (!grid) return;

    let html = '';
    posProducts.forEach(p => {
        const priceTags = [];
        if (p.pricePiece > 0) {
            priceTags.push(`<span class="price-tag">Piece: ₱${p.pricePiece.toFixed(2)}</span>`);
        }
        if (p.priceKg > 0) {
            priceTags.push(`<span class="price-tag">Kg: ₱${p.priceKg.toFixed(2)}</span>`);
        }
        const stockLabel = p.priceKg > 0 ? `${p.stock}kg` : p.stock;

        html += `
            <div class="pos-product-card" data-name="${p.name.toLowerCase()}" data-category="${p.category.toLowerCase()}">
                <div class="pos-product-info">
                    <div class="pos-product-name">${p.name}</div>
                    <div class="pos-product-category">${p.category}</div>
                    <div class="pos-product-prices">${priceTags.join(' ')}</div>
                    <div class="pos-product-stock">Stock: ${stockLabel}</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="openAddToCartModal(${p.id})">
                    <i class="fas fa-plus"></i> Add
                </button>
            </div>
        `;
    });

    grid.innerHTML = html;
}

function initPosFilters() {
    const searchInput = document.getElementById('posSearch');
    const chips = document.querySelectorAll('#posCategoryFilter .chip');
    const grid = document.getElementById('posProductsGrid');

    function filterProducts() {
        const term = searchInput ? searchInput.value.toLowerCase() : '';
        const activeChip = document.querySelector('#posCategoryFilter .chip.active');
        const cat = activeChip ? activeChip.dataset.category : '';
        const cards = grid.querySelectorAll('.pos-product-card');

        cards.forEach(card => {
            const name = card.dataset.name;
            const category = card.dataset.category;
            const matchesSearch = name.includes(term);
            const matchesCat = cat === '' || category.includes(cat);
            card.style.display = matchesSearch && matchesCat ? '' : 'none';
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keyup', filterProducts);
    }

    chips.forEach(chip => {
        chip.addEventListener('click', function() {
            chips.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            filterProducts();
        });
    });
}

// ====== Add to Cart Modal ======
function openAddToCartModal(id) {
    const product = posProducts.find(p => p.id === id);
    if (!product) return;

    modalProduct = {
        id: product.id,
        name: product.name,
        pricePiece: product.pricePiece,
        priceKg: product.priceKg,
        maxStock: product.stock
    };

    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalStockQty').textContent = product.priceKg > 0 ? `${product.stock}kg` : product.stock;

    let pricesHtml = '';
    if (product.pricePiece > 0) {
        pricesHtml += `<span class="price-tag">Piece: ₱${product.pricePiece.toFixed(2)}</span> `;
    }
    if (product.priceKg > 0) {
        pricesHtml += `<span class="price-tag">Kg: ₱${product.priceKg.toFixed(2)}</span> `;
    }
    document.getElementById('modalProductPrices').innerHTML = pricesHtml;

    // Set unit type options based on available prices
    const unitSelect = document.getElementById('modalUnitType');
    if (product.pricePiece > 0 && product.priceKg > 0) {
        unitSelect.innerHTML = '<option value="piece">Per Piece</option><option value="kg">Per Kilogram</option>';
    } else if (product.priceKg > 0) {
        unitSelect.innerHTML = '<option value="kg">Per Kilogram</option>';
    } else {
        unitSelect.innerHTML = '<option value="piece">Per Piece</option>';
    }

    document.getElementById('modalQty').value = '1';
    document.getElementById('modalAmount').value = '';
    document.getElementById('budgetCalculatorResult').innerHTML = '';
    document.getElementById('modalPreviewText').innerHTML = '—';
    updateModalAmount();
    openModal('add-to-cart-modal');
}

function getModalPrice() {
    const unitType = document.getElementById('modalUnitType').value;
    return unitType === 'kg' ? modalProduct.priceKg : modalProduct.pricePiece;
}

function updateModalPrice() {
    document.getElementById('modalAmount').value = '';
    document.getElementById('budgetCalculatorResult').innerHTML = '';
    updateModalAmount();
}

function updateModalAmount() {
    const qty = parseFloat(document.getElementById('modalQty').value) || 0;
    const price = getModalPrice();
    const amount = qty * price;
    document.getElementById('modalAmount').value = amount > 0 ? amount.toFixed(2) : '';
    document.getElementById('budgetCalculatorResult').innerHTML = '';
    updateModalPreview();
}

function updateModalFromAmount() {
    const amount = parseFloat(document.getElementById('modalAmount').value) || 0;
    const price = getModalPrice();

    if (price > 0 && amount > 0) {
        const maxQty = amount / price;
        document.getElementById('modalQty').value = maxQty.toFixed(3);

        // Show budget calculator result
        const resultDiv = document.getElementById('budgetCalculatorResult');
        const unitType = document.getElementById('modalUnitType').value;
        const unitLabel = unitType === 'kg' ? 'kg' : 'pc(s)';
        const availableStock = modalProduct.maxStock;
        const purchasableQty = Math.min(maxQty, availableStock);

        resultDiv.innerHTML = `
            <div class="budget-result-card">
                <div class="budget-result-title">💰 Budget Calculator</div>
                <div class="budget-result-detail">Your budget: <strong>₱${amount.toFixed(2)}</strong></div>
                <div class="budget-result-detail">Unit price: <strong>₱${price.toFixed(2)}</strong> per ${unitLabel}</div>
                <div class="budget-result-detail">Max purchasable: <strong>${purchasableQty.toFixed(3)} ${unitLabel}</strong></div>
                ${maxQty > availableStock ? `<div class="budget-result-warning">⚠️ Limited by stock: ${availableStock} available</div>` : ''}
            </div>
        `;
    } else {
        document.getElementById('budgetCalculatorResult').innerHTML = '';
    }

    updateModalPreview();
}

function updateModalPreview() {
    const qty = parseFloat(document.getElementById('modalQty').value) || 0;
    const price = getModalPrice();
    const amount = qty * price;
    const previewEl = document.getElementById('modalPreviewText');
    const unitType = document.getElementById('modalUnitType').value;
    const unitLabel = unitType === 'kg' ? 'kg' : 'pc';

    if (qty > 0 && price > 0) {
        previewEl.innerHTML = `${qty.toFixed(unitType === 'kg' ? 3 : 0)} ${unitLabel} × ₱${price.toFixed(2)} = <strong>₱${amount.toFixed(2)}</strong>`;
    } else {
        previewEl.innerHTML = '—';
    }
}

function addToCart() {
    const qty = parseFloat(document.getElementById('modalQty').value) || 0;
    const unitType = document.getElementById('modalUnitType').value;
    const price = getModalPrice();

    if (qty <= 0) {
        alert('Please enter a valid quantity.');
        return;
    }
    if (price <= 0) {
        alert('This product has no price set for the selected unit type.');
        return;
    }
    if (qty > modalProduct.maxStock) {
        alert(`Not enough stock. Available: ${modalProduct.maxStock}`);
        return;
    }

    const id = String(modalProduct.id);
    if (posCart[id]) {
        posCart[id].qty += qty;
        posCart[id].max_stock = modalProduct.maxStock;
    } else {
        posCart[id] = {
            id: modalProduct.id,
            name: modalProduct.name,
            price: price,
            qty: qty,
            unit_type: unitType,
            max_stock: modalProduct.maxStock
        };
    }

    renderPosCart();
    closeModal('add-to-cart-modal');
}

function removeFromPosCart(id) {
    delete posCart[String(id)];
    renderPosCart();
}

function updatePosCartQty(id, delta) {
    id = String(id);
    if (!posCart[id]) return;
    posCart[id].qty += delta;
    if (posCart[id].qty <= 0.001) {
        delete posCart[id];
    }
    renderPosCart();
}

function renderPosCart() {
    const cartItemsEl = document.getElementById('posCartItems');
    const subtotalEl = document.getElementById('posSubtotal');
    const totalEl = document.getElementById('posTotal');
    const countEl = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('posCheckoutBtn');

    if (!cartItemsEl) return;

    const ids = Object.keys(posCart);

    if (ids.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Cart is empty</p>
            </div>
        `;
        if (subtotalEl) subtotalEl.textContent = '₱0.00';
        if (totalEl) totalEl.textContent = '₱0.00';
        if (countEl) countEl.textContent = '0 items';
        if (checkoutBtn) checkoutBtn.disabled = true;
        return;
    }

    let total = 0;
    let itemCount = 0;
    let html = '';

    ids.forEach(id => {
        const item = posCart[id];
        const subtotal = item.price * item.qty;
        total += subtotal;
        itemCount += item.qty;
        const unitLabel = item.unit_type === 'kg' ? 'kg' : 'pc';

        html += `
            <div class="pos-cart-item">
                <div class="pos-cart-item-info">
                    <div class="pos-cart-item-name">${escapeHtml(item.name)}</div>
                    <div class="pos-cart-item-price">₱${item.price.toFixed(2)} / ${unitLabel}</div>
                </div>
                <div class="pos-cart-item-controls">
                    <button class="btn-qty-sm" onclick="updatePosCartQty('${id}', ${unitLabel === 'kg' ? -0.1 : -1})"><i class="fas fa-minus"></i></button>
                    <span class="pos-cart-qty">${item.qty.toFixed(unitLabel === 'kg' ? 3 : 0)} ${unitLabel}</span>
                    <button class="btn-qty-sm" onclick="updatePosCartQty('${id}', ${unitLabel === 'kg' ? 0.1 : 1})"><i class="fas fa-plus"></i></button>
                </div>
                <div class="pos-cart-item-subtotal">₱${subtotal.toFixed(2)}</div>
                <button class="btn-remove-sm" onclick="removeFromPosCart('${id}')" title="Remove">&times;</button>
            </div>
        `;
    });

    cartItemsEl.innerHTML = html;
    if (subtotalEl) subtotalEl.textContent = `₱${total.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `₱${total.toFixed(2)}`;
    if (countEl) countEl.textContent = itemCount.toFixed(1) + ' units';
    if (checkoutBtn) checkoutBtn.disabled = false;
}

// ====== Checkout ======
function openPosCheckout() {
    const ids = Object.keys(posCart);
    if (ids.length === 0) return;

    let total = 0;
    let summaryHtml = '<div class="checkout-items-list">';
    ids.forEach(id => {
        const item = posCart[id];
        const subtotal = item.price * item.qty;
        total += subtotal;
        const unitLabel = item.unit_type === 'kg' ? 'kg' : 'pc';
        summaryHtml += `
            <div class="checkout-item-row">
                <span>${escapeHtml(item.name)} × ${item.qty.toFixed(unitLabel === 'kg' ? 3 : 0)} ${unitLabel}</span>
                <span>₱${subtotal.toFixed(2)}</span>
            </div>
        `;
    });
    summaryHtml += '</div>';

    document.getElementById('checkoutSummary').innerHTML = summaryHtml;
    document.getElementById('checkoutTotalAmount').textContent = total.toFixed(2);
    document.getElementById('checkoutPayment').value = '';
    document.getElementById('checkoutChangeAmount').textContent = '₱0.00';
    document.getElementById('checkoutChangeAmount').style.color = '';

    openModal('pos-checkout-modal');
}

function calcCheckoutChange() {
    const total = parseFloat(document.getElementById('checkoutTotalAmount').textContent) || 0;
    const payment = parseFloat(document.getElementById('checkoutPayment').value) || 0;
    const change = payment - total;
    const changeEl = document.getElementById('checkoutChangeAmount');

    if (change >= 0) {
        changeEl.textContent = '₱' + change.toFixed(2);
        changeEl.style.color = '#2e7d32';
    } else {
        changeEl.textContent = '₱0.00';
        changeEl.style.color = '#c0392b';
    }
}

function completePosSale() {
    const total = parseFloat(document.getElementById('checkoutTotalAmount').textContent) || 0;
    const payment = parseFloat(document.getElementById('checkoutPayment').value) || 0;
    const change = payment - total;

    if (total <= 0) {
        alert('Cart is empty.');
        return;
    }
    if (payment < total) {
        alert('Insufficient payment. Please enter a valid amount.');
        return;
    }

    // Show success message
    const receiptNum = 'RCP-' + Date.now().toString().slice(-6);
    document.getElementById('saleSuccessMessage').innerHTML =
        `Receipt #${receiptNum}<br>Total: ₱${total.toFixed(2)} | Payment: ₱${payment.toFixed(2)} | Change: ₱${change.toFixed(2)}`;

    openModal('sale-success-modal');
    closeModal('pos-checkout-modal');

    // Clear cart
    posCart = {};
    renderPosCart();
}

// ====== Utilities ======
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// =============================================
// Global Search
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.trim().toLowerCase();
            if (query.length > 2) {
                // Simple search highlight - in production this would query a backend
                console.log('Searching for:', query);
            }
        });
    }
});

// =============================================
// Window Resize Handler
// =============================================
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
document.getElementById('sidebar').classList.remove('open');
}
});

