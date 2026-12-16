// Ketersediaan kamar rawat inap: dibaca dari spreadsheet "Update kamar RANAP" lewat Apps Script ?aksi=kamar.
// Tanpa token server hanya status bed yang dikirim; nama & diagnosis hanya untuk perangkat staf/pimpinan.
(function () {
  const API_URL = 'https://script.google.com/macros/s/AKfycbzdXDcOLMnBj5kuhINSpVRKpQ1RWwdOhXuPfEOxd11b7s9yRWVjU3f8T744OyaQgxtJUw/exec';
  const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1-iyDvdyD8Z9b44PfM5zs2fOFC59rfodC-isTg9XjtOU/edit';
  const SEGAR_MS = 120000;
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const token = () => {
    for (const k of ['pantau_token_v1', 'input_token_v1']) {
      try { const t = JSON.parse(localStorage.getItem(k) || 'null'); if (t && t.token && (!t.sampai || t.sampai > Date.now())) return t.token; } catch (e) {}
    }
    return '';
  };
  const filter = { bangsal: 'semua', kelas: 'semua', status: 'semua' };
  let data = null;

  // jenis kelamin yang bisa menempati bed kosong, menurut teman sekamar yang masih dirawat
  function untukJk(kamar) {
    const jk = kamar.bed.filter((b) => b.status !== 'kosong' && b.jk).map((b) => b.jk);
    if (!jk.length) return '';
    return jk.every((x) => x === jk[0]) ? jk[0] : '';
  }
  const labelJk = { L: 'Laki-laki', P: 'Perempuan' };

  function semuaKamar() {
    return (data.bangsal || []).flatMap((bg) => bg.kamar.map((k) => Object.assign({ bangsal: bg.nama }, k)));
  }

  function ringkasan(kamar) {
    const n = { total: 0, kosong: 0, terisi: 0, pulang: 0 };
    kamar.forEach((k) => k.bed.forEach((b) => { n.total++; n[b.status]++; }));
    return n;
  }

  function perKelas(kamar) {
    const m = new Map();
    kamar.forEach((k) => {
      const kel = k.kelas || 'Lainnya';
      if (!m.has(kel)) m.set(kel, { kosong: 0, total: 0, L: 0, P: 0, bebas: 0, pulang: 0 });
      const x = m.get(kel);
      const jk = untukJk(k);
      k.bed.forEach((b) => {
        x.total++;
        if (b.status === 'pulang') x.pulang++;
        if (b.status !== 'kosong') return;
        x.kosong++;
        if (jk) x[jk]++; else x.bebas++;
      });
    });
    const urut = (s) => (/vvip/i.test(s) ? 0 : /vip/i.test(s) ? 1 : /kelas\s*(\d)/i.test(s) ? 1 + +s.match(/\d/)[0] : 9);
    return [...m.entries()].sort((a, b) => urut(a[0]) - urut(b[0]));
  }

  // "dr. Bambang ,Sp. PD, \nRABER dr. Sofia" -> ["dr. Bambang, Sp.PD", "dr. Sofia (raber)"]
  function rapiDpjp(t) {
    return String(t || '').split(/\n+/).map((x) => x.replace(/\s+,/g, ',').replace(/,\s*$/, '').replace(/\s{2,}/g, ' ').trim())
      .filter(Boolean).map((x) => x.replace(/^((?:raber\s+)?dr\.?\s*[^,]+?)(?:,|\s+Sp\b).*$/i, '$1').trim())
      .map((x) => /^raber\b/i.test(x) ? x.replace(/^raber\s*/i, '') + ' (raber)' : x);
  }
  const rapiNama = (n) => String(n || '').replace(/\.(?=\S)/g, '. ').replace(/\s{2,}/g, ' ').trim()
    .replace(/\b([A-Z])([A-Z]+)\b/g, (m, x, y) => (m.length > 2 ? x + y.toLowerCase() : m));
  const rapiTeks = (t) => String(t || '').replace(/[,;.]?\s*\n\s*-?\s*/g, '; ').replace(/^-\s*/, '').replace(/\s+,/g, ',').replace(/,(?=\S)/g, ', ').replace(/[;,.\s]+$/, '');

  function tile(b, k) {
    const jk = untukJk(k);
    const label = b.bed ? 'Bed ' + b.bed : 'Bed';
    if (b.status === 'kosong') {
      return `<div class="km-bed km-kosong"><div class="km-bed-top"><b>${esc(label)}</b><span class="km-pill">Kosong</span></div>
        <div class="km-kosong-isi">${jk ? `<span class="km-jk km-jk-${jk}">${jk === 'L' ? '♂' : '♀'}</span>Khusus ${labelJk[jk].toLowerCase()}` : '<span class="km-jk">✓</span>Siap ditempati'}</div></div>`;
    }
    const pulang = b.status === 'pulang';
    const sub = [b.jk ? labelJk[b.jk] : '', b.hak ? 'Hak ' + b.hak : ''].filter(Boolean).join(' · ');
    let isi = '';
    if (data.lengkap && b.nama) {
      const dpjp = rapiDpjp(b.dpjp);
      const ket = rapiTeks(b.ket).replace(/\bBLPL\b;?\s*/i, '').trim();
      isi = `<div class="km-nama" title="${esc(b.nama)}">${esc(rapiNama(b.nama))}${b.usia ? `<span>${esc(b.usia)} th</span>` : ''}</div>
        ${b.dx ? `<div class="km-dx" title="${esc(rapiTeks(b.dx))}">${esc(rapiTeks(b.dx))}</div>` : ''}
        ${dpjp.length ? `<div class="km-row" title="${esc(dpjp.join('\n'))}"><i>DPJP</i><span>${esc(dpjp.join(' · '))}</span></div>` : ''}
        ${ket ? `<div class="km-row" title="${esc(ket)}"><i>Ket</i><span>${esc(ket)}</span></div>` : ''}`;
    }
    return `<div class="km-bed ${pulang ? 'km-pulang' : 'km-terisi'}"><div class="km-bed-top"><b>${esc(label)}</b>
        <span class="km-pill">${pulang ? 'Pulang' : 'Terisi'}</span></div>
        <div class="km-sub">${esc(sub)}</div>${isi}</div>`;
  }

  function kartuKamar(k) {
    const kos = k.bed.filter((b) => b.status === 'kosong').length;
    const plg = k.bed.filter((b) => b.status === 'pulang').length;
    const tanda = kos ? `<em class="km-tag km-t-ok">${kos} kosong</em>` : plg ? `<em class="km-tag km-t-plg">${plg} pulang</em>` : '<em class="km-tag km-t-full">Penuh</em>';
    return `<article class="km-room${kos ? ' ada' : ''}${k.bed.length > 1 ? ' dua' : ''}">
      <header><b>${esc(k.nomor)}</b>${tanda}</header>
      <div class="km-beds">${k.bed.map((b) => tile(b, k)).join('')}</div>
      ${k.catatan ? `<div class="km-catatan">⚠️ ${esc(k.catatan)}</div>` : ''}
    </article>`;
  }

  function render() {
    const root = $('kmRoot');
    if (!data) return;
    const semua = semuaKamar();
    const tampil = semua.filter((k) => (filter.bangsal === 'semua' || k.bangsal === filter.bangsal)
      && (filter.kelas === 'semua' || (k.kelas || 'Lainnya') === filter.kelas)
      && (filter.status === 'semua' || k.bed.some((b) => b.status === filter.status)));
    const dasar = semua.filter((k) => filter.bangsal === 'semua' || k.bangsal === filter.bangsal);
    const n = ringkasan(dasar);
    const kelasList = perKelas(dasar);
    const bangsalNama = (data.bangsal || []).map((b) => b.nama);
    const kosongBangsal = (data.bangsal || []).filter((b) => !b.kamar.length).map((b) => b.nama);

    const chip = (grp, val, text) => `<button type="button" class="km-chip${filter[grp] === val ? ' on' : ''}" data-grp="${grp}" data-val="${esc(val)}">${esc(text)}</button>`;

    root.innerHTML = `
      <div class="km-stat">
        <div class="km-stat-card km-s-kosong"><b>${n.kosong}</b><span>Bed kosong</span></div>
        <div class="km-stat-card km-s-terisi"><b>${n.terisi}</b><span>Terisi</span></div>
        <div class="km-stat-card km-s-pulang"><b>${n.pulang}</b><span>Rencana pulang</span></div>
        <div class="km-stat-card"><b>${n.total}</b><span>Total bed</span></div>
      </div>

      <div class="pt-card km-kelas">
        <div class="km-kelas-head"><b>Bed kosong per kelas</b><small>${n.pulang ? `+${n.pulang} bed akan kosong setelah pasien pulang` : ''}</small></div>
        <div class="km-kelas-grid">${kelasList.map(([kel, x]) => `
          <div class="km-kelas-item${x.kosong ? '' : ' penuh'}">
            <div class="km-kelas-nm">${esc(kel)}</div>
            <div class="km-kelas-n"><b>${x.kosong}</b>/${x.total}</div>
            <div class="km-kelas-jk">${x.kosong ? [x.bebas ? `${x.bebas} bebas` : '', x.L ? `${x.L} khusus L` : '', x.P ? `${x.P} khusus P` : ''].filter(Boolean).join(' · ') : 'Penuh'}${x.pulang ? ` <em>(+${x.pulang} pulang)</em>` : ''}</div>
          </div>`).join('')}</div>
      </div>

      <div class="km-filter">
        ${bangsalNama.length > 1 ? `<div class="km-fgrp"><span>Bangsal</span>${chip('bangsal', 'semua', 'Semua')}${bangsalNama.map((b) => chip('bangsal', b, b)).join('')}</div>` : ''}
        <div class="km-fgrp"><span>Kelas</span>${chip('kelas', 'semua', 'Semua')}${kelasList.map(([k]) => chip('kelas', k, k)).join('')}</div>
        <div class="km-fgrp"><span>Status</span>${chip('status', 'semua', 'Semua')}${chip('status', 'kosong', 'Ada bed kosong')}${chip('status', 'pulang', 'Rencana pulang')}</div>
      </div>

      ${(data.bangsal || []).filter((bg) => filter.bangsal === 'semua' || bg.nama === filter.bangsal).map((bg) => {
        if (!bg.kamar.length) return '';
        const ks = tampil.filter((k) => k.bangsal === bg.nama);
        const kel = perKelas(ks.length ? ks : []);
        return `<div class="km-bangsal"><h3>Bangsal ${esc(bg.nama.charAt(0) + bg.nama.slice(1).toLowerCase())}</h3></div>
          ${ks.length ? (() => {
            // kelas berisi kamar 1 bed (VVIP/VIP/Kelas 1) dijajarkan dalam satu baris supaya tidak banyak ruang kosong
            const blok = kel.map(([nama, x]) => {
              const rooms = ks.filter((k) => (k.kelas || 'Lainnya') === nama);
              const satu = rooms.every((r) => r.bed.length === 1);
              return { satu, html: `<section class="km-kls${satu ? ' km-kls-satu' : ''}" style="${satu ? '--n:' + rooms.length : ''}">
                <div class="km-kls-head"><b>${esc(nama)}</b><span>${x.kosong}/${x.total} kosong</span></div>
                <div class="km-grid${satu ? ' satu' : ''}">${rooms.map(kartuKamar).join('')}</div></section>` };
            });
            let out = '', antre = [];
            const tutup = () => { if (antre.length) out += `<div class="km-baris">${antre.join('')}</div>`; antre = []; };
            blok.forEach((b) => { if (b.satu) antre.push(b.html); else { tutup(); out += b.html; } });
            tutup();
            return out;
          })() : '<p class="pt-sub">Tidak ada kamar sesuai filter.</p>'}`;
      }).join('')}
      ${kosongBangsal.length ? `<p class="pt-sub">Belum ada data untuk bangsal: ${kosongBangsal.map(esc).join(', ')}.</p>` : ''}
      <p class="km-foot">${data.lengkap ? '🔓 Mode staf: nama & diagnosis pasien ditampilkan.' : '🔒 Nama & diagnosis pasien hanya tampil di perangkat staf/pimpinan yang sudah login.'}
        Data dari spreadsheet Update Kamar RANAP${data.diubah ? ' · diubah ' + esc(data.diubah) : ''} · dimuat ${esc(data.dibuat)} WIB.</p>`;

    root.querySelectorAll('.km-chip').forEach((b) => b.addEventListener('click', () => { filter[b.dataset.grp] = b.dataset.val; render(); }));
  }

  async function muat(paksa) {
    const st = $('kmStatus');
    st.textContent = 'Memuat…';
    try {
      const res = await fetch(API_URL + '?aksi=kamar&token=' + encodeURIComponent(token()) + (paksa ? '&segar=1' : '') + '&_=' + Date.now());
      const d = await res.json();
      if (d.error) throw new Error(d.error);
      data = d;
      st.textContent = 'Terakhir dimuat ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      render();
    } catch (e) {
      st.textContent = 'Gagal memuat data';
      if (!data) $('kmRoot').innerHTML = `<div class="pt-card"><p><b>Data kamar belum bisa dimuat.</b></p><p class="pt-sub">${esc(e.message)}. Coba muat ulang, atau buka spreadsheet langsung.</p></div>`;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    $('kmSheet').href = SHEET_URL;
    $('kmMuat').addEventListener('click', () => muat(true));
    muat();
    setInterval(() => { if (!document.hidden) muat(); }, SEGAR_MS);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) muat(); });
  });
})();
