/**
 * Breeze Cafe & Roastery - Shopping Cart Module (Vanilla JS)
 * Fitur:
 * 1. State keranjang tersimpan di localStorage ('breeze_cart_v1') sehingga bertahan saat refresh & pindah halaman.
 * 2. Tambah item dari katalog, tambah/kurangi kuantitas (+ / -), hapus item, dan kosongkan keranjang.
 * 3. Perhitungan otomatis total kuantitas dan subtotal/total harga dalam format IDR.
 * 4. Panel/Modal Keranjang interaktif (buka/tutup lewat tombol Keranjang di header, klik luar, atau Escape).
 * 5. Integrasi Checkout langsung ke format pesan WhatsApp terstruktur.
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'breeze_cart_v1';

    function formatIDR(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(amount || 0);
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    window.BreezeCart = {
        items: [],
        isOpen: false,

        init: function () {
            this.loadFromStorage();
            this.injectCartModal();
            this.bindGlobalEvents();
            this.renderCartUI();
        },

        loadFromStorage: function () {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) {
                    this.items = [];
                    return;
                }
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    this.items = parsed.filter(item =>
                        item && typeof item.id === 'string' && typeof item.price === 'number' && item.quantity > 0
                    );
                } else {
                    this.items = [];
                }
            } catch (e) {
                this.items = [];
            }
        },

        saveToStorage: function () {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
            } catch (e) {
                // Ignore storage quota errors
            }
        },

        resolveItemData: function (itemOrId) {
            if (typeof itemOrId === 'string') {
                const catalog = window.MENU_DATA || [];
                return catalog.find(m => m.id === itemOrId) || null;
            }
            return itemOrId && itemOrId.id ? itemOrId : null;
        },

        addItem: function (itemOrId, qty) {
            const addQty = Math.max(1, parseInt(qty, 10) || 1);
            const product = this.resolveItemData(itemOrId);
            if (!product) return false;

            const existing = this.items.find(i => i.id === product.id);
            if (existing) {
                existing.quantity += addQty;
            } else {
                this.items.push({
                    id: product.id,
                    name: product.name,
                    category: product.category || 'menu',
                    price: Number(product.price) || 0,
                    image: product.image || '',
                    quantity: addQty
                });
            }

            this.saveToStorage();
            this.renderCartUI();
            return true;
        },

        updateQuantity: function (id, delta) {
            const idx = this.items.findIndex(i => i.id === id);
            if (idx === -1) return;

            this.items[idx].quantity += delta;
            if (this.items[idx].quantity <= 0) {
                this.items.splice(idx, 1);
            }

            this.saveToStorage();
            this.renderCartUI();
        },

        removeItem: function (id) {
            this.items = this.items.filter(i => i.id !== id);
            this.saveToStorage();
            this.renderCartUI();
        },

        clearCart: function () {
            this.items = [];
            this.saveToStorage();
            this.renderCartUI();
        },

        getTotalQuantity: function () {
            return this.items.reduce((sum, item) => sum + item.quantity, 0);
        },

        getSubtotal: function () {
            return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },

        injectCartModal: function () {
            if (document.getElementById('cartModalOverlay')) return;

            const wrapper = document.createElement('div');
            wrapper.innerHTML = `
                <div id="cartModalOverlay" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="cartModalTitle">
                    <div class="bg-white text-espresso rounded-3xl max-w-lg w-full max-h-[88vh] flex flex-col shadow-2xl border border-breeze-200 overflow-hidden">
                        <!-- Header -->
                        <div class="bg-espresso text-white px-6 py-5 flex items-center justify-between border-b border-white/10">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-breeze-500/20 border border-breeze-400/30 flex items-center justify-center text-breeze-300">
                                    <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                                </div>
                                <div>
                                    <h3 id="cartModalTitle" class="font-serif font-bold text-lg sm:text-xl">Keranjang Pesanan</h3>
                                    <p class="text-[11px] text-breeze-300" id="cartModalItemCountLabel">0 item dipilih</p>
                                </div>
                            </div>
                            <button type="button" id="closeCartModalBtn" aria-label="Tutup Keranjang" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
                                <i data-lucide="x" class="w-5 h-5"></i>
                            </button>
                        </div>

                        <!-- Cart Items List -->
                        <div id="cartItemsContainer" class="flex-1 overflow-y-auto p-6 space-y-4 bg-breeze-50/40">
                            <!-- Rendered dynamically -->
                        </div>

                        <!-- Empty Cart State -->
                        <div id="cartEmptyState" class="hidden p-10 text-center flex-1 flex flex-col items-center justify-center">
                            <div class="w-16 h-16 rounded-full bg-breeze-100 text-breeze-600 flex items-center justify-center mb-4">
                                <i data-lucide="shopping-bag" class="w-8 h-8"></i>
                            </div>
                            <h4 class="font-serif font-bold text-lg text-espresso mb-1">Keranjang Masih Kosong</h4>
                            <p class="text-xs text-gray-500 max-w-xs mb-5 leading-relaxed">
                                Pilih kopi artisan, pastry hangat, atau hidangan comfort food favorit Anda dari katalog menu kami.
                            </p>
                            <a href="menu.html" id="cartExploreMenuLink" class="inline-flex items-center gap-2 bg-breeze-700 hover:bg-breeze-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors">
                                <span>Jelajahi Katalog Menu</span>
                                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                            </a>
                        </div>

                        <!-- Footer Summary & Checkout -->
                        <div id="cartModalFooter" class="bg-white border-t border-breeze-200 p-6 space-y-4">
                            <div class="space-y-1.5 text-xs sm:text-sm">
                                <div class="flex items-center justify-between text-gray-500">
                                    <span>Total Kuantitas</span>
                                    <span id="cartTotalQtyText" class="font-semibold text-espresso">0 item</span>
                                </div>
                                <div class="flex items-center justify-between text-gray-500">
                                    <span>Subtotal</span>
                                    <span id="cartSubtotalText" class="font-semibold text-espresso">Rp 0</span>
                                </div>
                                <div class="flex items-center justify-between pt-2 border-t border-breeze-100 text-base font-bold text-espresso">
                                    <span>Total Pembayaran</span>
                                    <span id="cartGrandTotalText" class="font-serif text-xl text-breeze-800">Rp 0</span>
                                </div>
                            </div>

                            <div class="flex flex-col sm:flex-row gap-2.5">
                                <button type="button" id="clearCartBtn" class="px-4 py-3 rounded-xl border border-breeze-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-gray-600 text-xs font-semibold transition-colors">
                                    Kosongkan
                                </button>
                                <a id="cartCheckoutWhatsAppBtn" href="#" target="_blank" class="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold py-3 px-5 rounded-xl shadow-lg transition-colors">
                                    <i data-lucide="message-circle" class="w-4 h-4"></i>
                                    <span>Pesan via WhatsApp</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(wrapper.firstElementChild);

            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        },

        bindGlobalEvents: function () {
            document.addEventListener('click', (e) => {
                // Open Cart triggers
                const openTrigger = e.target.closest('[data-open-cart]');
                if (openTrigger) {
                    e.preventDefault();
                    this.openCart();
                    return;
                }

                // Add to cart button triggers
                const addBtn = e.target.closest('[data-add-to-cart]');
                if (addBtn) {
                    e.preventDefault();
                    const itemId = addBtn.getAttribute('data-add-to-cart');
                    const added = this.addItem(itemId, 1);
                    if (added) {
                        const labelEl = addBtn.querySelector('.add-cart-label');
                        if (labelEl) {
                            const orig = labelEl.getAttribute('data-orig') || labelEl.innerText;
                            labelEl.setAttribute('data-orig', orig);
                            labelEl.innerText = '✓ Ditambahkan';
                            addBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
                            addBtn.classList.remove('bg-breeze-500', 'hover:bg-breeze-600', 'bg-breeze-700', 'hover:bg-breeze-800');
                            setTimeout(() => {
                                labelEl.innerText = orig;
                                addBtn.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
                                addBtn.classList.add('bg-breeze-600', 'hover:bg-breeze-700');
                            }, 1100);
                        }
                    }
                    return;
                }

                // Cart item controls
                const decBtn = e.target.closest('[data-cart-dec]');
                if (decBtn) {
                    this.updateQuantity(decBtn.getAttribute('data-cart-dec'), -1);
                    return;
                }

                const incBtn = e.target.closest('[data-cart-inc]');
                if (incBtn) {
                    this.updateQuantity(incBtn.getAttribute('data-cart-inc'), 1);
                    return;
                }

                const delBtn = e.target.closest('[data-cart-remove]');
                if (delBtn) {
                    this.removeItem(delBtn.getAttribute('data-cart-remove'));
                    return;
                }
            });

            const overlay = document.getElementById('cartModalOverlay');
            const closeBtn = document.getElementById('closeCartModalBtn');
            const clearBtn = document.getElementById('clearCartBtn');

            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.closeCart());
            }

            if (overlay) {
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) this.closeCart();
                });
            }

            if (clearBtn) {
                clearBtn.addEventListener('click', () => this.clearCart());
            }

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.closeCart();
                }
            });
        },

        openCart: function () {
            const overlay = document.getElementById('cartModalOverlay');
            if (!overlay) return;
            this.renderCartUI();
            overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            this.isOpen = true;
            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        },

        closeCart: function () {
            const overlay = document.getElementById('cartModalOverlay');
            if (!overlay) return;
            overlay.classList.add('hidden');
            document.body.style.overflow = '';
            this.isOpen = false;
        },

        renderCartUI: function () {
            const totalQty = this.getTotalQuantity();
            const subtotal = this.getSubtotal();

            // Update all header/drawer cart count badges
            document.querySelectorAll('.cart-badge-count').forEach(badge => {
                badge.innerText = totalQty;
                if (totalQty > 0) {
                    badge.classList.remove('hidden');
                    badge.classList.add('inline-flex');
                } else {
                    badge.classList.add('hidden');
                    badge.classList.remove('inline-flex');
                }
            });

            const itemsContainer = document.getElementById('cartItemsContainer');
            const emptyState = document.getElementById('cartEmptyState');
            const footer = document.getElementById('cartModalFooter');
            const countLabel = document.getElementById('cartModalItemCountLabel');
            const totalQtyText = document.getElementById('cartTotalQtyText');
            const subtotalText = document.getElementById('cartSubtotalText');
            const grandTotalText = document.getElementById('cartGrandTotalText');
            const waBtn = document.getElementById('cartCheckoutWhatsAppBtn');

            if (countLabel) countLabel.innerText = `${totalQty} item di keranjang`;
            if (totalQtyText) totalQtyText.innerText = `${totalQty} item`;
            if (subtotalText) subtotalText.innerText = formatIDR(subtotal);
            if (grandTotalText) grandTotalText.innerText = formatIDR(subtotal);

            if (!itemsContainer || !emptyState || !footer) return;

            if (this.items.length === 0) {
                itemsContainer.classList.add('hidden');
                footer.classList.add('hidden');
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            itemsContainer.classList.remove('hidden');
            footer.classList.remove('hidden');

            itemsContainer.innerHTML = this.items.map(item => {
                const lineTotal = item.price * item.quantity;
                return `
                    <div class="bg-white rounded-2xl p-3.5 border border-breeze-200/80 shadow-sm flex items-center gap-3.5">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="w-16 h-16 rounded-xl object-cover bg-breeze-100 shrink-0">
                        <div class="flex-1 min-w-0">
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="font-serif font-bold text-sm text-espresso truncate">${escapeHtml(item.name)}</h4>
                                <button type="button" data-cart-remove="${escapeHtml(item.id)}" aria-label="Hapus ${escapeHtml(item.name)}" class="text-gray-400 hover:text-rose-600 p-1 rounded-lg transition-colors shrink-0">
                                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                            <div class="text-xs text-breeze-700 font-semibold mt-0.5">${formatIDR(item.price)} / item</div>
                            <div class="flex items-center justify-between mt-2.5">
                                <div class="inline-flex items-center gap-1 bg-breeze-100 rounded-xl p-1">
                                    <button type="button" data-cart-dec="${escapeHtml(item.id)}" aria-label="Kurangi jumlah" class="w-7 h-7 rounded-lg bg-white hover:bg-breeze-200 text-espresso font-bold text-sm flex items-center justify-center transition-colors">-</button>
                                    <span class="w-7 text-center text-xs font-bold text-espresso">${item.quantity}</span>
                                    <button type="button" data-cart-inc="${escapeHtml(item.id)}" aria-label="Tambah jumlah" class="w-7 h-7 rounded-lg bg-white hover:bg-breeze-200 text-espresso font-bold text-sm flex items-center justify-center transition-colors">+</button>
                                </div>
                                <span class="text-xs sm:text-sm font-bold text-espresso">${formatIDR(lineTotal)}</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            if (waBtn) {
                const lines = this.items.map(i => `• ${i.name} (${i.quantity}x) = ${formatIDR(i.price * i.quantity)}`).join('\n');
                const message = `Halo Breeze Cafe & Roastery, saya ingin memesan menu berikut:\n\n${lines}\n\nTotal Kuantitas: ${totalQty} item\nTotal Pembayaran: ${formatIDR(subtotal)}\n\nTerima kasih!`;
                waBtn.href = `https://wa.me/6289528935587?text=${encodeURIComponent(message)}`;
            }

            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        }
    };
})();
