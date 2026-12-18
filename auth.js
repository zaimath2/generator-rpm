(function () {
  const AppAuth = {
    session: null,
    profile: null,
    school: null,
    _signedUrlCache: new Map(),

    getCurrentPage() {
      const part = window.location.pathname.split('/').pop();
      return part || 'index.html';
    },

    getBasePath() {
      const path = window.location.pathname;
      const lastSlash = path.lastIndexOf('/');
      return window.location.origin + (lastSlash >= 0 ? path.slice(0, lastSlash + 1) : '/');
    },

    isAdmin() {
      return this.profile?.status === 'aktif' && this.profile?.role === 'admin';
    },

    isKepsek() {
      return this.profile?.status === 'aktif' && this.profile?.role === 'kepsek';
    },

    isAdminOrKepsek() {
      return this.isAdmin() || this.isKepsek();
    },

    formatGuruName(profile = this.profile) {
      if (!profile) return '-';
      const depan = (profile.gelar_depan || '').trim();
      const nama = (profile.nama_lengkap || profile.email || '-').trim();
      const belakang = (profile.gelar_belakang || '').trim();
      return `${depan ? depan + ' ' : ''}${nama}${belakang ? ', ' + belakang : ''}`;
    },

    async signInWithGoogle() {
      const redirectTo = this.getBasePath() + 'index.html';
      const { error } = await window.sb.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: { prompt: 'select_account' },
        },
      });
      if (error) throw error;
    },

    async signOut() {
      await window.sb.auth.signOut();
      this._signedUrlCache.clear();
      window.location.href = 'login.html';
    },

    async loadPublicBranding() {
      const { data, error } = await window.sb.rpc('get_public_school_branding');
      if (error) {
        console.warn('Gagal memuat branding sekolah:', error.message);
        return null;
      }
      return Array.isArray(data) ? data[0] || null : data;
    },

    getBrandingUrl(path) {
      if (!path) return '';
      const { data } = window.sb.storage
        .from(window.APP_CONFIG.buckets.branding)
        .getPublicUrl(path);
      return data?.publicUrl || '';
    },

    async getSignatureSignedUrl(path, ttlSeconds = 3600) {
      if (!path) return '';
      const cached = this._signedUrlCache.get(path);
      if (cached && cached.expiresAt > Date.now() + 60000) {
        return cached.url;
      }
      const { data, error } = await window.sb.storage
        .from(window.APP_CONFIG.buckets.signatures)
        .createSignedUrl(path, ttlSeconds);
      if (error) {
        console.warn('Gagal membuat signed URL tanda tangan:', error.message);
        return '';
      }
      this._signedUrlCache.set(path, {
        url: data.signedUrl,
        expiresAt: Date.now() + ttlSeconds * 1000,
      });
      return data.signedUrl;
    },

    invalidateSignedUrl(path) {
      if (path) this._signedUrlCache.delete(path);
    },

    async refreshSchoolAndProfile() {
      if (!this.session?.user) return;
      const [profileRes, schoolRes] = await Promise.all([
        window.sb.from('profiles').select('*').eq('id', this.session.user.id).single(),
        window.sb.from('school_settings').select('*').eq('id', 1).single(),
      ]);
      if (!profileRes.error) this.profile = profileRes.data;
      if (!schoolRes.error) this.school = schoolRes.data;
    },

    /**
     * Wajib dipanggil di awal setiap halaman terproteksi.
     * options: { requireRole?: 'admin' | 'kepsek' | 'admin_or_kepsek' }
     */
    async requireAuth(options = {}) {
      const { data: { session }, error: sessErr } = await window.sb.auth.getSession();
      if (sessErr || !session) {
        window.location.href = 'login.html';
        return null;
      }
      this.session = session;

      const { data: profile, error: profErr } = await window.sb
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (profErr || !profile) {
        window.location.href = 'login.html?state=error';
        return null;
      }
      this.profile = profile;

      if (profile.status === 'pending') {
        window.location.href = 'login.html?state=pending';
        return null;
      }
      if (profile.status === 'nonaktif') {
        window.location.href = 'login.html?state=nonaktif';
        return null;
      }

      if (options.requireRole === 'admin' && profile.role !== 'admin') {
        window.location.href = 'index.html?denied=admin';
        return null;
      }
      if (options.requireRole === 'kepsek' && profile.role !== 'kepsek') {
        window.location.href = 'index.html?denied=kepsek';
        return null;
      }
      if (options.requireRole === 'admin_or_kepsek' && !['admin', 'kepsek'].includes(profile.role)) {
        window.location.href = 'index.html?denied=role';
        return null;
      }

      const { data: school } = await window.sb
        .from('school_settings')
        .select('*')
        .eq('id', 1)
        .single();
      this.school = school || null;

      window.sb.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') {
          window.location.href = 'login.html';
        }
      });

      return { session, profile, school: this.school };
    },
  };

  window.AppAuth = AppAuth;
})();
