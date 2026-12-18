(function () {
  // Ganti dua nilai berikut dari Dashboard Supabase -> Project Settings -> API
  const SUPABASE_URL = 'https://dacdozomdjorfbdsdwtq.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_G1rclOHZD03AO-Pew3dcVA_hmbhlnjP';

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('SDK @supabase/supabase-js v2 belum dimuat.');
    return;
  }

  window.APP_CONFIG = {
    supabaseUrl: SUPABASE_URL,
    supabaseAnonKey: SUPABASE_ANON_KEY,
    buckets: {
      branding: 'school-branding',
      signatures: 'signatures',
    },
    legacyStorageKey: 'generator_rpm_suite_state_v2',
    allowedImageTypes: ['image/png', 'image/jpeg', 'image/webp'],
    maxLogoBytes: 2 * 1024 * 1024,
    maxSignatureBytes: 1 * 1024 * 1024,
  };

  window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
})();
