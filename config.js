// Public site settings (nothing secret here).
window.LEON_CONFIG = {
  googleMapsKey: "",      // Google Maps / Places key, restricted to your domain
  supabaseUrl: "",        // Supabase project URL, e.g. "https://abcd1234.supabase.co"
  supabaseAnonKey: "",    // Supabase "anon public" key (safe to publish)
  googleLogin: false,     // true = show "Continue with Google" (enable the provider in Supabase first)
  adminHash: "leon-admin", // hidden admin entrance: open  https://your-site/#leon-admin
  customPrices: { tee: 890, hoodie: 1890, sweatshirt: 1590, mug: 390 }, // price of a custom item with one print area, UAH
  extraZoneFee: 150,      // surcharge for every additional print area, UAH
  contactEmail: "",       // e.g. "hello@your-domain.com"; shown to customers as a contact when something goes wrong
  gallery: [],            // your own work photos: [{ src: "photo1.jpg", type: "tee|hoodie|sweatshirt|mug", title: "..." }]; empty = 3D examples
  telegramUrl: "",        // e.g. "https://t.me/your_name"; the Telegram buttons appear only when this is set
  productionDays: ""      // e.g. "3-7"; shows a production-time card only when this is set
};
