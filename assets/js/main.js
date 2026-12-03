/**
 * Breeze Cafe & Roastery - Main Orchestrator (Vanilla JS)
 * Menginisialisasi semua modul halaman utama secara modular.
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }

    if (window.BreezeAnnouncement && typeof window.BreezeAnnouncement.init === 'function') {
        window.BreezeAnnouncement.init();
    }

    if (window.BreezeHeader && typeof window.BreezeHeader.init === 'function') {
        window.BreezeHeader.init();
    }

    if (window.BreezeHero && typeof window.BreezeHero.init === 'function') {
        window.BreezeHero.init();
    }

    if (window.BreezeAbout && typeof window.BreezeAbout.init === 'function') {
        window.BreezeAbout.init();
    }

    if (window.BreezeCoffeeOrigins && typeof window.BreezeCoffeeOrigins.init === 'function') {
        window.BreezeCoffeeOrigins.init();
    }

    if (window.BreezeCart && typeof window.BreezeCart.init === 'function') {
        window.BreezeCart.init();
    }

    if (window.BreezeMenuShowcase && typeof window.BreezeMenuShowcase.init === 'function') {
        window.BreezeMenuShowcase.init();
    }

    if (window.BreezeStory && typeof window.BreezeStory.init === 'function') {
        window.BreezeStory.init();
    }

    if (window.BreezePromo && typeof window.BreezePromo.init === 'function') {
        window.BreezePromo.init();
    }

    if (window.BreezeLocation && typeof window.BreezeLocation.init === 'function') {
        window.BreezeLocation.init();
    }

    if (window.BreezeFooter && typeof window.BreezeFooter.init === 'function') {
        window.BreezeFooter.init();
    }

    setTimeout(() => {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }, 300);
});
