// Laporan harian IGD (Akses Pimpinan): pratinjau dari Register, daftar file Word per bulan, tombol buat ulang.
(function () {
  const API_URL = 'https://script.google.com/macros/s/AKfycbzdXDcOLMnBj5kuhINSpVRKpQ1RWwdOhXuPfEOxd11b7s9yRWVjU3f8T744OyaQgxtJUw/exec';
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const token = () => {
    for (const k of ['pantau_token_v1', 'input_token_v1']) {
      try { const t = JSON.parse(localStorage.getItem(k) || 'null'); if (t && t.token && (!t.sampai || t.sampai > Date.now())) return t.token; } catch (e) {}
    }
    return '';
  };
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const status = (t) => { $('lhStatus').textContent = t || ''; };
  const pct = (a, b) => (b ? (Math.round((a / b) * 1000) / 10).toString().replace('.', ',') + '%' : '–');
  const aktif = (el, url, unduh) => { if (url) { el.href = url; el.classList.remove('mati'); if (unduh) el.removeAttribute('target'); } else { el.removeAttribute('href'); el.classList.add('mati'); } };

  async function api(q) {
    const t = token();
    if (!t) throw new Error('Perlu login pimpinan dengan password IGD (Keluar → masuk lagi).');
    const r = await fetch(API_URL + '?' + q + '&token=' + encodeURIComponent(t));
    const x = await r.json();
    if (x.error) throw new Error(x.error);
    return x;
  }

  // tanggal laporan terakhir yang sudah lengkap (periode 07.00–07.00)
  const now = new Date();
  const akhir = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getHours() >= 7 ? 1 : 2));
  $('lhTanggal').value = iso(akhir);
  $('lhTanggal').max = iso(now);
  $('lhBulan').value = iso(akhir).slice(0, 7);
  let daftar = null;

  async function muatBulan() {
    const bulan = $('lhBulan').value;
    $('lhList').innerHTML = '<span class="lh-status">Memuat…</span>';
    try {
      daftar = await api('aksi=laporanHarian&bulan=' + bulan);
      $('lhJudulBulan').textContent = 'Laporan ' + daftar.namaBulan;
      aktif($('lhKonversi'), daftar.konversi); aktif($('lhFolder'), daftar.folder);
      gambarDaftar();
    } catch (e) { $('lhList').innerHTML = '<span class="lh-status">' + esc(e.message) + '</span>'; }
  }

  function gambarDaftar() {
    const [y, m] = $('lhBulan').value.split('-').map(Number);
    const ada = {};
    (daftar ? daftar.file : []).forEach((f) => { ada[f.tanggal] = f; });
    const hari = [];
    const n = new Date(y, m, 0).getDate();
    for (let d = n; d >= 1; d--) {
      const t = new Date(y, m - 1, d);
      if (t > now) continue;
      hari.push(t);
    }
    $('lhList').innerHTML = hari.length ? hari.map((t) => {
      const k = iso(t), f = ada[k];
      return `<button type="button" class="lh-item${k === $('lhTanggal').value ? ' on' : ''}" data-t="${k}">
        <span><b>${t.getDate()}</b> <small>${HARI[t.getDay()]}</small></span>
        ${f ? '<span class="ok">Word ✓</span>' : (t <= akhir ? '<span class="no">belum ada Word</span>' : '<span class="no">berjalan</span>')}</button>`;
    }).join('') : '<span class="lh-status">Belum ada tanggal.</span>';
  }

  async function lihat() {
    const tgl = $('lhTanggal').value;
    if (!tgl) return;
    status('Menyusun pratinjau ' + tgl.split('-').reverse().join('/') + '…');
    $('lhAngka').innerHTML = ''; $('lhPeringatan').innerHTML = '';
    aktif($('lhUnduh')); aktif($('lhDrive'));
    try {
      const x = await api('aksi=laporanHarianLihat&tanggal=' + tgl);
      const a = x.angka;
      $('lhAngka').innerHTML = [
        [a.total, 'pasien (07–07)'], [a.ip, 'rawat inap (IP)'], [a.op, 'rawat jalan (OP)'], [a.rujuk, 'dirujuk'], [a.mati, 'DOA / meninggal'],
        [pct(a.ip, a.total), 'konversi · kumulatif ' + pct(a.kumIp, a.kumTotal)]
      ].map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
      const pesan = [];
      if (!x.selesai) pesan.push('Periode ini belum selesai (berakhir besok pukul 07.00), angka masih bertambah.');
      if (a.belum) pesan.push(a.belum + ' pasien belum diisi rencana tindak lanjut di Register.');
      $('lhPeringatan').innerHTML = pesan.map((p) => '<div class="lh-warn">⚠️ ' + esc(p) + '</div>').join('');
      if (x.word) { aktif($('lhUnduh'), x.word.unduh, true); aktif($('lhDrive'), x.word.url); }
      if (x.konversi) aktif($('lhKonversi'), x.konversi);
      $('lhFrame').srcdoc = x.html;
      status(x.word ? 'File Word tersedia (diperbarui ' + x.word.diubah + ').' : 'File Word tanggal ini belum dibuat. Tekan "Buat / perbarui".');
    } catch (e) { status(e.message); $('lhFrame').srcdoc = ''; }
  }

  let tungguBuat = false;
  $('lhBuat').addEventListener('click', async () => {
    const tgl = $('lhTanggal').value;
    if (!tungguBuat) { tungguBuat = true; status('Tekan sekali lagi untuk membuat file Word & mengisi Konversi tanggal ' + tgl.split('-').reverse().join('/') + '.'); setTimeout(() => { tungguBuat = false; }, 4000); return; }
    tungguBuat = false;
    $('lhBuat').disabled = true; status('Membuat file Word & mengisi Konversi… (±30 detik)');
    try {
      const x = await api('aksi=laporanHarianBuat&tanggal=' + tgl);
      if (x.word) { aktif($('lhUnduh'), x.word.unduh, true); aktif($('lhDrive'), x.word.url); }
      if (x.konversi) aktif($('lhKonversi'), x.konversi);
      status('Selesai: ' + (x.word ? x.word.nama : 'file dibuat') + '.');
      if (tgl.slice(0, 7) === $('lhBulan').value) muatBulan();
    } catch (e) { status('Gagal: ' + e.message); }
    $('lhBuat').disabled = false;
  });

  $('lhList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    $('lhTanggal').value = b.dataset.t; gambarDaftar(); lihat();
  });
  $('lhTanggal').addEventListener('change', () => {
    const t = $('lhTanggal').value;
    if (t && t.slice(0, 7) !== $('lhBulan').value) { $('lhBulan').value = t.slice(0, 7); muatBulan(); } else gambarDaftar();
    lihat();
  });
  $('lhBulan').addEventListener('change', muatBulan);
  $('lhCetak').addEventListener('click', () => { try { $('lhFrame').contentWindow.print(); } catch (e) {} });

  muatBulan(); lihat();
})();
