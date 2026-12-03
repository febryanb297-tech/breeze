/**
 * Breeze Cafe & Roastery - Promo Module (Vanilla JS)
 * Fitur:
 * 1. Live Countdown Timer ke Jam 11:00 WIB (Batas promo pagi).
 * 2. Interactive Combo Calculator: Pilih pasangan kopi + pastry, harga diskon 20% dihitung otomatis secara instan.
 * 3. Copy-to-Clipboard Voucher Code: Salin kode voucher BREEZECOMBO20 dengan animasi feedback.
 * 4. Dynamic WhatsApp Claim URL: Otomatis menyusun pesan WhatsApp berisi kombinasi menu pilihan user.
 * 5. Accordion Syarat & Ketentuan Promo.
 */

(function () {
    'use strict';

    window.BreezePromo = {
        VOUCHER_CODE: 'BREEZECOMBO20',
        DISCOUNT_PERCENT: 20,

        combos: {
            coffee: {
                latte: { name: 'Breeze Signature Latte', price: 32000 },
                v60: { name: 'V60 Single Origin Pourover', price: 35000 },
                americano: { name: 'Americano Classic', price: 25000 }
            },
            pastry: {
                croissant: { name: 'Golden Butter Croissant', price: 28000 },
                chocolat: { name: 'Belgian Pain au Chocolat', price: 32000 },
                danish: { name: 'Almond Glaze Danish', price: 34000 }
            }
        },

        selectedCoffee: 'latte',
        selectedPastry: 'croissant',
        countdownInterval: null,

        init: function () {
            this.promoSection = document.getElementById('promo');
            if (!this.promoSection) return;

            this.setupCountdown();
            this.setupComboCalculator();
            this.setupCopyVoucher();
            this.setupTermsToggle();
        },

        // 1. Live Countdown Timer (WIB / UTC+7)
        setupCountdown: function () {
            const hoursEl = document.getElementById('promoHours');
            const minutesEl = document.getElementById('promoMinutes');
            const secondsEl = document.getElementById('promoSeconds');
            const statusEl = document.getElementById('promoTimerStatus');

            if (!hoursEl || !minutesEl || !secondsEl) return;

            const updateTimer = () => {
                const now = new Date();
                const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
                const wibTime = new Date(utc + (3600000 * 7));

                const target = new Date(wibTime);
                target.setHours(11, 0, 0, 0); // Batas jam 11.00 WIB

                let diff = target - wibTime;

                // Jika sudah lewat jam 11.00 WIB hari ini, targetkan jam 11.00 WIB besok
                if (diff <= 0) {
                    target.setDate(target.getDate() + 1);
                    diff = target - wibTime;
                    if (statusEl) {
                        statusEl.innerText = 'Promo Pagi Berulang Besok (Mulai 08:00 WIB):';
                    }
                } else {
                    if (statusEl) {
                        statusEl.innerText = 'Promo Pagi Berakhir Dalam:';
                    }
                }

                const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((diff / 1000 / 60) % 60);
                const seconds = Math.floor((diff / 1000) % 60);

                hoursEl.innerText = String(hours).padStart(2, '0');
                minutesEl.innerText = String(minutes).padStart(2, '0');
                secondsEl.innerText = String(seconds).padStart(2, '0');
            };

            updateTimer();
            this.countdownInterval = setInterval(updateTimer, 1000);
        },

        // 2. Interactive Combo Calculator
        setupComboCalculator: function () {
            const coffeeSelect = document.getElementById('promoCoffeeSelect');
            const pastrySelect = document.getElementById('promoPastrySelect');

            if (!coffeeSelect || !pastrySelect) return;

            const handleChange = () => {
                this.selectedCoffee = coffeeSelect.value;
                this.selectedPastry = pastrySelect.value;
                this.updatePriceDisplay();
            };

            coffeeSelect.addEventListener('change', handleChange);
            pastrySelect.addEventListener('change', handleChange);

            this.updatePriceDisplay();
        },

        updatePriceDisplay: function () {
            const coffee = this.combos.coffee[this.selectedCoffee];
            const pastry = this.combos.pastry[this.selectedPastry];
            if (!coffee || !pastry) return;

            const normalTotal = coffee.price + pastry.price;
            const discountAmount = normalTotal * (this.DISCOUNT_PERCENT / 100);
            const discountedTotal = normalTotal - discountAmount;

            const normalPriceEl = document.getElementById('promoNormalPrice');
            const discountPriceEl = document.getElementById('promoDiscountPrice');
            const saveAmountEl = document.getElementById('promoSaveAmount');
            const claimBtn = document.getElementById('promoClaimBtn');

            const formatIDR = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

            if (normalPriceEl) normalPriceEl.innerText = formatIDR(normalTotal);
            if (discountPriceEl) discountPriceEl.innerText = formatIDR(discountedTotal);
            if (saveAmountEl) saveAmountEl.innerText = `Hemat ${formatIDR(discountAmount)}`;

            if (claimBtn) {
                const message = encodeURIComponent(
                    `Halo Breeze Cafe, saya ingin klaim Promo Diskon 20% Morning Combo:\n` +
                    `• Kopi: ${coffee.name}\n` +
                    `• Pastry: ${pastry.name}\n` +
                    `• Total: ${formatIDR(discountedTotal)} (Diskon 20%)\n` +
                    `• Kode Voucher: ${this.VOUCHER_CODE}`
                );
                claimBtn.href = `https://wa.me/6289528935587?text=${message}`;
            }
        },

        // 3. Copy-to-Clipboard Voucher Code
        setupCopyVoucher: function () {
            const copyBtn = document.getElementById('copyVoucherBtn');
            const copyText = document.getElementById('copyVoucherText');
            if (!copyBtn) return;

            copyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                navigator.clipboard.writeText(this.VOUCHER_CODE).then(() => {
                    if (copyText) {
                        const original = copyText.innerText;
                        copyText.innerText = '✓ Kode Tersalin!';
                        copyBtn.classList.add('bg-emerald-600', 'text-white');
                        copyBtn.classList.remove('bg-breeze-100', 'text-breeze-800');

                        setTimeout(() => {
                            copyText.innerText = original;
                            copyBtn.classList.remove('bg-emerald-600', 'text-white');
                            copyBtn.classList.add('bg-breeze-100', 'text-breeze-800');
                        }, 2500);
                    }
                }).catch(() => {
                    // Fallback
                    prompt('Salin kode voucher berikut:', this.VOUCHER_CODE);
                });
            });
        },

        // 4. Accordion Syarat & Ketentuan Promo
        setupTermsToggle: function () {
            const toggleBtn = document.getElementById('promoTermsToggleBtn');
            const termsBox = document.getElementById('promoTermsBox');
            const chevron = document.getElementById('promoTermsChevron');
            if (!toggleBtn || !termsBox) return;

            toggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const isHidden = termsBox.classList.contains('hidden');
                if (isHidden) {
                    termsBox.classList.remove('hidden');
                    if (chevron) chevron.style.transform = 'rotate(180deg)';
                } else {
                    termsBox.classList.add('hidden');
                    if (chevron) chevron.style.transform = 'rotate(0deg)';
                }
            });
        }
    };
})();
