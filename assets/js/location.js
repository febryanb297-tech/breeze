/**
 * Breeze Cafe & Roastery - Location & Hours Module (Vanilla JS)
 * Fitur:
 * 1. Deteksi Hari Ini & Status Jam Operasional (Menyorot jadwal hari ini secara otomatis).
 * 2. One-Click Copy Alamat Lengkap ke Clipboard dengan animasi feedback.
 * 3. Peta Interaktif & Petunjuk Arah Google Maps.
 */

(function () {
    'use strict';

    window.BreezeLocation = {
        FULL_ADDRESS: 'Jl. Dataran Hijau No. 88, Kawasan Sejuk Perbukitan (Dekat Kebun Teh), Indonesia',

        init: function () {
            this.section = document.getElementById('location');
            if (!this.section) return;

            this.highlightTodaySchedule();
            this.setupCopyAddress();
        },

        // 1. Deteksi hari ini dan sorot jadwal jam operasional (WIB)
        highlightTodaySchedule: function () {
            const now = new Date();
            const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
            const wibTime = new Date(utc + (3600000 * 7));
            const dayOfWeek = wibTime.getDay(); // 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
            const hours = wibTime.getHours();

            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const openHour = isWeekend ? 7 : 8;
            const closeHour = isWeekend ? 23 : 22;
            const isOpen = hours >= openHour && hours < closeHour;

            const statusBadge = document.getElementById('locationLiveStatus');
            if (statusBadge) {
                if (isOpen) {
                    statusBadge.innerHTML = `
                        <span class="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Buka Sekarang · Tutup ${closeHour}:00 WIB</span>
                        </span>
                    `;
                } else {
                    statusBadge.innerHTML = `
                        <span class="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                            <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                            <span>Sedang Tutup · Buka ${openHour}:00 WIB</span>
                        </span>
                    `;
                }
            }

            const weekdayRow = document.getElementById('scheduleWeekdayRow');
            const weekendRow = document.getElementById('scheduleWeekendRow');

            if (isWeekend && weekendRow) {
                weekendRow.classList.add('bg-breeze-200/50', 'px-3', 'py-1.5', 'rounded-lg', 'font-semibold');
                const badge = weekendRow.querySelector('.today-badge');
                if (badge) badge.classList.remove('hidden');
            } else if (!isWeekend && weekdayRow) {
                weekdayRow.classList.add('bg-breeze-200/50', 'px-3', 'py-1.5', 'rounded-lg', 'font-semibold');
                const badge = weekdayRow.querySelector('.today-badge');
                if (badge) badge.classList.remove('hidden');
            }
        },

        // 2. Salin Alamat Lengkap ke Clipboard
        setupCopyAddress: function () {
            const copyBtn = document.getElementById('copyAddressBtn');
            const copyText = document.getElementById('copyAddressText');
            if (!copyBtn) return;

            copyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                navigator.clipboard.writeText(this.FULL_ADDRESS).then(() => {
                    if (copyText) {
                        const original = copyText.innerText;
                        copyText.innerText = '✓ Alamat Berhasil Disalin!';
                        copyBtn.classList.add('bg-emerald-700', 'text-white');

                        setTimeout(() => {
                            copyText.innerText = original;
                            copyBtn.classList.remove('bg-emerald-700', 'text-white');
                        }, 2500);
                    }
                }).catch(() => {
                    prompt('Salin alamat berikut:', this.FULL_ADDRESS);
                });
            });
        }
    };
})();
