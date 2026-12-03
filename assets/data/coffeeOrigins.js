/**
 * Database Asal-Usul Biji Kopi (Coffee Bean Origins) - Breeze Cafe & Roastery
 * Mencakup biji kopi specialty pilihan dari Nusantara (Indonesia) & Mancanegara (Internasional).
 * Setiap entri dipisahkan di sini agar mudah dikelola dan dikembangkan di kemudian hari.
 */

const COFFEE_ORIGINS = [
    // --- BIJI KOPI NUSANTARA (INDONESIA) ---
    {
        id: "origin-aceh-gayo",
        name: "Aceh Gayo",
        region: "Aceh, Sumatera",
        category: "nusantara",
        categoryLabel: "Nusantara",
        roastLevel: "Medium-Dark",
        roastScore: 4, // Skala 1 (Light) - 5 (Dark)
        elevation: "1.400 – 1.600 MDPL",
        coordinates: "4.62° LU · 96.84° BT",
        process: "Semi-Washed (Giling Basah)",
        tastingNotes: ["Cokelat Hitam", "Rempah Hangat", "Earthy"],
        description: "Full-bodied, tingkat keasaman rendah, dengan karakter rasa cokelat hitam pekat, rempah hangat, dan sedikit sentuhan earthy yang kaya.",
        accentColor: "#7e5a43"
    },
    {
        id: "origin-toraja-sapan",
        name: "Toraja Sapan",
        region: "Tana Toraja, Sulawesi",
        category: "nusantara",
        categoryLabel: "Nusantara",
        roastLevel: "Medium",
        roastScore: 3,
        elevation: "1.500 – 1.750 MDPL",
        coordinates: "2.94° LS · 119.95° BT",
        process: "Fully Washed",
        tastingNotes: ["Floral", "Rempah Khas", "Caramel", "Kacang-kacangan"],
        description: "Aroma floral dan rempah yang khas, body seimbang, serta aftertaste bersih dengan sentuhan manis caramel dan kacang-kacangan panggang.",
        accentColor: "#9d7354"
    },
    {
        id: "origin-kintamani-bali",
        name: "Kintamani",
        region: "Bangli, Bali",
        category: "nusantara",
        categoryLabel: "Nusantara",
        roastLevel: "Light-Medium",
        roastScore: 2,
        elevation: "1.200 – 1.450 MDPL",
        coordinates: "8.24° LS · 115.33° BT",
        process: "Natural / Dry Process",
        tastingNotes: ["Jeruk (Citrus)", "Aroma Bunga", "Manis Tebu"],
        description: "Keasaman cerah (bright acidity) yang menyegarkan, berpadu notes jeruk (citrus), wangi bunga mekar, dan rasa manis tebu alami.",
        accentColor: "#b45309"
    },
    {
        id: "origin-java-preanger",
        name: "Java Preanger",
        region: "Priangan, Jawa Barat",
        category: "nusantara",
        categoryLabel: "Nusantara",
        roastLevel: "Medium",
        roastScore: 3,
        elevation: "1.300 – 1.600 MDPL",
        coordinates: "7.16° LS · 107.63° BT",
        process: "Washed / Honey Process",
        tastingNotes: ["Gula Aren", "Teh Hitam", "Sweet Floral"],
        description: "Karakter klasik dataran tinggi Sunda yang bersih dan elegan dengan notes manis gula aren, teh hitam aromatik, serta sweet floral.",
        accentColor: "#644838"
    },
    {
        id: "origin-flores-bajawa",
        name: "Flores Bajawa",
        region: "Ngada, NTT",
        category: "nusantara",
        categoryLabel: "Nusantara",
        roastLevel: "Medium",
        roastScore: 3,
        elevation: "1.250 – 1.500 MDPL",
        coordinates: "8.82° LS · 120.98° BT",
        process: "Yellow Honey Process",
        tastingNotes: ["Cokelat Susu", "Vanila", "Fruity"],
        description: "Medium-to-full body yang lembut dengan perpaduan rasa manis cokelat susu, aroma vanila alami, dan sedikit sentuhan fruity menyegarkan.",
        accentColor: "#7c2d12"
    },

    // --- BIJI KOPI MANCANEGARA (INTERNASIONAL) ---
    {
        id: "origin-ethiopia-yirgacheffe",
        name: "Ethiopia Yirgacheffe",
        region: "Gedeb, Ethiopia",
        category: "internasional",
        categoryLabel: "Internasional",
        roastLevel: "Light",
        roastScore: 1,
        elevation: "1.800 – 2.100 MDPL",
        coordinates: "6.16° LU · 38.20° BT",
        process: "Washed Heirloom",
        tastingNotes: ["Melati (Jasmine)", "Bergamot", "Buah Beri"],
        description: "Light-to-medium body yang sangat aromatik bak teh bunga, menonjolkan wangi melati (jasmine), jeruk bergamot, dan kesegaran buah beri.",
        accentColor: "#047857"
    },
    {
        id: "origin-colombia-supremo",
        name: "Colombia Supremo",
        region: "Huila, Kolombia",
        category: "internasional",
        categoryLabel: "Internasional",
        roastLevel: "Medium",
        roastScore: 3,
        elevation: "1.500 – 1.850 MDPL",
        coordinates: "2.53° LU · 75.52° BB",
        process: "Fully Washed",
        tastingNotes: ["Karamel", "Cokelat", "Apel Merah"],
        description: "Karakter seimbang (well-balanced) dengan keasaman lembut menyegarkan, menghadirkan tasting notes karamel manis, cokelat, dan apel merah.",
        accentColor: "#0f766e"
    },
    {
        id: "origin-brazil-santos",
        name: "Brazil Santos",
        region: "São Paulo, Brasil",
        category: "internasional",
        categoryLabel: "Internasional",
        roastLevel: "Medium-Dark",
        roastScore: 4,
        elevation: "900 – 1.250 MDPL",
        coordinates: "22.90° LS · 47.06° BB",
        process: "Pulped Natural",
        tastingNotes: ["Kacang Panggang", "Cokelat Susu", "Creamy"],
        description: "Rendah keasaman dengan tekstur creamy lembut, dominan rasa kacang panggang (roasted nuts) dan cokelat susu—ideal sebagai basis espresso.",
        accentColor: "#4e382d"
    },
    {
        id: "origin-kenya-aa",
        name: "Kenya AA",
        region: "Nyeri, Kenya",
        category: "internasional",
        categoryLabel: "Internasional",
        roastLevel: "Light-Medium",
        roastScore: 2,
        elevation: "1.700 – 2.000 MDPL",
        coordinates: "0.42° LS · 36.95° BT",
        process: "Kenyan Double Washed",
        tastingNotes: ["Blackcurrant", "Jeruk Bali", "Wine-like Acidity"],
        description: "Keasaman tinggi yang tajam dan kompleks (wine-like acidity), memancarkan karakter buah blackcurrant gelap dan kesegaran jeruk bali.",
        accentColor: "#9f1239"
    },
    {
        id: "origin-guatemala-antigua",
        name: "Guatemala Antigua",
        region: "Sacatepéquez, Guatemala",
        category: "internasional",
        categoryLabel: "Internasional",
        roastLevel: "Medium-Dark",
        roastScore: 4,
        elevation: "1.500 – 1.700 MDPL",
        coordinates: "14.55° LU · 90.73° BB",
        process: "Volcanic Washed",
        tastingNotes: ["Cokelat Pekat", "Rempah Hangat", "Smoky Elegan"],
        description: "Body kaya dan berkarakter dari tanah vulkanik, memadukan rasa cokelat pekat, rempah hangat, serta sedikit karakter smoky yang elegan.",
        accentColor: "#374151"
    }
];

if (typeof window !== 'undefined') {
    window.COFFEE_ORIGINS = COFFEE_ORIGINS;
}
