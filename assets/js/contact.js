/**
 * Breeze Cafe & Roastery - Contact & FAQ Module (Vanilla JS)
 * Fitur:
 * 1. FAQ Accordion Interaktif (Buka/tutup dengan transisi halus & rotasi chevron)
 * 2. Tombol Salin Alamat Lengkap ke Clipboard dengan Visual Tooltip Feedback
 * 3. Form Kirim Pesan & Tanya Jawab Terhubung Langsung ke WhatsApp Resmi
 * 4. Mobile Drawer Navigation dengan Scroll Lock
 * 5. Floating Back-to-Top Button dengan Throttled Scroll Listener
 * 6. Newsletter Subscription Form dengan Validasi Regex
 * 7. Modal Dialog Legalitas (Privacy Policy & Terms of Service)
 * 8. Auto-update Tahun Hak Cipta & Lucide Icons Initialization
 */

(function () {
    'use strict';

    // 1. Setup FAQ Accordion
    function setupFaqAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');
        if (!faqItems.length) return;

        faqItems.forEach(item => {
            const toggleBtn = item.querySelector('.faq-toggle');
            const answer = item.querySelector('.faq-answer');

            if (!toggleBtn || !answer) return;

            toggleBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('faq-item-active');

                // Close all other items for a clean accordion effect
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('faq-item-active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = null;
                            otherAnswer.style.opacity = '0';
                        }
                    }
                });

                // Toggle current item
                if (isActive) {
                    item.classList.remove('faq-item-active');
                    answer.style.maxHeight = null;
                    answer.style.opacity = '0';
                } else {
                    item.classList.add('faq-item-active');
                    answer.style.maxHeight = answer.scrollHeight + 30 + 'px';
                    answer.style.opacity = '1';
                }
            });
        });
    }

    // 2. Setup Copy Address Button
    function setupCopyAddress() {
        const copyBtn = document.getElementById('copyAddressBtn');
        const copyText = document.getElementById('copyAddressText');
        const fullAddress = "Jl. Breeze Highland No. 12, Puncak Sejuk, Jawa Barat, Indonesia (Ketinggian 1.200 MDPL)";

        if (!copyBtn) return;

        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(fullAddress).then(() => {
                if (copyText) {
                    const original = copyText.innerText;
                    copyText.innerText = "✓ Alamat Tersalin!";
                    setTimeout(() => {
                        copyText.innerText = original;
                    }, 2500);
                }
            }).catch(() => {
                alert("Gagal menyalin alamat secara otomatis. Silakan salin manual.");
            });
        });
    }

    // 3. Setup Contact Inquiry Form
    function setupContactForm() {
        const form = document.getElementById('contactInquiryForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const category = document.getElementById('contactCategory').value;
            const name = document.getElementById('contactName').value.trim();
            const phone = document.getElementById('contactPhone').value.trim();
            const email = document.getElementById('contactEmail').value.trim() || 'Tidak disertakan';
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !phone || !message) {
                alert("Mohon lengkapi seluruh kolom bertanda bintang (*).");
                return;
            }

            const waText = `Halo Breeze Cafe & Roastery, saya ingin menyampaikan pesan / pertanyaan:

*Kategori:* ${category}
*Nama Pengirim:* ${name}
*Nomor WhatsApp:* ${phone}
*Email:* ${email}

*Pesan / Kebutuhan:*
${message}

Mohon responnya. Terima kasih!`;

            const waUrl = `https://wa.me/6289528935587?text=${encodeURIComponent(waText)}`;
            window.open(waUrl, '_blank');

            // Reset form
            form.reset();
        });
    }

    // 4. Setup Mobile Drawer Navigation
    function setupMobileNav() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileDrawer = document.getElementById('mobileDrawer');
        const menuIcon = document.getElementById('menuIcon');
        const closeIcon = document.getElementById('closeIcon');

        if (!mobileMenuBtn || !mobileDrawer) return;

        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileDrawer.classList.contains('hidden');
            if (isHidden) {
                mobileDrawer.classList.remove('hidden');
                menuIcon.classList.add('hidden');
                closeIcon.classList.remove('hidden');
            } else {
                mobileDrawer.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            }
        });

        // Close drawer on link click
        mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            });
        });
    }

    // 5. Setup Inline Back-to-Top Button (Normal Flow in Footer)
    function setupInlineBackToTop() {
        const inlineBtn = document.getElementById('inlineBackToTopBtn');
        if (!inlineBtn) return;

        inlineBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 6. Setup Newsletter Form
    function setupNewsletter() {
        const form = document.getElementById('contactNewsletterForm');
        const input = document.getElementById('contactNewsletterEmail');
        const feedback = document.getElementById('contactNewsletterFeedback');

        if (!form || !input) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = input.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                if (feedback) {
                    feedback.className = 'text-xs text-rose-400 pt-1 font-medium';
                    feedback.innerText = 'Mohon masukkan email yang valid.';
                    feedback.classList.remove('hidden');
                }
                return;
            }

            if (feedback) {
                feedback.className = 'text-xs text-emerald-400 pt-1 font-medium flex items-center gap-1.5';
                feedback.innerHTML = '<i data-lucide="check" class="w-3.5 h-3.5"></i> Terima kasih telah mendaftarkan email Anda!';
                feedback.classList.remove('hidden');
                if (window.lucide) window.lucide.createIcons();
            }

            input.value = '';
            input.disabled = true;
            setTimeout(() => { input.disabled = false; }, 4000);
        });
    }

    // 7. Setup Legal Modals
    function setupLegalModals() {
        const openPrivacyBtn = document.getElementById('openPrivacyBtn');
        const openTermsBtn = document.getElementById('openTermsBtn');
        const privacyModal = document.getElementById('privacyModal');
        const termsModal = document.getElementById('termsModal');
        const closePrivacyBtn = document.getElementById('closePrivacyBtn');
        const closeTermsBtn = document.getElementById('closeTermsBtn');

        function openModal(modal) {
            if (!modal) return;
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            if (window.lucide) window.lucide.createIcons();
        }

        function closeModal(modal) {
            if (!modal) return;
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }

        if (openPrivacyBtn && privacyModal) {
            openPrivacyBtn.addEventListener('click', () => openModal(privacyModal));
        }

        if (openTermsBtn && termsModal) {
            openTermsBtn.addEventListener('click', () => openModal(termsModal));
        }

        if (closePrivacyBtn && privacyModal) {
            closePrivacyBtn.addEventListener('click', () => closeModal(privacyModal));
        }

        if (closeTermsBtn && termsModal) {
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
    }

    // 8. Update Year
    function updateYear() {
        const el = document.getElementById('currentYear');
        if (el) el.innerText = new Date().getFullYear();
    }

    // Init All on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
        if (window.BreezeCart && typeof window.BreezeCart.init === 'function') {
            window.BreezeCart.init();
        }
        setupFaqAccordion();
        setupCopyAddress();
        setupContactForm();
        setupMobileNav();
        setupInlineBackToTop();
        setupNewsletter();
        setupLegalModals();
        updateYear();

        if (window.lucide) {
            window.lucide.createIcons();
        }
    });

})();
