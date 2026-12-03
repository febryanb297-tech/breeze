/**
 * Breeze Cafe & Roastery - About Page JavaScript Module (Vanilla JS)
 * Features:
 * 1. Nusantara Bean Explorer (Interactive Tab Switcher, Cupping Score, Sensory Bars animation)
 * 2. Mobile Drawer Navigation (with body scroll lock)
 * 3. Back to Top Floating Action Button (Smooth Scroll)
 * 4. Newsletter Subscription Form with Regex Validation
 * 5. Interactive Legal Modals (Privacy Policy & Terms of Service)
 * 6. Dynamic Copyright Year & Lucide Icons Auto-Refresh
 */

(function () {
    'use strict';

    // 1. Nusantara Beans Data Layer
    const BEAN_DATA = {
        gayo: {
            title: "Aceh Gayo Wine Process",
            region: "Dataran Tinggi Gayo, Aceh",
            roastLevel: "Medium Light Roast",
            cuppingBadge: "SCA Score: 87.5 (Specialty Grade)",
            elevation: "1.450 MDPL (Takengon)",
            process: "Natural Extended Ferment",
            image: "https://images.unsplash.com/photo-1604931904196-8e49ab6bf656?auto=format&fit=crop&w=800&q=80",
            story: "Ceri kopi matang difermentasi secara anaerobik selama 30 hari untuk menghasilkan profil rasa buah anggur gelap matang, sentuhan madu liar, dan aftertaste cokelat hitam yang kaya dan mewah.",
            notes: ["🍇 Blackcurrant & Winey", "🍫 Dark Chocolate", "🍯 Wild Honey", "🫐 Dried Berries"],
            acidityVal: "4 / 5 (Crisp Winey)",
            acidityWidth: "80%",
            bodyVal: "3.5 / 5 (Medium Silky)",
            bodyWidth: "70%",
            sweetnessVal: "4.5 / 5 (Honeyed)",
            sweetnessWidth: "90%",
            waText: "Halo Breeze Roastery, saya tertarik membeli biji kopi Aceh Gayo Wine (250g)"
        },
        kintamani: {
            title: "Bali Kintamani Citrus Natural",
            region: "Kintamani, Bali (Lereng Batur)",
            roastLevel: "Light to Medium Roast",
            cuppingBadge: "SCA Score: 86.0 (Specialty Grade)",
            elevation: "1.350 MDPL",
            process: "Dry Natural On Raised Beds",
            image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
            story: "Ditanam di tanah vulkanik subur berdampingan dengan kebun jeruk Kintamani, menghasilkan keasaman sitrun yang jernih, aroma bunga jeruk mekar, dan rasa manis gula tebu yang bersih.",
            notes: ["🍊 Jeruk Mandarin & Sitrun", "🌸 Orange Blossom", "🍬 Brown Sugar", "🍋 Lemon Zest"],
            acidityVal: "4.5 / 5 (Bright & Lively)",
            acidityWidth: "90%",
            bodyVal: "3 / 5 (Tea-like Delicate)",
            bodyWidth: "60%",
            sweetnessVal: "4 / 5 (Cane Sugar)",
            sweetnessWidth: "80%",
            waText: "Halo Breeze Roastery, saya tertarik membeli biji kopi Bali Kintamani Natural (250g)"
        },
        bajawa: {
            title: "Flores Bajawa Yellow Honey",
            region: "Ngada, Flores, NTT",
            roastLevel: "Medium Roast",
            cuppingBadge: "SCA Score: 86.5 (Specialty Grade)",
            elevation: "1.250 MDPL (Gunung Inerie)",
            process: "Yellow Honey Process",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
            story: "Mengeringkan biji bersama sebagian lendir manis (mucilage) memberikan tekstur kental yang lembut (creamy body) dengan paduan cokelat susu, aroma kacang almond panggang, dan tembakau manis.",
            notes: ["🥜 Roasted Almond", "🥛 Milk Chocolate", "🍂 Sweet Tobacco", "🍦 Vanilla Pods"],
            acidityVal: "2.5 / 5 (Low & Smooth)",
            acidityWidth: "50%",
            bodyVal: "4.5 / 5 (Heavy & Creamy)",
            bodyWidth: "90%",
            sweetnessVal: "4.5 / 5 (Caramelized)",
            sweetnessWidth: "90%",
            waText: "Halo Breeze Roastery, saya tertarik membeli biji kopi Flores Bajawa Yellow Honey (250g)"
        },
        toraja: {
            title: "Toraja Sapan Washed",
            region: "Sapan, Tana Toraja, Sulawesi",
            roastLevel: "Medium Roast",
            cuppingBadge: "SCA Score: 87.0 (Specialty Grade)",
            elevation: "1.600 MDPL",
            process: "Fully Washed Double Ferment",
            image: "https://images.unsplash.com/photo-1756134509525-4cc132ae82d7?auto=format&fit=crop&w=800&q=80",
            story: "Tumbuh di lereng pegunungan batu kapur tertua di Sulawesi. Karakter cangkir yang luar biasa elegan dengan aroma rempah manis kayu manis, apel merah segar, dan kekentalan tubuh yang harmonis.",
            notes: ["🍎 Red Fuji Apple", "🪵 Spicy Cedar & Cinnamon", "🍑 Ripe Peach", "🍫 Dark Cocoa"],
            acidityVal: "3.5 / 5 (Juicy Malic)",
            acidityWidth: "70%",
            bodyVal: "4 / 5 (Round & Velvety)",
            bodyWidth: "80%",
            sweetnessVal: "4 / 5 (Fruit Honey)",
            sweetnessWidth: "80%",
            waText: "Halo Breeze Roastery, saya tertarik membeli biji kopi Toraja Sapan Washed (250g)"
        }
    };

    // 2. Initialize Bean Explorer
    function initBeanExplorer() {
        const tabBtns = document.querySelectorAll('.bean-tab-btn');
        const beanImage = document.getElementById('beanImage');
        const beanCuppingBadge = document.getElementById('beanCuppingBadge');
        const beanElevation = document.getElementById('beanElevation');
        const beanProcess = document.getElementById('beanProcess');
        const beanRegion = document.getElementById('beanRegion');
        const beanRoastLevel = document.getElementById('beanRoastLevel');
        const beanTitle = document.getElementById('beanTitle');
        const beanStory = document.getElementById('beanStory');
        const beanNotesContainer = document.getElementById('beanNotesContainer');
        const beanAcidityVal = document.getElementById('beanAcidityVal');
        const beanAcidityBar = document.getElementById('beanAcidityBar');
        const beanBodyVal = document.getElementById('beanBodyVal');
        const beanBodyBar = document.getElementById('beanBodyBar');
        const beanSweetnessVal = document.getElementById('beanSweetnessVal');
        const beanSweetnessBar = document.getElementById('beanSweetnessBar');
        const beanWhatsAppOrderBtn = document.getElementById('beanWhatsAppOrderBtn');

        if (!tabBtns.length || !beanTitle) return;

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const beanKey = btn.getAttribute('data-bean');
                const bean = BEAN_DATA[beanKey];
                if (!bean) return;

                // Update active tab styles
                tabBtns.forEach(b => {
                    b.classList.remove('tab-btn-active');
                    b.classList.add('bg-white', 'text-espresso', 'border', 'border-breeze-200');
                });
                btn.classList.add('tab-btn-active');
                btn.classList.remove('bg-white', 'text-espresso', 'border', 'border-breeze-200');

                // Animate image transition
                beanImage.style.opacity = '0.3';
                setTimeout(() => {
                    beanImage.src = bean.image;
                    beanImage.alt = bean.title;
                    beanImage.style.opacity = '1';
                }, 150);

                // Update text content
                beanTitle.innerText = bean.title;
                beanRegion.innerText = bean.region;
                beanRoastLevel.innerText = bean.roastLevel;
                beanStory.innerText = bean.story;
                beanElevation.innerText = bean.elevation;
                beanProcess.innerText = bean.process;
                beanCuppingBadge.innerHTML = `<i data-lucide="award" class="w-3.5 h-3.5"></i><span>${bean.cuppingBadge}</span>`;

                // Update notes
                beanNotesContainer.innerHTML = bean.notes.map(note => `
                    <span class="bg-breeze-100 text-breeze-900 border border-breeze-200 text-xs font-semibold px-3 py-1 rounded-lg">
                        ${note}
                    </span>
                `).join('');

                // Update sensory bars with animation
                beanAcidityVal.innerText = bean.acidityVal;
                beanAcidityBar.style.width = '0%';
                setTimeout(() => { beanAcidityBar.style.width = bean.acidityWidth; }, 50);

                beanBodyVal.innerText = bean.bodyVal;
                beanBodyBar.style.width = '0%';
                setTimeout(() => { beanBodyBar.style.width = bean.bodyWidth; }, 50);

                beanSweetnessVal.innerText = bean.sweetnessVal;
                beanSweetnessBar.style.width = '0%';
                setTimeout(() => { beanSweetnessBar.style.width = bean.sweetnessWidth; }, 50);

                // Update WhatsApp Link
                beanWhatsAppOrderBtn.href = `https://wa.me/6289528935587?text=${encodeURIComponent(bean.waText)}`;

                if (window.lucide) window.lucide.createIcons();
            });
        });
    }

    // 3. Mobile Drawer Navigation
    function initMobileNav() {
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

        // Close drawer when link clicked
        mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            });
        });
    }

    // 4. Inline Back to Top Button (Normal Flow)
    function initInlineBackToTop() {
        const inlineBtn = document.getElementById('inlineBackToTopBtn');
        if (!inlineBtn) return;

        inlineBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Newsletter Form Handling
    function initNewsletter() {
        const form = document.getElementById('aboutNewsletterForm');
        const input = document.getElementById('aboutNewsletterEmail');
        const feedback = document.getElementById('aboutNewsletterFeedback');

        if (!form || !input) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = input.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                if (feedback) {
                    feedback.className = 'text-xs text-rose-400 pt-1 font-medium';
                    feedback.innerText = 'Mohon masukkan alamat email yang valid.';
                    feedback.classList.remove('hidden');
                }
                return;
            }

            if (feedback) {
                feedback.className = 'text-xs text-emerald-400 pt-1 font-medium flex items-center gap-1.5';
                feedback.innerHTML = '<i data-lucide="check" class="w-3.5 h-3.5"></i> Terima kasih! Anda telah berlangganan warta roastery kami.';
                feedback.classList.remove('hidden');
                if (window.lucide) window.lucide.createIcons();
            }

            input.value = '';
            input.disabled = true;
            setTimeout(() => { input.disabled = false; }, 4000);
        });
    }

    // 6. Interactive Legal Modals
    function initLegalModals() {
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

    // 7. Dynamic Copyright Year
    function updateYear() {
        const el = document.getElementById('currentYear');
        if (el) el.innerText = new Date().getFullYear();
    }

    // DOM Ready
    document.addEventListener('DOMContentLoaded', () => {
        if (window.BreezeCart && typeof window.BreezeCart.init === 'function') {
            window.BreezeCart.init();
        }
        if (window.BreezeCoffeeOrigins && typeof window.BreezeCoffeeOrigins.init === 'function') {
            window.BreezeCoffeeOrigins.init();
        }
        initBeanExplorer();
        initMobileNav();
        initInlineBackToTop();
        initNewsletter();
        initLegalModals();
        updateYear();

        if (window.lucide) {
            window.lucide.createIcons();
        }
    });

})();
