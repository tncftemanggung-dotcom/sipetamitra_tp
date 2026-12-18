// pwa-config.js - SIPETA MITRA TP (Tegal Pemalang)
// Sinkron dengan Index.html & Kode.gs proyek Apps Script "SIPETA TP".
window.PWA = window.PWA || {};
window.PWA.config = Object.assign(window.PWA.config || {}, {
  appName: 'SIPETA MITRA TP',
  appVersion: '1.0.0',
  // URL deployment aktif Apps Script TP (perbarui bila deployment diganti, bukan saat versi naik)
  gasUrl: 'https://script.google.com/macros/s/AKfycbyqRE9bnauGK6YjHKuHdAMJ2Ya1Q4daNWkSKSVQx6Qpzgu1cVtqg2vdZ4p4n_VIrWse1A/exec',
  dbName: 'sipeta_mitra_tp_offline_db',
  storeName: 'outbox_queue',
  cacheKey: 'sipeta_tp_app_data_cache_v100',

  // Fungsi mutasi data: saat offline masuk antrean outbox, dikirim saat sinyal kembali.
  // deleteJadwalTanam sengaja TIDAK diantrekan (hapus tidak bisa diwakili antrean upsert).
  writeFunctions: [
    'saveKoordinator',
    'savePetani',
    'saveLahan',
    'toggleStatusEntity',
    'saveUser',
    'saveTrader',
    'savePenugasanPic',
    'saveVerifikasiLahan',
    'saveStokOpname',
    'deleteStokOpname',
    'saveSerahTerima',
    'saveDistribusiBenih',
    'saveSebarBenih',
    'savePembibitan',
    'savePertanaman',
    'saveJadwalTanam',
    'saveInfoTambahan',
    'saveProfilPetani',
    'updateUserProfilePhoto',
    'updateUserSignature'
  ],

  // Fungsi read-only yang hasilnya boleh di-cache untuk mode offline
  readFunctions: [
    'getAppData'
  ]
});
