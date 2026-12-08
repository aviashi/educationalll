/**
 * Backend Google Apps Script untuk Web App Kuis Peralatan Listrik
 *
 * Cara pakai:
 * 1. Buka Google Spreadsheet baru -> Extensions -> Apps Script.
 * 2. Hapus kode default, tempel seluruh isi file ini, lalu Save.
 * 3. Klik Deploy -> New deployment -> pilih Type: Web app.
 * 4. Execute as: Me | Who has access: Anyone -> klik Deploy.
 * 5. Salin Web app URL (.../exec) ke src/config/quizConfig.ts atau GitHub Variable VITE_GOOGLE_SCRIPT_URL.
 */

const SHEET_NAME = 'Hasil Kuis';

function getOrCreateResultSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headers = [
      'Timestamp',
      'Kode Sesi',
      'Nama Lengkap',
      'NIM / Nomor Absen',
      'Kelas',
      'Skor',
      'Benar',
      'Total Soal',
      'Paket ID Soal Acak',
    ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return createJsonResponse({
    status: 'ok',
    message: 'Endpoint Kuis Peralatan Listrik aktif.',
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({
        status: 'error',
        message: 'Payload kosong.',
      });
    }

    const payload = JSON.parse(e.postData.contents);
    const nama = String(payload.nama || '').trim();
    const nim = String(payload.nim || '').trim();

    if (!nama || !nim) {
      return createJsonResponse({
        status: 'error',
        message: 'Nama dan NIM/Nomor Absen wajib diisi.',
      });
    }

    const sheet = getOrCreateResultSheet();
    const submittedDate = payload.submittedAt
      ? new Date(payload.submittedAt)
      : new Date();
    const questionList = Array.isArray(payload.questionIds)
      ? payload.questionIds.join(', ')
      : '';

    sheet.appendRow([
      submittedDate,
      String(payload.sessionId || ''),
      nama,
      nim,
      String(payload.kelas || '-'),
      Number(payload.score || 0),
      Number(payload.correctCount || 0),
      Number(payload.totalQuestions || 0),
      questionList,
    ]);

    return createJsonResponse({
      status: 'success',
      message: 'Skor berhasil disimpan.',
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: err && err.message ? err.message : 'Terjadi kesalahan pada server.',
    });
  } finally {
    lock.releaseLock();
  }
}
