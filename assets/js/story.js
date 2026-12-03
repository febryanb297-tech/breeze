/**
 * Breeze Cafe & Roastery - Story & Ambiance Module (Vanilla JS)
 * Fitur:
 * 1. Interactive Ambiance Mood Switcher (Siang Segar, Golden Hour Senja, & Malam Romantis).
 * 2. Fullscreen Photo Lightbox: Klik foto galeri untuk melihat versi resolusi tinggi lengkap dengan caption.
 * 3. Navigasi keyboard (Escape untuk tutup, Panah Kiri/Kanan untuk ganti foto di Lightbox).
 */

(function () {
    'use strict';

    window.BreezeStory = {
        currentMood: 'day',
        activeLightboxIndex: 0,

        moodsData: {
            day: {
                title: 'Morning Mist & Fresh Air',
                timeBadge: '08:00 – 15:00 WIB',
                desc: 'Udara pagi sejuk berkabut dengan semilir angin pegunungan yang menyegarkan pikiran. Saat paling tepat untuk sarapan pastry hangat, seduhan kopi manual brew, atau fokus bekerja (WFC).',
                temp: '19°C · Sejuk Segar',
                tag: 'Semilir Angin Kebun Teh',
                heroImg: 'https://images.unsplash.com/photo-1462917882517-e150004895fa?auto=format&fit=crop&w=1200&q=85'
            },
            sunset: {
                title: 'Golden Hour & Sunset Glow',
                timeBadge: '16:00 – 18:30 WIB',
                desc: 'Langit berubah jingga keemasan di atas perbukitan hijau. Momen terbaik menikmati iced latte creamy dan obrolan hangat bersama orang-orang tercinta saat matahari perlahan terbenam.',
                temp: '21°C · Senja Hangat',
                tag: 'Pemandangan Siluet Bukit',
                heroImg: 'https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&w=1200&q=85'
            },
            night: {
                title: 'Cozy Twilight & Fairy Lights',
                timeBadge: '18:30 – 22:00 WIB',
                desc: 'Lampu gantung temaram dan lentera hangat mulai menyala. Udara dingin pegunungan ditemani cangkir cokelat panas atau Americano hangat, menciptakan suasana hening yang menenangkan.',
                temp: '17°C · Dingin Syahdu',
                tag: 'Lentera Hangat & Akustik',
                heroImg: 'https://images.unsplash.com/photo-1522035508726-d50692a3bc87?auto=format&fit=crop&w=1200&q=85'
            }
        },

        galleryImages: [
            {
                url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=85',
                caption: 'Garden Terrace Deck – Tempat duduk semi-outdoor luas dikelilingi pepohonan hijau asri.'
            },
            {
                url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85',
                caption: 'Fresh Pour & Coffee Ritual – Momen hangat berbagi cerita bersama racikan kopi artisan.'
            },
            {
                url: 'https://images.unsplash.com/photo-1520209268518-aec60b8bb5ca?auto=format&fit=crop&w=1600&q=85',
                caption: 'Minimalist Wooden Lounge – Sudut ruangan kayu alami yang nyaman untuk membaca dan bersantai.'
            },
            {
                url: 'https://images.unsplash.com/photo-1512034400317-de97d7d6c3ed?auto=format&fit=crop&w=1600&q=85',
                caption: 'Small-Batch Roastery Craft – Penyangraian teliti biji kopi pilihan nusantara setiap minggu.'
            }
        ],

        init: function () {
            this.storySection = document.getElementById('story');
            if (!this.storySection) return;

            this.setupMoodSwitcher();
            this.setupLightbox();
        },

        // 1. Mood Switcher Logic
        setupMoodSwitcher: function () {
            const moodButtons = this.storySection.querySelectorAll('.mood-btn');
            const moodTitle = document.getElementById('storyMoodTitle');
            const moodBadge = document.getElementById('storyMoodBadge');
            const moodDesc = document.getElementById('storyMoodDesc');
            const moodTemp = document.getElementById('storyMoodTemp');
            const moodTag = document.getElementById('storyMoodTag');
            const moodImg = document.getElementById('storyMoodHeroImg');

            if (!moodButtons.length || !moodTitle) return;

            moodButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const mood = btn.getAttribute('data-mood');
                    if (this.currentMood === mood) return;
                    this.currentMood = mood;
                    const data = this.moodsData[mood];
                    if (!data) return;

                    // Update UI Button active states
                    moodButtons.forEach(b => {
                        b.classList.remove('bg-breeze-500', 'text-white', 'shadow-lg');
                        b.classList.add('bg-white/10', 'text-breeze-200', 'hover:bg-white/15');
                    });
                    btn.classList.add('bg-breeze-500', 'text-white', 'shadow-lg');
                    btn.classList.remove('bg-white/10', 'text-breeze-200', 'hover:bg-white/15');

                    // Smooth transition content
                    const wrapper = document.getElementById('storyMoodWrapper');
                    if (wrapper) {
                        wrapper.style.opacity = '0';
                        wrapper.style.transform = 'translateY(6px)';
                    }

                    setTimeout(() => {
                        moodTitle.innerText = data.title;
                        if (moodBadge) moodBadge.innerText = data.timeBadge;
                        if (moodDesc) moodDesc.innerText = data.desc;
                        if (moodTemp) moodTemp.innerText = data.temp;
                        if (moodTag) moodTag.innerText = data.tag;
                        if (moodImg) {
                            moodImg.src = data.heroImg;
                            moodImg.alt = data.title;
                        }

                        if (wrapper) {
                            wrapper.style.opacity = '1';
                            wrapper.style.transform = 'translateY(0)';
                        }
                        if (window.lucide) window.lucide.createIcons();
                    }, 200);
                });
            });
        },

        // 2. Lightbox Modal Logic
        setupLightbox: function () {
            this.lightbox = document.getElementById('storyLightboxModal');
            this.lightboxImg = document.getElementById('storyLightboxImg');
            this.lightboxCaption = document.getElementById('storyLightboxCaption');
            this.closeLightboxBtn = document.getElementById('closeLightboxBtn');
            this.prevLightboxBtn = document.getElementById('prevLightboxBtn');
            this.nextLightboxBtn = document.getElementById('nextLightboxBtn');

            const triggers = this.storySection.querySelectorAll('.gallery-trigger');
            if (!triggers.length || !this.lightbox) return;

            triggers.forEach(trigger => {
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    const index = parseInt(trigger.getAttribute('data-gallery-index'), 10);
                    this.openLightbox(index);
                });
            });

            if (this.closeLightboxBtn) {
                this.closeLightboxBtn.addEventListener('click', () => this.closeLightbox());
            }

            if (this.prevLightboxBtn) {
                this.prevLightboxBtn.addEventListener('click', () => this.prevLightbox());
            }

            if (this.nextLightboxBtn) {
                this.nextLightboxBtn.addEventListener('click', () => this.nextLightbox());
            }

            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) this.closeLightbox();
            });

            document.addEventListener('keydown', (e) => {
                if (!this.lightbox || this.lightbox.classList.contains('hidden')) return;

                if (e.key === 'Escape') this.closeLightbox();
                if (e.key === 'ArrowLeft') this.prevLightbox();
                if (e.key === 'ArrowRight') this.nextLightbox();
            });
        },

        openLightbox: function (index) {
            this.activeLightboxIndex = (index + this.galleryImages.length) % this.galleryImages.length;
            const item = this.galleryImages[this.activeLightboxIndex];

            if (this.lightboxImg) this.lightboxImg.src = item.url;
            if (this.lightboxCaption) this.lightboxCaption.innerText = item.caption;

            this.lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';

            if (window.lucide) window.lucide.createIcons();
        },

        closeLightbox: function () {
            if (!this.lightbox) return;
            this.lightbox.classList.add('hidden');
            document.body.style.overflow = '';
        },

        prevLightbox: function () {
            this.openLightbox(this.activeLightboxIndex - 1);
        },

        nextLightbox: function () {
            this.openLightbox(this.activeLightboxIndex + 1);
        }
    };
})();
