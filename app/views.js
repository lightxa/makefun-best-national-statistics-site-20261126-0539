// Nusantara Data — one render function per page (hash route).
// Every figure shown here comes from data.js and carries its source and year.
import {
  COUNTRY, YEARS, POPULATION, GDP_GROWTH, GDP_NOMINAL, INFLATION,
  UNEMPLOYMENT, POVERTY, TRADE, SECTORS_2024, TOP_PROVINCES, HEADLINES, SOURCES,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart } from './charts.js';

const app = document.getElementById('app');

function srcLine(source) {
  return `<p class="src">${source}</p>`;
}

function kpi(h) {
  return `<div class="kpi"><div class="label">${h.label}</div><div class="value">${h.value}</div><div class="note">${h.change}</div><div class="note">${h.source}</div></div>`;
}

function mount(id, svg) {
  const slot = document.getElementById(id);
  if (slot) slot.replaceChildren(svg);
}

function crumb(page) {
  return `<p class="breadcrumbs"><a href="#/">Beranda</a> › ${page}</p>`;
}

export function renderOverview() {
  app.innerHTML = `
    <section class="hero">
      <h1>Indonesia dalam angka</h1>
      <p class="lede">${COUNTRY.tagline}. Angka resmi yang bisa dikutip: setiap angka di situs ini mencantumkan sumber dan tahunnya, supaya pembaca tahu persis dari mana angka itu berasal.</p>
      <div class="scope" aria-label="Cakupan situs">
        <span>7 bagian</span><span>8 grafik</span><span>38 provinsi</span>
        <span>Deret 2020–2024</span><span>Semua angka bersumber</span>
      </div>
    </section>
    <div class="kpis">
      ${kpi({ label: 'Penduduk', ...HEADLINES.population })}
      ${kpi({ label: 'PDB nominal', ...HEADLINES.gdp })}
      ${kpi({ label: 'PDB per kapita', ...HEADLINES.gdpPerCapita })}
      ${kpi({ label: 'Pengangguran terbuka', ...HEADLINES.unemployment })}
      ${kpi({ label: 'Kemiskinan', ...HEADLINES.poverty })}
      ${kpi({ label: 'Inflasi', ...HEADLINES.inflation })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Pertumbuhan ekonomi 2020–2024</h3>
        <p>PDB tumbuh 5,03% pada 2024 setelah kontraksi 2020. Angka dalam persen, tahun ke tahun.</p>
        <div id="chart-growth"></div>
        ${srcLine('BPS, 2024')}
      </article>
      <article class="card">
        <h3>Penduduk 2020–2024</h3>
        <p>Dari 270,2 juta jiwa (Sensus 2020) menjadi 281,6 juta pada 2024. Angka dalam juta jiwa.</p>
        <div id="chart-pop"></div>
        ${srcLine('BPS, Sensus Penduduk 2020 dan perkiraan pertengahan tahun 2021–2024')}
      </article>
    </div>
    <div class="callout">
      <strong>Yang paling dicari:</strong> pengangguran turun ke 4,76% pada Agustus 2024, titik terendah sejak 2020; kemiskinan 8,57% pada September 2024; ekspor 2024 mencapai US$264,7 miliar. <a href="#/ekonomi">Lihat halaman ekonomi →</a>
    </div>
    <h2>Jelajahi berdasarkan tema</h2>
    <div class="grid2">
      <article class="card"><h3><a href="#/penduduk">Penduduk</a></h3><p>Deret penduduk 2020–2024 dan provinsi terbesar, lengkap dengan kepadatan dan sebaran wilayah.</p></article>
      <article class="card"><h3><a href="#/ekonomi">Ekonomi</a></h3><p>PDB, inflasi, perdagangan dan sektor penyumbang PDB, dengan pemilih tahun 2020–2024.</p></article>
      <article class="card"><h3><a href="#/kesehatan">Kesehatan</a></h3><p>Harapan hidup 74,15 tahun, IPM 75,02, dan deret kemiskinan serta pengangguran.</p></article>
      <article class="card"><h3><a href="#/pendidikan">Pendidikan</a></h3><p>Rata-rata lama sekolah ±9,0 tahun dan angka melek huruf ±96,5%.</p></article>
    </div>`;
  mount('chart-growth', barChart(GDP_GROWTH, { negative: true, unit: '%' }));
  mount('chart-pop', lineChart(POPULATION, { unit: ' jt', digits: 1 }));
}

export function renderPopulation() {
  app.innerHTML = `
    ${crumb('Penduduk')}
    <h1>Penduduk Indonesia</h1>
    <p>Indonesia berpenduduk <strong>281,6 juta jiwa</strong> pada 2024 (BPS, perkiraan pertengahan tahun), negara keempat terpadat di dunia, tersebar di 38 provinsi dan 17.508 pulau.</p>
    <div class="kpis">
      ${kpi({ label: 'Penduduk 2024', ...HEADLINES.population })}
      ${kpi({ label: 'Kepadatan', value: '±147 /km²', change: '281,6 jt jiwa di ±1,9 jt km²', source: 'BPS, 2024' })}
      ${kpi({ label: 'Provinsi', value: '38', change: '514 kabupaten/kota', source: 'BPS, 2024' })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Pertumbuhan penduduk 2020–2024</h3>
        <div id="chart-pop2"></div>
        ${srcLine('BPS, Sensus Penduduk 2020 dan perkiraan pertengahan tahun 2021–2024')}
      </article>
      <article class="card">
        <h3>Provinsi terbesar 2024</h3>
        <div id="chart-prov"></div>
        ${srcLine('BPS, 2024 (perkiraan, juta jiwa)')}
      </article>
    </div>
    <h2>Deret penduduk</h2>
    <table class="data">
      <thead><tr><th>Tahun</th><th class="num">Penduduk (juta jiwa)</th><th>Catatan</th></tr></thead>
      <tbody>${POPULATION.map(p => `<tr><td>${p.year}</td><td class="num">${p.value.toLocaleString('id-ID')}</td><td>${p.note} — BPS</td></tr>`).join('')}</tbody>
    </table>
    ${srcLine('BPS, Sensus Penduduk 2020 dan perkiraan pertengahan tahun 2021–2024')}`;
  mount('chart-pop2', lineChart(POPULATION, { unit: ' jt', digits: 1 }));
  mount('chart-prov', hbarChart(TOP_PROVINCES.slice(0, 8).map(p => ({ name: p.name, value: p.pop })), { unit: ' jt' }));
}

let economyYear = 2024;

export function renderEconomy() {
  const gdp = GDP_NOMINAL.find(d => d.year === economyYear);
  const growth = GDP_GROWTH.find(d => d.year === economyYear);
  const inf = INFLATION.find(d => d.year === economyYear);
  const unemp = UNEMPLOYMENT.find(d => d.year === economyYear);
  const trade = TRADE.find(d => d.year === economyYear);
  app.innerHTML = `
    ${crumb('Ekonomi')}
    <h1>Ekonomi Indonesia</h1>
    <p>Pilih tahun untuk melihat angka ekonomi tahun itu. Semua angka dari BPS.</p>
    <div class="controls" role="group" aria-label="Pilih tahun">
      <label>Pilih tahun:</label>
      <div class="yearbtns">${YEARS.map(y => `<button type="button" data-year="${y}" aria-pressed="${y === economyYear}">${y}</button>`).join('')}</div>
    </div>
    <div class="kpis">
      <div class="kpi"><div class="label">PDB nominal ${economyYear}</div><div class="value">Rp${gdp.value.toLocaleString('id-ID')} T</div><div class="note">BPS, ${economyYear}</div></div>
      <div class="kpi"><div class="label">Pertumbuhan PDB ${economyYear}</div><div class="value">${growth.value.toLocaleString('id-ID')}%</div><div class="note">year on year — BPS, ${economyYear}</div></div>
      <div class="kpi"><div class="label">Inflasi ${economyYear}</div><div class="value">${inf.value.toLocaleString('id-ID')}%</div><div class="note">year on year, Desember — BPS, ${economyYear}</div></div>
      <div class="kpi"><div class="label">Pengangguran ${economyYear}</div><div class="value">${unemp.value.toLocaleString('id-ID')}%</div><div class="note">Agustus — BPS, ${economyYear}</div></div>
      <div class="kpi"><div class="label">Ekspor ${economyYear}</div><div class="value">US$${trade.exports.toLocaleString('id-ID')} M</div><div class="note">BPS, ${economyYear}</div></div>
      <div class="kpi"><div class="label">Impor ${economyYear}</div><div class="value">US$${trade.imports.toLocaleString('id-ID')} M</div><div class="note">Surplus US$${(trade.exports - trade.imports).toLocaleString('id-ID', { maximumFractionDigits: 1 })} M — BPS, ${economyYear}</div></div>
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Pertumbuhan PDB 2020–2024</h3>
        <div id="chart-gdp"></div>
        ${srcLine('BPS, 2024')}
      </article>
      <article class="card">
        <h3>Sektor penyumbang PDB 2024</h3>
        <div class="chart-narrow"><div id="chart-sector"></div></div>
        <div class="legend">${SECTORS_2024.map((s, i) => `<span><i style="background:${['#0b3d3a', '#e8a13a', '#3d8f7f', '#b97a1c', '#7a9e8f', '#c9b458'][i]}"></i>${s.name} ±${s.share.toLocaleString('id-ID')}%</span>`).join('')}</div>
        ${srcLine('BPS, 2024 (angka dibulatkan, ditandai ±)')}
      </article>
    </div>
    <h2>Perdagangan luar negeri 2020–2024</h2>
    <table class="data">
      <thead><tr><th>Tahun</th><th class="num">Ekspor (US$ miliar)</th><th class="num">Impor (US$ miliar)</th><th class="num">Surplus (US$ miliar)</th></tr></thead>
      <tbody>${TRADE.map(t => `<tr><td>${t.year}</td><td class="num">${t.exports.toLocaleString('id-ID')}</td><td class="num">${t.imports.toLocaleString('id-ID')}</td><td class="num">${(t.exports - t.imports).toFixed(1).replace('.', ',')}</td></tr>`).join('')}</tbody>
    </table>
    ${srcLine('BPS, 2024')}`;
  mount('chart-gdp', barChart(GDP_GROWTH, { negative: true, unit: '%' }));
  mount('chart-sector', donutChart(SECTORS_2024));
  app.querySelectorAll('.yearbtns button').forEach(btn => {
    btn.addEventListener('click', () => { economyYear = Number(btn.dataset.year); renderEconomy(); });
  });
}

export function renderHealth() {
  app.innerHTML = `
    ${crumb('Kesehatan')}
    <h1>Kesehatan</h1>
    <p>Harapan hidup dan Indeks Pembangunan Manusia Indonesia terus membaik, sementara kemiskinan dan pengangguran turun dari puncaknya pada 2020.</p>
    <div class="kpis">
      ${kpi({ label: 'Harapan hidup', ...HEADLINES.lifeExpectancy })}
      ${kpi({ label: 'IPM', ...HEADLINES.hdi })}
      ${kpi({ label: 'Kemiskinan', ...HEADLINES.poverty })}
      ${kpi({ label: 'Pengangguran', ...HEADLINES.unemployment })}
    </div>
    <div class="grid2">
      <article class="card">
        <h3>Kemiskinan 2020–2024</h3>
        <p>Persentase penduduk miskin, September tiap tahun.</p>
        <div id="chart-poverty"></div>
        ${srcLine('BPS, September 2024')}
      </article>
      <article class="card">
        <h3>Pengangguran terbuka 2020–2024</h3>
        <p>Tingkat pengangguran terbuka, Agustus tiap tahun.</p>
        <div id="chart-unemp"></div>
        ${srcLine('BPS, Agustus 2024')}
      </article>
    </div>
    <div class="callout"><strong>Cara membaca:</strong> kemiskinan 8,57% berarti sekitar 24,1 juta penduduk hidup di bawah garis kemiskinan pada September 2024 (BPS). Garis kemiskinan dihitung dari kebutuhan minimum makanan dan bukan makanan.</div>`;
  mount('chart-poverty', lineChart(POVERTY, { unit: '%', digits: 2 }));
  mount('chart-unemp', lineChart(UNEMPLOYMENT, { unit: '%', digits: 2 }));
}

export function renderEducation() {
  app.innerHTML = `
    ${crumb('Pendidikan')}
    <h1>Pendidikan</h1>
    <p>Penduduk usia 15 tahun ke atas yang melek huruf mencapai ±96,5% pada 2024, dan rata-rata lama sekolah ±9,0 tahun (BPS, 2024).</p>
    <div class="kpis">
      ${kpi({ label: 'Rata-rata lama sekolah', ...HEADLINES.schooling })}
      ${kpi({ label: 'Melek huruf 15+', ...HEADLINES.literacy })}
      ${kpi({ label: 'IPM', ...HEADLINES.hdi })}
    </div>
    <article class="card">
      <h3>Apa arti angka ini</h3>
      <ul class="tight">
        <li><strong>Rata-rata lama sekolah ±9,0 tahun (BPS, 2024):</strong> penduduk 25 tahun ke atas rata-rata menempuh pendidikan formal setara kelas 3 SMP.</li>
        <li><strong>Melek huruf ±96,5% (BPS, 2024):</strong> dari 100 penduduk usia 15 tahun ke atas, sekitar 96–97 orang dapat membaca dan menulis.</li>
        <li><strong>IPM 75,02 (BPS, 2024):</strong> kategori tinggi, dihitung dari kesehatan, pendidikan, dan standar hidup layak.</li>
      </ul>
      ${srcLine('BPS, 2024')}
    </article>
    <div class="callout"><strong>Produksi padi 2024:</strong> 30,34 juta ton gabah kering giling (BPS, 2024) — angka pertanian yang sering dicari, dicantumkan di sini karena pangan dan pendidikan sama-sama menentukan kualitas hidup.</div>`;
}

let provSort = { key: 'pop', dir: -1 };
let provQuery = '';

export function renderProvinces() {
  const rows = TOP_PROVINCES
    .filter(p => p.name.toLowerCase().includes(provQuery.toLowerCase()))
    .sort((a, b) => {
      const k = provSort.key;
      const cmp = k === 'name' ? a.name.localeCompare(b.name, 'id') : a.pop - b.pop;
      return cmp * provSort.dir;
    });
  app.innerHTML = `
    ${crumb('Provinsi')}
    <h1>Provinsi terbesar</h1>
    <p>Indonesia punya ${COUNTRY.provinces} provinsi. Tabel ini menampilkan 14 provinsi berpenduduk terbesar pada 2024. Klik judul kolom untuk mengurutkan, atau ketik nama provinsi untuk mencari.</p>
    <div class="controls">
      <label for="prov-search">Cari provinsi:</label>
      <input type="search" id="prov-search" placeholder="mis. Jawa Barat" value="${provQuery.replace(/"/g, '&quot;')}">
    </div>
    <table class="data">
      <thead><tr>
        <th><button type="button" data-sort="name">Provinsi ${provSort.key === 'name' ? (provSort.dir === 1 ? '▲' : '▼') : ''}</button></th>
        <th class="num"><button type="button" data-sort="pop">Penduduk 2024 (juta jiwa) ${provSort.key === 'pop' ? (provSort.dir === 1 ? '▲' : '▼') : ''}</button></th>
      </tr></thead>
      <tbody>${rows.length ? rows.map(p => `<tr><td>${p.name}</td><td class="num">${p.pop.toLocaleString('id-ID')}</td></tr>`).join('') : '<tr><td colspan="2">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>'}</tbody>
    </table>
    ${srcLine('BPS, 2024 (perkiraan pertengahan tahun, dibulatkan ke 0,1 juta jiwa)')}
    <p>Catatan: Jawa adalah pulau terpadat — tiga provinsi di Jawa (Jawa Barat, Jawa Timur, Jawa Tengah) menampung lebih dari 129 juta jiwa, sekitar 46% penduduk Indonesia (BPS, 2024).</p>`;
  const search = document.getElementById('prov-search');
  search.addEventListener('input', () => { provQuery = search.value; renderProvinces(); const s2 = document.getElementById('prov-search'); s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); });
  app.querySelectorAll('th button').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (provSort.key === key) provSort.dir *= -1; else provSort = { key, dir: key === 'name' ? 1 : -1 };
      renderProvinces();
    });
  });
}

export function renderSources() {
  app.innerHTML = `
    ${crumb('Sumber Data')}
    <h1>Sumber data dan metodologi</h1>
    <p>Semua angka di situs ini berasal dari publikasi resmi. Angka yang dibulatkan ditandai dengan tanda ± dan kata "perkiraan". Tidak ada angka yang dikarang.</p>
    <h2>Daftar sumber</h2>
    <table class="data">
      <thead><tr><th>Sumber</th><th>Angka yang dipakai</th><th>Alamat</th></tr></thead>
      <tbody>${SOURCES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}</tbody>
    </table>
    <h2>Metodologi singkat</h2>
    <ul class="tight">
      <li>Penduduk: Sensus Penduduk 2020 untuk tahun 2020; perkiraan pertengahan tahun BPS untuk 2021–2024.</li>
      <li>PDB dan pertumbuhan: angka nominal dan pertumbuhan year on year dari BPS.</li>
      <li>Inflasi: year on year bulan Desember dari BPS.</li>
      <li>Pengangguran: tingkat pengangguran terbuka, Survei Angkatan Kerja Nasional (Sakernas) Agustus.</li>
      <li>Kemiskinan: persentase penduduk miskin, Survei Sosial Ekonomi Nasional (Susenas) September.</li>
      <li>Provinsi: perkiraan pertengahan tahun 2024, dibulatkan ke 0,1 juta jiwa.</li>
      <li>Pengguna internet: survei APJII 2024, bukan BPS.</li>
    </ul>
    <div class="callout"><strong>Catatan:</strong> situs ini independen dan tidak berafiliasi dengan BPS atau APJII. Untuk angka terbaru, selalu rujuk publikasi resmi di bps.go.id.</div>`;
}
