/**
 * Utility function untuk mengkonversi angka menjadi terbilang dalam Bahasa Indonesia
 * Contoh: 15000000 -> "Lima Belas Juta Rupiah"
 */

const satuan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];

function terbilangHelper(n: number): string {
  if (n < 12) {
    return satuan[n];
  } else if (n < 20) {
    return satuan[n - 10] + ' Belas';
  } else if (n < 100) {
    return satuan[Math.floor(n / 10)] + ' Puluh ' + satuan[n % 10];
  } else if (n < 200) {
    return 'Seratus ' + terbilangHelper(n - 100);
  } else if (n < 1000) {
    return satuan[Math.floor(n / 100)] + ' Ratus ' + terbilangHelper(n % 100);
  } else if (n < 2000) {
    return 'Seribu ' + terbilangHelper(n - 1000);
  } else if (n < 1000000) {
    return terbilangHelper(Math.floor(n / 1000)) + ' Ribu ' + terbilangHelper(n % 1000);
  } else if (n < 1000000000) {
    return terbilangHelper(Math.floor(n / 1000000)) + ' Juta ' + terbilangHelper(n % 1000000);
  } else if (n < 1000000000000) {
    return terbilangHelper(Math.floor(n / 1000000000)) + ' Miliar ' + terbilangHelper(n % 1000000000);
  } else if (n < 1000000000000000) {
    return terbilangHelper(Math.floor(n / 1000000000000)) + ' Triliun ' + terbilangHelper(n % 1000000000000);
  }
  return '';
}

/**
 * Mengkonversi angka menjadi terbilang dalam Bahasa Indonesia dengan suffix "Rupiah"
 * @param angka - Angka yang akan dikonversi
 * @returns String terbilang dalam Bahasa Indonesia
 */
export function terbilang(angka: number): string {
  if (angka === 0) return 'Nol Rupiah';
  if (angka < 0) return 'Minus ' + terbilang(Math.abs(angka));
  
  // Bersihkan hasil dari spasi berlebih dan tambahkan "Rupiah"
  const hasil = terbilangHelper(angka).replace(/\s+/g, ' ').trim();
  return hasil + ' Rupiah';
}

/**
 * Format angka dengan pemisah ribuan (titik)
 * @param angka - Angka yang akan diformat
 * @returns String dengan format ribuan
 */
export function formatRupiah(angka: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
}

