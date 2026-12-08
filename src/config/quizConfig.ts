/**
 * Konfigurasi endpoint Google Apps Script Web App untuk menyimpan skor kuis ke Google Spreadsheet.
 *
 * Cara mengisi untuk deployment GitHub Pages:
 * 1. Tempel langsung URL Web App (.../exec) pada DEFAULT_GOOGLE_SCRIPT_URL di bawah ini, ATAU
 * 2. Tambahkan GitHub Repository Variable/Secret bernama VITE_GOOGLE_SCRIPT_URL.
 */
const DEFAULT_GOOGLE_SCRIPT_URL = '';

export function getGoogleScriptUrl(): string {
  const envUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
  if (typeof envUrl === 'string' && envUrl.trim().length > 0) {
    return envUrl.trim();
  }
  return DEFAULT_GOOGLE_SCRIPT_URL.trim();
}

export function isGoogleScriptConfigured(): boolean {
  const url = getGoogleScriptUrl();
  return url.startsWith('https://script.google.com/');
}
