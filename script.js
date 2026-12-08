$(document).ready(function () {
  "use strict";

  const KEYS = {
    LANG: "avtoelon_lang",
    THEME: "avtoelon_theme",
    USERS: "avtoelon_users",
    CURRENT_USER: "avtoelon_current_user",
    CUSTOM_CARS: "avtoelon_custom_cars",
    FAVORITES: "avtoelon_favorites",
    COMPARE: "avtoelon_compare"
  };

  function safeGetJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  const BRAND_IMAGE_POOLS = {
    "Chevrolet": [
      "https://images.unsplash.com/photo-1623784645214-b0762129a3b4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1787811128225-110161b943da?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1616163805920-ba304baba5f5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1623784645214-b0762129a3b4?auto=format&fit=crop&w=1200&q=80"
    ],
    "BMW": [
      "https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=1100&q=80"
    ],
    "Mercedes-Benz": [
      "https://images.unsplash.com/photo-1532578498858-e21a39e0a449?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1739838372818-ab92710e093e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568769183864-99d8efe921d0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1532578498858-e21a39e0a449?auto=format&fit=crop&w=1200&q=80"
    ],
    "Toyota": [
      "https://images.unsplash.com/photo-1523394397008-7c076b65a890?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1781189799073-24cd79ac45ee?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523394397008-7c076b65a890?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1781189799073-24cd79ac45ee?auto=format&fit=crop&w=1200&q=80"
    ],
    "Hyundai": [
      "https://images.unsplash.com/photo-1795581980142-2d43bbbdb062?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1742259703546-4a72dbbdddf5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1795581980142-2d43bbbdb062?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1742259703546-4a72dbbdddf5?auto=format&fit=crop&w=1200&q=80"
    ],
    "Kia": [
      "https://images.unsplash.com/photo-1744872867130-96c7788f3dae?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1742259703546-4a72dbbdddf5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1744872867130-96c7788f3dae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1744872867130-96c7788f3dae?auto=format&fit=crop&w=900&q=80"
    ],
    "BYD": [
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1000&q=80",
      "https://plus.unsplash.com/premium_photo-1734105446651-19e95360e796?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1200&q=80",
      "https://plus.unsplash.com/premium_photo-1734105446651-19e95360e796?auto=format&fit=crop&w=1200&q=80"
    ],
    "Tesla": [
      "https://images.unsplash.com/photo-1648786389131-33ade5996053?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1648786389131-33ade5996053?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1648786389131-33ade5996053?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1648786389131-33ade5996053?auto=format&fit=crop&w=1100&q=80"
    ],
    "Audi": [
      "https://images.unsplash.com/photo-1781281830294-8a7fd82db439?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1781281830294-8a7fd82db439?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80"
    ],
    "Lexus": [
      "https://images.unsplash.com/photo-1577496549804-8b05f1f67338?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1577496549804-8b05f1f67338?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1577496549804-8b05f1f67338?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1577496549804-8b05f1f67338?auto=format&fit=crop&w=1100&q=80"
    ],
    "Volkswagen": [
      "https://images.unsplash.com/photo-1767949374162-5cbb31071b8f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1748569545508-44f66217a957?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1787660166341-913b2021fad4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1748569544931-fcc7bfc482a4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1767949374162-5cbb31071b8f?auto=format&fit=crop&w=1200&q=80"
    ],
    "Porsche": [
      "https://images.unsplash.com/photo-1794979486392-e517081d2821?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1794979486392-e517081d2821?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1794979486392-e517081d2821?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1200&q=80"
    ],
    "Nissan": [
      "https://images.unsplash.com/photo-1630045696475-e2367426f2f3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1587856657352-a12a4849af5b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1630045696475-e2367426f2f3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587856657352-a12a4849af5b?auto=format&fit=crop&w=1200&q=80"
    ],
    "Honda": [
      "https://images.unsplash.com/photo-1577112319788-377a2131e05b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1561078451-db9f6c47685f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1577112319788-377a2131e05b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1561078451-db9f6c47685f?auto=format&fit=crop&w=1200&q=80"
    ],
    "Ford": [
      "https://images.unsplash.com/photo-1567284575269-d4be568f1072?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1561535743-c82c241502d5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1567284575269-d4be568f1072?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1561535743-c82c241502d5?auto=format&fit=crop&w=1200&q=80"
    ],
    "Skoda": [
      "https://images.unsplash.com/photo-1767949374162-5cbb31071b8f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1748569545508-44f66217a957?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1787660166341-913b2021fad4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1748569544931-fcc7bfc482a4?auto=format&fit=crop&w=1000&q=80"
    ],
    "Changan": [
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1000&q=80",
      "https://plus.unsplash.com/premium_photo-1734105446651-19e95360e796?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1742259703546-4a72dbbdddf5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1200&q=80"
    ],
    "Lixiang": [
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1000&q=80",
      "https://plus.unsplash.com/premium_photo-1734105446651-19e95360e796?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1200&q=80",
      "https://plus.unsplash.com/premium_photo-1734105446651-19e95360e796?auto=format&fit=crop&w=1200&q=80"
    ],
    "NIO": [
      "https://images.unsplash.com/photo-1648786389131-33ade5996053?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1769641157003-a405ccd4e20e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1753332889971-c2d965fc79cb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1648786389131-33ade5996053?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1780690146711-750845e57b6e?auto=format&fit=crop&w=1200&q=80"
    ]
  };

  function getBrandGallery(brand, shiftIdx) {
    const pool = BRAND_IMAGE_POOLS[brand] || BRAND_IMAGE_POOLS["Chevrolet"];
    const rotated = [];
    for (let i = 0; i < 6; i++) {
      rotated.push(pool[(i + shiftIdx) % pool.length]);
    }
    return rotated;
  }

  const FALLBACK_IMG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#181a1f"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="28" font-weight="bold">AVTOELON UZ</text>
      </svg>`
    );

  const I18N = {
    uz: {
      nav_home: "Bosh sahifa", nav_cars: "Mashinalar", nav_categories: "Kategoriyalar", nav_sell: "Mashina sotish",
      nav_favorites: "Sevimlilar", nav_about: "Biz haqimizda", nav_contact: "Aloqa", nav_login: "Kirish",
      nav_register: "Ro‘yxatdan o‘tish", nav_profile: "Profilim", nav_logout: "Chiqish",
      hero_title: "Tez va ishonchli: 60 dan ortiq avtomobillar",
      hero_subtitle: "Tekshirilgan e’lonlar, qulay taqqoslash tizimi va bir zumda e’lon joylashtirish imkoniyati.",
      btn_view_all_cars: "Barcha mashinalarni ko‘rish", btn_sell_car_upper: "MASHINA SOTISH",
      hero_popular_models: "Ommabop modellar", hero_all_models_link: "Barcha modellar →",
      label_brand: "Marka", label_model: "Model", label_price_min: "Narx dan ($)", label_price_max: "Narx gacha ($)",
      label_year_min: "Yil dan", label_year_max: "Yil gacha", label_mileage_max: "Yurgan km gacha",
      label_city: "Shahar", label_fuel: "Yoqilg‘i turi", label_transmission: "Uzatma", label_color: "Rangi", label_sort: "Saralash",
      opt_all_brands: "Barcha markalar", opt_all_cities: "Barcha shaharlar", opt_all: "Barchasi", opt_all_colors: "Barcha ranglar",
      ph_model: "Malibu, X5, Camry",
      sort_default: "Standart tartib", sort_price_asc: "Eng arzonidan", sort_price_desc: "Eng qimmatidan",
      sort_year_desc: "Yangi mashinalar", sort_year_asc: "Eski mashinalar",
      btn_search: "Qidirish", btn_reset: "Tozalash", btn_clear: "Tozalash",
      stat_cars: "Avtomobillar", stat_brands: "Jahon markalari", stat_regions: "Hududlar", stat_support: "Tezkor aloqa",
      cat_kicker: "KUZOV VA YOQILG‘I BO‘YICHA", cat_title: "Kategoriyalar", btn_show_all: "Barchasini ko‘rsatish",
      pill_all: "Barchasi", pill_under25k: "$25 000 gacha", pill_suv: "Krossover / SUV", pill_hybrid_ev: "Gibrid / Elektro",
      trust_yandex: "Yandex Xaritalar · 100+ izoh", trust_google: "Google Maps · 58+ izoh",
      trust_verified: "75+ tekshirilgan avtomobil", trust_uzb: "O‘zbekiston bo‘ylab",
      btn_compare_list: "Taqqoslash", btn_compare_now: "Taqqoslashni ko‘rish",
      empty_title: "Mos avtomobil topilmadi", empty_desc: "Qidiruv parametrlarini o‘zgartirib ko‘ring yoki filtrlarni tozalang.",
      cond_kicker: "SHARTLAR", cond_title: "Xarid shartlari va xizmatlar",
      cond_left_title: "Xaridor va sotuvchiga talablar",
      cond_l1_title: "Hujjatlar — pasport va tex-pasport", cond_l1_desc: "Notarius orqali 15–30 daqiqada rasmiylashtirish",
      cond_l2_title: "To‘liq texnik tekshiruv", cond_l2_desc: "Kraska, dvigatel va yurish qismi kafolatlangan tekshiruvi",
      cond_l3_title: "Shaffof kelishuv", cond_l3_desc: "Vositachilarsiz, to‘g‘ridan-to‘g‘ri sotuvchi bilan narx kelishuvi",
      cond_l4_title: "Butun O‘zbekiston bo‘ylab", cond_l4_desc: "Barcha 12 ta hududdan tekshirilgan avtomobillar",
      cond_right_title: "Qo‘shimcha xizmatlar",
      cond_r1: "Avtokredit va lizing maslahati", cond_r2: "OSAGO va KASKO sug‘urta rasmiylashtirish",
      cond_r3: "Radar-detektor va videoregistrator", cond_r4: "Qo‘shimcha ishonchnoma (doverennost)",
      cond_right_note: "Qo‘shimcha xizmatlarni ariza qoldirgandan so‘ng darhol qo‘shishingiz mumkin — mutaxassisimiz narxini hisoblab beradi.",
      faq_kicker: "SAVOLLAR", faq_title: "Ko‘p beriladigan savollar",
      faq_q1: "Avtomobil sotib olish yoki e’lon berish uchun qanday hujjatlar kerak?",
      faq_a1: "Sotuvchi uchun avtomobil tex-pasporti va shaxsni tasdiqlovchi hujjat (pasport/ID-karta) kifoya. Notarial rasmiylashtirish 15–30 daqiqa davom etadi.",
      faq_q2: "Mashina holati va kraskasi qanday tekshiriladi?",
      faq_a2: "Har bir e’londa yurgan kilometr va kraska holati ko‘rsatiladi. Xarid qilishdan oldin mustaqil avtoservisda diagnostikadan o‘tkazish tavsiya etiladi.",
      faq_q3: "Saytga e’lon joylashtirish bepulmi?",
      faq_a3: "Ha, MASHINA SOTISH tugmasi orqali 5–6 tagacha rasm yuklab e’lon joylashtirish bepul va bir zumda katalogda chiqadi.",
      faq_q4: "Avtokredit yoki bo‘lib to‘lash imkoniyati bormi?",
      faq_a4: "Ko‘plab sotuvchilar va hamkor banklar orqali avtokredit yoki lizing asosida xarid qilish mumkin.",
      faq_q5: "Sotuvchi bilan qanday bog‘lanish mumkin?",
      faq_a5: "Har bir mashina kartasida qo‘ng‘iroq qilish tugmasi, batafsil oynasida esa telefon va Telegram tugmasi mavjud.",
      faq_q6: "Sevimlilar va taqqoslash ro‘yxati saqlanib qoladimi?",
      faq_a6: "Ha, sevimlilar, taqqoslash ro‘yxati (3 tagacha), tanlangan til va tungi/kunduzgi rejim brauzerda saqlanadi.",
      faq_q7: "Platforma ish vaqti qanday?",
      faq_a7: "AVTOELON UZ sayti 24/7 rejimida uzluksiz ishlaydi.",
      about_kicker: "ISHONCHLI PLATFORM", about_title: "Nega aynan AVTOELON UZ?",
      about_desc: "AVTOELON UZ — O‘zbekistonda avtomobil sotib olish va sotishni maksimal darajada shaffof, tez va qulay qilish uchun yaratilgan zamonaviy raqamli avtobozor.",
      about_f1_title: "Aniq ma’lumotlar", about_f1_desc: "Har bir avtomobilning yurgan km, kraska holati va texnik ko‘rsatkichlari aniq ko‘rsatiladi.",
      about_f2_title: "Aqlli qidiruv va taqqoslash", about_f2_desc: "Bir vaqtning o‘zida 3 tagacha avtomobilni yonma-yon taqqoslang.",
      about_s1_title: "Tezkor e’lon joylashtirish", about_s1_desc: "Mashinangiz rasmlarini yuklang va bir necha daqiqada minglab xaridorlarga yetkazing.",
      about_s2_title: "To‘g‘ridan-to‘g‘ri aloqa", about_s2_desc: "Vositachilarsiz, telefon yoki Telegram orqali sotuvchi bilan bog‘laning.",
      about_s3_title: "3 tilda qulay interfeys", about_s3_desc: "O‘zbek, English va Русский tillarida kunduzgi hamda tungi rejimda ishlang.",
      contact_kicker: "BIZ BILAN BOG‘LANING", contact_title: "Kontaktlar",
      contact_unified_label: "Yagona raqam", contact_247: "Qo‘ng‘iroq va arizalar — kunu tun, 24/7",
      branch_nukus_title: "Filial «Nukus»", branch_nukus_addr: "Toshkent, Nukus ko‘chasi, 5",
      branch_besh_title: "Filial «Beshag‘ach»", branch_besh_addr: "Toshkent, Beshag‘ach, M. G‘afurov ko‘chasi, 165",
      btn_yandex_maps: "Yandex Xaritalar",
      form_name: "Ismingiz", form_phone: "Telefon raqam", form_email: "Email", form_message: "Xabar", form_password: "Parol",
      ph_name: "Alisher", ph_message: "Xabaringizni yozing...", btn_send_message: "Xabar yuborish",
      footer_about: "AVTOELON UZ — O‘zbekistondagi zamonaviy avtomobil savdo platformasi. Tekshirilgan e’lonlar, qulay qidiruv va taqqoslash.",
      footer_nav: "AVTOPARK", footer_contact: "KONTAKTLAR",
      footer_terms: "Foydalanish shartlari", footer_privacy: "Maxfiylik siyosati",
      footer_copyright: "© 2026 AVTOELON UZ. Barcha huquqlar himoyalangan.",
      sell_modal_title: "Mashina e’lonini joylashtirish", sell_price: "Narxi ($) *",
      spec_year: "Ishlab chiqarilgan yili", spec_mileage: "Yurgan kilometri", spec_engine: "Dvigatel hajmi",
      spec_body: "Kuzov turi", spec_paint: "Kraska holati", sell_seller_name: "Sotuvchi ismi *",
      sell_description: "Mashina haqida ma’lumot *", ph_sell_desc: "Mashina holati, qo‘shimcha jihozlari haqida yozing...",
      sell_images: "5–6 ta mashina rasmini yuklang *",
      sell_images_hint: "Kamida 1 ta (tavsiya etiladi 5–6 ta) rasm tanlang. Agar rasm yuklanmasa, markaga mos rasm avtomatik qo‘yiladi.",
      btn_cancel: "Bekor qilish", btn_publish_ad: "E’lonni joylashtirish",
      fav_modal_title: "Sevimli avtomobillar", compare_modal_title: "Avtomobillarni taqqoslash",
      login_title: "Tizimga kirish", login_identifier: "Telefon raqam yoki Email", login_no_account: "Akkauntingiz yo‘qmi?",
      register_title: "Ro‘yxatdan o‘tish", reg_first_name: "Ism", reg_last_name: "Familiya", reg_confirm_password: "Parolni tasdiqlash",
      profile_title: "Foydalanuvchi profili",
      terms_p1: "AVTOELON UZ platformasidan foydalanish orqali siz e’lonlarda faqat haqiqiy va aniq ma’lumotlarni taqdim etishga rozilik bildirasiz.",
      terms_p2: "Sotuvchi va xaridor o‘rtasidagi kelishuvlar to‘g‘ridan-to‘g‘ri amalga oshiriladi.",
      privacy_p1: "Sizning shaxsiy ma’lumotlaringiz faqat e’lon joylashtirish va xaridorlar bilan aloqa o‘rnatish uchun ishlatiladi.",
      privacy_p2: "Tanlangan til, rejim, sevimli mashinalar va taqqoslash ro‘yxati brauzer localStorage xotirasida saqlanadi.",
      btn_details: "Batafsil ko‘rish", btn_contact_seller: "Sotuvchi bilan bog‘lanish",
      btn_call: "Qo‘ng‘iroq qilish", btn_telegram: "Telegram orqali yozish",
      btn_add_fav: "Sevimlilarga qo‘shish", btn_compare: "Taqqoslash",
      lbl_seller: "Sotuvchi", lbl_posted: "Joylangan sana", lbl_zoom_hint: "Kattalashtirish uchun bosing",
      lbl_compare_bar: "Taqqoslash uchun tanlangan:", lbl_fav_empty: "Hozircha sevimli mashinalar yo‘q.",
      lbl_compare_empty: "Taqqoslash uchun kamida 2 ta avtomobil tanlang (maksimum 3 ta).", lbl_my_ads: "Mening e’lonlarim",
      km_unit: "km",
      toast_fav_added: "Sevimlilarga qo‘shildi", toast_fav_removed: "Sevimlilardan o‘chirildi",
      toast_cmp_added: "Taqqoslashga qo‘shildi", toast_cmp_removed: "Taqqoslashdan o‘chirildi",
      toast_cmp_limit: "Maksimum 3 ta mashinani taqqoslash mumkin", toast_ad_added: "E’loningiz muvaffaqiyatli joylashtirildi!",
      toast_reg_success: "Muvaffaqiyatli ro‘yxatdan o‘tdingiz!", toast_login_success: "Xush kelibsiz!",
      toast_logout_success: "Tizimdan chiqdingiz", toast_contact_sent: "Xabaringiz yuborildi!",
      err_fill_all: "Iltimos, barcha majburiy maydonlarni to‘g‘ri to‘ldiring.",
      err_password_match: "Parollar bir-biriga mos kelmadi.", err_password_len: "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.",
      err_user_exists: "Bu telefon yoki email bilan foydalanuvchi allaqachon ro‘yxatdan o‘tgan.",
      err_invalid_login: "Telefon/email yoki parol noto‘g‘ri."
    },
    en: {
      nav_home: "Home", nav_cars: "Cars", nav_categories: "Categories", nav_sell: "Sell a Car",
      nav_favorites: "Favorites", nav_about: "About Us", nav_contact: "Contact", nav_login: "Login",
      nav_register: "Register", nav_profile: "My Profile", nav_logout: "Logout",
      hero_title: "Fast and reliable: over 60 vehicles",
      hero_subtitle: "Verified listings, smart side-by-side comparison, and instant listing publishing.",
      btn_view_all_cars: "View all cars", btn_sell_car_upper: "SELL A CAR",
      hero_popular_models: "Popular models", hero_all_models_link: "All models →",
      label_brand: "Brand", label_model: "Model", label_price_min: "Price from ($)", label_price_max: "Price to ($)",
      label_year_min: "Year from", label_year_max: "Year to", label_mileage_max: "Max km",
      label_city: "City", label_fuel: "Fuel type", label_transmission: "Transmission", label_color: "Color", label_sort: "Sort by",
      opt_all_brands: "All brands", opt_all_cities: "All cities", opt_all: "All", opt_all_colors: "All colors",
      ph_model: "Malibu, X5, Camry",
      sort_default: "Default order", sort_price_asc: "Lowest price first", sort_price_desc: "Highest price first",
      sort_year_desc: "Newest cars first", sort_year_asc: "Oldest cars first",
      btn_search: "Search", btn_reset: "Reset", btn_clear: "Clear",
      stat_cars: "Vehicles", stat_brands: "Global brands", stat_regions: "Regions", stat_support: "Direct contact",
      cat_kicker: "BY BODY & POWERTRAIN", cat_title: "Categories", btn_show_all: "Show all",
      pill_all: "All", pill_under25k: "Under $25,000", pill_suv: "SUV / Crossover", pill_hybrid_ev: "Hybrid / Electric",
      trust_yandex: "Yandex Maps · 100+ reviews", trust_google: "Google Maps · 58+ reviews",
      trust_verified: "75+ verified vehicles", trust_uzb: "Across Uzbekistan",
      btn_compare_list: "Compare", btn_compare_now: "View Comparison",
      empty_title: "No matching cars found", empty_desc: "Try adjusting your search filters or resetting them.",
      cond_kicker: "CONDITIONS", cond_title: "Purchase Terms & Services",
      cond_left_title: "Buyer & Seller Requirements",
      cond_l1_title: "Documents — Passport & Registration", cond_l1_desc: "Notary paperwork completed in 15–30 minutes",
      cond_l2_title: "Full Technical Inspection", cond_l2_desc: "Verified paint, engine, and suspension condition",
      cond_l3_title: "Transparent Deal", cond_l3_desc: "Direct negotiation with the seller without middlemen",
      cond_l4_title: "Across Uzbekistan", cond_l4_desc: "Verified vehicles from all 12 regions",
      cond_right_title: "Additional Services",
      cond_r1: "Auto loan & leasing consultation", cond_r2: "OSAGO & KASKO insurance setup",
      cond_r3: "Radar detector & dashcam", cond_r4: "Additional power of attorney",
      cond_right_note: "You can add additional services right after submitting your request.",
      faq_kicker: "FAQ", faq_title: "Frequently Asked Questions",
      faq_q1: "What documents are needed to buy or list a car?", faq_a1: "Passport/ID card and vehicle registration certificate.",
      faq_q2: "How are car condition and paint verified?", faq_a2: "Listings specify mileage and paint status; we recommend an independent inspection.",
      faq_q3: "Is posting a car listing free?", faq_a3: "Yes, posting with up to 6 photos via SELL A CAR is completely free.",
      faq_q4: "Are auto loans or installments available?", faq_a4: "Yes, many sellers support bank auto loans and leasing.",
      faq_q5: "How can I contact a seller?", faq_a5: "Use the Call or Telegram buttons directly on each car card or detail modal.",
      faq_q6: "Are favorites and comparisons saved?", faq_a6: "Yes, everything is saved locally in your browser's localStorage.",
      faq_q7: "What are the platform hours?", faq_a7: "AVTOELON UZ operates 24/7.",
      about_kicker: "TRUSTED PLATFORM", about_title: "Why choose AVTOELON UZ?",
      about_desc: "AVTOELON UZ is a modern digital car marketplace built to make buying and selling cars in Uzbekistan transparent, fast, and effortless.",
      about_f1_title: "Accurate specs", about_f1_desc: "Every car clearly lists mileage, paint condition, and technical specifications.",
      about_f2_title: "Smart search & compare", about_f2_desc: "Compare up to 3 vehicles side by side at the same time.",
      about_s1_title: "Instant listing", about_s1_desc: "Upload your car photos and reach thousands of buyers in minutes.",
      about_s2_title: "Direct communication", about_s2_desc: "Connect directly with sellers via phone or Telegram with no middlemen.",
      about_s3_title: "3-language interface", about_s3_desc: "Seamless experience in Uzbek, English, and Russian with Dark & Light modes.",
      contact_kicker: "GET IN TOUCH", contact_title: "Contacts",
      contact_unified_label: "Unified Number", contact_247: "Calls and requests — 24/7",
      branch_nukus_title: "Branch «Nukus»", branch_nukus_addr: "Tashkent, Nukus St, 5",
      branch_besh_title: "Branch «Beshagach»", branch_besh_addr: "Tashkent, Beshagach, M. Gafurov St, 165",
      btn_yandex_maps: "Yandex Maps",
      form_name: "Your name", form_phone: "Phone number", form_email: "Email", form_message: "Message", form_password: "Password",
      ph_name: "Alisher", ph_message: "Write your message...", btn_send_message: "Send message",
      footer_about: "AVTOELON UZ — Uzbekistan's modern automotive marketplace. Verified listings, fast search, and easy comparison.",
      footer_nav: "CATALOG", footer_contact: "CONTACTS",
      footer_terms: "Terms of Use", footer_privacy: "Privacy Policy",
      footer_copyright: "© 2026 AVTOELON UZ. All rights reserved.",
      sell_modal_title: "Post a Car Listing", sell_price: "Price ($) *",
      spec_year: "Year", spec_mileage: "Mileage", spec_engine: "Engine", spec_body: "Body type", spec_paint: "Paint condition",
      sell_seller_name: "Seller name *", sell_description: "Car description *", ph_sell_desc: "Describe the car condition...",
      sell_images: "Upload 5–6 car photos *", sell_images_hint: "Select 1–6 photos. Brand photos apply automatically if skipped.",
      btn_cancel: "Cancel", btn_publish_ad: "Publish Listing",
      fav_modal_title: "Favorite Cars", compare_modal_title: "Compare Vehicles",
      login_title: "Sign In", login_identifier: "Phone number or Email", login_no_account: "Don't have an account?",
      register_title: "Create Account", reg_first_name: "First Name", reg_last_name: "Last Name", reg_confirm_password: "Confirm Password",
      profile_title: "User Profile",
      terms_p1: "By using AVTOELON UZ, you agree to provide accurate and truthful information in all listings.",
      terms_p2: "Transactions occur directly between buyer and seller.",
      privacy_p1: "Your personal details are used solely for publishing listings and buyer-seller communication.",
      privacy_p2: "Preferences, favorites, and comparisons are stored locally in localStorage.",
      btn_details: "View Details", btn_contact_seller: "Contact Seller",
      btn_call: "Call Seller", btn_telegram: "Message on Telegram",
      btn_add_fav: "Add to Favorites", btn_compare: "Compare",
      lbl_seller: "Seller", lbl_posted: "Posted on", lbl_zoom_hint: "Click to enlarge",
      lbl_compare_bar: "Selected for comparison:", lbl_fav_empty: "No favorite cars saved yet.",
      lbl_compare_empty: "Select at least 2 cars to compare (max 3).", lbl_my_ads: "My Listings",
      km_unit: "km",
      toast_fav_added: "Added to favorites", toast_fav_removed: "Removed from favorites",
      toast_cmp_added: "Added to comparison", toast_cmp_removed: "Removed from comparison",
      toast_cmp_limit: "You can compare up to 3 cars", toast_ad_added: "Your listing has been published!",
      toast_reg_success: "Registration successful!", toast_login_success: "Welcome back!",
      toast_logout_success: "Signed out successfully", toast_contact_sent: "Message sent!",
      err_fill_all: "Please fill in all required fields correctly.",
      err_password_match: "Passwords do not match.", err_password_len: "Password must be at least 6 characters.",
      err_user_exists: "An account with this phone or email already exists.",
      err_invalid_login: "Invalid phone/email or password."
    },
    ru: {
      nav_home: "Главная", nav_cars: "Автомобили", nav_categories: "Категории", nav_sell: "Продать авто",
      nav_favorites: "Избранное", nav_about: "О нас", nav_contact: "Контакты", nav_login: "Войти",
      nav_register: "Регистрация", nav_profile: "Мой профиль", nav_logout: "Выйти",
      hero_title: "Быстро и надёжно: более 60 автомобилей",
      hero_subtitle: "Проверенные объявления, удобное сравнение и мгновенная публикация.",
      btn_view_all_cars: "Смотреть все машины", btn_sell_car_upper: "ПРОДАТЬ АВТО",
      hero_popular_models: "Популярные модели", hero_all_models_link: "Все модели →",
      label_brand: "Марка", label_model: "Модель", label_price_min: "Цена от ($)", label_price_max: "Цена до ($)",
      label_year_min: "Год от", label_year_max: "Год до", label_mileage_max: "Пробег до",
      label_city: "Город", label_fuel: "Топливо", label_transmission: "Коробка", label_color: "Цвет", label_sort: "Сортировка",
      opt_all_brands: "Все марки", opt_all_cities: "Все города", opt_all: "Все", opt_all_colors: "Все цвета",
      ph_model: "Malibu, X5, Camry",
      sort_default: "По умолчанию", sort_price_asc: "Сначала дешёвые", sort_price_desc: "Сначала дорогие",
      sort_year_desc: "Сначала новые", sort_year_asc: "Сначала старые",
      btn_search: "Поиск", btn_reset: "Сбросить", btn_clear: "Очистить",
      stat_cars: "Автомобилей", stat_brands: "Мировых марок", stat_regions: "Регионов", stat_support: "Быстрая связь",
      cat_kicker: "ПО КУЗОВУ И ТОПЛИВУ", cat_title: "Категории", btn_show_all: "Показать все",
      pill_all: "Все", pill_under25k: "До $25 000", pill_suv: "Кроссовер / SUV", pill_hybrid_ev: "Гибрид / Электро",
      trust_yandex: "Яндекс Карты · 100+ отзывов", trust_google: "Google Maps · 58+ отзывов",
      trust_verified: "75+ проверенных авто", trust_uzb: "По всему Узбекистану",
      btn_compare_list: "Сравнение", btn_compare_now: "Сравнить",
      empty_title: "Автомобили не найдены", empty_desc: "Попробуйте изменить параметры поиска или сбросить фильтры.",
      cond_kicker: "УСЛОВИЯ", cond_title: "Условия сделки и услуги",
      cond_left_title: "Требования к покупателю и продавцу",
      cond_l1_title: "2 документа — паспорт и техпаспорт", cond_l1_desc: "Оформление у нотариуса за 15–30 минут",
      cond_l2_title: "Полная техническая проверка", cond_l2_desc: "Проверенная краска, двигатель и ходовая часть",
      cond_l3_title: "Прозрачная сделка", cond_l3_desc: "Прямой расчёт с продавцом без посредников",
      cond_l4_title: "По всему Узбекистану", cond_l4_desc: "Автомобили из всех 12 регионов страны",
      cond_right_title: "Дополнительные услуги",
      cond_r1: "Консультация по автокредиту и лизингу", cond_r2: "Оформление ОСАГО и КАСКО",
      cond_r3: "Радар-детектор и видеорегистратор", cond_r4: "Дополнительная доверенность",
      cond_right_note: "Добавить услуги можно сразу после заявки — специалист рассчитает стоимость.",
      faq_kicker: "ВОПРОСЫ", faq_title: "Частые вопросы",
      faq_q1: "Какие документы нужны для покупки или подачи объявления?", faq_a1: "Паспорт и техпаспорт автомобиля.",
      faq_q2: "Как проверяется состояние и краска автомобиля?", faq_a2: "В объявлении указан пробег и состояние краски; рекомендуем независимую диагностику.",
      faq_q3: "Размещение объявления на сайте бесплатное?", faq_a3: "Да, публикация с 5–6 фото через кнопку ПРОДАТЬ АВТО полностью бесплатна.",
      faq_q4: "Возможна ли покупка в автокредит?", faq_a4: "Да, многие продавцы сотрудничают с банками по автокредитованию.",
      faq_q5: "Как связаться с продавцом?", faq_a5: "Нажмите кнопку звонка или Telegram в карточке автомобиля.",
      faq_q6: "Сохраняются ли избранное и список сравнения?", faq_a6: "Да, всё сохраняется в localStorage вашего браузера.",
      faq_q7: "Какой график работы платформы?", faq_a7: "Сайт AVTOELON UZ работает круглосуточно 24/7.",
      about_kicker: "НАДЕЖНАЯ ПЛАТФОРМА", about_title: "Почему AVTOELON UZ?",
      about_desc: "AVTOELON UZ — современный цифровой авторынок Узбекистана для прозрачной, быстрой и удобной покупки и продажи авто.",
      about_f1_title: "Точные данные", about_f1_desc: "Для каждого авто указаны точный пробег, состояние краски и характеристики.",
      about_f2_title: "Умный поиск и сравнение", about_f2_desc: "Сравнивайте до 3 автомобилей одновременно бок о бок.",
      about_s1_title: "Быстрая подача объявления", about_s1_desc: "Загрузите фото автомобиля и покажите его тысячам покупателей за минуты.",
      about_s2_title: "Прямая связь", about_s2_desc: "Связывайтесь с продавцом напрямую по телефону или через Telegram.",
      about_s3_title: "Интерфейс на 3 языках", about_s3_desc: "Удобная работа на узбекском, английском и русском языках в светлой и темной теме.",
      contact_kicker: "СВЯЖИТЕСЬ С НАМИ", contact_title: "Контакты",
      contact_unified_label: "Единый номер", contact_247: "Звонки и заявки — круглосуточно, 24/7",
      branch_nukus_title: "Филиал «Нукус»", branch_nukus_addr: "Ташкент, ул. Нукус, 5",
      branch_besh_title: "Филиал «Бешагач»", branch_besh_addr: "Ташкент, Бешагач, ул. М. Гафурова, 165",
      btn_yandex_maps: "Яндекс Карты",
      form_name: "Ваше имя", form_phone: "Номер телефона", form_email: "Email", form_message: "Сообщение", form_password: "Пароль",
      ph_name: "Алишер", ph_message: "Напишите ваше сообщение...", btn_send_message: "Отправить сообщение",
      footer_about: "AVTOELON UZ — современная автоплощадка Узбекистана. Проверенные объявления, быстрый поиск и сравнение.",
      footer_nav: "АВТОПАРК", footer_contact: "КОНТАКТЫ",
      footer_terms: "Условия использования", footer_privacy: "Политика конфиденциальности",
      footer_copyright: "© 2026 AVTOELON UZ. Все права защищены.",
      sell_modal_title: "Разместить объявление", sell_price: "Цена ($) *",
      spec_year: "Год выпуска", spec_mileage: "Пробег", spec_engine: "Объем двигателя", spec_body: "Тип кузова", spec_paint: "Состояние краски",
      sell_seller_name: "Имя продавца *", sell_description: "Описание автомобиля *", ph_sell_desc: "Опишите состояние авто...",
      sell_images: "Загрузите 5–6 фото автомобиля *", sell_images_hint: "Выберите 1–6 фото. Если не загружены, подставятся фото марки.",
      btn_cancel: "Отмена", btn_publish_ad: "Опубликовать",
      fav_modal_title: "Избранные автомобили", compare_modal_title: "Сравнение автомобилей",
      login_title: "Вход в систему", login_identifier: "Телефон или Email", login_no_account: "Нет аккаунта?",
      register_title: "Регистрация", reg_first_name: "Имя", reg_last_name: "Фамилия", reg_confirm_password: "Подтвердите пароль",
      profile_title: "Профиль пользователя",
      terms_p1: "Используя AVTOELON UZ, вы соглашаетесь указывать только достоверные данные в объявлениях.",
      terms_p2: "Сделки совершаются напрямую между продавцом и покупателем.",
      privacy_p1: "Ваши данные используются только для публикации объявлений и связи с покупателями.",
      privacy_p2: "Язык, тема, избранное и сравнение сохраняются в localStorage браузера.",
      btn_details: "Подробнее", btn_contact_seller: "Связаться с продавцом",
      btn_call: "Позвонить", btn_telegram: "Написать в Telegram",
      btn_add_fav: "В избранное", btn_compare: "Сравнить",
      lbl_seller: "Продавец", lbl_posted: "Дата публикации", lbl_zoom_hint: "Нажмите для увеличения",
      lbl_compare_bar: "Выбрано для сравнения:", lbl_fav_empty: "В избранном пока нет автомобилей.",
      lbl_compare_empty: "Выберите минимум 2 автомобиля для сравнения (макс. 3).", lbl_my_ads: "Мои объявления",
      km_unit: "км",
      toast_fav_added: "Добавлено в избранное", toast_fav_removed: "Удалено из избранного",
      toast_cmp_added: "Добавлено к сравнению", toast_cmp_removed: "Удалено из сравнения",
      toast_cmp_limit: "Можно сравнить максимум 3 автомобиля", toast_ad_added: "Объявление успешно опубликовано!",
      toast_reg_success: "Регистрация прошла успешно!", toast_login_success: "Добро пожаловать!",
      toast_logout_success: "Вы вышли из системы", toast_contact_sent: "Сообщение отправлено!",
      err_fill_all: "Пожалуйста, заполните все обязательные поля корректно.",
      err_password_match: "Пароли не совпадают.", err_password_len: "Пароль должен содержать минимум 6 символов.",
      err_user_exists: "Пользователь с таким телефоном или email уже существует.",
      err_invalid_login: "Неверный телефон/email или пароль."
    }
  };

  const VALUE_LABELS = {
    fuel: {
      Benzin: { uz: "Benzin", en: "Petrol", ru: "Бензин" },
      Elektro: { uz: "Elektro", en: "Electric", ru: "Электро" },
      Gibrid: { uz: "Gibrid", en: "Hybrid", ru: "Гибрид" },
      Dizel: { uz: "Dizel", en: "Diesel", ru: "Дизель" },
      Gaz: { uz: "Gaz / Benzin", en: "LPG / Petrol", ru: "Газ / Бензин" }
    },
    transmission: {
      Avtomat: { uz: "Avtomat", en: "Automatic", ru: "Автомат" },
      Mexanika: { uz: "Mexanika", en: "Manual", ru: "Механика" }
    },
    body: {
      Sedan: { uz: "Sedan", en: "Sedan", ru: "Седан" },
      SUV: { uz: "Krossover / SUV", en: "SUV / Crossover", ru: "Кроссовер / SUV" },
      Hatchback: { uz: "Xetchbek", en: "Hatchback", ru: "Хэтчбек" },
      Coupe: { uz: "Kupe / Sport", en: "Coupe / Sport", ru: "Купе / Спорт" },
      Minivan: { uz: "Miniven / Pikap", en: "Minivan / Pickup", ru: "Минивэн / Пикап" }
    },
    color: {
      Oq: { uz: "Oq", en: "White", ru: "Белый" },
      Qora: { uz: "Qora", en: "Black", ru: "Черный" },
      Kulrang: { uz: "Kulrang", en: "Gray", ru: "Серый" },
      Kumush: { uz: "Kumush", en: "Silver", ru: "Серебристый" },
      "Ko‘k": { uz: "Ko‘k", en: "Blue", ru: "Синий" },
      Qizil: { uz: "Qizil", en: "Red", ru: "Красный" }
    },
    paint: {
      "Toza (kraska yo‘q)": { uz: "Toza (kraska yo‘q)", en: "Clean (Original paint)", ru: "Небитая (без краски)" },
      "Qisman kraska bor": { uz: "Qisman kraska bor", en: "Minor repaint", ru: "Есть локальный окрас" }
    },
    city: {
      Toshkent: { uz: "Toshkent", en: "Tashkent", ru: "Ташкент" },
      Samarqand: { uz: "Samarqand", en: "Samarkand", ru: "Самарканд" },
      Buxoro: { uz: "Buxoro", en: "Bukhara", ru: "Бухара" },
      "Farg‘ona": { uz: "Farg‘ona", en: "Fergana", ru: "Фергана" },
      Andijon: { uz: "Andijon", en: "Andijan", ru: "Андижан" },
      Namangan: { uz: "Namangan", en: "Namangan", ru: "Наманган" },
      Xorazm: { uz: "Xorazm", en: "Khorezm", ru: "Хорезм" },
      Qashqadaryo: { uz: "Qashqadaryo", en: "Kashkadarya", ru: "Кашкадарья" }
    }
  };

  function tv(group, key) {
    if (VALUE_LABELS[group] && VALUE_LABELS[group][key]) {
      return VALUE_LABELS[group][key][state.lang] || key;
    }
    return key;
  }

  const BRAND_MODELS_DATA = [
    { brand: "Lixiang", model: "L7", price: 54000, year: 2024, mileage: 4200, color: "Oq", engine: "1.5 L EREV", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Changan", model: "Deepal S07 2025", price: 31200, year: 2025, mileage: 2500, color: "Oq", engine: "1.5 L EREV", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Kia", model: "Carnival 2024", price: 46500, year: 2024, mileage: 6800, color: "Qora", engine: "3.5 L V6", fuel: "Benzin", transmission: "Avtomat", body: "Minivan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Spark", price: 8900, year: 2022, mileage: 45000, color: "Oq", engine: "1.25 L", fuel: "Benzin", transmission: "Avtomat", body: "Hatchback", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Nexia 3", price: 10800, year: 2022, mileage: 42000, color: "Oq", engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Chevrolet", model: "Cobalt", price: 12200, year: 2023, mileage: 28000, color: "Oq", engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Gentra 2023", price: 14500, year: 2023, mileage: 22000, color: "Qora", engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Cobalt Midnight", price: 13400, year: 2024, mileage: 9000, color: "Oq", engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Buxoro" },
    { brand: "Chevrolet", model: "ONIX 2023", price: 15900, year: 2023, mileage: 14000, color: "Qora", engine: "1.2 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Monza 2023", price: 18500, year: 2023, mileage: 15000, color: "Qora", engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BYD", model: "Seagull 2023", price: 15800, year: 2023, mileage: 11000, color: "Qora", engine: "55 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "Hatchback", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Tracker 2 TRK Premier 2023", price: 22400, year: 2023, mileage: 18000, color: "Qora", engine: "1.2 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Captiva 2 2012", price: 14900, year: 2012, mileage: 145000, color: "Oq", engine: "3.0 L", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Qisman kraska bor", city: "Samarqand" },
    { brand: "Toyota", model: "Corolla 2024", price: 26900, year: 2024, mileage: 7500, color: "Oq", engine: "1.8 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Kia", model: "Sonet", price: 21500, year: 2024, mileage: 9200, color: "Kumush", engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Andijon" },
    { brand: "Chevrolet", model: "Orlando 2022", price: 20800, year: 2022, mileage: 36000, color: "Kulrang", engine: "1.35 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Minivan", paint: "Toza (kraska yo‘q)", city: "Farg‘ona" },
    { brand: "Volkswagen", model: "Bora TSI 200 2023", price: 23500, year: 2023, mileage: 16000, color: "Oq", engine: "1.4 L TSI", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BYD", model: "Yuan Up DM-i 2026", price: 24900, year: 2026, mileage: 1200, color: "Qora", engine: "1.5 L DM-i", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Hyundai", model: "Mufassa 2023", price: 27800, year: 2023, mileage: 14500, color: "Qora", engine: "2.0 L", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Captiva 4 2017", price: 19800, year: 2017, mileage: 98000, color: "Qora", engine: "3.0 L", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Malibu 2", price: 24500, year: 2022, mileage: 34000, color: "Qora", engine: "2.0 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BYD", model: "CHAZOR DM I", price: 23900, year: 2024, mileage: 6500, color: "Qora", engine: "1.5 L DM-i", fuel: "Gibrid", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Kia", model: "K5 2024", price: 33800, year: 2024, mileage: 8200, color: "Qora", engine: "2.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Equinox", price: 28900, year: 2023, mileage: 19000, color: "Oq", engine: "2.0 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Toyota", model: "Wildlander 4WD 2023", price: 36500, year: 2023, mileage: 14000, color: "Oq", engine: "2.5 L Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Kia", model: "Carnival 2018", price: 29500, year: 2018, mileage: 82000, color: "Ko‘k", engine: "3.3 L V6", fuel: "Benzin", transmission: "Avtomat", body: "Minivan", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Skoda", model: "Kodiaq", price: 35800, year: 2022, mileage: 31000, color: "Kulrang", engine: "2.0 L TSI", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Malibu Premier", price: 29900, year: 2023, mileage: 16500, color: "Qora", engine: "2.0 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Kia", model: "Sportage 2023", price: 34900, year: 2023, mileage: 15000, color: "Kulrang", engine: "2.5 L", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BYD", model: "Song Plus DM I Hybrid 2022", price: 26800, year: 2022, mileage: 28000, color: "Qora", engine: "1.5 L DM-i", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Buxoro" },
    { brand: "NIO", model: "ES8", price: 62000, year: 2024, mileage: 5100, color: "Oq", engine: "480 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Chevrolet", model: "Camaro RS", price: 42000, year: 2022, mileage: 31000, color: "Ko‘k", engine: "3.6 L V6", fuel: "Benzin", transmission: "Avtomat", body: "Coupe", paint: "Toza (kraska yo‘q)", city: "Buxoro" },
    { brand: "BMW", model: "X5 M-Sport", price: 89000, year: 2023, mileage: 19000, color: "Qora", engine: "3.0 L TwinPower", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BMW", model: "M4 Competition", price: 96500, year: 2023, mileage: 11000, color: "Ko‘k", engine: "3.0 L TwinTurbo", fuel: "Benzin", transmission: "Avtomat", body: "Coupe", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BMW", model: "530i xDrive", price: 62000, year: 2022, mileage: 38000, color: "Oq", engine: "2.0 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Qisman kraska bor", city: "Samarqand" },
    { brand: "BMW", model: "320i M-Pack", price: 44500, year: 2021, mileage: 49000, color: "Kulrang", engine: "2.0 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Farg‘ona" },
    { brand: "Mercedes-Benz", model: "E 300 AMG Line", price: 68500, year: 2023, mileage: 21000, color: "Qora", engine: "2.0 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Mercedes-Benz", model: "GLE 450 4MATIC", price: 98000, year: 2023, mileage: 16500, color: "Kulrang", engine: "3.0 L Mild Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Mercedes-Benz", model: "C 200 AMG", price: 49000, year: 2022, mileage: 34000, color: "Oq", engine: "1.5 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Buxoro" },
    { brand: "Mercedes-Benz", model: "S 500 Maybach Look", price: 138000, year: 2024, mileage: 7000, color: "Qora", engine: "3.0 L", fuel: "Gibrid", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Toyota", model: "Camry 75 Prestige", price: 37500, year: 2023, mileage: 27000, color: "Oq", engine: "2.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Toyota", model: "Land Cruiser 300", price: 112000, year: 2023, mileage: 22000, color: "Qora", engine: "3.5 L V6", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Toyota", model: "RAV4 Hybrid", price: 39800, year: 2024, mileage: 9000, color: "Kumush", engine: "2.5 L Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Andijon" },
    { brand: "Hyundai", model: "Tucson Calligraphy", price: 34200, year: 2024, mileage: 10500, color: "Kumush", engine: "2.5 L", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Hyundai", model: "Sonata N-Line", price: 31500, year: 2023, mileage: 23000, color: "Oq", engine: "2.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Farg‘ona" },
    { brand: "Hyundai", model: "Santa Fe Prestige", price: 46800, year: 2024, mileage: 7200, color: "Qora", engine: "2.5 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Hyundai", model: "Elantra Limited", price: 22900, year: 2022, mileage: 41000, color: "Kulrang", engine: "2.0 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Qisman kraska bor", city: "Xorazm" },
    { brand: "Kia", model: "Sorento Prestige", price: 47500, year: 2023, mileage: 19800, color: "Kulrang", engine: "2.2 L Diesel", fuel: "Dizel", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Kia", model: "K8 Hybrid", price: 44000, year: 2024, mileage: 8000, color: "Qora", engine: "1.6 L Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Buxoro" },
    { brand: "BYD", model: "Han EV Flagship", price: 41500, year: 2024, mileage: 6200, color: "Qora", engine: "380 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "BYD", model: "Yuan Plus EV", price: 26500, year: 2024, mileage: 7800, color: "Kulrang", engine: "150 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Farg‘ona" },
    { brand: "Tesla", model: "Model 3 Long Range", price: 43000, year: 2023, mileage: 14000, color: "Oq", engine: "Dual Motor EV", fuel: "Elektro", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Tesla", model: "Model Y Performance", price: 52500, year: 2024, mileage: 9500, color: "Qora", engine: "Dual Motor EV", fuel: "Elektro", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Tesla", model: "Model S Plaid", price: 94000, year: 2023, mileage: 8200, color: "Kulrang", engine: "Tri-Motor 1020 hp", fuel: "Elektro", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Tesla", model: "Model X Long Range", price: 88000, year: 2022, mileage: 24000, color: "Oq", engine: "Dual Motor EV", fuel: "Elektro", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Audi", model: "A6 Quattro", price: 54000, year: 2022, mileage: 29000, color: "Qora", engine: "2.0 L TFSI", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Audi", model: "Q7 S-Line", price: 78500, year: 2023, mileage: 18500, color: "Kulrang", engine: "3.0 L TFSI", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Audi", model: "e-tron GT", price: 105000, year: 2023, mileage: 11000, color: "Qizil", engine: "390 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "Coupe", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Audi", model: "A4 S-Line", price: 38900, year: 2021, mileage: 46000, color: "Oq", engine: "2.0 L TFSI", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Qisman kraska bor", city: "Buxoro" },
    { brand: "Lexus", model: "ES 350 F-Sport", price: 51000, year: 2023, mileage: 22000, color: "Qora", engine: "3.5 L V6", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Lexus", model: "RX 350h Luxury", price: 76000, year: 2024, mileage: 9200, color: "Oq", engine: "2.5 L Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Lexus", model: "LX 600 VIP", price: 148000, year: 2024, mileage: 6500, color: "Qora", engine: "3.5 L TwinTurbo", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Lexus", model: "NX 300h", price: 46500, year: 2022, mileage: 31000, color: "Kumush", engine: "2.5 L Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Qashqadaryo" },
    { brand: "Volkswagen", model: "Golf GTI", price: 33500, year: 2023, mileage: 17000, color: "Oq", engine: "2.0 L TSI", fuel: "Benzin", transmission: "Avtomat", body: "Hatchback", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Volkswagen", model: "ID.4 Crozz Pro", price: 32500, year: 2024, mileage: 4200, color: "Kulrang", engine: "150 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Volkswagen", model: "Tiguan Allspace", price: 36900, year: 2023, mileage: 25000, color: "Qora", engine: "2.0 L TSI", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Namangan" },
    { brand: "Porsche", model: "911 Carrera S", price: 158000, year: 2023, mileage: 8500, color: "Qora", engine: "3.0 L TwinTurbo", fuel: "Benzin", transmission: "Avtomat", body: "Coupe", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Porsche", model: "Cayenne Coupe", price: 118000, year: 2023, mileage: 15000, color: "Kulrang", engine: "3.0 L V6", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Porsche", model: "Panamera 4S", price: 124000, year: 2022, mileage: 21000, color: "Qora", engine: "2.9 L V6", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Porsche", model: "Taycan 4S", price: 115000, year: 2023, mileage: 12000, color: "Oq", engine: "390 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Nissan", model: "X-Trail e-Power", price: 34500, year: 2024, mileage: 9800, color: "Oq", engine: "1.5 L e-Power", fuel: "Gibrid", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Nissan", model: "Patrol Titanium", price: 82000, year: 2022, mileage: 33000, color: "Qora", engine: "5.6 L V8", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Buxoro" },
    { brand: "Nissan", model: "Altima SR", price: 24500, year: 2021, mileage: 52000, color: "Kulrang", engine: "2.5 L", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Qisman kraska bor", city: "Farg‘ona" },
    { brand: "Nissan", model: "Qashqai Tekna", price: 27900, year: 2023, mileage: 21000, color: "Oq", engine: "1.3 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Andijon" },
    { brand: "Honda", model: "Accord Touring", price: 33000, year: 2023, mileage: 18500, color: "Qizil", engine: "2.0 L Hybrid", fuel: "Gibrid", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Honda", model: "Civic RS Turbo", price: 26800, year: 2022, mileage: 34000, color: "Kumush", engine: "1.5 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "Sedan", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Honda", model: "CR-V Prestige", price: 38200, year: 2024, mileage: 10000, color: "Oq", engine: "1.5 L Turbo", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Honda", model: "e:NS1 EV", price: 25400, year: 2024, mileage: 5500, color: "Ko‘k", engine: "150 kW EV", fuel: "Elektro", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Namangan" },
    { brand: "Ford", model: "Mustang GT 5.0", price: 56000, year: 2022, mileage: 24000, color: "Qora", engine: "5.0 L V8", fuel: "Benzin", transmission: "Avtomat", body: "Coupe", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Ford", model: "Mustang EcoBoost", price: 39500, year: 2021, mileage: 41000, color: "Kulrang", engine: "2.3 L Turbo", fuel: "Benzin", transmission: "Mexanika", body: "Coupe", paint: "Toza (kraska yo‘q)", city: "Samarqand" },
    { brand: "Ford", model: "Explorer Platinum", price: 54500, year: 2023, mileage: 22000, color: "Qora", engine: "3.0 L EcoBoost", fuel: "Benzin", transmission: "Avtomat", body: "SUV", paint: "Toza (kraska yo‘q)", city: "Toshkent" },
    { brand: "Ford", model: "F-150 Lariat", price: 69000, year: 2023, mileage: 19000, color: "Oq", engine: "3.5 L EcoBoost", fuel: "Benzin", transmission: "Avtomat", body: "Minivan", paint: "Toza (kraska yo‘q)", city: "Xorazm" }
  ];

  const SELLERS = [
    { name: "Sardorbek Alimov", phone: "+998901234567", tg: "sardor_auto" },
    { name: "Jasur Karimov", phone: "+998935554433", tg: "jasur_motors" },
    { name: "Dilshod Rahimov", phone: "+998977771122", tg: "dilshod_avto" },
    { name: "Azizbek Tursunov", phone: "+998998889900", tg: "aziz_uzauto" },
    { name: "Bobur Rustamov", phone: "+998914445566", tg: "bobur_car" },
    { name: "Shohruh Nazarov", phone: "+998943332211", tg: "shohruh_salon" }
  ];

  const DEFAULT_CARS = BRAND_MODELS_DATA.map((item, idx) => {
    const seller = SELLERS[idx % SELLERS.length];
    return {
      id: "car_" + (idx + 1),
      brand: item.brand, model: item.model, price: item.price, year: item.year,
      mileage: item.mileage, color: item.color, engine: item.engine, fuel: item.fuel,
      transmission: item.transmission, body: item.body, paint: item.paint, city: item.city,
      sellerName: seller.name, sellerPhone: seller.phone, sellerTelegram: seller.tg,
      postedDate: `2026-${String((idx % 11) + 1).padStart(2, "0")}-${String(((idx * 3) % 27) + 1).padStart(2, "0")}`,
      description: `${item.brand} ${item.model} (${item.year}). Holati a’lo, barcha texnik ko‘riklardan o‘tgan, hujjatlari tayyor.`,
      images: getBrandGallery(item.brand, idx)
    };
  });

  const state = {
    lang: localStorage.getItem(KEYS.LANG) || "uz",
    theme: localStorage.getItem(KEYS.THEME) || "light",
    favorites: safeGetJSON(KEYS.FAVORITES, []),
    compare: safeGetJSON(KEYS.COMPARE, []),
    customCars: safeGetJSON(KEYS.CUSTOM_CARS, []),
    users: safeGetJSON(KEYS.USERS, []),
    currentUser: safeGetJSON(KEYS.CURRENT_USER, null),
    activeCategory: "",
    quickFilter: "all",
    currentPage: 1,
    perPage: 12,
    lightboxImages: [],
    lightboxIndex: 0,
    uploadedSellImages: []
  };

  function getAllCars() { return [...state.customCars, ...DEFAULT_CARS]; }

  function showToast(message, isError = false) {
    const id = "toast_" + Date.now();
    const bgClass = isError ? "text-bg-danger" : "text-bg-dark";
    $("#toastContainer").append(`<div id="${id}" class="toast align-items-center ${bgClass} border-0" role="alert"><div class="d-flex"><div class="toast-body fw-semibold">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>`);
    const toastEl = document.getElementById(id);
    new bootstrap.Toast(toastEl, { delay: 2800 }).show();
    toastEl.addEventListener("hidden.bs.toast", function () { $(this).remove(); });
  }

  function applyTheme(theme) {
    state.theme = theme;
    $("html").attr("data-theme", theme);
    localStorage.setItem(KEYS.THEME, theme);
    $(".theme-toggle-btn i").attr("class", theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars");
  }
  $(".theme-toggle-btn").on("click", function () { applyTheme(state.theme === "light" ? "dark" : "light"); });

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(KEYS.LANG, lang);
    $("#languageSelect").val(lang);
    $("html").attr("lang", lang);
    const dict = I18N[lang] || I18N.uz;
    $("[data-i18n]").each(function () { const k = $(this).data("i18n"); if (dict[k]) $(this).text(dict[k]); });
    $("[data-i18n-placeholder]").each(function () { const k = $(this).data("i18n-placeholder"); if (dict[k]) $(this).attr("placeholder", dict[k]); });
    populateFilterSelects();
    populateSellSelects();
    renderHeroFeaturedCars();
    renderCategories();
    renderCarsCatalog();
    updateCompareBar();
  }
  $("#languageSelect").on("change", function () { applyLanguage($(this).val()); });

  function populateFilterSelects() {
    const cars = getAllCars();
    const brands = [...new Set(cars.map((c) => c.brand))].sort();
    const prevBrand = $("#filterBrand").val(), prevCity = $("#filterCity").val(), prevFuel = $("#filterFuel").val(), prevTrans = $("#filterTransmission").val(), prevColor = $("#filterColor").val();
    const dict = I18N[state.lang] || I18N.uz;
    $("#filterBrand").html(`<option value="">${dict.opt_all_brands}</option>` + brands.map((b) => `<option value="${b}">${b}</option>`).join(""));
    $("#filterCity").html(`<option value="">${dict.opt_all_cities}</option>` + Object.keys(VALUE_LABELS.city).map((c) => `<option value="${c}">${tv("city", c)}</option>`).join(""));
    $("#filterFuel").html(`<option value="">${dict.opt_all}</option>` + Object.keys(VALUE_LABELS.fuel).map((f) => `<option value="${f}">${tv("fuel", f)}</option>`).join(""));
    $("#filterTransmission").html(`<option value="">${dict.opt_all}</option>` + Object.keys(VALUE_LABELS.transmission).map((t) => `<option value="${t}">${tv("transmission", t)}</option>`).join(""));
    $("#filterColor").html(`<option value="">${dict.opt_all_colors}</option>` + Object.keys(VALUE_LABELS.color).map((col) => `<option value="${col}">${tv("color", col)}</option>`).join(""));
    if (prevBrand) $("#filterBrand").val(prevBrand);
    if (prevCity) $("#filterCity").val(prevCity);
    if (prevFuel) $("#filterFuel").val(prevFuel);
    if (prevTrans) $("#filterTransmission").val(prevTrans);
    if (prevColor) $("#filterColor").val(prevColor);
  }

  function populateSellSelects() {
    $("#sellBrand").html(Object.keys(BRAND_IMAGE_POOLS).map((b) => `<option value="${b}">${b}</option>`).join(""));
    $("#sellColor").html(Object.keys(VALUE_LABELS.color).map((c) => `<option value="${c}">${tv("color", c)}</option>`).join(""));
    $("#sellFuel").html(Object.keys(VALUE_LABELS.fuel).map((f) => `<option value="${f}">${tv("fuel", f)}</option>`).join(""));
    $("#sellTransmission").html(Object.keys(VALUE_LABELS.transmission).map((t) => `<option value="${t}">${tv("transmission", t)}</option>`).join(""));
    $("#sellBody").html(Object.keys(VALUE_LABELS.body).map((b) => `<option value="${b}">${tv("body", b)}</option>`).join(""));
    $("#sellPaint").html(Object.keys(VALUE_LABELS.paint).map((p) => `<option value="${p}">${tv("paint", p)}</option>`).join(""));
    $("#sellCity").html(Object.keys(VALUE_LABELS.city).map((c) => `<option value="${c}">${tv("city", c)}</option>`).join(""));
  }

  function renderHeroFeaturedCars() {
    const dict = I18N[state.lang] || I18N.uz;
    const html = getAllCars().slice(0, 3).map((car, index) => `
      <div class="col-12 col-sm-4">
        <div class="hero-featured-card">
          <div class="hero-featured-img-wrap open-car-detail" data-id="${car.id}">
            <img src="${car.images[0]}" alt="${car.brand} ${car.model}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
            ${index === 0 ? `<span class="hero-new-badge">TOP</span>` : ""}
          </div>
          <h6 class="fw-bold mb-1 text-truncate open-car-detail" style="cursor:pointer" data-id="${car.id}">${car.brand} ${car.model}</h6>
          <div class="small text-muted-custom mb-2 text-truncate">${tv("fuel", car.fuel)} · ${tv("transmission", car.transmission)} · ${car.year}</div>
          <div class="fs-5 fw-bold mb-3">$${Number(car.price).toLocaleString("en-US")}</div>
          <div class="mt-auto d-flex gap-2">
            <button type="button" class="btn btn-solid-mono btn-sm flex-grow-1 open-car-detail" data-id="${car.id}">${dict.btn_details}</button>
            <button type="button" class="btn btn-outline-mono btn-sm open-car-detail" data-id="${car.id}" aria-label="${dict.btn_details}">&rarr;</button>
          </div>
        </div>
      </div>`).join("");
    $("#heroFeaturedGrid").html(html);
  }

  function renderCategories() {
    const cars = getAllCars();
    const cats = [
      { id: "Sedan", icon: "bi-car-front", label: tv("body", "Sedan"), count: cars.filter((c) => c.body === "Sedan").length },
      { id: "SUV", icon: "bi-truck-front", label: tv("body", "SUV"), count: cars.filter((c) => c.body === "SUV").length },
      { id: "Coupe", icon: "bi-lightning-charge", label: tv("body", "Coupe"), count: cars.filter((c) => c.body === "Coupe").length },
      { id: "Hatchback", icon: "bi-wind", label: tv("body", "Hatchback"), count: cars.filter((c) => c.body === "Hatchback").length },
      { id: "Elektro", icon: "bi-ev-front", label: tv("fuel", "Elektro"), count: cars.filter((c) => c.fuel === "Elektro").length },
      { id: "Gibrid", icon: "bi-battery-charging", label: tv("fuel", "Gibrid"), count: cars.filter((c) => c.fuel === "Gibrid").length }
    ];
    $("#categoriesGrid").html(cats.map((cat) => `<div class="col-6 col-md-4 col-lg-2"><div class="category-card ${state.activeCategory === cat.id ? "active" : ""}" data-category="${cat.id}"><i class="bi ${cat.icon}"></i><div class="category-card-title">${cat.label}</div><div class="category-card-count">${cat.count}</div></div></div>`).join(""));
  }

  $(document).on("click", ".category-card", function () {
    const cat = $(this).data("category");
    state.activeCategory = state.activeCategory === cat ? "" : cat;
    state.currentPage = 1;
    renderCategories();
    renderCarsCatalog();
    $("html, body").animate({ scrollTop: $("#carsSection").offset().top - 75 }, 300);
  });

  $("#clearCategoryBtn").on("click", function () { state.activeCategory = ""; state.currentPage = 1; renderCategories(); renderCarsCatalog(); });

  $(document).on("click", ".pill-filter-btn", function () {
    $(".pill-filter-btn").removeClass("active");
    $(this).addClass("active");
    state.quickFilter = $(this).data("quick");
    state.currentPage = 1;
    renderCarsCatalog();
  });

  function getFilteredCars() {
    const brand = $("#filterBrand").val();
    const modelQuery = ($("#filterModel").val() || "").trim().toLowerCase();
    const priceMin = parseFloat($("#filterPriceMin").val()) || 0;
    const priceMax = parseFloat($("#filterPriceMax").val()) || Infinity;
    const yearMin = parseInt($("#filterYearMin").val(), 10) || 0;
    const yearMax = parseInt($("#filterYearMax").val(), 10) || 9999;
    const mileageMax = $("#filterMileageMax").val() !== "" ? parseInt($("#filterMileageMax").val(), 10) : Infinity;
    const city = $("#filterCity").val(), fuel = $("#filterFuel").val(), transmission = $("#filterTransmission").val(), color = $("#filterColor").val(), sortBy = $("#sortSelect").val();

    let result = getAllCars().filter((car) => {
      if (brand && car.brand !== brand) return false;
      if (modelQuery && !(car.brand + " " + car.model).toLowerCase().includes(modelQuery)) return false;
      if (car.price < priceMin || car.price > priceMax) return false;
      if (car.year < yearMin || car.year > yearMax) return false;
      if (car.mileage > mileageMax) return false;
      if (city && car.city !== city) return false;
      if (fuel && car.fuel !== fuel) return false;
      if (transmission && car.transmission !== transmission) return false;
      if (color && car.color !== color) return false;
      if (state.quickFilter === "under25k" && car.price > 25000) return false;
      if (state.quickFilter === "suv" && car.body !== "SUV") return false;
      if (state.quickFilter === "hybrid_ev" && car.fuel !== "Gibrid" && car.fuel !== "Elektro") return false;
      if (state.quickFilter === "chevrolet" && car.brand !== "Chevrolet") return false;
      if (state.activeCategory) {
        if (state.activeCategory === "Elektro" || state.activeCategory === "Gibrid") { if (car.fuel !== state.activeCategory) return false; }
        else if (car.body !== state.activeCategory) return false;
      }
      return true;
    });

    if (sortBy === "price_asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "year_desc") result.sort((a, b) => b.year - a.year);
    else if (sortBy === "year_asc") result.sort((a, b) => a.year - b.year);
    return result;
  }

  function buildCarCardHtml(car) {
    const dict = I18N[state.lang] || I18N.uz;
    const isFav = state.favorites.includes(car.id), isCmp = state.compare.includes(car.id);
    const formattedPrice = "$" + Number(car.price).toLocaleString("en-US");
    const formattedKm = Number(car.mileage).toLocaleString("en-US") + " " + dict.km_unit;
    return `
      <div class="col-12 col-sm-6 col-lg-3">
        <article class="clean-car-card">
          <div class="clean-car-img-box open-car-detail" data-id="${car.id}">
            <img src="${car.images[0]}" alt="${car.brand} ${car.model}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
            <div class="car-card-quick-actions">
              <button type="button" class="car-quick-btn toggle-fav-btn ${isFav ? "fav-active" : ""}" data-id="${car.id}" title="${dict.btn_add_fav}"><i class="bi ${isFav ? "bi-heart-fill" : "bi-heart"}"></i></button>
              <button type="button" class="car-quick-btn toggle-compare-btn ${isCmp ? "compare-active" : ""}" data-id="${car.id}" title="${dict.btn_compare}"><i class="bi bi-arrow-left-right"></i></button>
            </div>
          </div>
          <h3 class="clean-car-title text-truncate open-car-detail" data-id="${car.id}">${car.brand} ${car.model}</h3>
          <div class="clean-car-sub text-truncate">${tv("fuel", car.fuel)} · ${tv("transmission", car.transmission)} · ${car.year}</div>
          <div class="clean-car-price">${formattedPrice}</div>
          <div class="clean-car-meta-sub text-truncate">${formattedKm} · ${tv("city", car.city)} · ${tv("paint", car.paint)}</div>
          <div class="car-card-footer-btns mt-auto">
            <button type="button" class="btn btn-solid-mono btn-sm open-car-detail" data-id="${car.id}">${dict.btn_details}</button>
            <a href="tel:${car.sellerPhone}" class="btn btn-outline-mono btn-sm" title="${dict.btn_contact_seller}"><i class="bi bi-telephone"></i></a>
          </div>
        </article>
      </div>`;
  }

  function renderCarsCatalog() {
    const filtered = getFilteredCars();
    const total = filtered.length;
    $("#catalogResultCount").text(`(${total})`);
    $("#totalCarsStat").text(getAllCars().length + "+");
    if (total === 0) { $("#carsGrid").empty(); $("#emptyCatalogState").removeClass("d-none"); $("#carsPagination").empty(); return; }
    $("#emptyCatalogState").addClass("d-none");
    const totalPages = Math.ceil(total / state.perPage);
    if (state.currentPage > totalPages) state.currentPage = 1;
    const start = (state.currentPage - 1) * state.perPage;
    $("#carsGrid").html(filtered.slice(start, start + state.perPage).map(buildCarCardHtml).join(""));
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) { $("#carsPagination").empty(); return; }
    let html = `<li class="page-item ${state.currentPage === 1 ? "disabled" : ""}"><a class="page-link" href="#" data-page="${state.currentPage - 1}">&laquo;</a></li>`;
    for (let i = 1; i <= totalPages; i++) html += `<li class="page-item ${i === state.currentPage ? "active" : ""}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`;
    html += `<li class="page-item ${state.currentPage === totalPages ? "disabled" : ""}"><a class="page-link" href="#" data-page="${state.currentPage + 1}">&raquo;</a></li>`;
    $("#carsPagination").html(html);
  }

  $(document).on("click", "#carsPagination .page-link", function (e) {
    e.preventDefault();
    const page = parseInt($(this).data("page"), 10);
    if (!isNaN(page) && page >= 1) { state.currentPage = page; renderCarsCatalog(); $("html, body").animate({ scrollTop: $("#carsSection").offset().top - 75 }, 250); }
  });

  $("#searchFilterForm").on("submit", function (e) { e.preventDefault(); state.currentPage = 1; renderCarsCatalog(); $("html, body").animate({ scrollTop: $("#carsSection").offset().top - 75 }, 300); });
  $("#sortSelect, #filterBrand, #filterCity, #filterFuel, #filterTransmission, #filterColor").on("change", function () { state.currentPage = 1; renderCarsCatalog(); });
  $("#filterModel").on("input", function () { state.currentPage = 1; renderCarsCatalog(); });
  $("#resetFiltersBtn, #emptyResetBtn").on("click", function () {
    $("#searchFilterForm")[0].reset();
    state.activeCategory = ""; state.quickFilter = "all";
    $(".pill-filter-btn").removeClass("active").first().addClass("active");
    state.currentPage = 1;
    renderCategories(); renderCarsCatalog();
  });

  $(document).on("click", ".open-car-detail", function (e) {
    if ($(e.target).closest(".car-quick-btn").length) return;
    const car = getAllCars().find((c) => c.id === $(this).data("id"));
    if (!car) return;
    const dict = I18N[state.lang] || I18N.uz, isFav = state.favorites.includes(car.id), isCmp = state.compare.includes(car.id);
    $("#carDetailModalLabel").text(`${car.brand} ${car.model} (${car.year})`);
    const thumbsHtml = car.images.map((img, idx) => `<div class="detail-thumb-item ${idx === 0 ? "active" : ""}" data-index="${idx}"><img src="${img}" alt="${car.model} ${idx + 1}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"></div>`).join("");
    $("#carDetailBody").html(`
      <div class="row g-4">
        <div class="col-lg-7">
          <div class="detail-main-img-wrap" id="detailMainImageTrigger" data-index="0"><img src="${car.images[0]}" alt="${car.brand} ${car.model}" class="detail-main-img" id="detailMainImg" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"><span class="detail-zoom-hint"><i class="bi bi-arrows-fullscreen me-1"></i>${dict.lbl_zoom_hint}</span></div>
          <div class="detail-thumb-grid">${thumbsHtml}</div>
        </div>
        <div class="col-lg-5">
          <div class="detail-price-box mb-3 d-flex justify-content-between align-items-center">
            <div><span class="small text-muted-custom d-block">${car.brand} ${car.model}</span><span class="fs-2 fw-bold">$${Number(car.price).toLocaleString("en-US")}</span></div>
            <div class="d-flex gap-2">
              <button type="button" class="btn btn-outline-mono btn-sm toggle-fav-btn ${isFav ? "fav-active" : ""}" data-id="${car.id}"><i class="bi ${isFav ? "bi-heart-fill" : "bi-heart"}"></i></button>
              <button type="button" class="btn btn-outline-mono btn-sm toggle-compare-btn ${isCmp ? "compare-active" : ""}" data-id="${car.id}"><i class="bi bi-arrow-left-right"></i></button>
            </div>
          </div>
          <div class="detail-specs-list mb-3">
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.spec_year}</span><span class="detail-spec-val">${car.year}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.spec_mileage}</span><span class="detail-spec-val">${Number(car.mileage).toLocaleString("en-US")} ${dict.km_unit}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.label_color}</span><span class="detail-spec-val">${tv("color", car.color)}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.spec_engine}</span><span class="detail-spec-val">${car.engine}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.label_fuel}</span><span class="detail-spec-val">${tv("fuel", car.fuel)}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.label_transmission}</span><span class="detail-spec-val">${tv("transmission", car.transmission)}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.spec_body}</span><span class="detail-spec-val">${tv("body", car.body)}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.spec_paint}</span><span class="detail-spec-val">${tv("paint", car.paint)}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.label_city}</span><span class="detail-spec-val">${tv("city", car.city)}</span></div>
            <div class="detail-spec-item"><span class="detail-spec-label">${dict.lbl_posted}</span><span class="detail-spec-val">${car.postedDate}</span></div>
          </div>
          <p class="small mb-3">${car.description}</p>
          <div class="detail-seller-card">
            <div class="d-flex justify-content-between align-items-center mb-2"><span class="small text-muted-custom">${dict.lbl_seller}</span><span class="fw-bold">${car.sellerName}</span></div>
            <div class="small mb-3"><i class="bi bi-telephone me-2"></i>${car.sellerPhone}</div>
            <div class="d-grid gap-2">
              <a href="tel:${car.sellerPhone}" class="btn btn-solid-mono"><i class="bi bi-telephone-fill me-2"></i>${dict.btn_call}</a>
              <a href="https://t.me/${car.sellerTelegram}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-mono"><i class="bi bi-telegram me-2"></i>${dict.btn_telegram}</a>
            </div>
          </div>
        </div>
      </div>`);
    state.lightboxImages = car.images; state.lightboxIndex = 0;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("carDetailModal")).show();
  });

  $(document).on("click", ".detail-thumb-item", function () {
    const idx = parseInt($(this).data("index"), 10);
    state.lightboxIndex = idx;
    $("#detailMainImg").attr("src", state.lightboxImages[idx]);
    $(".detail-thumb-item").removeClass("active"); $(this).addClass("active");
  });

  $(document).on("click", "#detailMainImageTrigger", function () {
    $("#lightboxImage").attr("src", state.lightboxImages[state.lightboxIndex]);
    $("#lightboxCounter").text(`${state.lightboxIndex + 1} / ${state.lightboxImages.length}`);
    bootstrap.Modal.getOrCreateInstance(document.getElementById("imageLightboxModal")).show();
  });

  $("#lightboxPrevBtn").on("click", function () {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxImages.length) % state.lightboxImages.length;
    $("#lightboxImage").attr("src", state.lightboxImages[state.lightboxIndex]);
    $("#lightboxCounter").text(`${state.lightboxIndex + 1} / ${state.lightboxImages.length}`);
  });

  $("#lightboxNextBtn").on("click", function () {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxImages.length;
    $("#lightboxImage").attr("src", state.lightboxImages[state.lightboxIndex]);
    $("#lightboxCounter").text(`${state.lightboxIndex + 1} / ${state.lightboxImages.length}`);
  });

  function updateFavoritesBadge() { $("#favoritesCountBadge").text(state.favorites.length); }
  $(document).on("click", ".toggle-fav-btn", function (e) {
    e.stopPropagation();
    const id = $(this).data("id"), dict = I18N[state.lang] || I18N.uz, idx = state.favorites.indexOf(id);
    if (idx === -1) { state.favorites.push(id); showToast(dict.toast_fav_added); }
    else { state.favorites.splice(idx, 1); showToast(dict.toast_fav_removed); }
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(state.favorites));
    updateFavoritesBadge(); renderCarsCatalog(); renderFavoritesModal();
  });

  function renderFavoritesModal() {
    const dict = I18N[state.lang] || I18N.uz, favCars = getAllCars().filter((c) => state.favorites.includes(c.id));
    if (!favCars.length) { $("#favoritesModalBody").html(`<div class="empty-state-box"><i class="bi bi-heart empty-state-icon"></i><p class="mb-0">${dict.lbl_fav_empty}</p></div>`); return; }
    $("#favoritesModalBody").html(`<div class="row g-3">${favCars.map(buildCarCardHtml).join("")}</div>`);
  }
  $("#favoritesModal").on("show.bs.modal", renderFavoritesModal);

  function updateCompareBar() {
    const dict = I18N[state.lang] || I18N.uz;
    $("#compareCountBadge").text(state.compare.length);
    $("#compareBarText").text(`${dict.lbl_compare_bar} ${state.compare.length}/3`);
    $("#compareFloatingBar").toggleClass("d-none", state.compare.length === 0);
  }

  $(document).on("click", ".toggle-compare-btn", function (e) {
    e.stopPropagation();
    const id = $(this).data("id"), dict = I18N[state.lang] || I18N.uz, idx = state.compare.indexOf(id);
    if (idx === -1) {
      if (state.compare.length >= 3) { showToast(dict.toast_cmp_limit, true); return; }
      state.compare.push(id); showToast(dict.toast_cmp_added);
    } else { state.compare.splice(idx, 1); showToast(dict.toast_cmp_removed); }
    localStorage.setItem(KEYS.COMPARE, JSON.stringify(state.compare));
    updateCompareBar(); renderCarsCatalog();
  });

  $("#clearCompareBtn").on("click", function () { state.compare = []; localStorage.setItem(KEYS.COMPARE, "[]"); updateCompareBar(); renderCarsCatalog(); });

  $("#compareModal").on("show.bs.modal", function () {
    const dict = I18N[state.lang] || I18N.uz, cmpCars = getAllCars().filter((c) => state.compare.includes(c.id));
    if (cmpCars.length < 2) { $("#compareModalBody").html(`<div class="empty-state-box"><i class="bi bi-arrow-left-right empty-state-icon"></i><p class="mb-0">${dict.lbl_compare_empty}</p></div>`); return; }
    const rows = [
      { label: dict.sell_price.replace(" *", ""), fn: (c) => `<strong>$${Number(c.price).toLocaleString("en-US")}</strong>` },
      { label: dict.spec_year, fn: (c) => c.year },
      { label: dict.spec_mileage, fn: (c) => `${Number(c.mileage).toLocaleString("en-US")} ${dict.km_unit}` },
      { label: dict.spec_engine, fn: (c) => c.engine },
      { label: dict.label_fuel, fn: (c) => tv("fuel", c.fuel) },
      { label: dict.label_transmission, fn: (c) => tv("transmission", c.transmission) },
      { label: dict.label_color, fn: (c) => tv("color", c.color) },
      { label: dict.spec_body, fn: (c) => tv("body", c.body) },
      { label: dict.spec_paint, fn: (c) => tv("paint", c.paint) },
      { label: dict.label_city, fn: (c) => tv("city", c.city) }
    ];
    const headerCells = cmpCars.map((c) => `<th class="text-center"><img src="${c.images[0]}" alt="${c.model}" class="compare-car-thumb mx-auto" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"><div class="fw-bold">${c.brand} ${c.model}</div></th>`).join("");
    const bodyRows = rows.map((r) => `<tr><th scope="row">${r.label}</th>${cmpCars.map((c) => `<td class="text-center">${r.fn(c)}</td>`).join("")}</tr>`).join("");
    $("#compareModalBody").html(`<div class="table-responsive"><table class="table table-bordered compare-table"><thead><tr><th></th>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`);
  });

  $("#sellImages").on("change", function (e) {
    const files = Array.from(e.target.files).slice(0, 6);
    state.uploadedSellImages = []; $("#sellImagePreviewList").empty();
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = function (ev) { state.uploadedSellImages.push(ev.target.result); $("#sellImagePreviewList").append(`<img src="${ev.target.result}" alt="Preview" class="sell-preview-thumb">`); };
      reader.readAsDataURL(file);
    });
  });

  $("#sellCarForm").on("submit", function (e) {
    e.preventDefault();
    const dict = I18N[state.lang] || I18N.uz;
    $("#sellCarErrorAlert").addClass("d-none");
    const brand = $("#sellBrand").val(), model = $("#sellModel").val().trim(), price = parseInt($("#sellPrice").val(), 10), year = parseInt($("#sellYear").val(), 10), mileage = parseInt($("#sellMileage").val(), 10);
    const color = $("#sellColor").val(), engine = $("#sellEngine").val().trim(), fuel = $("#sellFuel").val(), transmission = $("#sellTransmission").val(), body = $("#sellBody").val(), paint = $("#sellPaint").val(), city = $("#sellCity").val();
    const sellerName = $("#sellSellerName").val().trim(), sellerPhone = $("#sellPhone").val().trim(), description = $("#sellDescription").val().trim();
    if (!brand || !model || isNaN(price) || isNaN(year) || isNaN(mileage) || !engine || !sellerName || !sellerPhone || !description) { $("#sellCarErrorAlert").text(dict.err_fill_all).removeClass("d-none"); return; }
    let images = [...state.uploadedSellImages];
    if (images.length === 0) images = getBrandGallery(brand, 0);
    else while (images.length < 5) images.push(getBrandGallery(brand, 0)[images.length % 6]);
    state.customCars.unshift({ id: "custom_" + Date.now(), brand, model, price, year, mileage, color, engine, fuel, transmission, body, paint, city, sellerName, sellerPhone, sellerTelegram: "avtoelonuz", postedDate: new Date().toISOString().slice(0, 10), description, images, ownerEmail: state.currentUser ? state.currentUser.email : null });
    localStorage.setItem(KEYS.CUSTOM_CARS, JSON.stringify(state.customCars));
    $("#sellCarForm")[0].reset(); $("#sellImagePreviewList").empty(); state.uploadedSellImages = [];
    bootstrap.Modal.getInstance(document.getElementById("sellCarModal")).hide();
    state.currentPage = 1; populateFilterSelects(); renderHeroFeaturedCars(); renderCategories(); renderCarsCatalog();
    showToast(dict.toast_ad_added);
  });

  function updateAuthUI() {
    if (state.currentUser) { $("#guestAuthControls").addClass("d-none"); $("#userAuthControls").removeClass("d-none"); $("#navUserName").text(`${state.currentUser.firstName} ${state.currentUser.lastName}`); }
    else { $("#guestAuthControls").removeClass("d-none"); $("#userAuthControls").addClass("d-none"); }
  }

  $("#registerForm").on("submit", function (e) {
    e.preventDefault();
    const dict = I18N[state.lang] || I18N.uz;
    $("#registerErrorAlert").addClass("d-none");
    const firstName = $("#regFirstName").val().trim(), lastName = $("#regLastName").val().trim(), phone = $("#regPhone").val().trim(), email = $("#regEmail").val().trim().toLowerCase(), password = $("#regPassword").val(), confirmPassword = $("#regConfirmPassword").val();
    if (!firstName || !lastName || !phone || !email || !password) { $("#registerErrorAlert").text(dict.err_fill_all).removeClass("d-none"); return; }
    if (password.length < 6) { $("#registerErrorAlert").text(dict.err_password_len).removeClass("d-none"); return; }
    if (password !== confirmPassword) { $("#registerErrorAlert").text(dict.err_password_match).removeClass("d-none"); return; }
    if (state.users.some((u) => u.email === email || u.phone === phone)) { $("#registerErrorAlert").text(dict.err_user_exists).removeClass("d-none"); return; }
    const newUser = { firstName, lastName, phone, email, password };
    state.users.push(newUser); state.currentUser = newUser;
    localStorage.setItem(KEYS.USERS, JSON.stringify(state.users)); localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(newUser));
    $("#registerForm")[0].reset(); bootstrap.Modal.getInstance(document.getElementById("registerModal")).hide();
    updateAuthUI(); showToast(dict.toast_reg_success);
  });

  $("#loginForm").on("submit", function (e) {
    e.preventDefault();
    const dict = I18N[state.lang] || I18N.uz;
    $("#loginErrorAlert").addClass("d-none");
    const identifier = $("#loginIdentifier").val().trim().toLowerCase(), password = $("#loginPassword").val();
    if (!identifier || !password) { $("#loginErrorAlert").text(dict.err_fill_all).removeClass("d-none"); return; }
    const user = state.users.find((u) => (u.email.toLowerCase() === identifier || u.phone.toLowerCase() === identifier) && u.password === password);
    if (!user) { $("#loginErrorAlert").text(dict.err_invalid_login).removeClass("d-none"); return; }
    state.currentUser = user; localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    $("#loginForm")[0].reset(); bootstrap.Modal.getInstance(document.getElementById("loginModal")).hide();
    updateAuthUI(); showToast(dict.toast_login_success);
  });

  $("#logoutBtn").on("click", function (e) { e.preventDefault(); state.currentUser = null; localStorage.removeItem(KEYS.CURRENT_USER); updateAuthUI(); showToast(I18N[state.lang].toast_logout_success); });

  $("#profileModal").on("show.bs.modal", function () {
    const dict = I18N[state.lang] || I18N.uz;
    if (!state.currentUser) return;
    const myAds = state.customCars.filter((c) => c.ownerEmail === state.currentUser.email);
    const adsHtml = myAds.length ? myAds.map((c) => `<li class="list-group-item d-flex justify-content-between bg-transparent text-reset">${c.brand} ${c.model} <strong>$${c.price.toLocaleString("en-US")}</strong></li>`).join("") : `<li class="list-group-item bg-transparent text-muted-custom">0</li>`;
    $("#profileModalBody").html(`<div class="d-flex align-items-center gap-3 mb-3"><i class="bi bi-person-circle fs-1"></i><div><h5 class="mb-0 fw-bold">${state.currentUser.firstName} ${state.currentUser.lastName}</h5><div class="small text-muted-custom">${state.currentUser.email}</div><div class="small text-muted-custom">${state.currentUser.phone}</div></div></div><h6 class="fw-bold mt-3">${dict.lbl_my_ads} (${myAds.length})</h6><ul class="list-group list-group-flush mb-3">${adsHtml}</ul><button type="button" class="btn btn-outline-danger w-100" id="modalLogoutBtn">${dict.nav_logout}</button>`);
  });

  $(document).on("click", "#modalLogoutBtn", function () { state.currentUser = null; localStorage.removeItem(KEYS.CURRENT_USER); bootstrap.Modal.getInstance(document.getElementById("profileModal")).hide(); updateAuthUI(); showToast(I18N[state.lang].toast_logout_success); });

  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    const dict = I18N[state.lang] || I18N.uz;
    if (!$("#contactName").val().trim() || !$("#contactPhone").val().trim() || !$("#contactEmail").val().trim() || !$("#contactMessage").val().trim()) { showToast(dict.err_fill_all, true); return; }
    $("#contactForm")[0].reset(); showToast(dict.toast_contact_sent);
  });

  $(".main-navbar .nav-link").on("click", function () {
    const navbarCollapse = document.getElementById("mainNavbarContent");
    if (navbarCollapse && navbarCollapse.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
  });

  applyTheme(state.theme);
  updateAuthUI();
  updateFavoritesBadge();
  updateCompareBar();
  applyLanguage(state.lang);
});
