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

  // [kunci, label, jenis, kelas, placeholder] · tiap bagian: [judul, kolom grid, medan]
  const BAGIAN = [
    ['Identitas', 6, [['nama', 'Nama', '', 'c2'], ['umur', 'Umur'], ['jk', 'JK', 'pilih:|L|P'], ['rm', 'No. RM', '', 'c2'],
      ['jaminan', 'Jaminan'], ['jamDatang', 'Jam datang'], ['ats', 'ATS', 'pilih:|ATS 1|ATS 2|ATS 3|ATS 4|ATS 5'], ['triase', 'Triase', 'pilih:|MERAH|KUNING|HIJAU|HITAM']]],
    ['Dokter', 2, [['dpjp', 'DPJP', '', '', 'dr. …, Sp…'], ['konsul', 'Raber / konsul', 'area', '', '1 baris per dokter, mis.\ndr. Steven, SpPD (+)\ndr. Halida, SpN (−)']]],
    ['S — Subjektif', 2, [['keluhan', 'Keluhan utama & anamnesis', 'area', 'full'], ['riwayat', 'Riwayat penyakit / obat rutin', 'area'], ['alergi', 'Alergi', 'area'],
      ['perkembangan', 'Perkembangan selama di IGD', 'area', 'full']]],
    ['O — Objektif', 6, [['ku', 'Keadaan umum', 'pilih:|Baik|Tampak sakit ringan|Tampak sakit sedang|Tampak sakit berat', 'c2'], ['kesadaran', 'Kesadaran / GCS', '', 'c2', 'CM / E4V5M6'],
      ['o2', 'Oksigen', '', 'c2', 'NK 3 lpm / NRM 10 lpm'], ['td', 'TD', '', '', 'mmHg'], ['hr', 'Nadi', '', '', 'x/mnt'], ['rr', 'RR', '', '', 'x/mnt'], ['suhu', 'Suhu', '', '', '°C'],
      ['spo2', 'SpO₂', '', '', '%'], ['gds', 'GDS', '', '', 'mg/dL'], ['fisik', 'Pemeriksaan fisik', 'area', 'full'],
      ['lab', 'Laboratorium', 'area', 'c3', 'jam: hasil · abnormal ditulis *tebal*'], ['rad', 'Radiologi / EKG / USG', 'area', 'c3', 'jam: kesan']]],
    ['A — Assessment', 1, [['diagnosis', 'Diagnosis / daftar masalah', 'area', 'full', '1 baris = 1 masalah (otomatis bernomor)']]],
    ['P — Terapi yang sudah diberikan', 2, [['tindakan', 'Tindakan', 'area', '', 'TTV, pasang infus, nebul, hecting, …'], ['pInfus', 'IVFD', 'area', '', 'RL 20 tpm, NaCl 0,9% …'],
      ['pInjeksi', 'Injeksi', 'area', '', 'obat, dosis, jam'], ['pOral', 'Oral', 'area', '', 'obat, dosis']]],
    ['Rencana & serah terima', 2, [['rencana', 'Rencana / disposisi', 'pilih:' + RENCANA.join('|')], ['tujuan', 'Kamar / RS tujuan'],
      ['target', 'Target / evaluasi', 'area', '', 'pasien kritis, mis. MAP > 65, SpO₂ > 94%'], ['followup', 'Follow up shift berikutnya', 'area', '', '1 baris = 1 tugas'],
      ['program', 'Program / advis DPJP', 'area'], ['catatan', 'Catatan', 'area']]]
  ];

  // Data lama: "Terapi" satu kotak & O₂ di bagian P → dipindah otomatis ke IVFD / Injeksi / Oral / Tindakan dan Oksigen (O)
  function rapikanP(p) {
    if (!p) return p;
    if (p.pO2 && !p.o2) p.o2 = p.pO2;
    delete p.pO2;
    if (p.terapi) {
      const tambah = (k, v) => { p[k] = [p[k], v].filter((x) => String(x || '').trim()).join('\n'); };
      String(p.terapi).split(/\n+/).map((x) => x.trim().replace(/^[-•]\s*/, '')).filter(Boolean).forEach((x) => {
        if (/^(infus|ivfd|rl\b|nacl|ns\b|d5|d10|asering|kaen|futrolit)/i.test(x)) tambah('pInfus', x.replace(/^(infus|ivfd)\s*[:\-]?\s*/i, ''));
        else if (/^(inj|injeksi|iv\b|im\b|sc\b|drip)/i.test(x)) tambah('pInjeksi', x.replace(/^(inj\.?|injeksi)\s*[:\-]?\s*/i, ''));
        else if (/^(po\b|p\.o|oral)/i.test(x)) tambah('pOral', x.replace(/^(po|p\.o\.?|oral)\s*[:\-]?\s*/i, ''));
        else tambah('tindakan', x);
      });
      delete p.terapi;
    }
    return p;
  }

  let d = muat();

  function kosong() {
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
    const shift = m >= 420 && m < 840 ? 'PAGI' : m >= 840 && m < 1260 ? 'SIANG' : 'MALAM';
    const tgl = new Date(now.getTime() - (shift === 'MALAM' && m < 420 ? 864e5 : 0));
    const iso = tgl.getFullYear() + '-' + String(tgl.getMonth() + 1).padStart(2, '0') + '-' + String(tgl.getDate()).padStart(2, '0');
    return { h: { tanggal: iso, shift, dokter: '', perawat: '', penerima: '', penerimaPerawat: '', catatanShift: '' }, r: {}, pasien: [] };
  }
  function muat() { try { const x = JSON.parse(localStorage.getItem(KEY) || 'null') || kosong(); (x.pasien || []).forEach(rapikanP); return x; } catch (e) { return kosong(); } }
  function simpan() { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  const status = (t) => { $('opStatus').textContent = t || ''; };

  /* ---------- tampilan isian ---------- */
  function isiHeader() {
    document.querySelectorAll('[data-h]').forEach((el) => { el.value = d.h[el.dataset.h] || ''; });
    document.querySelectorAll('[data-r]').forEach((el) => { el.value = d.r[el.dataset.r] == null ? '' : d.r[el.dataset.r]; });
  }

  function medan(p, i, [k, label, jenis, kelas, ph]) {
    const v = p[k] == null ? '' : p[k];
    let el;
    if ((jenis || '').startsWith('pilih:')) {
      const op = jenis.slice(6).split('|');
      if (v && !op.includes(v)) op.push(v);
      el = `<select data-p="${i}" data-k="${k}">${op.map((o) => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    } else if (jenis === 'area') el = `<textarea data-p="${i}" data-k="${k}"${ph ? ` placeholder="${esc(ph)}"` : ''}>${esc(v)}</textarea>`;
    else el = `<input data-p="${i}" data-k="${k}" value="${esc(v)}"${ph ? ` placeholder="${esc(ph)}"` : ''}>`;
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
        ${BAGIAN.map(([judul, kol, f]) => `<div class="op-sub">${esc(judul)}</div><div class="op-grid g${kol}">${f.map((x) => medan(p, i, x)).join('')}</div>`).join('')}
      </div>`).join('');
    root.querySelectorAll('textarea').forEach(tinggi);
  }
  function tinggi(t) { t.style.height = 'auto'; t.style.height = Math.max(58, t.scrollHeight + 2) + 'px'; }   // kotak isian menyesuaikan panjang teks

  /* ---------- hasil teks ---------- */
  function teks(wa) { return teksDari(d, wa); }
  // ---- aturan tampilan (sama dengan Word): isian kosong / "-" disembunyikan ----
  const ada = (v) => { const t = String(v == null ? '' : v).trim(); return t && !/^[-–—.]+$/.test(t); };
  const barisDari = (v) => String(v || '').split(/\n+|;\s*/).map((x) => x.trim().replace(/^[-•]\s*/, '')).filter(ada);
  // pasien ditulis lengkap bila masih di IGD / belum ada status / masih ada follow up; yang sudah keluar cukup satu baris
  const lengkap = (p) => p.masih !== false || ada(p.followup) || ada(p.program) || ada(p.target);
  const ttvDari = (p) => [ada(p.td) && 'TD ' + p.td + ' mmHg', ada(p.hr) && 'HR ' + p.hr + ' x/mnt', ada(p.rr) && 'RR ' + p.rr + ' x/mnt',
    ada(p.suhu) && 'T ' + p.suhu + ' °C', ada(p.spo2) && 'SpO2 ' + p.spo2 + ' %' + (ada(p.o2) ? ' on ' + p.o2 : ''), ada(p.gds) && 'GDS ' + p.gds].filter(Boolean).join(' | ');
  const identitas = (p) => [p.nama, ada(p.umur) && (/\D/.test(p.umur) ? p.umur : p.umur + ' TH'), ada(p.jaminan) && p.jaminan, ada(p.rm) && p.rm].filter(Boolean).join(' / ');

  function teksDari(d, wa) {
    const B = (s) => (wa ? '*' + s + '*' : s);
    const h = d.h || {}, r = d.r || {};
    d.pasien = d.pasien || [];
    const tgl = h.tanggal ? h.tanggal.split('-').reverse().map((x, i) => (i === 2 ? x.slice(2) : x)).join('/') : '';
    const out = [];
    out.push(B('LAPORAN JAGA IGD SHIFT ' + (h.shift || '') + ' (' + tgl + ')' + (ada(h.dokter) ? ' — ' + h.dokter : '')));
    if (ada(h.perawat)) out.push('Perawat jaga : ' + h.perawat);
    const n = (k) => (r[k] === '' || r[k] == null ? '-' : r[k]);
    const masihN = r.masih === '' || r.masih == null ? d.pasien.filter((p) => p.masih !== false).length : r.masih;
    out.push('');
    out.push('Kunjungan shift : ' + n('total'));
    out.push('Rawat inap : ' + n('ranap') + ' | Rujuk : ' + n('rujuk') + ' | Pulang : ' + n('pulang') + ' | APS : ' + n('aps') + ' | Meninggal/DOA : ' + n('meninggal'));
    out.push(B('Masih di IGD : ' + masihN));
    if (ada(h.catatanShift)) { out.push(''); out.push(B('CATATAN SHIFT')); out.push(h.catatanShift); }

    // dikelompokkan: masih di IGD / perlu tindak lanjut · rawat inap · keluar IGD (BLPL, rujuk, APS, DOA)
    const kel = (p) => {
      const rc = String(p.rencana || '').toUpperCase();
      const ranap = /RAWAT INAP|RANAP|RUANG OPERASI|OPERASI|\bOK\b|ICU|HCU|ICCU|NICU|PICU|KAMAR/.test(rc) && !/RUJUK/.test(rc);
      if (p.masih === true) return 1;
      if (p.masih === false) return ranap ? 3 : 2;
      if (ranap && !/MENUNGGU/.test(rc)) return 3;
      if (/BLPL|PULANG|RUJUK|APS|DOA|MENINGGAL/.test(rc) && !/MENUNGGU|PROSES/.test(rc)) return 2;
      return 1;
    };
    const GRUP = [[1, 'PASIEN MASIH DI IGD / PERLU TINDAK LANJUT'], [3, 'PASIEN RAWAT INAP'], [2, 'PASIEN KELUAR IGD (BLPL, RUJUK, APS, DOA)']];
    const penuh = [], awalGrup = {};
    GRUP.forEach(([k, j]) => { const g = d.pasien.filter((p) => kel(p) === k); if (g.length) { awalGrup[penuh.length] = j + ' (' + g.length + '):'; penuh.push(...g); } });
    penuh.forEach((p, i) => {
      if (awalGrup[i]) { out.push(''); out.push(B(awalGrup[i])); }
      const garis = (label, v) => { if (ada(v)) out.push(label + String(v).trim()); };
      const daftar = (label, v, nomor) => { const x = barisDari(v); if (!x.length) return; out.push(B(label)); x.forEach((y, j) => out.push((nomor ? (j + 1) + '. ' : '- ') + y)); };
      out.push('');
      out.push(B((i + 1) + '. ' + identitas(p)));
      const dtg = [ada(p.jamDatang) && 'Datang ' + p.jamDatang, ada(p.ats) && p.ats, ada(p.triase) && p.triase].filter(Boolean).join(' · ');
      if (dtg) out.push(dtg);
      if (p.masih === true) out.push(B('Status : MASIH DI IGD') + (p.dariSebelumnya ? ' (dari shift sebelumnya)' : ''));
      else if (p.masih === false) out.push('Status : keluar IGD ' + p.jamKeluar);
      garis('DPJP : ', p.dpjp);
      const ks = barisDari(p.konsul); if (ks.length) { out.push('Raber/Konsul :'); ks.forEach((k) => out.push('  ' + k)); }
      const blok = (judul, baris) => { const x = baris.filter(ada); if (x.length) { out.push(B(judul)); x.forEach((y) => out.push(y)); } };
      blok('S:', [p.keluhan, ada(p.riwayat) && 'Riwayat : ' + p.riwayat, ada(p.alergi) && 'Alergi : ' + p.alergi, ada(p.perkembangan) && 'Perkembangan : ' + p.perkembangan]);
      blok('O:', [ada(p.ku) && 'Keadaan umum : ' + p.ku, ada(p.kesadaran) && 'Kesadaran : ' + p.kesadaran, ttvDari(p) && 'TTV : ' + ttvDari(p), ada(p.fisik) && 'Pemeriksaan fisik : ' + p.fisik,
        (ada(p.lab) || ada(p.rad)) && 'Penunjang : ' + [ada(p.lab) && 'Lab ' + p.lab, ada(p.rad) && 'Radiologi/EKG ' + p.rad].filter(Boolean).join(' | ')]);
      if (barisDari(p.diagnosis).length > 1) daftar('A:', p.diagnosis, true); else blok('A:', [barisDari(p.diagnosis)[0]]);
      rapikanP(p);
      blok('P:', [ada(p.tindakan) && 'Tindakan : ' + p.tindakan, ada(p.pInfus) && 'IVFD : ' + p.pInfus, ada(p.pInjeksi) && 'Injeksi : ' + p.pInjeksi, ada(p.pOral) && 'Oral : ' + p.pOral]);
      garis('Rencana : ', [p.rencana, p.tujuan].filter(ada).join(' — '));
      daftar('TARGET / EVALUASI:', p.target);
      daftar('FOLLOW UP:', p.followup);
      daftar('PROGRAM DPJP:', p.program);
      garis('Catatan : ', p.catatan);
    });
    if (!d.pasien.length) { out.push(''); out.push(B('Tidak ada pasien IGD pada shift ini.')); }
    out.push('');
    out.push('Diserahkan : ' + [h.dokter, h.perawat].filter(ada).join(' / ') + '   Diterima : ' + [h.penerima, h.penerimaPerawat].filter(ada).join(' / '));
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
    if (!diam) status('Menyimpan operan shift ' + d.h.shift.toLowerCase() + ', membuat Word & mengirim ke Telegram… (±30–40 detik)');
    try {
      const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ aksi: 'operanSimpan', token: t, tanggal: d.h.tanggal, shift: d.h.shift, data: d }) });
      const x = JSON.parse(await r.text());
      if (x.error) throw new Error(x.error === 'aksi tidak dikenal' ? 'Apps Script belum diperbarui.' : x.error);
      d.disimpan = x.disimpan; simpan();
      status('✅ Operan shift ' + d.h.shift.toLowerCase() + ' ' + d.h.tanggal.split('-').reverse().join('/') + ' tersimpan (' + x.disimpan + ')' + (x.terkirim ? ' · 📨 Word shift terkirim ke ' + x.terkirim + ' penerima Telegram' : '') + (x.word ? ' · Word 24 jam diperbarui di Drive.' : '.'));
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
        d = rec.data; d.h = Object.assign({}, d.h || {}, { tanggal: h0.tanggal, shift: h0.shift }); d.r = d.r || {}; d.pasien = (d.pasien || []).map(rapikanP);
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
    .filter((o) => !/\s+HD$/i.test(String(o.nama).trim()) && o.tugas.some((t) => t.shift === shift && (t.tempat === 'IGD' || (jenis !== 'dokter' && !t.tempat)))).map((o) => o.nama.replace(/\s+/g, ' ').trim());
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
    if (el.tagName === 'TEXTAREA' && el.dataset.p != null) tinggi(el);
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
  let tungguKirim = false;
  $('opKirim').addEventListener('click', async () => {
    if (!tungguKirim) { tungguKirim = true; status('Tekan "Kirim ulang ke Telegram" sekali lagi untuk mengirim ulang Word shift ini (tanpa menyimpan).'); setTimeout(() => { tungguKirim = false; }, 4000); return; }
    tungguKirim = false;
    status('Mengirim ulang Word operan shift ini ke Telegram… (±20 detik)');
    try {
      const x = await api('aksi=operanKirim&tanggal=' + d.h.tanggal + '&shift=' + d.h.shift);
      status(x.ok ? '📨 Word operan terkirim ke ' + x.terkirim + ' penerima Telegram.' : 'Belum ada operan tersimpan untuk dikirim.');
    } catch (e) { status('Gagal: ' + e.message); }
  });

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
