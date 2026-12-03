/**
 * Database Produk & Menu Breeze Cafe & Roastery (18 Menu Unik dengan Foto Berbeda)
 */
const MENU_DATA = [
    // --- BATCH 1 (6 MENU UNGGULAN AWAL) ---
    {
        id: "c-1",
        name: "Breeze Signature Iced Latte",
        category: "coffee",
        price: 32000,
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Perpaduan double shot espresso arabika, susu segar creamy, dan sentuhan sirup karamel bakar khas Breeze.",
        details: "Dibuat dari house blend arabika Gayo dan Flores Bajawa. Cita rasa seimbang dengan sentuhan rasa nutty, dark chocolate, dan karamel manis yang lembut di tenggorokan.",
        temperature: "Dingin (Iced)",
        flavorNotes: ["Caramel", "Dark Chocolate", "Almond Nutty"],
        caffeine: "Medium (Double Shot)"
    },
    {
        id: "p-1",
        name: "Golden Butter Croissant",
        category: "pastry",
        price: 28000,
        badge: "Fresh Baked",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Croissant berlapis-lapis khas Prancis yang renyah di luar dan lembut berongga sarang madu di dalam.",
        details: "Menggunakan 100% Elle & Vire French Butter. Dipanggang segar setiap jam 07.30 dan 13.00 WIB untuk menjamin kerenyahan terbaik.",
        temperature: "Disajikan Hangat",
        flavorNotes: ["Rich Butter", "Flaky Crust", "Savory-Sweet"],
        caffeine: "Bebas Kafein"
    },
    {
        id: "nc-1",
        name: "Ceremonial Iced Matcha Latte",
        category: "non-coffee",
        price: 35000,
        badge: "Top Non-Coffee",
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Matcha bubuk murni kualitas seremonial asal Uji, Kyoto dipadukan susu gandum oat atau susu segar.",
        details: "Warna hijau emerald alami tanpa pewarna sintetis. Cita rasa umami yang otentik, sedikit manis alami, dan sangat menyegarkan.",
        temperature: "Dingin (Iced)",
        flavorNotes: ["Authentic Umami", "Earthy Sweet", "Creamy Oat"],
        caffeine: "Rendah (Antioksidan Tinggi)"
    },
    {
        id: "c-2",
        name: "V60 Single Origin Pourover",
        category: "coffee",
        price: 35000,
        badge: "Artisan Pick",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Seduhan manual dengan filter V60 untuk memunculkan keaslian aroma buah dan keasaman segar alami biji kopi.",
        details: "Pilihan biji kopi mingguan: Ethiopia Yirgacheffe, Kerinci Natural, atau Bali Kintamani. Diseduh dengan suhu presisi 92°C untuk profil rasa yang sangat bersih (clean cup).",
        temperature: "Panas / Dingin",
        flavorNotes: ["Jasmine Floral", "Citrus", "Honey"],
        caffeine: "Tinggi"
    },
    {
        id: "p-2",
        name: "Belgian Pain Au Chocolat",
        category: "pastry",
        price: 32000,
        badge: "Favorit",
        image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Pastry mentega renyah yang membungkus dua batang cokelat hitam Belgia kualitas couverture.",
        details: "Cokelat meleleh lembut saat dipanaskan ulang. Pasangan paling sempurna untuk secangkir Cappuccino atau Americano hangat.",
        temperature: "Disajikan Hangat",
        flavorNotes: ["Belgian Dark Chocolate", "Buttery Pastry"],
        caffeine: "Sangat Rendah"
    },
    {
        id: "m-1",
        name: "Truffle Mushroom Cream Pasta",
        category: "meals",
        price: 52000,
        badge: "Chef's Special",
        image: "https://images.unsplash.com/photo-1621996346565-e3d5d628178d?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Fettuccine al dente dengan saus krim jamur champignon gurih dan aroma minyak truffle putih mewah.",
        details: "Disajikan dengan taburan keju parmesan tua, parsley segar, dan roti panggang bawang putih renyah sebagai pelengkap santapan.",
        temperature: "Hangat (Hot Plate)",
        flavorNotes: ["White Truffle", "Champignon Mushroom", "Creamy Parmesan"],
        caffeine: "Bebas Kafein"
    },

    // --- BATCH 2 (6 MENU BERIKUTNYA) ---
    {
        id: "c-3",
        name: "Spanish Brown Sugar Latte",
        category: "coffee",
        price: 30000,
        badge: "Favorit",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Espresso mantap dipadu susu lembut dan sirup gula aren murni organik.",
        details: "Pilihan sempurna bagi penyuka kopi susu creamy manis yang ramah di lambung. Aroma aren organiknya memberikan sensasi nostalgia yang hangat.",
        temperature: "Dingin / Panas",
        flavorNotes: ["Brown Sugar", "Creamy Vanilla", "Toffee"],
        caffeine: "Medium"
    },
    {
        id: "c-4",
        name: "Americano Classic",
        category: "coffee",
        price: 25000,
        badge: null,
        image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Double shot espresso pekat yang diencerkan dengan air mineral dingin/hangat berkualitas.",
        details: "Pilihan murni tanpa gula bagi pecinta rasa kopi autentik. Body tebal dengan aftertaste manis alami tanpa rasa pahit berlebih.",
        temperature: "Panas / Dingin",
        flavorNotes: ["Roasted Nut", "Earthy", "Molasses"],
        caffeine: "Tinggi"
    },
    {
        id: "nc-2",
        name: "Sparkling Yuzu Peach Fizz",
        category: "non-coffee",
        price: 28000,
        badge: "Fresh & Fruity",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Kombinasi bulir jeruk yuzu Jepang, sirup buah persik manis, daun mint, dan soda segar berkarbonasi.",
        details: "Sensasi kesegaran maksimal saat cuaca panas. Perpaduan asam segar dan manis buah yang melegakan dahaga seketika.",
        temperature: "Dingin (Iced)",
        flavorNotes: ["Yuzu Citrus", "White Peach", "Fresh Mint"],
        caffeine: "Bebas Kafein"
    },
    {
        id: "nc-3",
        name: "Signature Artisan Dark Chocolate",
        category: "non-coffee",
        price: 30000,
        badge: null,
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Cokelat hitam murni 70% asal perkebunan kakao Bali dengan tekstur kental dan rasa legit.",
        details: "Disajikan hangat dengan taburan cokelat parut atau dingin dengan es batu. Rasa cokelat pekat yang tidak enek dan kaya rasa.",
        temperature: "Panas / Dingin",
        flavorNotes: ["70% Cocoa", "Silky Milk", "Roasted Hazelnut"],
        caffeine: "Sangat Rendah"
    },
    {
        id: "p-3",
        name: "Almond Cream Glaze Danish",
        category: "pastry",
        price: 34000,
        badge: null,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Danish pastry dengan isian krim almond frangipane manis dan taburan kacang almond panggang renyah.",
        details: "Tekstur berlapis dengan gurihnya kacang almond sangrai dan taburan gula bubuk tipis yang elegan.",
        temperature: "Suhu Ruang / Hangat",
        flavorNotes: ["Frangipane Cream", "Roasted Almonds", "Vanilla"],
        caffeine: "Bebas Kafein"
    },
    {
        id: "m-2",
        name: "Smoked Beef & Egg Sandwich",
        category: "meals",
        price: 45000,
        badge: "All-Day Brunch",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Roti panggang renyah dengan isian daging sapi asap premium, telur lembut scramble, dan keju leleh.",
        details: "Pilihan sarapan dan makan siang praktis bernutrisi tinggi. Dilengkapi saus mustard madu lembut dan selada hijau segar.",
        temperature: "Hangat",
        flavorNotes: ["Smoked Beef", "Fluffy Scrambled Egg", "Honey Mustard"],
        caffeine: "Bebas Kafein"
    },

    // --- BATCH 3 (6 MENU TAMBAHAN) ---
    {
        id: "c-5",
        name: "Hazelnut Oat Cappuccino",
        category: "coffee",
        price: 34000,
        badge: "Plant Based",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Espresso single origin diseduh dengan microfoam oat milk lembut dan aroma hazelnut panggang.",
        details: "Bebas laktosa (dairy-free) namun tetap menghadirkan tekstur foam tebal dan manis kacang hazelnut yang kaya rasa.",
        temperature: "Panas / Dingin",
        flavorNotes: ["Toasted Hazelnut", "Creamy Oat", "Velvet Foam"],
        caffeine: "Medium"
    },
    {
        id: "c-6",
        name: "Citrus Cold Brew Tonic",
        category: "coffee",
        price: 33000,
        badge: "Seasonal",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Kopi cold brew ekstraksi 16 jam dipadukan air tonik segar, irisan jeruk sunkist, dan rosemary.",
        details: "Menghasilkan karakter segar berkarbonasi dengan tingkat keasaman rendah dan aroma herbal menyegarkan untuk siang hari.",
        temperature: "Dingin (Iced)",
        flavorNotes: ["Sunkist Orange", "Botanical Tonic", "Crisp Espresso"],
        caffeine: "Tinggi"
    },
    {
        id: "nc-4",
        name: "Chamomile Honey Botanical Tea",
        category: "non-coffee",
        price: 27000,
        badge: "Soothing",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Seduhan bunga chamomile utuh berpadu madu hutan asli dan irisan lemon segar yang menenangkan.",
        details: "Pilihan bebas kafein terbaik untuk relaksasi sore dan malam hari di tengah sejuknya udara pegunungan.",
        temperature: "Panas (Teapot)",
        flavorNotes: ["Chamomile Blossom", "Wild Honey", "Lemon Hint"],
        caffeine: "Bebas Kafein"
    },
    {
        id: "p-4",
        name: "New York Berry Cheesecake",
        category: "pastry",
        price: 38000,
        badge: "Sweet Pick",
        image: "https://images.unsplash.com/photo-1578775887804-699de7086ff9?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Kue keju panggang bertekstur lembut dengan dasar biskuit gandum renyah dan selai berry asam manis.",
        details: "Perpaduan cream cheese gurih yang lumer di mulut dan saus buah berry segar buatan dapur pastry Breeze.",
        temperature: "Dingin (Chilled)",
        flavorNotes: ["Cream Cheese", "Mixed Berry Compote", "Graham Crust"],
        caffeine: "Bebas Kafein"
    },
    {
        id: "p-5",
        name: "Crispy Belgian Berry Waffle",
        category: "pastry",
        price: 36000,
        badge: null,
        image: "https://images.unsplash.com/photo-1572336124661-f84d79b15136?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Waffle Belgia hangat bertekstur garing di luar, disajikan bersama potongan buah beri dan sirup maple.",
        details: "Adonan waffle mentega segar yang dipanggang sesaat setelah dipesan agar tetap renyah dan wangi vanila.",
        temperature: "Hangat",
        flavorNotes: ["Maple Syrup", "Fresh Berries", "Vanilla Batter"],
        caffeine: "Bebas Kafein"
    },
    {
        id: "m-3",
        name: "Crispy Dori Sambal Matah Bowl",
        category: "meals",
        price: 42000,
        badge: "Lokal Favorit",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
        shortDesc: "Fillet ikan dori krispi di atas nasi pulen hangat, disiram sambal matah Bali segar dan sayuran.",
        details: "Perpaduan rasa gurih, pedas aromatik dari irisan bawang merah, serai, daun jeruk, dan perasan jeruk limau segar.",
        temperature: "Hangat",
        flavorNotes: ["Spicy Lemongrass", "Fresh Shallot", "Crispy Dori"],
        caffeine: "Bebas Kafein"
    }
];

if (typeof window !== 'undefined') {
    window.MENU_DATA = MENU_DATA;
}
