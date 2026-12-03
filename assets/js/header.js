/**
 * Breeze Cafe & Roastery - Header & Navigation Module (Vanilla JS)
 * Fitur:
 * 1. Tata letak header normal document flow (tanpa fixed/sticky float saat scroll).
 * 2. Scrollspy: Highlight otomatis menu navigasi yang sedang aktif di layar.
 * 3. Smooth Scroll untuk tautan anchor internal.
 * 4. Mobile Drawer Responsif & Aksesibel:
 *    - ARIA attributes (aria-expanded).
 *    - Tutup otomatis via tombol Escape, klik di luar, atau resize layar.
 */

(function () {
    'use strict';

    window.BreezeHeader = {
        isMobileMenuOpen: false,

        init: function () {
            this.navbar = document.getElementById('navbar');
            this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
            this.mobileDrawer = document.getElementById('mobileDrawer');
            this.menuIcon = document.getElementById('menuIcon');
            this.closeIcon = document.getElementById('closeIcon');
            this.navLinks = document.querySelectorAll('.nav-link-item');
            this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

            if (!this.navbar) return;

            this.setupMobileMenu();
            this.setupSmoothScroll();
            this.setupScrollspy();
            this.setupResizeListener();
        },

        setupMobileMenu: function () {
            if (!this.mobileMenuBtn || !this.mobileDrawer) return;

            this.mobileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMobileMenu();
            });

            this.mobileNavLinks.forEach(link => {
                link.addEventListener('click', () => {
                    this.closeMobileMenu();
                });
            });

            document.addEventListener('click', (e) => {
                if (this.isMobileMenuOpen) {
                    const isInsideDrawer = this.mobileDrawer.contains(e.target);
                    const isInsideBtn = this.mobileMenuBtn.contains(e.target);
                    if (!isInsideDrawer && !isInsideBtn) {
                        this.closeMobileMenu();
                    }
                }
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isMobileMenuOpen) {
                    this.closeMobileMenu();
                }
            });
        },

        toggleMobileMenu: function () {
            if (this.isMobileMenuOpen) {
                this.closeMobileMenu();
            } else {
                this.openMobileMenu();
            }
        },

        openMobileMenu: function () {
            this.isMobileMenuOpen = true;
            this.mobileDrawer.classList.remove('hidden');
            this.mobileMenuBtn.setAttribute('aria-expanded', 'true');

            if (this.menuIcon) this.menuIcon.classList.add('hidden');
            if (this.closeIcon) this.closeIcon.classList.remove('hidden');

            requestAnimationFrame(() => {
                this.mobileDrawer.style.opacity = '1';
                this.mobileDrawer.style.transform = 'translateY(0)';
            });
        },

        closeMobileMenu: function () {
            this.isMobileMenuOpen = false;
            this.mobileMenuBtn.setAttribute('aria-expanded', 'false');

            if (this.menuIcon) this.menuIcon.classList.remove('hidden');
            if (this.closeIcon) this.closeIcon.classList.add('hidden');

            this.mobileDrawer.style.opacity = '0';
            this.mobileDrawer.style.transform = 'translateY(-8px)';

            setTimeout(() => {
                if (!this.isMobileMenuOpen) {
                    this.mobileDrawer.classList.add('hidden');
                }
            }, 200);
        },

        setupResizeListener: function () {
            window.addEventListener('resize', () => {
                if (window.innerWidth >= 768 && this.isMobileMenuOpen) {
                    this.closeMobileMenu();
                }
            });
        },

        setupSmoothScroll: function () {
            const allInternalLinks = document.querySelectorAll('a[href^="#"]');

            allInternalLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    const href = link.getAttribute('href');
                    if (href === '#' || href === '') return;

                    const targetSection = document.querySelector(href);
                    if (targetSection) {
                        e.preventDefault();
                        const offsetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - 16;

                        window.scrollTo({
                            top: Math.max(0, offsetPosition),
                            behavior: 'smooth'
                        });

                        if (history.pushState) {
                            history.pushState(null, null, href);
                        }
                    }
                });
            });
        },

        setupScrollspy: function () {
            const sections = document.querySelectorAll('section[id]');
            if (sections.length === 0) return;

            const observerOptions = {
                root: null,
                rootMargin: '-20% 0px -60% 0px',
                threshold: 0
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const activeId = entry.target.getAttribute('id');
                        this.highlightNavLink(activeId);
                    }
                });
            }, observerOptions);

            sections.forEach(section => observer.observe(section));
        },

        highlightNavLink: function (activeId) {
            this.navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === `#${activeId}`) {
                    link.classList.add('text-breeze-300', 'font-bold');
                    link.classList.remove('text-breeze-100/90');
                } else if (href && href.startsWith('#')) {
                    link.classList.remove('text-breeze-300', 'font-bold');
                    link.classList.add('text-breeze-100/90');
                }
            });

            this.mobileNavLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === `#${activeId}`) {
                    link.classList.add('text-breeze-300', 'font-bold', 'pl-2');
                    link.classList.remove('text-breeze-100');
                } else if (href && href.startsWith('#')) {
                    link.classList.remove('text-breeze-300', 'font-bold', 'pl-2');
                    link.classList.add('text-breeze-100');
                }
            });
        }
    };
})();
