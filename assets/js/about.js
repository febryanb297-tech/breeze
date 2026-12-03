/**
 * Breeze Cafe & Roastery - About Section Module (Vanilla JS)
 * Fitur:
 * 1. Animated Metric Counters: Menjalankan animasi hitungan angka statistik (MDPL, Biji Kopi, Rating) saat section memasuki viewport.
 * 2. Interactive Pillar Tabs: Pergantian tab interaktif antara Roastery, Bakery, & Ambiance.
 * 3. 3D Card Tilt Effect: Efek kemiringan 3D halus saat kursor mouse bergerak di atas kartu visual unggulan.
 */

(function () {
    'use strict';

    window.BreezeAbout = {
        countersAnimated: false,

        pillarsData: {
            roastery: {
                title: 'Kurasi Biji Nusantara & Mancanegara',
                badge: 'Specialty Sourcing & Roasting',
                desc: 'Kami mengkurasi biji kopi specialty grade dari lereng pegunungan Nusantara hingga kawasan penghasil kopi terbaik dunia. Melalui kemitraan langsung bersama petani lokal dan importir terpercaya, setiap batch disangrai presisi di mesin drum roaster kami untuk menjaga kemurnian karakter terroir masing-masing daerah.',
                points: [
                    '100% Specialty Coffee dari Nusantara (Sumatera, Jawa, Bali, Sulawesi, NTT) & Mancanegara',
                    'Sourcing langsung dari kelompok tani lokal dan importir green-bean terpercaya',
                    'Profil sangrai khusus (Light hingga Medium-Dark) mengikuti karakter otentik tiap origin'
                ],
                img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
                stat: '10 Origin Pilihan Dunia'
            },
            bakery: {
                title: 'Fresh Baked Daily Pastry',
                badge: 'French Butter Pastry',
                desc: 'Setiap lembar croissant kami difermentasi perlahan selama 24 jam menggunakan 100% Elle & Vire French Butter murni. Hasilnya adalah pastry dengan lapisan renyah keemasan di luar dan rongga sarang madu lembut beraroma mentega susu di dalam.',
                points: [
                    'Dipanggang hangat segar dua kali sehari (07.30 & 13.00 WIB)',
                    'Bahan baku impor kualitas premium tanpa bahan pengawet sintetis',
                    'Pilihan gurih (Smoked Beef) dan manis (Belgian Pain au Chocolat)'
                ],
                img: 'https://images.unsplash.com/photo-1506458539166-34079f9e1d2c?auto=format&fit=crop&w=800&q=80',
                stat: '24 Jam Fermentasi'
            },
            space: {
                title: 'Natural Mountain Serenity',
                badge: '1.200 MDPL Altitude',
                desc: 'Terletak di dataran tinggi perkebunan teh yang selalu berhembus semilir angin sejuk 18-22°C. Suasana asri dan tenang menjadikannya oase terbaik untuk rehat dari hiruk pikuk kota, membaca buku, hingga bekerja produktif (WFC).',
                points: [
                    'Ruang semi-outdoor luas dengan sirkulasi udara pegunungan segar',
                    'Fasilitas ramah WFC: Meja ergonomis, colokan melimpah & Wi-Fi kencang',
                    'Spot pemandangan panorama matahari terbenam (golden hour view)'
                ],
                img: 'https://images.unsplash.com/photo-1683858222142-e5596d680fe3?auto=format&fit=crop&w=800&q=80',
                stat: '1.200 MDPL Sejuk'
            }
        },

        init: function () {
            this.aboutSection = document.getElementById('about');
            if (!this.aboutSection) return;

            this.setupCounters();
            this.setupPillars();
            this.setupCardTilt();
        },

        // 1. Animated Numbers Counter (IntersectionObserver)
        setupCounters: function () {
            const counters = this.aboutSection.querySelectorAll('.metric-counter');
            if (counters.length === 0) return;

            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.countersAnimated) {
                        this.countersAnimated = true;
                        counters.forEach(counter => this.animateCounter(counter));
                        obs.disconnect();
                    }
                });
            }, { threshold: 0.3 });

            observer.observe(this.aboutSection);
        },

        animateCounter: function (el) {
            const target = parseFloat(el.getAttribute('data-target') || '0');
            const isDecimal = el.getAttribute('data-decimal') === 'true';
            const suffix = el.getAttribute('data-suffix') || '';
            const prefix = el.getAttribute('data-prefix') || '';
            const duration = 2000;
            const startTime = performance.now();

            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease Out Quart
                const easeOut = 1 - Math.pow(1 - progress, 4);
                const currentVal = target * easeOut;

                if (isDecimal) {
                    el.innerText = `${prefix}${currentVal.toFixed(1)}${suffix}`;
                } else {
                    el.innerText = `${prefix}${Math.floor(currentVal).toLocaleString('id-ID')}${suffix}`;
                }

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    el.innerText = isDecimal 
                        ? `${prefix}${target.toFixed(1)}${suffix}` 
                        : `${prefix}${target.toLocaleString('id-ID')}${suffix}`;
                }
            };

            requestAnimationFrame(update);
        },

        // 2. Interactive Pillar Tabs
        setupPillars: function () {
            const tabButtons = this.aboutSection.querySelectorAll('.pillar-tab-btn');
            const titleEl = document.getElementById('pillarTitle');
            const badgeEl = document.getElementById('pillarBadge');
            const descEl = document.getElementById('pillarDesc');
            const pointsEl = document.getElementById('pillarPoints');
            const imgEl = document.getElementById('pillarImg');
            const statEl = document.getElementById('pillarStatBadge');

            if (!tabButtons.length || !titleEl) return;

            tabButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const key = btn.getAttribute('data-pillar');
                    const data = this.pillarsData[key];
                    if (!data) return;

                    // Update Tab Button Styles
                    tabButtons.forEach(b => {
                        b.classList.remove('bg-breeze-700', 'text-white', 'shadow-lg');
                        b.classList.add('bg-white', 'text-espresso', 'border-breeze-200/80');
                    });
                    btn.classList.add('bg-breeze-700', 'text-white', 'shadow-lg');
                    btn.classList.remove('bg-white', 'text-espresso', 'border-breeze-200/80');

                    // Smooth Fade Transition Content
                    const contentContainer = document.getElementById('pillarContentWrapper');
                    if (contentContainer) {
                        contentContainer.style.opacity = '0';
                        contentContainer.style.transform = 'translateY(8px)';
                    }

                    setTimeout(() => {
                        titleEl.innerText = data.title;
                        if (badgeEl) badgeEl.innerText = data.badge;
                        descEl.innerText = data.desc;
                        if (statEl) statEl.innerText = data.stat;
                        if (imgEl) {
                            imgEl.src = data.img;
                            imgEl.alt = data.title;
                        }

                        if (pointsEl) {
                            pointsEl.innerHTML = data.points.map(pt => `
                                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600">
                                    <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</span>
                                    <span>${pt}</span>
                                </li>
                            `).join('');
                        }

                        if (contentContainer) {
                            contentContainer.style.opacity = '1';
                            contentContainer.style.transform = 'translateY(0)';
                        }
                        if (window.lucide) window.lucide.createIcons();
                    }, 200);
                });
            });
        },

        // 3. Subtle 3D Card Tilt Effect on Mouse Move
        setupCardTilt: function () {
            const tiltCards = this.aboutSection.querySelectorAll('.tilt-card');
            tiltCards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * -6; // max -6deg to +6deg
                    const rotateY = ((x - centerX) / centerX) * 6;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
                    card.style.transition = 'transform 0.4s ease';
                });

                card.addEventListener('mouseenter', () => {
                    card.style.transition = 'transform 0.1s ease';
                });
            });
        }
    };
})();
