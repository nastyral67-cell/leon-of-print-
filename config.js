// Public site settings (nothing secret here).
window.LEON_CONFIG = {
  googleMapsKey: "",      // Google Maps / Places key, restricted to your domain
  supabaseUrl: "",        // Supabase project URL, e.g. "https://abcd1234.supabase.co"
  supabaseAnonKey: "",    // Supabase "anon public" key (safe to publish)
  googleLogin: false,     // true = show "Continue with Google" (enable the provider in Supabase first)
  adminHash: "leon-admin", // hidden admin entrance: open  https://your-site/#leon-admin
  customPrices: { tee: 890, hoodie: 1890, ziphoodie: 2090, sweatshirt: 1590, mug: 390, tote: 450 }, // price of a custom item with one print area, UAH
  extraZoneFee: 150,      // surcharge for every additional print area, UAH
  contactEmail: "",       // e.g. "hello@your-domain.com"; shown to customers as a contact when something goes wrong
  // photos of your work for the gallery (files lie in the repository root); type: tee | hoodie | ziphoodie | sweatshirt | mug | tote. Empty list = 3D examples only
  gallery: [
    {"src": "work-01.jpg", "type": "tee", "title": "Футболка · Дніпро", "titleEn": "T-shirt · Dnipro"},
    {"src": "work-02.jpg", "type": "tee", "title": "Футболка · Одеса", "titleEn": "T-shirt · Odesa"},
    {"src": "work-03.jpg", "type": "tee", "title": "Футболка · Запоріжжя", "titleEn": "T-shirt · Zaporizhzhia"},
    {"src": "work-04.jpg", "type": "tee", "title": "Футболка · Київ", "titleEn": "T-shirt · Kyiv"},
    {"src": "work-05.jpg", "type": "tee", "title": "Футболка · Суми", "titleEn": "T-shirt · Sumy"},
    {"src": "work-06.jpg", "type": "tee", "title": "Футболка · Івано-Франківськ", "titleEn": "T-shirt · Ivano-Frankivsk"},
    {"src": "work-07.jpg", "type": "tee", "title": "Оверсайз · ілюстрація", "titleEn": "Oversize · illustration"},
    {"src": "work-08.jpg", "type": "tee", "title": "Футболка · колаж для тата", "titleEn": "T-shirt · collage for dad"},
    {"src": "work-09.jpg", "type": "tee", "title": "Футболка · ілюстрація", "titleEn": "T-shirt · illustration"},
    {"src": "work-10.jpg", "type": "tee", "title": "Футболка · бджілки", "titleEn": "T-shirt · bees"},
    {"src": "work-11.jpg", "type": "tee", "title": "Футболка · лев із короною", "titleEn": "T-shirt · crowned lion"},
    {"src": "work-12.jpg", "type": "tee", "title": "Футболка · самурайська маска", "titleEn": "T-shirt · samurai mask"},
    {"src": "work-13.jpg", "type": "tee", "title": "Футболка · текстовий принт", "titleEn": "T-shirt · text print"},
    {"src": "work-14.jpg", "type": "tee", "title": "Футболка · напис", "titleEn": "T-shirt · lettering"},
    {"src": "work-15.jpg", "type": "tee", "title": "Футболка · гори", "titleEn": "T-shirt · mountains"},
    {"src": "work-16.jpg", "type": "tee", "title": "Футболка · принт", "titleEn": "T-shirt · print"},
    {"src": "work-17.jpg", "type": "hoodie", "title": "Худі · принт на спині", "titleEn": "Hoodie · back print"},
    {"src": "work-18.jpg", "type": "hoodie", "title": "Худі · принт на спині", "titleEn": "Hoodie · back print"},
    {"src": "work-19.jpg", "type": "hoodie", "title": "Худі · напис", "titleEn": "Hoodie · lettering"},
    {"src": "work-20.jpg", "type": "hoodie", "title": "Худі з твоїм містом", "titleEn": "Hoodie with your city"},
    {"src": "work-21.jpg", "type": "hoodie", "title": "Худі · вишивка-напис", "titleEn": "Hoodie · lettering"},
    {"src": "work-22.jpg", "type": "hoodie", "title": "Худі · принт на грудях", "titleEn": "Hoodie · chest print"},
    {"src": "work-23.jpg", "type": "mug", "title": "Кружка · святковий принт", "titleEn": "Mug · festive print"},
    {"src": "work-24.jpg", "type": "mug", "title": "Кружка · напис", "titleEn": "Mug · lettering"},
    {"src": "work-25.jpg", "type": "mug", "title": "Металева кружка", "titleEn": "Metal mug"},
    {"src": "work-26.jpg", "type": "tote", "title": "Шопер · принт", "titleEn": "Tote bag · print"},
    {"src": "work-27.jpg", "type": "tote", "title": "Шопер · принт", "titleEn": "Tote bag · print"}
  ],
  telegramUrl: "",        // e.g. "https://t.me/your_name"; the Telegram buttons appear only when this is set
  productionDays: ""      // e.g. "3-7"; shows a production-time card only when this is set
};
