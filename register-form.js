// Form penulisan Register IGD lewat Apps Script: melengkapi kolom kosong dan input pasien baru.
// Dipakai halaman Pantau IGD (pimpinan) dan halaman Input Register (staf).
(function () {
  const API_URL = 'https://script.google.com/macros/s/AKfycbzdXDcOLMnBj5kuhINSpVRKpQ1RWwdOhXuPfEOxd11b7s9yRWVjU3f8T744OyaQgxtJUw/exec';
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const jamSekarang = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());

  // Apps Script kadang membalas halaman HTML (error skrip / sedang diperbarui); tampilkan pesannya, bukan "Unexpected token <"
  async function bacaJson(res) {
    const teks = await res.text();
    try { return JSON.parse(teks); } catch (e) {
      const isi = teks.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const pesan = (isi.match(/(TypeError|ReferenceError|SyntaxError|Exception|Error)[^.]{0,160}/) || [isi.slice(0, 160)])[0];
      throw new Error('Server Apps Script membalas error: ' + pesan + ' — coba muat ulang; bila tetap, buka Apps Script dan deploy ulang (New version).');
    }
  }
  async function get(aksi, token) {
    const res = await fetch(API_URL + '?aksi=' + aksi + '&token=' + encodeURIComponent(token || '') + '&_=' + Date.now());
    return bacaJson(res);
  }
  async function post(body) {
    const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    return bacaJson(res);
  }

  // Pilihan form disimpan di perangkat: form langsung tampil, lalu diperbarui diam-diam dari server
  const OPSI_KEY = 'rf_opsi_v1';
  let opsiCache = null, opsiSegar = null;
  function ambilOpsiServer(token) {
    if (!opsiSegar) opsiSegar = get('opsi', token).then((d) => {
      if (d.error) throw new Error(d.error === 'token' ? 'Server Apps Script belum diperbarui (Deploy → New version).' : d.error);
      opsiCache = d;
      try { localStorage.setItem(OPSI_KEY, JSON.stringify({ d, waktu: Date.now() })); } catch (e) {}
      return d;
    }).catch((e) => { opsiSegar = null; throw e; });
    return opsiSegar;
  }
  async function opsi(token) {
    if (opsiCache) return opsiCache;
    try {
      const c = JSON.parse(localStorage.getItem(OPSI_KEY) || 'null');
      if (c && c.d && c.d.isian && Date.now() - c.waktu < 7 * 864e5) { opsiCache = c.d; ambilOpsiServer(token).catch(() => {}); return c.d; }
    } catch (e) {}
    return ambilOpsiServer(token);
  }

  const GANDA = ['perawat', 'tindakan'];
  // isian umur: gabungkan angka + satuan ke input tersembunyi "umur"
  document.addEventListener('input', sinkronUmur, true);
  document.addEventListener('change', sinkronUmur, true);
  function sinkronUmur(e) {
    const w = e.target.closest && e.target.closest('.rf-umur');
    if (!w) return;
    const n = parseInt(w.querySelector('[data-umur-n]').value, 10), s = w.querySelector('[data-umur-s]').value;
    let v = '';
    if (n > 0) v = s === 'th' ? String(n) : s === 'bln' ? (n >= 24 ? String(Math.floor(n / 12)) : n + ' bln') : (n >= 30 ? Math.floor(n / 30) + ' bln' : n + ' hr');
    w.querySelector('input[name="umur"]').value = v;
  }

  function isianHtml(k, def, pilihan, nilai) {
    const id = 'rf-' + k + '-' + Math.random().toString(36).slice(2, 7);
    const lab = `<label for="${id}">${esc(def.label)}</label>`;
    if (def.tipe === 'pilihan' && GANDA.includes(k)) {     // pilih lebih dari satu
      const dipilih = String(nilai || '').split(/\s*,\s*/);
      return `<div class="rf-f"><span class="rf-lab">${esc(def.label)} <small>(boleh lebih dari satu)</small></span><div class="rf-multi">${(pilihan || []).map((o) =>
        `<label><input type="checkbox" name="${k}" value="${esc(o)}" data-ganda="1"${dipilih.includes(o) ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></div>`;
    }
    if (def.tipe === 'pilihan') {
      return `<div class="rf-f">${lab}<select id="${id}" name="${k}"><option value="">Pilih…</option>${(pilihan || []).map((o) =>
        `<option${o === nilai ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`;
    }
    if (def.tipe === 'jam') {
      return `<div class="rf-f">${lab}<div class="rf-jam"><input id="${id}" name="${k}" type="time" value="${esc(nilai || '')}">
        <button type="button" class="rf-now" data-target="${id}">Sekarang</button></div></div>`;
    }
    if (def.tipe === 'cek') {
      return `<div class="rf-f rf-cek"><label><input type="checkbox" name="${k}"${nilai ? ' checked' : ''}> ${esc(def.label)}</label></div>`;
    }
    if (k === 'umur') {                                   // angka + satuan → tersimpan "45" / "8 bln" / "12 hr"
      const m = String(nilai || '').trim().match(/^(\d+)\s*(bln|hr)?$/i);
      const n = m ? m[1] : '', sat = m && m[2] ? m[2].toLowerCase() : 'th';
      return `<div class="rf-f">${lab}<div class="rf-jam rf-umur"><input id="${id}" type="number" min="1" max="130" inputmode="numeric" value="${esc(n)}" data-umur-n>
        <select data-umur-s aria-label="Satuan umur"><option value="th"${sat === 'th' ? ' selected' : ''}>tahun</option><option value="bln"${sat === 'bln' ? ' selected' : ''}>bulan</option><option value="hr"${sat === 'hr' ? ' selected' : ''}>hari</option></select>
        <input type="hidden" name="umur" value="${esc(nilai || '')}"></div><small class="rf-info">Di bawah 2 tahun pakai bulan; di bawah 1 bulan pakai hari.</small></div>`;
    }
    const panjang = k === 'diagnosis' || k === 'alamat';
    return `<div class="rf-f">${lab}${panjang ? `<textarea id="${id}" name="${k}" rows="2">${esc(nilai || '')}</textarea>`
      : (pilihan && pilihan.length   // ada daftar saran (mis. Rujukan dari): pilih dari daftar atau ketik sendiri
        ? `<input id="${id}" name="${k}" type="text" list="${id}-l" value="${esc(nilai || '')}" placeholder="Pilih atau ketik…"><datalist id="${id}-l">${pilihan.map((o) => `<option value="${esc(o)}">`).join('')}</datalist>`
        : `<input id="${id}" name="${k}" type="text" value="${esc(nilai || '')}">`)}</div>`;
  }

  function pasangTombolSekarang(root) {
    root.querySelectorAll('.rf-now').forEach((b) => b.addEventListener('click', () => {
      const inp = root.querySelector('#' + b.dataset.target);
      if (inp) inp.value = jamSekarang();
    }));
  }

  function baca(form) {
    const o = {};
    form.querySelectorAll('[name]').forEach((el) => {
      if (el.dataset.ganda) { if (el.checked) o[el.name] = (o[el.name] ? o[el.name] + ', ' : '') + el.value; return; }
      if (el.type === 'checkbox') o[el.name] = el.checked;
      else if (String(el.value).trim()) o[el.name] = el.value.trim();
    });
    return o;
  }

  // Form kecil untuk melengkapi satu baris (hanya kolom yang kosong)
  async function bukaLengkapi(wadah, item, token, selesai) {
    wadah.innerHTML = '<p class="rf-info">Memuat pilihan…</p>';
    let o;
    try { o = await opsi(token); } catch (e) { wadah.innerHTML = '<p class="rf-err">Gagal memuat pilihan: ' + esc(e.message) + '</p>'; return; }
    const kolom = (item.kosong || []).filter((k) => o.isian[k]);
    if (!kolom.length) { wadah.innerHTML = '<p class="rf-info">Kolom ini perlu diperbaiki langsung di spreadsheet.</p>'; return; }
    wadah.innerHTML = `<form class="rf-form">${kolom.map((k) => isianHtml(k, o.isian[k], o.opsi[k])).join('')}
      <div class="rf-aksi"><button class="primary-btn" type="submit">Simpan ke register</button><button type="button" class="rf-batal">Batal</button></div>
      <p class="rf-err" role="alert"></p></form>`;
    const form = wadah.querySelector('form');
    pasangTombolSekarang(form);
    form.querySelector('.rf-batal').addEventListener('click', () => { wadah.innerHTML = ''; });
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const isian = baca(form);
      const err = form.querySelector('.rf-err');
      if (!Object.keys(isian).length) { err.textContent = 'Isi minimal satu kolom.'; return; }
      // Form langsung ditutup; penyimpanan berjalan di belakang sehingga petugas bisa lanjut ke pasien lain
      err.textContent = '';
      form.style.display = 'none';
      const status = document.createElement('p'); status.className = 'rf-info';
      status.textContent = '⏳ Menyimpan di latar belakang… silakan lanjut ke pasien lain.';
      wadah.appendChild(status);
      window.Proses.latar(1);
      try {
        const r = await post({ aksi: 'lengkapi', token, baris: item.baris, isian }).finally(() => window.Proses.latar(-1));
        if (r.error) throw new Error(r.error === 'token' ? 'Muat ulang halaman lalu coba lagi.' : r.error);
        wadah.innerHTML = `<p class="rf-ok">✓ Tersimpan di baris ${r.baris}: ${esc(r.terisi.join(', ') || '-')}${r.dilewati.length ? '. Sudah terisi sebelumnya (tidak ditimpa): ' + esc(r.dilewati.join(', ')) : ''}.</p>`;
        if (selesai) selesai(r);
      } catch (e) {
        status.remove(); form.style.display = '';        // gagal: form dan isiannya muncul lagi
        err.textContent = 'Belum tersimpan: ' + e.message;
      }
    });
  }

  // Form lengkap pasien baru
  async function formPasienBaru(wadah, token, selesai) {
    wadah.innerHTML = '<p class="rf-info">Memuat form…</p>';
    let o;
    try { o = await opsi(token); } catch (e) { wadah.innerHTML = '<p class="rf-err">Gagal memuat form: ' + esc(e.message) + '</p>'; return; }
    const kelompok = [
      ['Identitas', ['rm', 'nama', 'jk', 'umur', 'status', 'alamat', 'jaminan']],
      ['Kedatangan', ['jamDatang', 'caraDatang', 'rujukanDari', 'kll', 'gadar', 'ats', 'triase', 'jamTangani']],
      ['Pemeriksaan', ['diagnosis', 'kasus', 'dokter', 'perawat', 'tindakan']]
    ];
    wadah.innerHTML = `<form class="rf-form rf-baru">${kelompok.map(([judul, ks]) => `<fieldset><legend>${judul}</legend>${ks.filter((k) => o.isian[k])
      .map((k) => isianHtml(k, Object.assign({}, o.isian[k], { label: o.isian[k].label + (k === 'rm' || k === 'nama' ? ' *' : '') }), o.opsi[k], k === 'jamDatang' ? jamSekarang() : '')).join('')}</fieldset>`).join('')}
      <p class="rf-info">Tanggal terisi otomatis hari ini. Rencana tindak lanjut dan jam keluar diisi nanti lewat menu Lengkapi data.</p>
      <button class="primary-btn" type="submit">Simpan pasien baru</button>
      <p class="rf-err" role="alert"></p></form>`;
    const form = wadah.querySelector('form');
    pasangTombolSekarang(form);
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const data = baca(form);
      const err = form.querySelector('.rf-err');
      if (!data.rm || !data.nama) { err.textContent = 'No. RM dan nama wajib diisi.'; return; }
      // Isian disalin, form langsung dikosongkan untuk pasien berikutnya; bila gagal isian dikembalikan
      const salinan = Array.from(form.elements).filter((x) => x.name).map((x) => [x, x.value, x.checked, x.multiple ? Array.from(x.options).map((o) => o.selected) : null]);
      form.reset();
      form.querySelector('[name=jamDatang]').value = jamSekarang();
      let antrean = wadah.querySelector('.rf-antre');
      if (!antrean) { antrean = document.createElement('div'); antrean.className = 'rf-antre'; form.after(antrean); }
      const st = document.createElement('p'); st.className = 'rf-info';
      st.textContent = '⏳ Menyimpan ' + data.nama + '… form sudah bisa diisi pasien berikutnya.';
      antrean.prepend(st); err.textContent = '';
      window.Proses.latar(1);
      try {
        const r = await post({ aksi: 'pasienBaru', token, data }).finally(() => window.Proses.latar(-1));
        if (r.error) throw new Error(r.error === 'token' ? 'Muat ulang halaman lalu coba lagi.' : r.error);
        st.className = 'rf-ok'; st.textContent = '✓ ' + data.nama + ' tersimpan di register baris ' + r.baris + ' (No. ' + r.no + ').';
        if (selesai) selesai(r);
      } catch (e) {
        st.className = 'rf-err'; st.textContent = '✗ ' + data.nama + ' belum tersimpan: ' + e.message + ' ';
        const ulang = document.createElement('button'); ulang.type = 'button'; ulang.className = 'rf-batal'; ulang.textContent = 'Kembalikan isian';
        ulang.addEventListener('click', () => {
          salinan.forEach(([x, v, c, sel]) => { if (x.type === 'checkbox' || x.type === 'radio') x.checked = c; else if (sel) Array.from(x.options).forEach((o, i) => { o.selected = sel[i]; }); else x.value = v; });
          st.remove(); form.scrollIntoView({ block: 'start' });
        });
        st.appendChild(ulang);
      }
    });
  }

  // Perangkat IGD yang didaftarkan pimpinan: staf memakai Respon Time & Input Register tanpa password
  const PERANGKAT = 'perangkat_token_v1';
  function perangkat() { try { return JSON.parse(localStorage.getItem(PERANGKAT) || 'null'); } catch (e) { return null; } }
  async function daftarPerangkat(tokenPimpinan, nama) {
    const r = await post({ aksi: 'daftarPerangkat', token: tokenPimpinan, nama });
    if (r.error) throw new Error(r.error);
    localStorage.setItem(PERANGKAT, JSON.stringify({ token: r.token, peran: 'staf', sampai: 9e15, perangkat: r.perangkat }));
    return r;
  }
  function lupakanPerangkat() { try { localStorage.removeItem(PERANGKAT); } catch (e) {} }
  function htmlPerangkat(peran) {
    const p = perangkat();
    if (p) return `<p class="pt-sub">📱 Perangkat terdaftar untuk IGD (${esc(p.perangkat || '')}): staf dapat memakai halaman ini tanpa password.</p>`;
    if (peran === 'pimpinan') return `<p class="pt-sub"><button type="button" class="rf-tombol rf-daftar">📱 Daftarkan perangkat ini untuk staf IGD</button>
      <br><small>Untuk komputer atau HP di IGD: staf bisa memakai Respon Time dan Input Register tanpa password, juga setelah Anda keluar.</small></p>`;
    return '';
  }
  function pasangDaftar(root, tokenPimpinan, selesai) {
    const b = root.querySelector('.rf-daftar');
    if (!b) return;
    b.addEventListener('click', async () => {
      const nama = prompt('Nama perangkat ini (misalnya: Komputer meja perawat):', 'Komputer IGD');
      if (!nama) return;
      if (!window.Proses.mulai(b, 'Mendaftarkan…')) return;
      try { await daftarPerangkat(tokenPimpinan, nama); window.Proses.selesai(b); alert('Perangkat terdaftar. Staf kini bisa memakai halaman ini tanpa password.'); if (selesai) selesai(); }
      catch (e) { window.Proses.selesai(b); alert('Gagal: ' + e.message); }
    });
  }

  window.RegForm = { API_URL, get, post, opsi, bukaLengkapi, formPasienBaru, esc, perangkat, lupakanPerangkat, htmlPerangkat, pasangDaftar };
})();

// Tanda "sedang diproses": tombol terkunci + putaran, dan penanda melayang selama masih ada yang dikirim ke server
(function () {
  let jalan = 0;
  function penanda() {
    let el = document.querySelector('.proses-pil');
    if (!el) {
      el = document.createElement('div'); el.className = 'proses-pil'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      el.innerHTML = '<span class="proses-putar"></span><span class="proses-teks">Sedang diproses ke server… mohon tunggu</span>';
      document.body.appendChild(el);
    }
    return el;
  }
  function hitung(n) {
    jalan = Math.max(0, jalan + n);
    const el = penanda(); el.classList.toggle('tampil', jalan > 0);
  }
  // mulai(tombol, teks): false bila tombol masih diproses (klik ganda diabaikan)
  function mulai(b, teks) {
    hitung(1);
    if (!b) return true;
    if (b.dataset.proses === '1') { hitung(-1); return false; }
    b.dataset.proses = '1'; b.dataset.prosesAsli = b.innerHTML;
    b.disabled = true; b.setAttribute('aria-busy', 'true'); b.classList.add('sedang-proses');
    const kecil = b.offsetWidth && b.offsetWidth < 90;      // tombol kecil (jam, ATS): cukup putaran, teks tetap
    b.innerHTML = '<span class="proses-putar"></span>' + (kecil ? b.dataset.prosesAsli : (teks || 'Memproses…'));
    return true;
  }
  function selesai(b) {
    hitung(-1);
    if (!b || b.dataset.proses !== '1') return;
    b.innerHTML = b.dataset.prosesAsli || b.innerHTML; delete b.dataset.proses; delete b.dataset.prosesAsli;
    b.disabled = false; b.removeAttribute('aria-busy'); b.classList.remove('sedang-proses');
  }
  window.Proses = { mulai, selesai, latar: hitung };
})();
