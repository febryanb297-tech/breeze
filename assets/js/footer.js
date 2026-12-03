/**
 * Breeze Cafe & Roastery - Footer Module (Vanilla JS)
 * Fitur:
 * 1. Tombol Kembali ke Atas inline di dalam footer (normal document flow, tanpa elemen floating).
 * 2. Newsletter Subscription: Validasi email interaktif & umpan balik instan tanpa reload.
 * 3. Interactive Legal Modals: Modal Kebijakan Privasi & Ketentuan Layanan.
 * 4. Tahun Hak Cipta Dinamis (Auto-update tahun saat ini).
 */

(function () {
    'use strict';

    window.BreezeFooter = {
        init: function () {
            this.footer = document.querySelector('footer');
            this.inlineBackToTopBtn = document.getElementById('inlineBackToTopBtn');
            this.newsletterForm = document.getElementById('newsletterForm');
            this.newsletterInput = document.getElementById('newsletterEmail');
            this.newsletterFeedback = document.getElementById('newsletterFeedback');
            this.copyrightYear = document.getElementById('currentYear');

            this.setupInlineBackToTop();
            this.setupNewsletter();
            this.setupLegalModals();
            this.updateCopyrightYear();
        },

        setupInlineBackToTop: function () {
            if (!this.inlineBackToTopBtn) return;
            this.inlineBackToTopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        },

        setupNewsletter: function () {
            if (!this.newsletterForm) return;

            this.newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = this.newsletterInput.value.trim();

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    if (this.newsletterFeedback) {
                        this.newsletterFeedback.innerHTML = '<span class="text-rose-400">Mohon masukkan alamat email yang valid.</span>';
                        this.newsletterFeedback.classList.remove('hidden');
                    }
                    return;
                }

                if (this.newsletterFeedback) {
                    this.newsletterFeedback.innerHTML = '<span class="text-emerald-400 flex items-center gap-1.5"><i data-lucide="check" class="w-3.5 h-3.5"></i> Terima kasih! Anda telah terdaftar untuk info biji kopi sangrai & promo terbaru.</span>';
                    this.newsletterFeedback.classList.remove('hidden');
                    if (window.lucide) window.lucide.createIcons();
                }

                this.newsletterInput.value = '';
                this.newsletterInput.disabled = true;

                setTimeout(() => {
                    this.newsletterInput.disabled = false;
                }, 4000);
            });
        },

        setupLegalModals: function () {
            const openPrivacyBtn = document.getElementById('openPrivacyBtn');
            const openTermsBtn = document.getElementById('openTermsBtn');
            const privacyModal = document.getElementById('privacyModal');
            const termsModal = document.getElementById('termsModal');
            const closePrivacyBtn = document.getElementById('closePrivacyBtn');
            const closeTermsBtn = document.getElementById('closeTermsBtn');

            const openModal = (modal) => {
                if (!modal) return;
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                if (window.lucide) window.lucide.createIcons();
            };

            const closeModal = (modal) => {
                if (!modal) return;
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            };

            if (openPrivacyBtn) {
                openPrivacyBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal(privacyModal);
                });
            }

            if (openTermsBtn) {
                openTermsBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal(termsModal);
                });
            }

            if (closePrivacyBtn) {
                closePrivacyBtn.addEventListener('click', () => closeModal(privacyModal));
            }

            if (closeTermsBtn) {
                closeTermsBtn.addEventListener('click', () => closeModal(termsModal));
            }

            [privacyModal, termsModal].forEach(modal => {
                if (!modal) return;
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) closeModal(modal);
                });
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    closeModal(privacyModal);
                    closeModal(termsModal);
                }
            });
        },

        updateCopyrightYear: function () {
            if (this.copyrightYear) {
                this.copyrightYear.innerText = new Date().getFullYear().toString();
            }
        }
    };
})();
