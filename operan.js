// Operan jaga IGD antar shift. Data pasien diambil dari Register (Apps Script ?aksi=operan, perlu login),
// isian klinis diisi di sini dan hanya disimpan sebagai draf di perangkat ini (localStorage).
(function () {
  const API_URL = 'https://script.google.com/macros/s/AKfycbzdXDcOLMnBj5kuhINSpVRKpQ1RWwdOhXuPfEOxd11b7s9yRWVjU3f8T744OyaQgxtJUw/exec';
  const KEY = 'operan_draf_v1';
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const token = () => {
    for (const k of ['pantau_token_v1', 'input_token_v1']) {
      try { const t = JSON.parse(localStorage.getItem(k) || 'null'); if (t && t.token && (!t.sampai || t.sampai > Date.now())) return t.token; } catch (e) {}
    }
    return '';
  };

  const RENCANA = ['', 'Rawat inap — menunggu kamar', 'Rawat inap — kamar siap, menunggu transfer', 'Ruang operasi / menunggu jadwal OK',
    'Rujuk — menunggu balasan RS', 'Rujuk — menunggu ambulans', 'Observasi IGD', 'Menunggu hasil penunjang', 'Menunggu advis / visite DPJP',
    'Pulang — menunggu obat / administrasi', 'APS — proses', 'Lainnya'];

  // [kunci, label, jenis, kelas]
  const BAGIAN = [
    ['Identitas', [['nama', 'Nama'], ['umur', 'Umur'], ['jk', 'JK', 'pilih:|L|P'], ['rm', 'No. RM'], ['jaminan', 'Jaminan'],
      ['jamDatang', 'Jam datang'], ['ats', 'ATS', 'pilih:|ATS 1|ATS 2|ATS 3|ATS 4|ATS 5'], ['triase', 'Triase', 'pilih:|MERAH|KUNING|HIJAU|HITAM']]],
    ['Dokter', [['dpjp', 'DPJP', '', 'span2'], ['konsul', 'Raber / konsul (status +/−)', 'area', 'span2']]],
    ['S — Subjektif', [['keluhan', 'Keluhan utama & anamnesis singkat', 'area', 'full'], ['riwayat', 'Riwayat penyakit / obat rutin', 'area', 'span2'], ['alergi', 'Alergi'],
      ['perkembangan', 'Perkembangan selama di IGD', 'area', 'full']]],
    ['O — Objektif', [['kesadaran', 'Kesadaran / GCS'], ['td', 'TD (mmHg)'], ['hr', 'Nadi (x/mnt)'], ['rr', 'RR (x/mnt)'], ['suhu', 'Suhu (°C)'], ['spo2', 'SpO₂ (%)'],
      ['o2', 'Oksigen (NK/NRM … lpm)'], ['gds', 'GDS'], ['fisik', 'Pemeriksaan fisik penting', 'area', 'full'],
      ['lab', 'Laboratorium (jam, hasil penting)', 'area', 'span2'], ['rad', 'Radiologi / EKG / USG', 'area', 'span2']]],
    ['A — Assessment', [['diagnosis', 'Diagnosis kerja / banding', 'area', 'full']]],
    ['P — Terapi yang sudah diberikan', [['terapi', 'O₂, infus, injeksi, oral, tindakan (beri jam)', 'area', 'full'], ['tindakan', 'Tindakan (dari register)', 'area', 'full']]],
    ['Rencana & serah terima', [['rencana', 'Rencana / disposisi', 'pilih:' + RENCANA.join('|'), 'span2'], ['tujuan', 'Kamar / RS tujuan'],
      ['followup', 'Follow up untuk shift berikutnya (1 baris = 1 tugas)', 'area', 'full'], ['program', 'Program / advis DPJP', 'area', 'full'], ['catatan', 'Catatan', 'area', 'full']]]
  ];

  let d = muat();

  function kosong() {
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
    const shift = m >= 420 && m < 840 ? 'PAGI' : m >= 840 && m < 1260 ? 'SIANG' : 'MALAM';
    const tgl = new Date(now.getTime() - (shift === 'MALAM' && m < 420 ? 864e5 : 0));
    const iso = tgl.getFullYear() + '-' + String(tgl.getMonth() + 1).padStart(2, '0') + '-' + String(tgl.getDate()).padStart(2, '0');
    return { h: { tanggal: iso, shift, dokter: '', perawat: '', penerima: '', penerimaPerawat: '', catatanShift: '' }, r: {}, pasien: [] };
  }
  function muat() { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || kosong(); } catch (e) { return kosong(); } }
  function simpan() { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  const status = (t) => { $('opStatus').textContent = t || ''; };

  /* ---------- tampilan isian ---------- */
  function isiHeader() {
    document.querySelectorAll('[data-h]').forEach((el) => { el.value = d.h[el.dataset.h] || ''; });
    document.querySelectorAll('[data-r]').forEach((el) => { el.value = d.r[el.dataset.r] == null ? '' : d.r[el.dataset.r]; });
  }

  function medan(p, i, [k, label, jenis, kelas]) {
    const v = p[k] == null ? '' : p[k];
    let el;
    if ((jenis || '').startsWith('pilih:')) {
      const op = jenis.slice(6).split('|');
      if (v && !op.includes(v)) op.push(v);
      el = `<select data-p="${i}" data-k="${k}">${op.map((o) => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    } else if (jenis === 'area') el = `<textarea data-p="${i}" data-k="${k}">${esc(v)}</textarea>`;
    else el = `<input data-p="${i}" data-k="${k}" value="${esc(v)}">`;
    return `<label class="op-f ${kelas || ''}"><span>${esc(label)}</span>${el}</label>`;
  }

  function gambarPasien() {
    const root = $('opPasien');
    if (!d.pasien.length) {
      root.innerHTML = '<div class="op-kartu op-edit"><div class="op-kosong">Belum ada pasien. Tekan <b>Ambil pasien dari Register</b> atau <b>Tambah pasien</b>.</div></div>';
      return;
    }
    root.innerHTML = d.pasien.map((p, i) => `
      <div class="op-kartu op-edit op-pasien ${p.ats ? 'ats' + String(p.ats).replace(/\D/g, '') : ''}">
        <div class="op-ph"><div><b>${i + 1}. ${esc(p.nama || 'Pasien baru')}</b> ${p.masih === true ? '<span class="op-tag masih">Masih di IGD</span>' : p.masih === false ? '<span class="op-tag keluar">Keluar ' + esc(p.jamKeluar) + '</span>' : ''}${p.dariSebelumnya ? ' <span class="op-tag lama">dari shift sebelumnya</span>' : ''}<small>${esc([p.umur && p.umur + ' th', p.jaminan, p.rm && 'RM ' + p.rm, p.jamDatang && 'datang ' + p.jamDatang].filter(Boolean).join(' · '))}${p.baris ? ' · register baris ' + p.baris : ''}</small></div>
          <span style="display:flex;gap:6px"><button type="button" class="op-btn kecil" data-naik="${i}" title="Naikkan">↑</button><button type="button" class="op-btn kecil hapus" data-hapus="${i}">Hapus</button></span></div>
        ${BAGIAN.map(([judul, f]) => `<div class="op-sub">${esc(judul)}</div><div class="op-grid ${judul.startsWith('S') || judul.startsWith('P') || judul.startsWith('A') ? 'lebar' : ''}">${f.map((x) => medan(p, i, x)).join('')}</div>`).join('')}
      </div>`).join('');
  }

  /* ---------- hasil teks ---------- */
  function teks(wa) { return teksDari(d, wa); }
  function teksDari(d, wa) {
    const B = (s) => (wa ? '*' + s + '*' : s);
    const h = d.h || {}, r = d.r || {};
    d.pasien = d.pasien || [];
    const tgl = h.tanggal ? h.tanggal.split('-').reverse().map((x, i) => (i === 2 ? x.slice(2) : x)).join('/') : '';
    const out = [];
    out.push(B('LAPORAN JAGA IGD SHIFT ' + (h.shift || '') + ' (' + tgl + ')' + (h.dokter ? ' — ' + h.dokter : '')));
    if (h.perawat) out.push('Perawat jaga: ' + h.perawat);
    const n = (k) => (r[k] === '' || r[k] == null ? '-' : r[k]);
    out.push('');
    out.push('Kunjungan shift : ' + n('total'));
    out.push('Rawat inap : ' + n('ranap') + ' | Rujuk : ' + n('rujuk') + ' | Pulang : ' + n('pulang') + ' | APS : ' + n('aps') + ' | Meninggal/DOA : ' + n('meninggal'));
    out.push(B('Masih di IGD : ' + (r.masih === '' || r.masih == null ? d.pasien.filter((p) => p.masih !== false).length : r.masih)));
    if (h.catatanShift) { out.push(''); out.push(B('CATATAN SHIFT')); out.push(h.catatanShift); }

    if (d.pasien.length) { out.push(''); out.push(B('PASIEN IGD SHIFT ' + (h.shift || '') + ':')); }
    d.pasien.forEach((p, i) => {
      const garis = (label, v) => { if (String(v || '').trim()) out.push(label + String(v).trim()); };
      const daftar = (label, v) => {
        const x = String(v || '').split(/\n+/).map((s) => s.trim()).filter(Boolean);
        if (!x.length) return;
        out.push(B(label));
        x.forEach((s) => out.push('- ' + s.replace(/^[-•]\s*/, '')));
      };
      out.push('');
      out.push(B((i + 1) + '. ' + [p.nama, p.umur && (/\D/.test(p.umur) ? p.umur : p.umur + ' TH'), p.jaminan, p.rm].filter(Boolean).join(' / ')));
      out.push([p.jamDatang && 'Datang ' + p.jamDatang, p.ats, p.triase].filter(Boolean).join(' · '));
      if (p.masih === true) out.push(B('Status : MASIH DI IGD') + (p.dariSebelumnya ? ' (dari shift sebelumnya)' : ''));
      else if (p.masih === false) out.push('Status : keluar IGD ' + p.jamKeluar);
      garis('DPJP : ', p.dpjp);
      garis('Raber/Konsul : ', p.konsul && p.konsul.replace(/\n+/g, '; '));
      const blok = (judul, baris) => { const x = baris.filter((y) => String(y || '').trim()); if (x.length) { out.push(B(judul)); x.forEach((y) => out.push(y)); } };
      blok('S:', [p.keluhan, p.riwayat && 'Riwayat : ' + p.riwayat, p.alergi && 'Alergi : ' + p.alergi, p.perkembangan && 'Perkembangan : ' + p.perkembangan]);
      const ttv = [p.kesadaran && p.kesadaran, p.td && 'TD ' + p.td + ' mmHg', p.hr && 'HR ' + p.hr + ' x/mnt', p.rr && 'RR ' + p.rr + ' x/mnt',
        p.suhu && 'T ' + p.suhu + ' °C', p.spo2 && 'SpO2 ' + p.spo2 + ' %' + (p.o2 ? ' on ' + p.o2 : ' room air'), p.gds && 'GDS ' + p.gds].filter(Boolean);
      blok('O:', [ttv.join(' | '), p.fisik, p.lab && 'Lab : ' + p.lab, p.rad && 'Radiologi/EKG : ' + p.rad]);
      blok('A:', [p.diagnosis]);
      blok('P:', [p.terapi, p.tindakan && 'Tindakan : ' + p.tindakan]);
      garis('Rencana : ', [p.rencana, p.tujuan].filter(Boolean).join(' — '));
      daftar('FOLLOW UP:', p.followup);
      daftar('PROGRAM DPJP:', p.program);
      garis('Catatan : ', p.catatan);
    });
    out.push('');
    out.push('Diserahkan : ' + [h.dokter, h.perawat].filter(Boolean).join(' / ') + '   Diterima : ' + [h.penerima, h.penerimaPerawat].filter(Boolean).join(' / '));
    return out.join('\n');
  }
  function gambarHasil() { $('opHasil').textContent = teks(false); }

  /* ---------- server ---------- */
  async function api(q) {
    const t = token();
    if (!t) { $('opLogin').hidden = false; throw new Error('Masukkan password IGD terlebih dahulu.'); }
    const r = await fetch(API_URL + '?' + q + '&token=' + encodeURIComponent(t));
    const x = JSON.parse(await r.text());
    if (x.error) throw new Error(x.error === 'aksi tidak dikenal' ? 'Apps Script belum diperbarui (OperanIGD.gs & PantuIGD.gs terbaru, lalu Terapkan versi baru).' : x.error);
    return x;
  }
  async function simpanServer(diam) {
    const t = token();
    if (!t) { $('opLogin').hidden = false; status('Masukkan password IGD untuk menyimpan operan.'); return false; }
    if (!d.h.tanggal || !d.h.shift) { status('Isi tanggal & shift dulu.'); return false; }
    if (!diam) status('Menyimpan operan shift ' + d.h.shift.toLowerCase() + ' & memperbarui Word 24 jam… (±20 detik)');
    try {
      const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ aksi: 'operanSimpan', token: t, tanggal: d.h.tanggal, shift: d.h.shift, data: d }) });
      const x = JSON.parse(await r.text());
      if (x.error) throw new Error(x.error === 'aksi tidak dikenal' ? 'Apps Script belum diperbarui.' : x.error);
      d.disimpan = x.disimpan; simpan();
      status('✅ Operan shift ' + d.h.shift.toLowerCase() + ' ' + d.h.tanggal.split('-').reverse().join('/') + ' tersimpan (' + x.disimpan + ')' + (x.word ? ' · Word 24 jam diperbarui di Drive (Operan Jaga IGD).' : '.'));
      return true;
    } catch (e) { status('Gagal menyimpan: ' + e.message); return false; }
  }
  // operan yang sudah disimpan untuk tanggal & shift ini (dari perangkat mana pun)
  async function muatTersimpan() {
    try {
      const x = await api('aksi=operanMuat&tanggal=' + d.h.tanggal + '&shift=' + d.h.shift);
      const rec = x.shift && x.shift[d.h.shift];
      if (rec && rec.data) {
        const h0 = Object.assign({}, d.h);
        d = rec.data; d.h = Object.assign({}, d.h || {}, { tanggal: h0.tanggal, shift: h0.shift }); d.r = d.r || {}; d.pasien = d.pasien || [];
        d.sumber = h0.tanggal + '|' + h0.shift.toLowerCase(); d.disimpan = rec.disimpan;
        return rec.disimpan;
      }
    } catch (e) {}
    return '';
  }
  async function rekap24() {
    if (!d.h.tanggal) return;
    status('Memuat operan 24 jam…');
    try {
      if (d.pasien.length) await simpanServer(true);
      const x = await api('aksi=operanMuat&tanggal=' + d.h.tanggal);
      const bagian = ['PAGI', 'SIANG', 'MALAM'].map((s) => {
        const rec = x.shift[s];
        return rec ? teksDari(rec.data, false) + '\n(disimpan ' + rec.disimpan + ')' : 'LAPORAN JAGA IGD SHIFT ' + s + '\n(belum disimpan)';
      });
      $('opHasil').textContent = 'REKAP OPERAN 24 JAM · ' + d.h.tanggal.split('-').reverse().join('/') + ' 07.00 – esok 07.00\n' + '='.repeat(60) + '\n\n' + bagian.join('\n\n' + '-'.repeat(60) + '\n\n');
      mode24 = true; $('op24').textContent = '↩ Kembali ke shift ini';
      status('Menampilkan rekap 24 jam. Ketik apa saja di isian untuk kembali ke shift ini.' + (x.word ? ' Word terakhir: ' + x.word.diubah + '.' : ''));
    } catch (e) { status('Gagal: ' + e.message); }
  }
  async function word24() {
    if (!d.h.tanggal) return;
    status('Menyimpan & membuat Word operan 24 jam… (±30 detik)');
    try {
      if (d.pasien.length && !(await simpanServer(true))) return;
      const x = await api('aksi=operanWord&tanggal=' + d.h.tanggal);
      status('Word ' + x.nama + ' siap, mengunduh…');
      location.href = x.unduh;
    } catch (e) { status('Gagal: ' + e.message); }
  }
  let mode24 = false;

  // Petugas jaga & penerima diisi otomatis dari jadwal dokter/perawat (kolom yang masih kosong saja)
  const SHIFT_JADWAL = { PAGI: 'Pagi', SIANG: 'Siang', MALAM: 'Malam' };
  const jadwalCache = {};
  async function jadwal(tgl) {
    if (!jadwalCache[tgl]) jadwalCache[tgl] = fetch(API_URL + '?aksi=jadwal&tanggal=' + tgl).then((r) => r.json()).catch(() => null);
    return jadwalCache[tgl];
  }
  const namaShift = (j, jenis, shift) => ((j && j[jenis] && j[jenis].orang) || [])
    .filter((o) => o.tugas.some((t) => t.shift === shift && (!t.tempat || t.tempat === 'IGD'))).map((o) => o.nama.replace(/\s+/g, ' ').trim());
  async function isiPetugas() {
    const tgl = d.h.tanggal, sh = d.h.shift;
    if (!tgl || !SHIFT_JADWAL[sh]) return;
    const urut = ['PAGI', 'SIANG', 'MALAM'], i = urut.indexOf(sh);
    const besok = (() => { const x = new Date(tgl + 'T12:00:00'); x.setDate(x.getDate() + 1); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); })();
    const [jIni, jLanjut] = await Promise.all([jadwal(tgl), jadwal(i === 2 ? besok : tgl)]);
    const lanjut = SHIFT_JADWAL[urut[(i + 1) % 3]];
    const isi = {
      dokter: namaShift(jIni, 'dokter', SHIFT_JADWAL[sh]).join(', '),
      perawat: namaShift(jIni, 'perawat', SHIFT_JADWAL[sh]).join(', '),
      penerima: namaShift(jLanjut, 'dokter', lanjut).join(', '),
      penerimaPerawat: namaShift(jLanjut, 'perawat', lanjut).join(', ')
    };
    let ada = false;
    Object.keys(isi).forEach((k) => { if (!d.h[k] && isi[k]) { d.h[k] = isi[k]; ada = true; } });
    if (ada) { simpan(); isiHeader(); gambarHasil(); }
  }

  /* ---------- aksi ---------- */
  async function ambil() {
    const t = token();
    if (!t) { $('opLogin').hidden = false; $('opPass').focus(); status('Masukkan password IGD untuk mengambil data dari Register.'); return; }
    status('Mengambil data dari Register…');
    try {
      const kode = String(d.h.shift || '').toLowerCase();
      const sumber = (d.h.tanggal || '') + '|' + kode;
      if (d.sumber && d.sumber !== sumber) d.pasien = d.pasien.filter((p) => !p.baris);   // ganti shift: pasien register shift lain dibuang
      const tersimpan = (!d.pasien.length || d.sumber !== sumber) ? await muatTersimpan() : '';
      const res = await fetch(API_URL + '?aksi=operan&token=' + encodeURIComponent(t) + (d.h.tanggal && kode ? '&tanggal=' + d.h.tanggal + '&shift=' + kode : ''));
      const x = await res.json();
      if (x.error) { status(x.error); return; }
      d.h.shift = x.shiftNama; d.h.tanggal = x.tanggal; d.sumber = x.tanggal + '|' + x.shift;
      d.r = Object.assign({}, d.r || {}, x.rekap);
      let baru = 0;
      x.pasien.forEach((q) => {
        let p = d.pasien.find((y) => y.baris === q.baris);
        if (!p) { p = { baris: q.baris }; d.pasien.push(p); baru++; }
        // data register mengisi kolom yang masih kosong; isian manual tidak ditimpa
        const isi = { nama: q.nama, umur: q.umur, jk: q.jk, rm: q.rm, jaminan: q.jaminan, jamDatang: q.jamDatang, ats: q.ats, triase: q.triase,
          dpjp: q.dpjp, diagnosis: q.diagnosis, tindakan: q.tindakan, tujuan: q.ruang || q.rsRujukan, catatan: q.catatan,
          keluhan: [q.kll === 'KLL' ? 'KLL' : '', q.caraDatang === 'RUJUKAN' && q.rujukanDari ? 'Rujukan dari ' + q.rujukanDari : ''].filter(Boolean).join('. ') };
        Object.keys(isi).forEach((k) => { if (!p[k] && isi[k]) p[k] = isi[k]; });
        p.masih = q.masihDiIgd; p.jamKeluar = q.jamKeluar; p.dariSebelumnya = q.dariShiftSebelumnya;   // status selalu diperbarui
        if (!p.rencana && q.rencana) p.rencana = !q.masihDiIgd ? q.rencana
          : /RAWAT|RANAP/.test(q.rencana) ? 'Rawat inap — menunggu kamar' : /RUJUK/.test(q.rencana) ? 'Rujuk — menunggu balasan RS' : /OPERASI/.test(q.rencana) ? 'Ruang operasi / menunggu jadwal OK' : q.rencana;
        if (!d.h.dokter && q.dokter) d.h.dokter = q.dokter;
      });
      simpan(); isiHeader(); gambarPasien(); gambarHasil(); isiPetugas();
      status('Shift ' + x.shiftNama.toLowerCase() + ' ' + x.mulai + '–' + x.akhir + ' · ' + x.rekap.total + ' pasien datang, ' + x.rekap.masih + ' masih di IGD' + (baru ? ' · ' + baru + ' baru ditambahkan' : '') + (tersimpan ? ' · memuat operan tersimpan (' + tersimpan + ')' : '') + ' · ' + x.dibuat);
    } catch (e) { status('Gagal mengambil data. Periksa koneksi lalu coba lagi.'); }
  }

  async function salin(wa) {
    const t = teks(wa);
    try { await navigator.clipboard.writeText(t); status(wa ? 'Tersalin untuk WhatsApp.' : 'Tersalin. Tempel di catatan EMR.'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); status('Tersalin.'); } catch (e2) { status('Salin manual dari kotak hasil.'); }
      ta.remove();
    }
  }

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.h) d.h[el.dataset.h] = el.value;
    else if (el.dataset.r) d.r[el.dataset.r] = el.value === '' ? '' : +el.value;
    else if (el.dataset.p != null) {
      const p = d.pasien[+el.dataset.p]; p[el.dataset.k] = el.value;
      if (el.dataset.k === 'ats') el.closest('.op-pasien').className = 'op-kartu op-edit op-pasien ' + (el.value ? 'ats' + el.value.replace(/\D/g, '') : '');
    } else return;
    simpan(); keluar24(); gambarHasil();
  });
  function keluar24() { if (mode24) { mode24 = false; $('op24').textContent = '👁 Rekap 24 jam'; } }
  document.addEventListener('change', (e) => { if (e.target.dataset.p != null && e.target.tagName === 'SELECT') { simpan(); gambarHasil(); } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.hapus != null) {
      const p = d.pasien[+b.dataset.hapus];
      if (!confirmHapus(p)) return;
      d.pasien.splice(+b.dataset.hapus, 1); simpan(); gambarPasien(); gambarHasil();
    } else if (b.dataset.naik != null) {
      const i = +b.dataset.naik; if (i < 1) return;
      [d.pasien[i - 1], d.pasien[i]] = [d.pasien[i], d.pasien[i - 1]]; simpan(); gambarPasien(); gambarHasil();
    }
  });
  // tanpa dialog bawaan browser: tombol Hapus harus ditekan dua kali dalam 3 detik
  let tungguHapus = null;
  function confirmHapus(p) {
    if (tungguHapus === p) { tungguHapus = null; return true; }
    tungguHapus = p; status('Tekan Hapus sekali lagi untuk menghapus ' + (p.nama || 'pasien ini') + '.');
    setTimeout(() => { if (tungguHapus === p) { tungguHapus = null; status(''); } }, 3000);
    return false;
  }
  let tungguBaru = false;
  $('opBaru').addEventListener('click', () => {
    if (!tungguBaru) { tungguBaru = true; status('Tekan Operan baru sekali lagi untuk mengosongkan semua isian.'); setTimeout(() => { tungguBaru = false; }, 3000); return; }
    tungguBaru = false; d = kosong(); simpan(); isiHeader(); gambarPasien(); gambarHasil(); status('Isian dikosongkan.');
  });
  $('opTambah').addEventListener('click', () => { d.pasien.push({}); simpan(); gambarPasien(); gambarHasil(); window.scrollTo({ top: $('opPasien').lastElementChild.offsetTop - 20, behavior: 'smooth' }); });
  $('opAmbil').addEventListener('click', ambil);
  $('opSalinEmr').addEventListener('click', () => salin(false));
  $('opSalinWa').addEventListener('click', () => salin(true));
  $('opCetak').addEventListener('click', () => window.print());
  $('opSimpan').addEventListener('click', () => simpanServer(false));
  $('op24').addEventListener('click', () => { if (mode24) { keluar24(); gambarHasil(); status(''); } else rekap24(); });
  $('opWord').addEventListener('click', word24);

  // login password IGD (staf/pimpinan) → token server, dipakai bersama halaman Input Register
  $('opLogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pw = $('opPass').value; if (!pw) return;
    status('Memeriksa password…');
    try {
      const r = await (await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ aksi: 'login', password: pw }) })).json();
      if (!r.token) { status(r.error === 'password salah' ? 'Password salah.' : (r.error || 'Login gagal.')); return; }
      const sampai = r.berlakuJam ? Date.now() + r.berlakuJam * 3600e3 : 9e15;
      localStorage.setItem('input_token_v1', JSON.stringify({ token: r.token, peran: r.peran, sampai }));
      if (r.peran === 'pimpinan') localStorage.setItem('pantau_token_v1', JSON.stringify({ token: r.token, sampai }));
      $('opPass').value = ''; $('opLogin').hidden = true;
      ambil();
    } catch (err) { status('Gagal terhubung ke server. Coba lagi.'); }
  });

  isiHeader(); gambarPasien(); gambarHasil(); isiPetugas();
  document.querySelectorAll('[data-h="tanggal"],[data-h="shift"]').forEach((el) => el.addEventListener('change', () => { ['dokter', 'perawat', 'penerima', 'penerimaPerawat'].forEach((k) => { d.h[k] = ''; }); isiPetugas(); }));
  if (!token()) { $('opLogin').hidden = false; status('Isian manual tetap bisa; untuk mengambil data dari Register masukkan password IGD.'); }
})();
