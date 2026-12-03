/**
 * Breeze Cafe & Roastery - Coffee Origins UI Module (Vanilla JS)
 * Menampilkan sub-section "Origin Biji Kopi" (Nusantara & Mancanegara)
 * dengan sistem Tab Filter (Semua, Nusantara, Internasional) dan Grid Responsif (1/2/3 kolom).
 */

(function () {
    'use strict';

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderRoastDots(score) {
        const total = 5;
        let html = '';
        for (let i = 1; i <= total; i++) {
            const active = i <= score;
            html += `<span class="w-2 h-2 rounded-full ${active ? 'bg-breeze-700' : 'bg-breeze-200'}"></span>`;
        }
        return html;
    }

    function createOriginVisualSvg(origin) {
        const isIndo = origin.category === 'nusantara';
        const bgGradient = isIndo
            ? 'from-breeze-900 via-breeze-800 to-espresso'
            : 'from-espresso via-slate-900 to-breeze-950';
        const badgeStyle = isIndo
            ? 'bg-amber-400 text-espresso'
            : 'bg-sky-200 text-slate-900';

        return `
            <div class="relative h-44 bg-gradient-to-br ${bgGradient} p-5 flex flex-col justify-between overflow-hidden">
                <!-- Decorative Topographic SVG Contour & Coffee Bean Illustration -->
                <svg class="absolute -right-6 -bottom-6 w-44 h-44 text-white/10 pointer-events-none" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                    <circle cx="100" cy="100" r="85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
                    <circle cx="100" cy="100" r="62" stroke="currentColor" stroke-width="1"/>
                    <circle cx="100" cy="100" r="40" stroke="currentColor" stroke-width="0.8"/>
                    <!-- Stylized Coffee Bean -->
                    <g transform="translate(68 62) rotate(-22 32 38)">
                        <ellipse cx="32" cy="38" rx="22" ry="31" fill="${escapeHtml(origin.accentColor)}" fill-opacity="0.45" stroke="currentColor" stroke-width="2"/>
                        <path d="M32 9 C24 24, 40 52, 32 67" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
                    </g>
                </svg>

                <!-- Top Row: Region Badge & Process Pill -->
                <div class="relative z-10 flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm ${badgeStyle}">
                        <i data-lucide="${isIndo ? 'map-pin' : 'globe'}" class="w-3 h-3"></i>
                        <span>${escapeHtml(origin.categoryLabel)}</span>
                    </span>
                    <span class="text-[10px] font-semibold text-breeze-200/90 bg-white/10 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-full">
                        ${escapeHtml(origin.elevation)}
                    </span>
                </div>

                <!-- Bottom Row: Coordinates & Process -->
                <div class="relative z-10">
                    <div class="text-[11px] font-mono text-breeze-200/90 flex items-center gap-1.5">
                        <i data-lucide="compass" class="w-3.5 h-3.5 text-breeze-300"></i>
                        <span>${escapeHtml(origin.coordinates)}</span>
                    </div>
                    <div class="text-[11px] text-white/70 mt-0.5 truncate">
                        Proses: ${escapeHtml(origin.process)}
                    </div>
                </div>
            </div>
        `;
    }

    window.BreezeCoffeeOrigins = {
        activeFilter: 'all',

        init: function () {
            this.section = document.getElementById('coffee-origins');
            if (!this.section) return;

            this.grid = document.getElementById('coffeeOriginsGrid');
            this.filterButtons = this.section.querySelectorAll('.origin-filter-btn');
            this.countStatus = document.getElementById('coffeeOriginsCountStatus');

            this.updateTabCounts();
            this.renderCards();
            this.setupFilters();
        },

        updateTabCounts: function () {
            const origins = window.COFFEE_ORIGINS || [];
            const allCount = origins.length;
            const indoCount = origins.filter(o => o.category === 'nusantara').length;
            const intlCount = origins.filter(o => o.category === 'internasional').length;

            const setText = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.innerText = val;
            };
            setText('originCountAll', allCount);
            setText('originCountNusantara', indoCount);
            setText('originCountInternasional', intlCount);
        },

        getFilteredOrigins: function () {
            const origins = window.COFFEE_ORIGINS || [];
            if (this.activeFilter === 'all') return origins;
            return origins.filter(o => o.category === this.activeFilter);
        },

        renderCards: function () {
            if (!this.grid) return;

            const items = this.getFilteredOrigins();

            this.grid.innerHTML = items.map(origin => {
                const notesHtml = (origin.tastingNotes || []).map(note => `
                    <span class="inline-block bg-breeze-100 text-breeze-900 border border-breeze-200/80 text-[11px] font-semibold px-2.5 py-1 rounded-lg">
                        ${escapeHtml(note)}
                    </span>
                `).join('');

                return `
                    <article class="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-breeze-200/80 transition-all duration-300 flex flex-col justify-between group">
                        <div>
                            ${createOriginVisualSvg(origin)}

                            <div class="p-6">
                                <!-- Origin Name & Region -->
                                <div class="mb-3">
                                    <div class="flex items-center justify-between gap-2 mb-1">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-breeze-600">
                                            ${escapeHtml(origin.region)}
                                        </span>
                                    </div>
                                    <h4 class="font-serif text-xl sm:text-2xl font-bold text-espresso group-hover:text-breeze-700 transition-colors">
                                        ${escapeHtml(origin.name)}
                                    </h4>
                                </div>

                                <!-- Roast Level Profile -->
                                <div class="flex items-center justify-between bg-breeze-50 border border-breeze-200/70 rounded-xl px-3.5 py-2 mb-4">
                                    <span class="text-[11px] font-semibold text-gray-600">Roast Profile</span>
                                    <div class="flex items-center gap-2">
                                        <span class="text-xs font-bold text-espresso">${escapeHtml(origin.roastLevel)}</span>
                                        <div class="flex items-center gap-1" title="Roast Intensity: ${escapeHtml(origin.roastLevel)}">
                                            ${renderRoastDots(origin.roastScore)}
                                        </div>
                                    </div>
                                </div>

                                <!-- Short Description -->
                                <p class="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                                    ${escapeHtml(origin.description)}
                                </p>
                            </div>
                        </div>

                        <!-- Tasting Notes Pills Footer -->
                        <div class="px-6 pb-6 pt-3 border-t border-breeze-100">
                            <span class="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                                Tasting Notes:
                            </span>
                            <div class="flex flex-wrap gap-1.5">
                                ${notesHtml}
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            if (this.countStatus) {
                const labelMap = {
                    all: 'Nusantara & Internasional',
                    nusantara: 'Biji Kopi Nusantara (Indonesia)',
                    internasional: 'Biji Kopi Mancanegara (Internasional)'
                };
                this.countStatus.innerText = `Menampilkan ${items.length} origin pilihan · ${labelMap[this.activeFilter] || ''}`;
            }

            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        },

        setupFilters: function () {
            if (!this.filterButtons.length) return;

            this.filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const filter = btn.getAttribute('data-origin-filter');
                    if (this.activeFilter === filter) return;
                    this.activeFilter = filter;

                    this.filterButtons.forEach(b => {
                        b.classList.remove('bg-breeze-700', 'text-white', 'shadow-md');
                        b.classList.add('bg-white', 'text-espresso', 'border', 'border-breeze-200');
                    });
                    btn.classList.add('bg-breeze-700', 'text-white', 'shadow-md');
                    btn.classList.remove('bg-white', 'text-espresso', 'border', 'border-breeze-200');

                    this.renderCards();
                });
            });
        }
    };
})();
