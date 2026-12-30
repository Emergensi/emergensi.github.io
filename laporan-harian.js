// Laporan harian IGD (Akses Pimpinan) — pola sama dengan Laporan Bulanan: pilih tanggal → Buat laporan → kirim / unduh.
(function () {
  const API_URL = 'https://script.google.com/macros/s/AKfycbzdXDcOLMnBj5kuhINSpVRKpQ1RWwdOhXuPfEOxd11b7s9yRWVjU3f8T744OyaQgxtJUw/exec';
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const token = () => {
    for (const k of ['pantau_token_v1', 'input_token_v1']) {
      try { const t = JSON.parse(localStorage.getItem(k) || 'null'); if (t && t.token && (!t.sampai || t.sampai > Date.now())) return t.token; } catch (e) {}
    }
    return '';
  };
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const tglId = (s) => s.split('-').reverse().join('/');
  const pesan = (t) => { $('lhPesan').textContent = t || ''; };
  const pct = (a, b) => (b ? (Math.round((a / b) * 1000) / 10).toString().replace('.', ',') + '%' : '–');
  const link = (el, url) => { if (url) { el.href = url; el.classList.remove('mati'); } else { el.removeAttribute('href'); el.classList.add('mati'); } };
  let word = null;

  async function api(q) {
    const t = token();
    if (!t) throw new Error('Perlu login pimpinan dengan password IGD (Keluar → masuk lagi).');
    let r;
    try { r = await fetch(API_URL + '?' + q + '&token=' + encodeURIComponent(t)); }
    catch (e) { throw new Error('Gagal terhubung ke Apps Script. Periksa deployment: Jalankan sebagai Saya, akses Siapa saja.'); }
    const teks = await r.text();
    let x;
    try { x = JSON.parse(teks); }
    catch (e) { throw new Error('Apps Script membalas bukan data (HTTP ' + r.status + '): ' + teks.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300)); }
    if (x.error) throw new Error(x.error === 'aksi tidak dikenal' ? 'Apps Script belum diperbarui: pasang LaporanWeb.gs & PantuIGD.gs terbaru lalu Terapkan versi baru.' : x.error);
    return x;
  }

  // tanggal laporan terakhir yang sudah lengkap (periode 07.00–07.00)
  const now = new Date();
  const akhir = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getHours() >= 7 ? 1 : 2));
  $('lhTanggal').value = iso(akhir); $('lhTanggal').max = iso(now);
  $('lhBulan').value = iso(akhir).slice(0, 7);

  async function muatBulan() {
    try {
      const x = await api('aksi=laporanHarian&bulan=' + $('lhBulan').value);
      link($('lhKonversi'), x.konversi); link($('lhFolder'), x.folder);
    } catch (e) { link($('lhKonversi')); link($('lhFolder')); }
  }

  async function buat() {
    const tgl = $('lhTanggal').value; if (!tgl) return;
    $('lhBuat').disabled = true; pesan('Menyusun laporan ' + tglId(tgl) + '…');
    try {
      const x = await api('aksi=laporanHarianLihat&tanggal=' + tgl);
      const a = x.angka;
      word = x.word;
      $('lhAngka').innerHTML = [
        [a.total, 'pasien (07–07)'], [a.ip, 'RI (rawat inap)'], [a.op, 'RJ (rawat jalan)'], [a.rujuk, 'dirujuk'], [a.mati, 'DOA / meninggal'],
        [pct(a.ip, a.total), 'konversi · kumulatif ' + pct(a.kumIp, a.kumTotal)]
      ].map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
      const w = [];
      if (!x.selesai) w.push('Periode ini belum selesai (berakhir besok pukul 07.00); angka masih bertambah.');
      if (a.belum) w.push(a.belum + ' pasien belum diisi rencana tindak lanjut di Register.');
      $('lhPeringatan').innerHTML = w.map((p) => '<div class="lh-warn">⚠️ ' + esc(p) + '</div>').join('');
      $('lhFrame').srcdoc = x.html;
      $('lhHasil').hidden = false; $('lhAksi').hidden = false;
      if (x.konversi) link($('lhKonversi'), x.konversi);
      // Buat laporan = sekaligus memperbarui file Word di folder Drive + tab Konversi tanggal itu
      if (x.selesai) {
        pesan('Laporan ' + tglId(tgl) + ' siap. Memperbarui file Word di Drive & Konversi… (±30 detik)');
        try {
          const b = await api('aksi=laporanHarianBuat&tanggal=' + tgl);
          word = b.word || word; if (b.konversi) link($('lhKonversi'), b.konversi);
          pesan('Laporan ' + tglId(tgl) + ' siap. File Word di Drive diperbarui' + (word ? ' (' + word.diubah + ')' : '') + '.');
        } catch (e) { pesan('Laporan siap, tetapi file Word di Drive gagal diperbarui: ' + e.message); }
      } else {
        pesan('Laporan ' + tglId(tgl) + ' siap (pratinjau). File Word dibuat setelah periode selesai pukul 07.00.');
      }
    } catch (e) { pesan(e.message); }
    $('lhBuat').disabled = false;
  }

  async function unduhWord() {
    const tgl = $('lhTanggal').value;
    try {
      if (!word) {
        pesan('Membuat file Word & mengisi Konversi… (±30 detik)');
        const x = await api('aksi=laporanHarianBuat&tanggal=' + tgl);
        word = x.word; if (x.konversi) link($('lhKonversi'), x.konversi);
      }
      if (word) { location.href = word.unduh; pesan('Mengunduh ' + word.nama + '…'); }
    } catch (e) { pesan('Gagal: ' + e.message); }
  }

  async function unduhPdf() {
    const tgl = $('lhTanggal').value;
    pesan('Membuat PDF…');
    try {
      const x = await api('aksi=laporanHarianPdf&tanggal=' + tgl);
      const bin = atob(x.base64), u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([u8], { type: 'application/pdf' })); a.download = x.nama;
      document.body.appendChild(a); a.click(); a.remove();
      pesan('PDF ' + x.nama + ' diunduh.');
    } catch (e) { pesan('Gagal: ' + e.message); }
  }

  let tungguKirim = false;
  async function kirim() {
    const tgl = $('lhTanggal').value;
    if (!tungguKirim) { tungguKirim = true; pesan('Tekan "Kirim ke Telegram" sekali lagi untuk mengirim laporan ' + tglId(tgl) + ' ke pimpinan.'); setTimeout(() => { tungguKirim = false; }, 4000); return; }
    tungguKirim = false; $('lhTele').disabled = true; pesan('Mengirim ke Telegram… (±30 detik)');
    try {
      const x = await api('aksi=laporanHarianKirim&tanggal=' + tgl);
      word = x.word || word; if (x.konversi) link($('lhKonversi'), x.konversi);
      pesan('Terkirim ke ' + x.terkirim + ' penerima Telegram (Word + link Konversi).');
    } catch (e) { pesan('Gagal: ' + e.message); }
    $('lhTele').disabled = false;
  }

  $('lhBuat').addEventListener('click', buat);
  $('lhWord').addEventListener('click', unduhWord);
  $('lhPdf').addEventListener('click', unduhPdf);
  $('lhTele').addEventListener('click', kirim);
  $('lhTanggal').addEventListener('change', () => {
    $('lhAksi').hidden = true; $('lhHasil').hidden = true; word = null; pesan('');
    const t = $('lhTanggal').value; if (t && t.slice(0, 7) !== $('lhBulan').value) { $('lhBulan').value = t.slice(0, 7); muatBulan(); }
  });
  $('lhBulan').addEventListener('change', muatBulan);
  muatBulan();
})();
