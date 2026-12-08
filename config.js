// Public site settings (nothing secret here).
window.LEON_CONFIG = {
  googleMapsKey: "",      // Google Maps / Places key, restricted to your domain
  supabaseUrl: "",        // Supabase project URL, e.g. "https://abcd1234.supabase.co"
  supabaseAnonKey: "",    // Supabase "anon public" key (safe to publish)
  googleLogin: false,     // true = show "Continue with Google" (enable the provider in Supabase first)
  adminHash: "leon-admin" // hidden admin entrance: open  https://your-site/#leon-admin
};
