/**
 * Breeze Cafe & Roastery - Menu Showcase Module (Vanilla JS)
 * Fitur:
 * 1. Render dinamis katalog dari window.MENU_DATA dengan batas awal 6 item.
 * 2. Tombol "Show More" menampilkan 6 item berikutnya secara bertahap dan tersembunyi otomatis saat semua tampil.
 * 3. Filter Kategori Interaktif (Semua, Kopi, Pastry, Non-Kopi, Makanan) yang me-reset paginasi ke 6 item.
 * 4. Quick Recipe & Detail Modal lengkap dengan tombol Tambah ke Keranjang & Order WhatsApp.
 */

(function () {
    'use strict';

    const ITEMS_PER_STEP = 6;

    const CATEGORY_LABELS = {
        coffee: 'Artisan Coffee',
        'non-coffee': 'Non-Coffee',
        pastry: 'Pastry & Bakery',
        meals: 'Comfort Meals'
    };

    function formatIDR(price) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(price);
    }

    window.BreezeMenuShowcase = {
        activeFilter: 'all',
        visibleCount: ITEMS_PER_STEP,
        activeModalItemId: null,

        init: function () {
            this.section = document.getElementById('menu');
            if (!this.section) return;

            this.grid = document.getElementById('showcaseGrid');
            this.filterButtons = this.section.querySelectorAll('.menu-filter-btn');
            this.showMoreWrapper = document.getElementById('showcaseShowMoreWrapper');
            this.showMoreBtn = document.getElementById('showcaseShowMoreBtn');
            this.countStatus = document.getElementById('showcaseCountStatus');

            this.detailModal = document.getElementById('menuDetailModal');
            this.closeModalBtn = document.getElementById('closeMenuModalBtn');
            this.modalAddCartBtn = document.getElementById('showcaseModalAddCartBtn');

            this.renderGrid();
            this.setupFilters();
            this.setupShowMore();
            this.setupDetailModal();
        },

        getFilteredItems: function () {
            const allItems = window.MENU_DATA || [];
            if (this.activeFilter === 'all') return allItems;
            return allItems.filter(item => item.category === this.activeFilter);
        },

        renderGrid: function () {
            if (!this.grid) return;

            const filtered = this.getFilteredItems();
            const itemsToShow = filtered.slice(0, this.visibleCount);

            this.grid.innerHTML = itemsToShow.map(item => `
                <div class="showcase-card bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-breeze-200/70 transition-all duration-300 flex flex-col group">
                    <div class="relative h-64 overflow-hidden bg-breeze-100">
                        <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        ${item.badge ? `
                            <div class="absolute top-4 left-4 bg-espresso/85 backdrop-blur-md text-breeze-100 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                                ${item.badge}
                            </div>
                        ` : ''}
                        <div class="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-espresso text-[11px] font-bold px-2.5 py-1 rounded-lg">
                            ${item.temperature}
                        </div>
                    </div>
                    <div class="p-6 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex items-start justify-between gap-2 mb-2">
                                <h3 class="font-serif font-bold text-xl text-espresso group-hover:text-breeze-700 transition-colors">
                                    ${item.name}
                                </h3>
                                <span class="font-bold text-base text-breeze-800 shrink-0">${formatIDR(item.price)}</span>
                            </div>
                            <p class="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
                                ${item.shortDesc}
                            </p>
                            <div class="flex flex-wrap gap-1.5 mb-4">
                                ${(item.flavorNotes || []).slice(0, 2).map(note => `
                                    <span class="text-[10px] bg-breeze-100 text-breeze-800 px-2 py-0.5 rounded-md font-medium">${note}</span>
                                `).join('')}
                            </div>
                        </div>
                        <div class="pt-4 border-t border-breeze-100 flex items-center justify-between gap-2">
                            <button type="button" data-open-menu-detail="${item.id}" class="open-menu-modal-btn text-xs font-semibold text-breeze-700 hover:text-breeze-900 flex items-center gap-1.5 py-1.5">
                                <i data-lucide="info" class="w-3.5 h-3.5"></i>
                                <span>Detail & Resep</span>
                            </button>
                            <button type="button" data-add-to-cart="${item.id}" class="inline-flex items-center gap-1.5 bg-breeze-600 hover:bg-breeze-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-all hover:scale-105 shadow-sm">
                                <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i>
                                <span class="add-cart-label">+ Keranjang</span>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            // Update status and Show More button visibility
            if (this.countStatus) {
                this.countStatus.innerText = `Menampilkan ${itemsToShow.length} dari ${filtered.length} menu`;
            }

            if (this.showMoreWrapper && this.showMoreBtn) {
                const remaining = filtered.length - itemsToShow.length;
                if (remaining > 0) {
                    const nextBatch = Math.min(ITEMS_PER_STEP, remaining);
                    this.showMoreBtn.querySelector('.show-more-text').innerText = `Show More (+${nextBatch} Menu Lainnya)`;
                    this.showMoreWrapper.classList.remove('hidden');
                } else {
                    this.showMoreWrapper.classList.add('hidden');
                }
            }

            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        },

        setupFilters: function () {
            if (!this.filterButtons.length) return;

            this.filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const category = btn.getAttribute('data-filter');
                    if (this.activeFilter === category) return;
                    this.activeFilter = category;
                    this.visibleCount = ITEMS_PER_STEP;

                    this.filterButtons.forEach(b => {
                        b.classList.remove('bg-breeze-700', 'text-white', 'shadow-md');
                        b.classList.add('bg-white', 'text-espresso', 'border-breeze-200');
                    });
                    btn.classList.add('bg-breeze-700', 'text-white', 'shadow-md');
                    btn.classList.remove('bg-white', 'text-espresso', 'border-breeze-200');

                    this.renderGrid();
                });
            });
        },

        setupShowMore: function () {
            if (!this.showMoreBtn) return;

            this.showMoreBtn.addEventListener('click', () => {
                this.visibleCount += ITEMS_PER_STEP;
                this.renderGrid();
            });
        },

        setupDetailModal: function () {
            if (!this.detailModal) return;

            this.section.addEventListener('click', (e) => {
                const trigger = e.target.closest('[data-open-menu-detail]');
                if (!trigger) return;
                e.preventDefault();
                const itemId = trigger.getAttribute('data-open-menu-detail');
                const item = (window.MENU_DATA || []).find(m => m.id === itemId);
                if (item) this.populateAndOpenModal(item);
            });

            if (this.modalAddCartBtn) {
                this.modalAddCartBtn.addEventListener('click', () => {
                    if (this.activeModalItemId && window.BreezeCart) {
                        window.BreezeCart.addItem(this.activeModalItemId, 1);
                        const span = this.modalAddCartBtn.querySelector('span');
                        if (span) {
                            const orig = span.innerText;
                            span.innerText = '✓ Ditambahkan ke Keranjang!';
                            setTimeout(() => { span.innerText = orig; }, 1200);
                        }
                    }
                });
            }

            if (this.closeModalBtn) {
                this.closeModalBtn.addEventListener('click', () => this.closeModal());
            }

            this.detailModal.addEventListener('click', (e) => {
                if (e.target === this.detailModal) this.closeModal();
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !this.detailModal.classList.contains('hidden')) {
                    this.closeModal();
                }
            });
        },

        populateAndOpenModal: function (item) {
            this.activeModalItemId = item.id;

            const modalImg = document.getElementById('showcaseModalImg');
            const modalTitle = document.getElementById('showcaseModalTitle');
            const modalPrice = document.getElementById('showcaseModalPrice');
            const modalCat = document.getElementById('showcaseModalCategory');
            const modalDetails = document.getElementById('showcaseModalDetails');
            const modalTemp = document.getElementById('showcaseModalTemp');
            const modalCaffeine = document.getElementById('showcaseModalCaffeine');
            const modalBadge = document.getElementById('showcaseModalBadge');
            const modalNotes = document.getElementById('showcaseModalNotes');
            const modalOrderBtn = document.getElementById('showcaseModalOrderBtn');

            if (modalImg) {
                modalImg.src = item.image;
                modalImg.alt = item.name;
            }
            if (modalTitle) modalTitle.innerText = item.name;
            if (modalPrice) modalPrice.innerText = formatIDR(item.price);
            if (modalCat) modalCat.innerText = CATEGORY_LABELS[item.category] || item.category;
            if (modalDetails) modalDetails.innerText = item.details || item.shortDesc;
            if (modalTemp) modalTemp.innerText = item.temperature || 'Dingin / Hangat';
            if (modalCaffeine) modalCaffeine.innerText = item.caffeine || 'Standar';

            if (modalBadge) {
                modalBadge.innerHTML = item.badge
                    ? `<span class="bg-espresso/85 backdrop-blur-md text-breeze-100 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">${item.badge}</span>`
                    : '';
            }

            if (modalNotes) {
                modalNotes.innerHTML = (item.flavorNotes || []).map(n => `
                    <span class="inline-block bg-breeze-100 text-breeze-800 text-xs font-semibold px-2.5 py-1 rounded-lg">
                        • ${n}
                    </span>
                `).join('');
            }

            if (modalOrderBtn) {
                const message = encodeURIComponent(`Halo Breeze Cafe, saya ingin memesan ${item.name} (${formatIDR(item.price)})`);
                modalOrderBtn.href = `https://wa.me/6289528935587?text=${message}`;
            }

            this.detailModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';

            const cardBox = document.getElementById('showcaseModalBox');
            if (cardBox) {
                requestAnimationFrame(() => {
                    cardBox.classList.remove('scale-95');
                    cardBox.classList.add('scale-100');
                });
            }

            if (window.lucide) window.lucide.createIcons();
        },

        closeModal: function () {
            const cardBox = document.getElementById('showcaseModalBox');
            if (cardBox) {
                cardBox.classList.remove('scale-100');
                cardBox.classList.add('scale-95');
            }

            setTimeout(() => {
                this.detailModal.classList.add('hidden');
                document.body.style.overflow = '';
            }, 150);
        }
    };
})();
