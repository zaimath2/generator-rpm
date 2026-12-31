(function () {
  const NAV_ITEMS = [
    { key: 'home', label: 'Beranda', href: 'index.html' },
    { key: 'kaldik', label: 'Kaldik', href: 'kaldik.html' },
    { key: 'modul', label: 'Modul RPM', href: 'modul.html' },
    { key: 'protames', label: 'Prota & Promes', href: 'protames.html' },
    { key: 'waktu', label: 'Alokasi Waktu', href: 'waktu.html' },
    { key: 'siswa', label: 'Administrasi Siswa', href: 'administrasi-siswa.html' },
  ];

  const AppSuite = {
    escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatDateTimeID(iso) {
      if (!iso) return '-';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return '-';
      return d.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    },

    roleLabel(role) {
      if (role === 'admin') return 'Admin Sekolah';
      if (role === 'kepsek') return 'Kepala Sekolah';
      return 'Guru';
    },

    docStatusBadge(status) {
      if (status === 'final') {
        return '<span class="badge badge-final">Fix / Terkirim ke Kepsek</span>';
      }
      return '<span class="badge badge-draft">Draft (Privat)</span>';
    },

    renderChrome(activeKey) {
      this.ensureUtilityContainers();
      this.renderNavbar(activeKey);
      this.renderFooter();
    },

    ensureUtilityContainers() {
      if (!document.getElementById('toastContainer')) {
        const el = document.createElement('div');
        el.id = 'toastContainer';
        el.className = 'toast-container no-print';
        document.body.appendChild(el);
      }
      if (!document.getElementById('appConfirmModal')) {
        const el = document.createElement('div');
        el.id = 'appConfirmModal';
        el.className = 'modal-backdrop hidden no-print';
        el.innerHTML = `
          <div class="modal-card">
            <h3 id="appConfirmTitle">Konfirmasi</h3>
            <p id="appConfirmMessage"></p>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" id="appConfirmCancel">Batal</button>
              <button type="button" class="btn btn-primary" id="appConfirmOk">Lanjutkan</button>
            </div>
          </div>`;
        document.body.appendChild(el);
      }
      if (!document.getElementById('printRoot')) {
        const el = document.createElement('div');
        el.id = 'printRoot';
        document.body.appendChild(el);
      }
    },

    renderNavbar(activeKey) {
      const mount = document.getElementById('appNavbar');
      if (!mount) return;
      const school = window.AppAuth?.school;
      const profile = window.AppAuth?.profile;
      const logoUrl = school?.logo_sekolah_path
        ? window.AppAuth.getBrandingUrl(school.logo_sekolah_path)
        : '';

      const items = [...NAV_ITEMS];
      if (window.AppAuth?.isKepsek()) {
        items.push({ key: 'supervisi', label: 'Supervisi', href: 'supervisi.html' });
      }
      if (window.AppAuth?.isAdmin()) {
        items.push({ key: 'admin', label: 'Panel Admin', href: 'admin.html' });
      }

      mount.innerHTML = `
        <header class="site-header no-print">
          <div class="header-inner">
            <a href="index.html" class="brand">
              ${logoUrl
                ? `<img src="${this.escapeHtml(logoUrl)}" alt="Logo" class="brand-logo">`
                : `<span class="brand-fallback">${this.escapeHtml((school?.nama_sekolah || 'S').slice(0, 1))}</span>`
              }
              <div class="brand-text">
                <strong>${this.escapeHtml(school?.nama_sekolah || 'Administrasi Guru')}</strong>
                <small>TA ${this.escapeHtml(school?.tahun_ajaran_aktif || '-')} · Sem ${this.escapeHtml(school?.semester_aktif || '-')}</small>
              </div>
            </a>

            <button type="button" class="nav-toggle" id="navToggleBtn" aria-label="Buka menu">☰</button>

            <nav class="site-nav" id="siteNav">
              ${items.map((it) => `
                <a href="${it.href}" class="nav-link ${it.key === activeKey ? 'is-active' : ''}">
                  ${this.escapeHtml(it.label)}
                </a>
              `).join('')}
            </nav>

            <div class="header-right">
              <span id="saveStatusBadge" class="save-pill save-idle">Tersinkron</span>
              <button type="button" class="btn btn-sm btn-secondary" id="openProfileBtn">
                ${this.escapeHtml(profile?.nama_lengkap?.split(' ')[0] || 'Profil')}
              </button>
              <button type="button" class="btn btn-sm btn-ghost" id="logoutBtn">Keluar</button>
            </div>
          </div>
        </header>`;

      document.getElementById('navToggleBtn')?.addEventListener('click', () => {
        document.getElementById('siteNav')?.classList.toggle('is-open');
      });
      document.getElementById('logoutBtn')?.addEventListener('click', async () => {
        const ok = await this.confirm('Keluar dari akun ini?', 'Konfirmasi Keluar');
        if (ok) window.AppAuth.signOut();
      });
      document.getElementById('openProfileBtn')?.addEventListener('click', () => {
        this.openProfileModal();
      });
    },

    renderFooter() {
      const mount = document.getElementById('appFooter');
      if (!mount) return;
      const school = window.AppAuth?.school;
      mount.innerHTML = `
        <footer class="site-footer no-print">
          <span>${this.escapeHtml(school?.nama_sekolah || 'Administrasi Guru')} · Kurikulum & Kaldik Terpadu</span>
          <span>Data tersimpan aman di Supabase</span>
        </footer>`;
    },

    /**
     * Render blok Identitas Aktif Tersinkron dari akun login + school_settings
     */
    renderActiveIdentityCard(containerId) {
      const el = document.getElementById(containerId);
      if (!el || !window.AppAuth?.profile) return;
      const p = window.AppAuth.profile;
      const s = window.AppAuth.school;

      el.innerHTML = `
        <section class="identity-card">
          <div class="identity-main">
            <div class="identity-avatar">
              ${p.avatar_url
                ? `<img src="${this.escapeHtml(p.avatar_url)}" alt="Foto profil" referrerpolicy="no-referrer">`
                : `<span>${this.escapeHtml((p.nama_lengkap || 'G').slice(0, 1).toUpperCase())}</span>`
              }
            </div>
            <div>
              <div class="identity-title-row">
                <strong>${this.escapeHtml(window.AppAuth.formatGuruName(p))}</strong>
                <span class="role-badge role-${this.escapeHtml(p.role)}">${this.escapeHtml(this.roleLabel(p.role))}</span>
              </div>
              <div class="identity-meta">
                <span>NIP/NUPTK: ${this.escapeHtml(p.nip_nuptk || 'Belum diisi')}</span>
                <span>·</span>
                <span>Mapel: ${this.escapeHtml(p.mapel_default || 'Belum diisi')}</span>
                <span>·</span>
                <span>${this.escapeHtml(s?.nama_sekolah || '-')}</span>
              </div>
            </div>
          </div>
          <div class="identity-actions">
            <button type="button" class="btn btn-sm btn-secondary" data-action="edit-profile">Edit Profil & TTD</button>
            <button type="button" class="btn btn-sm btn-ghost" data-action="import-legacy">Impor Draft Lama</button>
          </div>
        </section>`;

      el.querySelector('[data-action="edit-profile"]')?.addEventListener('click', () => this.openProfileModal());
      el.querySelector('[data-action="import-legacy"]')?.addEventListener('click', () => {
        if (typeof window.onOpenLegacyImport === 'function') {
          window.onOpenLegacyImport();
        } else {
          this.showLegacySummaryModal();
        }
      });
    },

    setSaveStatus(state, text) {
      const pill = document.getElementById('saveStatusBadge');
      if (!pill) return;
      pill.className = `save-pill save-${state}`; // idle | saving | saved | error
      pill.textContent = text || (
        state === 'saving' ? 'Menyimpan...' :
        state === 'saved' ? 'Tersimpan' :
        state === 'error' ? 'Gagal Simpan' : 'Tersinkron'
      );
    },

    toast(message, type = 'info', duration = 3500) {
      this.ensureUtilityContainers();
      const box = document.getElementById('toastContainer');
      const item = document.createElement('div');
      item.className = `toast toast-${type}`;
      item.textContent = message;
      box.appendChild(item);
      setTimeout(() => item.remove(), duration);
    },

    confirm(message, title = 'Konfirmasi') {
      this.ensureUtilityContainers();
      return new Promise((resolve) => {
        const modal = document.getElementById('appConfirmModal');
        document.getElementById('appConfirmTitle').textContent = title;
        document.getElementById('appConfirmMessage').textContent = message;
        modal.classList.remove('hidden');

        const btnOk = document.getElementById('appConfirmOk');
        const btnCancel = document.getElementById('appConfirmCancel');
        const cleanup = (val) => {
          modal.classList.add('hidden');
          btnOk.removeEventListener('click', onOk);
          btnCancel.removeEventListener('click', onCancel);
          resolve(val);
        };
        const onOk = () => cleanup(true);
        const onCancel = () => cleanup(false);
        btnOk.addEventListener('click', onOk);
        btnCancel.addEventListener('click', onCancel);
      });
    },

    validateImageFile(file, maxBytes) {
      if (!file) return 'File tidak ditemukan.';
      if (!window.APP_CONFIG.allowedImageTypes.includes(file.type)) {
        return 'Format gambar harus PNG, JPG, atau WebP.';
      }
      if (file.size > maxBytes) {
        return `Ukuran file melebihi batas ${(maxBytes / (1024 * 1024)).toFixed(0)} MB.`;
      }
      return null;
    },

    async uploadBrandingLogo(file, kind) {
      // kind: 'pemda' | 'sekolah'
      const errMsg = this.validateImageFile(file, window.APP_CONFIG.maxLogoBytes);
      if (errMsg) throw new Error(errMsg);
      const ext = file.type === 'image/webp' ? 'webp' : file.type === 'image/jpeg' ? 'jpg' : 'png';
      const path = `logo_${kind}.${ext}`;
      const { error } = await window.sb.storage
        .from(window.APP_CONFIG.buckets.branding)
        .upload(path, file, { upsert: true, contentType: file.type });
      if (error) throw error;
      return `${path}?v=${Date.now()}`; // path disimpan bersih di bawah, tapi return murni tanpa query
    },

    async uploadLogoPath(file, kind) {
      const errMsg = this.validateImageFile(file, window.APP_CONFIG.maxLogoBytes);
      if (errMsg) throw new Error(errMsg);
      const ext = file.type === 'image/webp' ? 'webp' : file.type === 'image/jpeg' ? 'jpg' : 'png';
      const path = `logo_${kind}.${ext}`;
      const { error } = await window.sb.storage
        .from(window.APP_CONFIG.buckets.branding)
        .upload(path, file, { upsert: true, contentType: file.type });
      if (error) throw error;
      return path;
    },

    async uploadSignature(file, path) {
      const errMsg = this.validateImageFile(file, window.APP_CONFIG.maxSignatureBytes);
      if (errMsg) throw new Error(errMsg);
      const { error } = await window.sb.storage
        .from(window.APP_CONFIG.buckets.signatures)
        .upload(path, file, { upsert: true, contentType: file.type });
      if (error) throw error;
      window.AppAuth.invalidateSignedUrl(path);
      return path;
    },

    /**
     * Ubah status dokumen antara 'draft' dan 'final' (untuk supervisi Kepala Sekolah)
     */
    async setDocumentStatus(table, recordId, nextStatus) {
      const allowed = ['rpm_documents', 'prota_promes', 'rme_allocations', 'attendance_records'];
      if (!allowed.includes(table)) throw new Error('Tabel dokumen tidak valid.');

      const label = nextStatus === 'final'
        ? 'Konfirmasi dokumen ini sudah FIX? Setelah dikonfirmasi, Kepala Sekolah dapat membacanya (read-only) untuk supervisi.'
        : 'Kembalikan dokumen ini ke Draft? Kepala Sekolah tidak akan melihatnya lagi sampai Anda mengonfirmasi ulang.';

      const ok = await this.confirm(label, nextStatus === 'final' ? 'Konfirmasi Fix Dokumen' : 'Buka Revisi');
      if (!ok) return null;

      this.setSaveStatus('saving');
      const { data, error } = await window.sb
        .from(table)
        .update({ doc_status: nextStatus })
        .eq('id', recordId)
        .select('id, doc_status, finalized_at')
        .single();

      if (error) {
        this.setSaveStatus('error');
        this.toast('Gagal memperbarui status: ' + error.message, 'error');
        throw error;
      }
      this.setSaveStatus('saved');
      this.toast(
        nextStatus === 'final' ? 'Dokumen dikonfirmasi Fix & siap disupervisi.' : 'Dokumen dikembalikan ke Draft.',
        'success'
      );
      return data;
    },

    async openProfileModal() {
      const p = window.AppAuth?.profile;
      if (!p) return;

      document.getElementById('profileEditModal')?.remove();
      const ttdUrl = p.ttd_path ? await window.AppAuth.getSignatureSignedUrl(p.ttd_path) : '';

      const modal = document.createElement('div');
      modal.id = 'profileEditModal';
      modal.className = 'modal-backdrop no-print';
      modal.innerHTML = `
        <div class="modal-card modal-lg">
          <h3>Edit Profil Guru & Tanda Tangan Digital</h3>
          <form id="profileEditForm" class="form-grid">
            <label>Gelar Depan<input name="gelar_depan" value="${this.escapeHtml(p.gelar_depan || '')}" placeholder="Drs. / H."></label>
            <label>Nama Lengkap<input name="nama_lengkap" required value="${this.escapeHtml(p.nama_lengkap || '')}"></label>
            <label>Gelar Belakang<input name="gelar_belakang" value="${this.escapeHtml(p.gelar_belakang || '')}" placeholder="S.Pd., M.Pd."></label>
            <label>NIP / NIPPPK / NUPTK<input name="nip_nuptk" value="${this.escapeHtml(p.nip_nuptk || '')}"></label>
            <label>Jabatan<input name="jabatan" value="${this.escapeHtml(p.jabatan || '')}"></label>
            <label>Mapel Default<input name="mapel_default" value="${this.escapeHtml(p.mapel_default || '')}" placeholder="Matematika"></label>
            <label class="full-col">Mapel Lain yang Diampu (pisahkan dengan koma)
              <input name="mapel_diampu" value="${this.escapeHtml((p.mapel_diampu || []).join(', '))}">
            </label>
            <div class="full-col sig-upload-box">
              <label>Tanda Tangan Digital (PNG/JPG/WebP, maks 1 MB — privat)
                <input type="file" id="profileTtdInput" accept="image/png,image/jpeg,image/webp">
              </label>
              ${ttdUrl ? `<img src="${this.escapeHtml(ttdUrl)}" alt="Preview TTD" class="sig-preview">` : '<small>Belum ada tanda tangan diunggah.</small>'}
            </div>
            <div class="modal-actions full-col">
              <button type="button" class="btn btn-secondary" id="closeProfileModal">Tutup</button>
              <button type="submit" class="btn btn-primary" id="saveProfileBtn">Simpan Profil</button>
            </div>
          </form>
        </div>`;
      document.body.appendChild(modal);

      document.getElementById('closeProfileModal').addEventListener('click', () => modal.remove());
      document.getElementById('profileEditForm').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        const btn = document.getElementById('saveProfileBtn');
        btn.disabled = true;
        this.setSaveStatus('saving');

        try {
          let ttdPath = p.ttd_path;
          const file = document.getElementById('profileTtdInput').files[0];
          if (file) {
            const ext = file.type === 'image/webp' ? 'webp' : file.type === 'image/jpeg' ? 'jpg' : 'png';
            ttdPath = await this.uploadSignature(file, `guru/${p.id}/ttd.${ext}`);
          }

          const mapelArr = String(fd.get('mapel_diampu') || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

          const { error } = await window.sb.from('profiles').update({
            gelar_depan: String(fd.get('gelar_depan') || '').trim(),
            nama_lengkap: String(fd.get('nama_lengkap') || '').trim(),
            gelar_belakang: String(fd.get('gelar_belakang') || '').trim(),
            nip_nuptk: String(fd.get('nip_nuptk') || '').trim(),
            jabatan: String(fd.get('jabatan') || '').trim(),
            mapel_default: String(fd.get('mapel_default') || '').trim(),
            mapel_diampu: mapelArr,
            ttd_path: ttdPath,
          }).eq('id', p.id);

          if (error) throw error;
          await window.AppAuth.refreshSchoolAndProfile();
          this.renderActiveIdentityCard('activeIdentityMount');
          this.setSaveStatus('saved');
          this.toast('Profil berhasil diperbarui.', 'success');
          modal.remove();
        } catch (err) {
          this.setSaveStatus('error');
          this.toast('Gagal menyimpan profil: ' + err.message, 'error');
        } finally {
          btn.disabled = false;
        }
      });
    },

    // -----------------------------------------------------------------
    // HELPER IMPOR DRAFT LAMA (localStorage generator_rpm_suite_state_v2)
    // -----------------------------------------------------------------
    inspectLegacyDraft() {
      const raw = localStorage.getItem(window.APP_CONFIG.legacyStorageKey);
      if (!raw) return { exists: false, data: null, summary: [] };
      try {
        const data = JSON.parse(raw);
        const summary = [];
        if (data.rpm || data.materiPokok || data.tujuanPembelajaran) {
          summary.push('Draft Modul RPM ditemukan (akan diimpor sebagai Draft)');
        }
        if (data.protaState || data.prota) summary.push('Data Prota & Promes ditemukan');
        if (data.rmeState || data.alokasi) summary.push('Data Alokasi Waktu (RME) ditemukan');
        if (data.kaldikState) summary.push('Data Kaldik lama ditemukan (hanya Admin yang bisa impor ke Kaldik sekolah)');
        if (data.absenState || data.nilaiState) {
          summary.push('Data Absen/Nilai lama ditemukan (perlu dicocokkan ke kelas & student_id Supabase di halaman Administrasi Siswa)');
        }
        return { exists: true, data, summary };
      } catch {
        return { exists: false, data: null, summary: [], corrupted: true };
      }
    },

    showLegacySummaryModal() {
      const info = this.inspectLegacyDraft();
      document.getElementById('legacyImportModal')?.remove();
      const modal = document.createElement('div');
      modal.id = 'legacyImportModal';
      modal.className = 'modal-backdrop no-print';

      const bodyHtml = !info.exists
        ? `<p>Tidak ditemukan draft lama dengan kunci <code>${this.escapeHtml(window.APP_CONFIG.legacyStorageKey)}</code> di browser ini.</p>
           <p class="muted">Anda juga dapat mengunggah file backup JSON bila pernah menyimpannya dari versi sebelumnya.</p>`
        : `<p>Ditemukan data lokal lama di browser ini:</p>
           <ul class="legacy-list">${info.summary.map((s) => `<li>${this.escapeHtml(s)}</li>`).join('')}</ul>
           <p class="muted">Semua hasil impor otomatis berstatus <strong>Draft</strong> sehingga tidak terkirim ke Kepala Sekolah sebelum Anda konfirmasi Fix.</p>`;

      modal.innerHTML = `
        <div class="modal-card modal-lg">
          <h3>Impor Draft Lama</h3>
          ${bodyHtml}
          <div class="file-import-box">
            <label>Atau pilih file backup JSON (.json):
              <input type="file" id="legacyJsonFileInput" accept="application/json,.json">
            </label>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" id="closeLegacyModal">Tutup</button>
            ${info.exists ? `<button type="button" class="btn btn-primary" id="downloadLegacyBackupBtn">Unduh Backup JSON</button>` : ''}
          </div>
        </div>`;
      document.body.appendChild(modal);

      document.getElementById('closeLegacyModal').addEventListener('click', () => modal.remove());

      document.getElementById('downloadLegacyBackupBtn')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(info.data, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'backup-draft-lama.json';
        a.click();
        URL.revokeObjectURL(a.href);
      });

      document.getElementById('legacyJsonFileInput')?.addEventListener('change', async (ev) => {
        const file = ev.target.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          const parsed = JSON.parse(text);
          localStorage.setItem(window.APP_CONFIG.legacyStorageKey, JSON.stringify(parsed));
          this.toast('File backup dimuat ke browser. Buka modul tujuan untuk mengimpornya ke Supabase.', 'success');
          modal.remove();
        } catch {
          this.toast('File JSON tidak valid.', 'error');
        }
      });
    },
  };

  window.AppSuite = AppSuite;
})();
