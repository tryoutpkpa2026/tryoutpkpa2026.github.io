/**
 * Tryout PKPA — Google Apps Script
 * Menyimpan papan skor di sheet "Skor". Bisa dipakai sebagai API untuk versi GitHub Pages,
 * dan juga menampilkan aplikasi jika file Index/Data ada di proyek ini.
 * Jalankan fungsi setup() sekali dari editor sebelum deploy.
 */
var SHEET_ID = '13eX7R2Ya4oj8sOaHiWeTD7pJghZVCbMDgP6WRK4ggdQ'; // Google Sheet "Tryout PKPA - Papan Skor"
var SHEET = 'Skor';
var HEAD = ['Nama', 'Kunci nama', 'PIN (hash)', 'Terbaik', 'Rata-rata', 'Jumlah tryout', 'Nilai terakhir', 'Total soal', 'Diperbarui'];

function doGet(e) {
  var a = e && e.parameter && e.parameter.action;
  if (a === 'board') return json_({ rows: getBoard() });
  try {
    return HtmlService.createTemplateFromFile('Index').evaluate()
      .setTitle('Tryout PKPA')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  } catch (err) {
    return json_({ ok: true, info: 'API papan skor Tryout PKPA aktif.' });
  }
}

/** Dipanggil aplikasi di GitHub Pages untuk mengirim skor. */
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.action !== 'submit') throw new Error('Aksi tidak dikenal.');
    return json_({ rows: submitScore(d) });
  } catch (err) {
    return json_({ error: String(err && err.message || err) });
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

/** Jalankan sekali: membuat sheet "Skor" dan kunci rahasia untuk PIN. */
function setup() {
  sheet_();
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SALT')) p.setProperty('SALT', Utilities.getUuid());
  return 'Siap. Sheet "' + SHEET + '" sudah dibuat.';
}

function sheet_() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
  }
  return sh;
}

function hash_(pin) {
  var salt = PropertiesService.getScriptProperties().getProperty('SALT') || 'pkpa';
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '|' + pin);
  return raw.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}

function num_(v, lo, hi) {
  v = Math.round(Number(v));
  if (!isFinite(v)) throw new Error('Data skor tidak valid.');
  return Math.max(lo, Math.min(hi, v));
}

/** Dipanggil aplikasi: daftar skor tanpa PIN. */
function getBoard() {
  var sh = sheet_();
  var last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, HEAD.length).getValues()
    .filter(function (r) { return r[0] !== ''; })
    .map(function (r) {
      return { name: String(r[0]), best: Number(r[3]) || 0, avg: Number(r[4]) || 0, n: Number(r[5]) || 0, last: Number(r[6]) || 0 };
    });
}

/** Dipanggil aplikasi: simpan/perbarui skor satu orang. Nama dikunci dengan PIN. */
function submitScore(d) {
  var name = String(d && d.name || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  var pin = String(d && d.pin || '').trim();
  if (name.length < 2) throw new Error('Nama minimal 2 huruf.');
  if (!/^\d{4,6}$/.test(pin)) throw new Error('PIN harus 4–6 angka.');
  if (/^[=+\-@]/.test(name)) name = "'" + name; // cegah formula di sheet
  var row = [name, name.toLowerCase(), hash_(pin),
    num_(d.best, 0, 100), num_(d.avg, 0, 100), num_(d.n, 1, 10000), num_(d.last, 0, 100), num_(d.soal, 0, 1000000), new Date()];

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = sheet_();
    var last = sh.getLastRow();
    var keys = last > 1 ? sh.getRange(2, 2, last - 1, 2).getValues() : [];
    for (var i = 0; i < keys.length; i++) {
      if (String(keys[i][0]) === row[1]) {
        if (String(keys[i][1]) !== row[2]) throw new Error('Nama "' + name + '" sudah dipakai dengan PIN lain. Pakai PIN Anda yang benar atau nama lain.');
        sh.getRange(i + 2, 1, 1, HEAD.length).setValues([row]);
        return getBoard();
      }
    }
    sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return getBoard();
}
