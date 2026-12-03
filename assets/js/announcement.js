/**
 * Breeze Cafe & Roastery - Announcement Bar Module (Vanilla JS)
 * Fitur:
 * 1. Deteksi status buka/tutup kafe otomatis berdasarkan waktu lokal (08:00 - 22:00 WIB).
 * 2. Rotating ticker / multi-pengumuman otomatis (berganti setiap 5 detik dengan animasi halus).
 * 3. Pause rotating saat kursor mouse di atas pengumuman (hover pause).
 * 4. Tombol tutup (dismiss) dengan penyimpanan state di localStorage.
 * 5. Kompatibel tanpa dependensi library eksternal.
 */

(function () {
    'use strict';

    window.BreezeAnnouncement = {
        STORAGE_KEY: 'breeze_announcement_dismissed_at',
        DISMISS_DURATION_MS: 12 * 60 * 60 * 1000, // 12 jam

        announcements: [
            {
                type: 'status', // Diisi dinamis oleh checkCafeStatus()
                text: 'Memeriksa jam operasional...'
            },
            {
                type: 'promo',
                badge: 'PROMO PAGI',
                badgeColor: 'bg-amber-500 text-espresso',
                text: 'Nikmati Diskon 20% Paket Coffee + Croissant setiap hari sebelum jam 11:00 WIB!'
            },
            {
                type: 'info',
                badge: 'SUASANA SEJUK',
                badgeColor: 'bg-emerald-600 text-white',
                text: 'Nikmati udara sejuk 1.200 MDPL dengan area Indoor AC, Garden Terrace & Wi-Fi 100 Mbps untuk WFC.'
            }
        ],

        currentIndex: 0,
        intervalId: null,

        init: function () {
            this.container = document.getElementById('announcementBar');
            if (!this.container) return;

            // Periksa apakah user telah menutup announcement sebelumnya
            if (this.isDismissed()) {
                this.hideBarImmediately();
                return;
            }

            this.tickerElement = document.getElementById('announcementTicker');
            this.dismissBtn = document.getElementById('dismissAnnouncementBtn');

            // Set pesan operasional dinamis
            this.updateOperationalStatus();

            // Render pesan pertama
            this.renderMessage(this.currentIndex);

            // Jalankan rotasi otomatis
            this.startRotation();

            // Event Listeners
            this.attachEvents();
        },

        // Periksa status buka/tutup kafe (Buka 08:00 - 22:00)
        getCafeStatus: function () {
            const now = new Date();
            // WIB = UTC+7
            const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
            const wibTime = new Date(utc + (3600000 * 7));
            const hours = wibTime.getHours();
            const minutes = wibTime.getMinutes();

            const isOpen = hours >= 8 && hours < 22;
            return {
                isOpen: isOpen,
                currentTimeString: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} WIB`,
                message: isOpen 
                    ? 'Buka Sekarang (08:00 – 22:00 WIB) · Silakan Singgah & Nikmati Suasana Sejuk'
                    : 'Sedang Tutup · Buka Kembali Pukul 08:00 WIB'
            };
        },

        updateOperationalStatus: function () {
            const status = this.getCafeStatus();
            this.announcements[0] = {
                type: 'status',
                badge: status.isOpen ? 'BUKA SEKARANG' : 'SEGERA BUKA',
                badgeColor: status.isOpen ? 'bg-emerald-400 text-espresso' : 'bg-amber-400 text-espresso',
                isLive: status.isOpen,
                text: status.message
            };
        },

        renderMessage: function (index) {
            if (!this.tickerElement) return;

            const item = this.announcements[index];
            const pulseDot = item.isLive 
                ? '<span class="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2"></span>' 
                : '';

            const badgeHtml = item.badge 
                ? `<span class="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${item.badgeColor} mr-2">${item.badge}</span>` 
                : '';

            // Transisi fade out lalu fade in
            this.tickerElement.style.opacity = '0';
            this.tickerElement.style.transform = 'translateY(-4px)';

            setTimeout(() => {
                this.tickerElement.innerHTML = `
                    <div class="inline-flex items-center justify-center flex-wrap gap-1 text-center">
                        ${pulseDot}
                        ${badgeHtml}
                        <span class="text-xs font-medium text-breeze-100">${item.text}</span>
                    </div>
                `;
                this.tickerElement.style.opacity = '1';
                this.tickerElement.style.transform = 'translateY(0)';
            }, 250);
        },

        nextMessage: function () {
            this.currentIndex = (this.currentIndex + 1) % this.announcements.length;
            this.renderMessage(this.currentIndex);
        },

        startRotation: function () {
            if (this.intervalId) clearInterval(this.intervalId);
            this.intervalId = setInterval(() => {
                this.nextMessage();
            }, 5500);
        },

        stopRotation: function () {
            if (this.intervalId) {
                clearInterval(this.intervalId);
                this.intervalId = null;
            }
        },

        isDismissed: function () {
            try {
                const dismissedAt = localStorage.getItem(this.STORAGE_KEY);
                if (!dismissedAt) return false;
                const elapsed = Date.now() - parseInt(dismissedAt, 10);
                return elapsed < this.DISMISS_DURATION_MS;
            } catch (e) {
                return false;
            }
        },

        hideBarImmediately: function () {
            if (!this.container) return;
            this.container.style.display = 'none';
            document.documentElement.classList.add('announcement-dismissed');
        },

        dismiss: function () {
            this.stopRotation();
            try {
                localStorage.setItem(this.STORAGE_KEY, Date.now().toString());
            } catch (e) {}

            // Animasi slide up penutupan
            this.container.style.transition = 'all 0.35s ease';
            this.container.style.maxHeight = this.container.scrollHeight + 'px';
            this.container.style.overflow = 'hidden';

            requestAnimationFrame(() => {
                this.container.style.maxHeight = '0px';
                this.container.style.opacity = '0';
                this.container.style.paddingTop = '0px';
                this.container.style.paddingBottom = '0px';
            });

            setTimeout(() => {
                this.hideBarImmediately();
            }, 350);
        },

        attachEvents: function () {
            // Pause on hover
            if (this.container) {
                this.container.addEventListener('mouseenter', () => this.stopRotation());
                this.container.addEventListener('mouseleave', () => this.startRotation());
            }

            // Dismiss button click
            if (this.dismissBtn) {
                this.dismissBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.dismiss();
                });
            }
        }
    };
})();
