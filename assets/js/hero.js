/**
 * Breeze Cafe & Roastery - Hero Section Module (Vanilla JS)
 * Fitur:
 * 1. Dynamic Background Crossfade Slideshow (3 slide suasana: Alam Pegunungan, Roastery Bar, & Cozy Interior).
 * 2. Navigasi manual via dot indicator + timer otomatis 6 detik (pause saat tab tidak aktif/hover).
 * 3. Parallax Scroll Effect pada latar belakang hero untuk kedalaman visual (depth perception).
 * 4. Interactive Quick Ambiance Modal (preview suasana & video/foto visual kafe).
 * 5. Smooth scroll indicator ke section #about.
 */

(function () {
    'use strict';

    window.BreezeHero = {
        currentSlide: 0,
        slideInterval: null,
        SLIDE_DURATION_MS: 6500,

        slides: [
            {
                url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2000&q=85',
                alt: 'Pemandangan Sejuk Perkebunan Teh & Alam Pegunungan',
                titleTag: 'Mountain Serenity'
            },
            {
                url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=2000&q=85',
                alt: 'Suasana Interior Kayu Hangat & Area Santai Kafe',
                titleTag: 'Cozy Atmosphere'
            },
            {
                url: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=2000&q=85',
                alt: 'Barista Roastery & Seduhan Manual Brew V60',
                titleTag: 'Artisan Roastery'
            }
        ],

        init: function () {
            this.heroSection = document.getElementById('home');
            this.sliderContainer = document.getElementById('heroSlider');
            this.dotsContainer = document.getElementById('heroSlideDots');
            this.scrollIndicator = document.getElementById('heroScrollBtn');
            this.previewBtn = document.getElementById('heroPreviewBtn');
            this.ambianceModal = document.getElementById('ambianceModal');
            this.closeAmbianceBtn = document.getElementById('closeAmbianceBtn');

            if (!this.heroSection) return;

            // Inisialisasi slide & dots
            this.renderSlides();
            this.startSlideShow();

            // Setup Parallax Scroll
            this.setupParallax();

            // Setup Event Handlers
            this.setupEvents();
        },

        renderSlides: function () {
            if (!this.sliderContainer) return;

            // Render gambar slide
            this.sliderContainer.innerHTML = this.slides.map((slide, idx) => `
                <div class="hero-slide absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === 0 ? 'opacity-100 z-1' : 'opacity-0 z-0'}" data-slide-index="${idx}">
                    <img src="${slide.url}" alt="${slide.alt}" class="w-full h-full object-cover object-center scale-105 transform transition-transform duration-[8000ms] ease-out will-change-transform">
                </div>
            `).join('');

            // Render dots indicator
            if (this.dotsContainer) {
                this.dotsContainer.innerHTML = this.slides.map((_, idx) => `
                    <button type="button" aria-label="Lihat Slide ${idx + 1}" data-dot-index="${idx}" class="hero-dot w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none ${idx === 0 ? 'bg-breeze-400 w-8' : 'bg-white/40 hover:bg-white/70'}">
                    </button>
                `).join('');
            }
        },

        goToSlide: function (index) {
            this.currentSlide = (index + this.slides.length) % this.slides.length;
            const slideElements = this.sliderContainer.querySelectorAll('.hero-slide');
            const dotElements = this.dotsContainer ? this.dotsContainer.querySelectorAll('.hero-dot') : [];

            slideElements.forEach((slide, i) => {
                const img = slide.querySelector('img');
                if (i === this.currentSlide) {
                    slide.classList.remove('opacity-0', 'z-0');
                    slide.classList.add('opacity-100', 'z-1');
                    if (img) img.style.transform = 'scale(1.1)';
                } else {
                    slide.classList.remove('opacity-100', 'z-1');
                    slide.classList.add('opacity-0', 'z-0');
                    if (img) img.style.transform = 'scale(1.02)';
                }
            });

            dotElements.forEach((dot, i) => {
                if (i === this.currentSlide) {
                    dot.classList.add('bg-breeze-400', 'w-8');
                    dot.classList.remove('bg-white/40', 'w-2.5');
                } else {
                    dot.classList.remove('bg-breeze-400', 'w-8');
                    dot.classList.add('bg-white/40', 'w-2.5');
                }
            });
        },

        nextSlide: function () {
            this.goToSlide(this.currentSlide + 1);
        },

        startSlideShow: function () {
            if (this.slideInterval) clearInterval(this.slideInterval);
            this.slideInterval = setInterval(() => {
                this.nextSlide();
            }, this.SLIDE_DURATION_MS);
        },

        stopSlideShow: function () {
            if (this.slideInterval) {
                clearInterval(this.slideInterval);
                this.slideInterval = null;
            }
        },

        setupParallax: function () {
            let isTicking = false;
            window.addEventListener('scroll', () => {
                if (!isTicking) {
                    window.requestAnimationFrame(() => {
                        const scrollY = window.scrollY || window.pageYOffset;
                        const heroHeight = this.heroSection.offsetHeight;

                        // Hanya aktif ketika hero section masih tampak di layar
                        if (scrollY <= heroHeight && this.sliderContainer) {
                            const translateY = scrollY * 0.35; // Latar belakang bergerak 35% kecepatan scroll
                            this.sliderContainer.style.transform = `translate3d(0, ${translateY}px, 0)`;
                        }
                        isTicking = false;
                    });
                    isTicking = true;
                }
            }, { passive: true });
        },

        setupEvents: function () {
            // Pause slider saat kursor berada di atas area hero
            this.heroSection.addEventListener('mouseenter', () => this.stopSlideShow());
            this.heroSection.addEventListener('mouseleave', () => this.startSlideShow());

            // Klik dot navigasi slide
            if (this.dotsContainer) {
                this.dotsContainer.addEventListener('click', (e) => {
                    const dot = e.target.closest('.hero-dot');
                    if (dot) {
                        const index = parseInt(dot.getAttribute('data-dot-index'), 10);
                        this.stopSlideShow();
                        this.goToSlide(index);
                        this.startSlideShow();
                    }
                });
            }

            // Scroll indicator button
            if (this.scrollIndicator) {
                this.scrollIndicator.addEventListener('click', (e) => {
                    e.preventDefault();
                    const aboutSection = document.getElementById('about');
                    if (aboutSection) {
                        const offset = 16;
                        const targetY = aboutSection.getBoundingClientRect().top + window.pageYOffset - offset;
                        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
                    }
                });
            }

            // Modal Ambiance Preview
            if (this.previewBtn && this.ambianceModal) {
                this.previewBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.openModal();
                });
            }

            if (this.closeAmbianceBtn) {
                this.closeAmbianceBtn.addEventListener('click', () => this.closeModal());
            }

            if (this.ambianceModal) {
                this.ambianceModal.addEventListener('click', (e) => {
                    if (e.target === this.ambianceModal) this.closeModal();
                });
            }

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.ambianceModal && !this.ambianceModal.classList.contains('hidden')) {
                    this.closeModal();
                }
            });
        },

        openModal: function () {
            if (!this.ambianceModal) return;
            this.stopSlideShow();
            this.ambianceModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                window.lucide.createIcons();
            }
        },

        closeModal: function () {
            if (!this.ambianceModal) return;
            this.ambianceModal.classList.add('hidden');
            document.body.style.overflow = '';
            this.startSlideShow();
        }
    };
})();
