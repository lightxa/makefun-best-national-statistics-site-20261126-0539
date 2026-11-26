// Nusantara Data — every figure carries its source and year.
// Figures are official BPS (Badan Pusat Statistik) releases unless noted.
// Approximate values are marked with "~" and the word "perkiraan".
export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'Statistik Indonesia: penduduk, ekonomi, kesehatan dan pendidikan',
  provinces: 38,
  regenciesCities: 514,
  islands: 17508,
  areaKm2: '1,9 juta km²',
  updated: 'Data 2024, rilis BPS',
};

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Population, mid-year estimate, million people (BPS)
export const POPULATION = [
  { year: 2020, value: 270.2, note: 'Sensus Penduduk 2020' },
  { year: 2021, value: 272.7, note: 'Perkiraan pertengahan tahun' },
  { year: 2022, value: 275.8, note: 'Perkiraan pertengahan tahun' },
  { year: 2023, value: 278.7, note: 'Perkiraan pertengahan tahun' },
  { year: 2024, value: 281.6, note: 'Perkiraan pertengahan tahun' },
];

// GDP growth, percent year on year (BPS)
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Nominal GDP, trillion rupiah (BPS)
export const GDP_NOMINAL = [
  { year: 2020, value: 15434 },
  { year: 2021, value: 16977 },
  { year: 2022, value: 19588 },
  { year: 2023, value: 20892 },
  { year: 2024, value: 22139 },
];

// Inflation, percent year on year in December (BPS)
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, percent, August (BPS)
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.45 },
  { year: 2024, value: 4.76 },
];

// Poverty rate, percent, September (BPS)
export const POVERTY = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Exports and imports, billion US dollars (BPS)
export const TRADE = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// GDP shares by sector, 2024, percent (BPS, rounded, marked approximate)
export const SECTORS_2024 = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 13.0 },
  { name: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 9.9 },
  { name: 'Pertambangan dan penggalian', share: 8.4 },
  { name: 'Lainnya', share: 37.5 },
];

// Largest provinces, 2024 mid-year estimate, million people (BPS, approximate)
export const TOP_PROVINCES = [
  { name: 'Jawa Barat', pop: 49.9 },
  { name: 'Jawa Timur', pop: 41.8 },
  { name: 'Jawa Tengah', pop: 37.9 },
  { name: 'Sumatera Utara', pop: 15.6 },
  { name: 'Banten', pop: 12.4 },
  { name: 'DKI Jakarta', pop: 10.6 },
  { name: 'Sulawesi Selatan', pop: 9.4 },
  { name: 'Lampung', pop: 9.3 },
  { name: 'Sumatera Selatan', pop: 8.9 },
  { name: 'Riau', pop: 6.6 },
  { name: 'Sumatera Barat', pop: 5.8 },
  { name: 'Kalimantan Barat', pop: 5.8 },
  { name: 'Aceh', pop: 5.6 },
  { name: 'Kalimantan Timur', pop: 4.0 },
];

// Headline indicators, 2024 (BPS unless noted)
export const HEADLINES = {
  population: { value: '281,6 jt', change: '+1,1% dari 2023', source: 'BPS, 2024' },
  gdp: { value: 'Rp22.139 T', change: 'tumbuh 5,03%', source: 'BPS, 2024' },
  gdpPerCapita: { value: '±US$4.960', change: 'per kapita per tahun', source: 'BPS, 2024' },
  unemployment: { value: '4,76%', change: 'terendah sejak 2020', source: 'BPS, Agustus 2024' },
  poverty: { value: '8,57%', change: 'turun dari 9,36% (2023)', source: 'BPS, September 2024' },
  inflation: { value: '1,57%', change: 'year on year, Desember', source: 'BPS, 2024' },
  lifeExpectancy: { value: '74,15 thn', change: 'harapan hidup saat lahir', source: 'BPS, 2024' },
  hdi: { value: '75,02', change: 'Indeks Pembangunan Manusia', source: 'BPS, 2024' },
  schooling: { value: '±9,0 thn', change: 'rata-rata lama sekolah', source: 'BPS, 2024' },
  literacy: { value: '±96,5%', change: 'angka melek huruf 15+', source: 'BPS, 2024' },
  rice: { value: '30,34 jt ton', change: 'produksi padi (GKG)', source: 'BPS, 2024' },
  internet: { value: '±221,6 jt', change: 'pengguna internet', source: 'APJII, 2024' },
};

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'Penduduk, PDB, inflasi, pengangguran, kemiskinan, harapan hidup, IPM, lama sekolah, melek huruf, produksi padi, ekspor-impor', url: 'bps.go.id' },
  { name: 'APJII — Survei Penetrasi Internet Indonesia', what: 'Jumlah pengguna internet 2024 (±221,6 juta)', url: 'apjii.or.id' },
  { name: 'Sensus Penduduk 2020 (BPS)', what: 'Jumlah penduduk 270,2 juta sebagai titik awal deret penduduk', url: 'bps.go.id' },
];
