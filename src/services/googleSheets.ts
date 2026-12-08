import { getGoogleScriptUrl, isGoogleScriptConfigured } from '@/src/config/quizConfig';
import type { QuizSubmissionPayload } from '@/src/types/quiz';

export type SheetSyncStatus = 'idle' | 'submitting' | 'saved' | 'unconfigured' | 'error';

export interface SheetSyncResult {
  status: SheetSyncStatus;
  message: string;
}

export async function submitQuizToGoogleSheets(
  payload: QuizSubmissionPayload
): Promise<SheetSyncResult> {
  if (!isGoogleScriptConfigured()) {
    return {
      status: 'unconfigured',
      message:
        'URL Google Apps Script belum dipasang. Nilai sudah dihitung di layar ini, silakan ikuti panduan di PANDUAN_GOOGLE_SPREADSHEET.md untuk menghubungkan ke Google Spreadsheet.',
    };
  }

  const endpoint = getGoogleScriptUrl();

  try {
    // Gunakan text/plain agar browser tidak mengirim preflight OPTIONS ke Google Apps Script.
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Server Google Spreadsheet merespons dengan status ${response.status}. Silakan coba kirim ulang.`,
      };
    }

    const text = await response.text();
    try {
      const parsed = JSON.parse(text) as { status?: string; message?: string };
      if (parsed.status === 'error') {
        return {
          status: 'error',
          message: parsed.message || 'Gagal mencatat nilai ke Google Spreadsheet.',
        };
      }
    } catch {
      // Jika respons bukan JSON namun HTTP 200 OK, tetap anggap terkirim.
    }

    return {
      status: 'saved',
      message: 'Nilai dan identitas Anda berhasil disimpan ke Google Spreadsheet.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Koneksi ke Google Spreadsheet gagal. Periksa jaringan internet Anda lalu tekan tombol Kirim Ulang.',
    };
  }
}
