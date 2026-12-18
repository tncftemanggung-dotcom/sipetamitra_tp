/**
 * Api.gs - SIPETA MITRA TP (Tegal Pemalang)
 * API Router untuk frontend GitHub/Vercel <-> Google Apps Script.
 * Tempel sebagai file baru bernama Api.gs di proyek Apps Script "SIPETA TP",
 * sejajar dengan Kode.gs dan Index.html. File ini sengaja hanya berisi doPost
 * + executor, karena doGet penampil aplikasi sudah ada di Kode.gs.
 */

var API_VERSION = '1.0.0';

// Daftar fungsi Kode.gs TP yang boleh dipanggil frontend eksternal (24 fungsi,
// persis yang dipanggil Index.html lewat gasRun/hybridSave per 18 Des 2026)
var ALLOWED_API_FUNCTIONS = [
  // Auth & Session
  'loginUser',
  'destroySession',

  // Read Data Utama
  'getAppData',

  // Master Data & Registrasi
  'saveKoordinator',
  'savePetani',
  'saveLahan',
  'toggleStatusEntity',
  'saveUser',
  'saveTrader',
  'savePenugasanPic',

  // Verifikasi (Lahan & Admin)
  'saveVerifikasiLahan',

  // Logistik Benih & GAP
  'saveStokOpname',
  'deleteStokOpname',
  'saveSerahTerima',
  'saveDistribusiBenih',
  'saveSebarBenih',
  'savePembibitan',
  'savePertanaman',

  // Konfigurasi Beranda & Profil Petani (Admin & PIC)
  'saveJadwalTanam',
  'saveInfoTambahan',
  'saveProfilPetani',

  // Profil & Spesimen Tanda Tangan
  'updateUserProfilePhoto',
  'updateUserSignature',
  'deleteJadwalTanam'
];

/**
 * Endpoint POST: Utama untuk jembatan gas-bridge.js dari Vercel
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return buildJsonResponse({
        success: false,
        error: 'Payload POST kosong.'
      });
    }

    var payload = JSON.parse(e.postData.contents);
    var fnName = payload.fn || payload.action || payload.functionName;
    var args = Array.isArray(payload.args) ? payload.args : (payload.params || []);

    var result = executeApiFunction(fnName, args);

    return buildJsonResponse({
      success: true,
      result: result
    });

  } catch (err) {
    return buildJsonResponse({
      success: false,
      error: err.message || String(err)
    });
  }
}

/**
 * Eksekutor fungsi dengan validasi whitelist
 */
function executeApiFunction(fnName, args) {
  if (!fnName) {
    throw new Error('Nama fungsi (fn) tidak disertakan dalam request.');
  }

  if (ALLOWED_API_FUNCTIONS.indexOf(fnName) === -1) {
    throw new Error('Akses ditolak: Fungsi "' + fnName + '" tidak terdaftar di Api.gs v' + API_VERSION);
  }

  var globalScope = this;
  if (typeof globalScope[fnName] !== 'function') {
    throw new Error('Fungsi "' + fnName + '" tidak ditemukan di Kode.gs.');
  }

  return globalScope[fnName].apply(globalScope, args);
}

/**
 * Helper output JSON standar
 */
function buildJsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
