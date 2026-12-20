(window.PAGES = window.PAGES || []).push({id: 'termal', g: 'UAS', label: 'Termal', color: '#f06a12', title: 'K7 Sifat Termal Material', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#f06a12,#e0287a)">
<svg class="dots" viewBox="0 0 100 100"><rect x="40" y="8" width="20" height="62" rx="10" fill="none" stroke="#fff" stroke-width="5"/><circle cx="50" cy="80" r="14" fill="#fff"/><rect x="46" y="35" width="8" height="40" fill="#fff"/></svg>
<h1>UAS · Kuliah K7 · Sifat termal material</h1>
<p>Semua tentang <b>panas</b>: cara mengukur suhu, kenapa rel kereta diberi celah, kenapa air lama mendidih, bagaimana panas berpindah, kenapa gelas bisa pecah kena air es, dan bahan apa yang membuat rumah tetap sejuk.</p>
<div class="chips"><span class="chip">Sesi UAS</span><span class="chip">Konversi suhu</span><span class="chip">Pemuaian</span><span class="chip">Q = m c ΔT & Q = m L</span><span class="chip">Konduksi, konveksi, radiasi</span><span class="chip">Kejut termal</span><span class="chip">6 kalkulator</span></div>
</div>

<section class="sec card" id="t-suhu" data-t="1. Suhu & kesetimbangan termal">
<h2><span class="n">1</span>Suhu & kesetimbangan termal</h2>
<div class="baby">Teh panas yang dibiarkan di meja lama-lama jadi hangat, lalu suhunya sama dengan udara kamar. Teh "memberi" panas ke udara sampai keduanya <b>sama suhu</b>. Keadaan "sudah sama, tidak ada yang memberi lagi" itulah <b>kesetimbangan termal</b>.</div>
<ul>
<li><b>Suhu</b> (sehari-hari) = ukuran <b>panas atau dinginnya</b> benda. Untuk mendeskripsikannya perlu <b>alat ukur</b> dan <b>skala</b>.</li>
<li>Secara fisika, suhu adalah sifat sistem yang menentukan <b>apakah sistem berada dalam kesetimbangan</b> dengan sistem lain.</li>
<li><b>Kesetimbangan termal</b>: dua sistem bersuhu berbeda yang bersentuhan (kontak termal) <b>pada akhirnya akan mencapai suhu yang sama</b>.</li>
<li>Alat ukur suhu = <b>termometer</b>. Skala numerik: <b>°C (Celsius), °R (Reamur), °F (Fahrenheit), K (Kelvin)</b>.</li>
</ul>
<figure><svg viewBox="0 0 640 260" role="img" aria-label="Empat skala termometer">
<g font-size="13" class="svgt" text-anchor="middle">
<path d="M60 50H600" stroke="#e0287a" stroke-width="2" stroke-dasharray="6 4"/><path d="M60 200H600" stroke="#2b59ff" stroke-width="2" stroke-dasharray="6 4"/>
<text x="40" y="45" fill="#e0287a" text-anchor="start" font-size="12">didih</text><text x="40" y="215" fill="#2b59ff" text-anchor="start" font-size="12">beku</text>
<g><rect x="140" y="30" width="26" height="190" rx="13" fill="#fff" stroke="#999" stroke-width="2"/><rect x="147" y="110" width="12" height="105" fill="#e0287a"/><circle cx="153" cy="225" r="18" fill="#e0287a"/><text x="200" y="43">100</text><text x="196" y="193">0</text><text x="153" y="20" font-weight="700">Celsius</text></g>
<g><rect x="270" y="30" width="26" height="190" rx="13" fill="#fff" stroke="#999" stroke-width="2"/><rect x="277" y="110" width="12" height="105" fill="#f06a12"/><circle cx="283" cy="225" r="18" fill="#f06a12"/><text x="326" y="43">80</text><text x="322" y="193">0</text><text x="283" y="20" font-weight="700">Reamur</text></g>
<g><rect x="400" y="30" width="26" height="190" rx="13" fill="#fff" stroke="#999" stroke-width="2"/><rect x="407" y="110" width="12" height="105" fill="#7b3fe4"/><circle cx="413" cy="225" r="18" fill="#7b3fe4"/><text x="460" y="43">212</text><text x="456" y="193">32</text><text x="413" y="20" font-weight="700">Fahrenheit</text></g>
<g><rect x="530" y="30" width="26" height="190" rx="13" fill="#fff" stroke="#999" stroke-width="2"/><rect x="537" y="110" width="12" height="105" fill="#0aa38a"/><circle cx="543" cy="225" r="18" fill="#0aa38a"/><text x="590" y="43">373</text><text x="588" y="193">273</text><text x="543" y="20" font-weight="700">Kelvin</text></g>
<text x="320" y="255" class="svgm">Rentang beku–didih: C 100 skala, R 80, F 180, K 100 → perbandingan 5 : 4 : 9 : 5</text>
</g></svg></figure>
<label class="done-chk"><input type="checkbox" data-k="ter1"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-konversi" data-t="2. Konversi suhu">
<h2><span class="n">2</span>Konversi suhu antar-skala</h2>
<div class="baby">Semua termometer "setuju" di dua titik: <b>es mencair</b> dan <b>air mendidih</b>. Bedanya hanya angka yang ditulis. Jadi cara mengubahnya: cari dulu <b>"sudah berapa persen jalan"</b> dari titik beku ke titik didih, lalu pakai persen yang sama di skala lain.</div>
<div class="tip"><b>(T − T₀) ÷ (Tₐ − T₀) skala X = (T − T₀) ÷ (Tₐ − T₀) skala Y</b><br>T = suhu yang dicari · Tₐ = titik didih air · T₀ = titik beku air<br>Jalan pintas: <b>C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5</b></div>
<div class="tw"><table class="stack"><thead><tr><th>Dari °C ke…</th><th>Rumus</th><th>Contoh 30 °C</th></tr></thead><tbody>
<tr><td>°R</td><td>R = 4/5 × C</td><td>24 °R</td></tr>
<tr><td>°F</td><td>F = 9/5 × C + 32</td><td>86 °F</td></tr>
<tr><td>K</td><td>K = C + 273</td><td>303 K</td></tr>
</tbody></table></div>
<div class="ex"><b>Termometer buatan sendiri.</b> Termometer X menunjukkan −10 °X saat es mencair dan 140 °X saat air mendidih. Berapa °X untuk 40 °C?<br>
Skala C: (40 − 0) ÷ (100 − 0) = 0,4 (sudah 40% jalan).<br>
Skala X: T = −10 + 0,4 × (140 − (−10)) = −10 + 0,4 × 150 = <b>50 °X</b>.</div>
<div class="mem"><b>"Lima Empat Sembilan Lima"</b> = C, R, F, K. Ingat F harus dikurangi 32 dulu dan K dikurangi 273 dulu, karena keduanya tidak mulai dari nol.</div>
<div data-calc="suhu"></div>
<div data-gen="suhu"></div>
<label class="done-chk"><input type="checkbox" data-k="ter2"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-muai" data-t="3. Pemuaian">
<h2><span class="n">3</span>Pemuaian: panjang, luas, volume</h2>
<div class="baby">Atom-atom di dalam benda selalu <b>bergoyang</b>. Saat dipanaskan, goyangannya makin heboh sehingga mereka butuh <b>ruang lebih lebar</b>. Hasilnya, benda <b>memuai</b>. Saat didinginkan, goyangan mengecil dan benda <b>menyusut</b>.</div>
<ul>
<li>Zat pada umumnya <b>memuai jika dipanaskan</b> dan <b>menyusut jika didinginkan</b>.</li>
<li>Contoh slide: sambungan <b>rel kereta</b> diberi sedikit <b>celah</b> untuk pemuaian. Tanpa celah, rel bisa melengkung saat siang yang sangat panas.</li>
</ul>
<div class="tip"><b>ΔL = L₀ α ΔT</b> (muai panjang) · <b>ΔA = A₀ β ΔT</b> (muai luas) · <b>ΔV = V₀ γ ΔT</b> (muai volume)<br><b>β = 2α</b> dan <b>γ = 3α</b>. Satuan α, β, γ: °C⁻¹ (per °C). ΔT = perubahan suhu.</div>
<figure><svg viewBox="0 0 640 200" role="img" aria-label="Celah pemuaian rel kereta">
<g font-size="13" class="svgt">
<text x="20" y="30" font-weight="700">Pagi (dingin)</text>
<rect x="20" y="45" width="280" height="22" rx="4" fill="#8a8f98"/><rect x="316" y="45" width="300" height="22" rx="4" fill="#8a8f98"/>
<path d="M300 38V75M316 38V75" stroke="#2b59ff" stroke-width="2"/><text x="308" y="92" text-anchor="middle" fill="#2b59ff">celah</text>
<text x="20" y="130" font-weight="700">Siang terik (rel memuai)</text>
<rect x="20" y="145" width="290" height="22" rx="4" fill="#c86b5a"/><rect x="310" y="145" width="306" height="22" rx="4" fill="#c86b5a"/>
<path d="M310 138V175" stroke="#e0287a" stroke-width="2"/><text x="310" y="192" text-anchor="middle" fill="#e0287a">celah tertutup, rel aman</text>
</g></svg><figcaption>Celah kecil memberi ruang bagi pertambahan panjang. Prinsip yang sama dipakai pada <b>siar dilatasi</b> (expansion joint) di jembatan dan lantai beton panjang.</figcaption></figure>
<h3>Koefisien muai panjang beberapa material</h3>
<div class="tw"><table class="stack"><thead><tr><th>Material</th><th>α (× 10⁻⁶ /°C)</th><th>Catatan</th></tr></thead><tbody>
<tr><td>Polietilena (PE)</td><td>100–200</td><td>Ikatan sekunder lemah → muai besar</td></tr>
<tr><td>PVC</td><td>50–80</td><td>Pipa PVC panjang perlu ruang gerak</td></tr>
<tr><td>Aluminium</td><td>24</td><td>Kusen aluminium perlu sealant elastis</td></tr>
<tr><td>Kuningan</td><td>19</td><td></td></tr>
<tr><td>Tembaga</td><td>17</td><td></td></tr>
<tr><td>Baja</td><td>11–12</td><td>Hampir sama dengan beton → beton bertulang kompak</td></tr>
<tr><td>Beton</td><td>10–12</td><td></td></tr>
<tr><td>Kaca biasa</td><td>9</td><td></td></tr>
<tr><td>Keramik alumina</td><td>±8</td><td>Ikatan ionik-kovalen kuat → muai kecil</td></tr>
<tr><td>Kaca borosilikat (Pyrex)</td><td>3,2</td><td>Tahan kejut termal</td></tr>
</tbody></table></div>
<p style="font-size:14px;color:var(--mute)">Nilai umum dari buku fisika dan Callister; angka di tabel slide bisa sedikit berbeda.</p>
<div class="ex"><b>Rel baja.</b> Panjang 25 m, α = 12 × 10⁻⁶ /°C, suhu naik dari 25 °C ke 55 °C.<br>ΔL = 25 × 12 × 10⁻⁶ × 30 = 0,009 m = <b>9 mm</b>. Celah antar-rel minimal sekitar 9 mm.</div>
<div class="app">Baja dan beton punya α yang hampir sama, sehingga beton bertulang tidak "saling tarik" saat suhu berubah. Atap metal, pipa PVC, dan kusen aluminium wajib diberi ruang muai. Kaca jendela besar dipasang dengan karet/sealant agar tidak pecah saat memuai.</div>
<div data-calc="muai"></div>
<div data-gen="muai,muai2"></div>
<label class="done-chk"><input type="checkbox" data-k="ter3"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-kalor" data-t="4. Kalor, kalor jenis, kapasitas kalor">
<h2><span class="n">4</span>Kalor, kalor jenis, kapasitas kalor</h2>
<div class="baby"><b>Kalor</b> itu seperti <b>air yang mengalir</b>. Air turun dari tempat tinggi ke rendah; kalor mengalir dari benda <b>bersuhu tinggi</b> ke benda <b>bersuhu rendah</b>. Ada benda yang "rakus" kalor: butuh banyak sekali kalor baru suhunya naik sedikit (contoh: air). Ada yang "irit": sedikit kalor saja langsung panas (contoh: wajan besi).</div>
<ul>
<li><b>Kalor</b> = transfer energi dari satu benda ke benda lain karena <b>perbedaan suhu</b>.</li>
<li>Satuan SI kalor: <b>joule</b>. <b>1 kal = 4,186 J</b> (tara kalor mekanik).</li>
<li><b>1 kalori</b> = kalor untuk menaikkan suhu <b>1 gram air</b> sebesar <b>1 °C</b>.</li>
<li>Efek kalor: (1) <b>mengubah suhu</b> benda; (2) <b>mengubah wujud</b> zat.</li>
</ul>
<div class="tip"><b>Q = m c ΔT</b> · Q kalor (kal), m massa (g), c kalor jenis (kal/g°C), ΔT perubahan suhu (°C)<br><b>C = m c</b> · C kapasitas kalor (kal/°C)</div>
<div class="cols2">
<div><h4>Kalor jenis (c)</h4><p>Kalor untuk menaikkan suhu <b>satu satuan massa</b> zat sebesar <b>satu satuan suhu</b>. Ini <b>sifat khas zat</b>: air selalu 1 kal/g°C, berapa pun banyaknya.</p></div>
<div><h4>Kapasitas kalor (C)</h4><p>Kalor untuk menaikkan suhu <b>seluruh benda</b> 1 °C. Makin besar massa, makin besar C. Jadi C <b>bukan</b> besaran khas: zat sama bisa punya C berbeda jika massanya beda; zat berbeda bisa punya C sama.</p></div>
</div>
<div class="tw"><table class="stack"><thead><tr><th>Zat</th><th>c (kal/g°C)</th><th>c (J/kg·K)</th></tr></thead><tbody>
<tr><td>Air</td><td>1,00</td><td>4.186</td></tr>
<tr><td>Polietilena (PE)</td><td>±0,5</td><td>±2.100</td></tr>
<tr><td>Es</td><td>0,50</td><td>2.100</td></tr>
<tr><td>Uap air</td><td>0,48</td><td>2.010</td></tr>
<tr><td>Kayu</td><td>±0,4</td><td>±1.700</td></tr>
<tr><td>Aluminium</td><td>0,22</td><td>900</td></tr>
<tr><td>Beton</td><td>±0,21</td><td>±880</td></tr>
<tr><td>Kaca</td><td>±0,20</td><td>±840</td></tr>
<tr><td>Besi/baja</td><td>0,11</td><td>450</td></tr>
<tr><td>Tembaga</td><td>0,093</td><td>390</td></tr>
</tbody></table></div>
<div class="flag"><b>Kenapa suhu naiknya berbeda?</b> Panci air dan wajan besi dipanaskan sama lama, jadi menyerap kalor yang sama. Wajan cepat panas karena c besi kecil; air lambat panas karena c air besar. Makin banyak airnya, makin lama juga pemanasannya (kapasitas kalor makin besar). Polimer dan air termasuk material dengan kapasitas panas tinggi (slide K14).</div>
<div class="ex"><b>Soal:</b> 500 g air dipanaskan dari 25 °C ke 65 °C.<br>Q = 500 × 1 × 40 = <b>20.000 kal</b> = 20.000 × 4,186 = <b>83.720 J</b>.</div>
<div data-calc="kalor"></div>
<div data-gen="kalor"></div>
<label class="done-chk"><input type="checkbox" data-k="ter4"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-fasa" data-t="5. Perubahan wujud & kalor laten">
<h2><span class="n">5</span>Perubahan wujud & kalor laten</h2>
<div class="baby">Saat es mencair, termometer di dalamnya <b>diam di 0 °C</b> walau terus dipanaskan. Ke mana kalornya? Kalor itu dipakai untuk <b>memutus pegangan antar-molekul</b>, bukan untuk menaikkan suhu. Kalor "tersembunyi" ini disebut <b>kalor laten</b> (laten = tersembunyi).</div>
<div class="tip"><b>Q = m L</b> · L kalor laten (kal/g)<br>Kalor lebur es (0 °C) = <b>80 kal/g</b> · Kalor uap air (100 °C) = <b>530 kal/g menurut slide</b> (buku umum: 540 kal/g ≈ 2.260 kJ/kg)</div>
<figure><svg viewBox="0 0 640 280" role="img" aria-label="Kurva pemanasan es menjadi uap">
<path d="M70 240H620M70 240V20" class="svgl" stroke-width="2"/>
<path d="M70 225L110 180H190L240 120H520L570 60" fill="none" stroke="#f06a12" stroke-width="5" stroke-linejoin="round"/>
<g font-size="12.5" class="svgt">
<text x="22" y="184">0 °C</text><text x="14" y="124">100 °C</text><path d="M66 180H74M66 120H74" class="svgl" stroke-width="2"/>
<text x="116" y="232" fill="#2b59ff">es naik</text><text x="165" y="202" text-anchor="middle" fill="#2b59ff" font-weight="700">melebur (Q = mL)</text>
<text x="208" y="142" text-anchor="end" fill="#0aa38a">air naik</text><text x="300" y="112" fill="#e0287a" font-weight="700">menguap (Q = mL), paling panjang</text>
<text x="580" y="105">uap naik</text>
<text x="340" y="262" text-anchor="middle">kalor yang diberikan →</text><text x="30" y="40" transform="rotate(-90 30 40)" text-anchor="end">suhu</text>
<text x="400" y="200" class="svgm">garis miring: Q = m c ΔT</text><text x="400" y="218" class="svgm">garis datar: Q = m L (suhu tetap)</text>
</g></svg><figcaption>Bagian datar = perubahan wujud, suhunya tetap. Bagian menguap paling panjang karena kalor uap jauh lebih besar dari kalor lebur.</figcaption></figure>
<div class="ex"><b>100 g es −10 °C sampai menjadi uap 100 °C</b> (c es 0,5; L lebur 80; c air 1; L uap 540):<br>
1) es −10 → 0 °C: 100 × 0,5 × 10 = 500 kal<br>2) melebur: 100 × 80 = 8.000 kal<br>3) air 0 → 100 °C: 100 × 1 × 100 = 10.000 kal<br>4) menguap: 100 × 540 = 54.000 kal<br>Total = <b>72.500 kal</b> (bila memakai 530 kal/g dari slide: 71.500 kal).</div>
<div class="flag">Slide menulis kalor penguapan air 530 kal/g, sedangkan kebanyakan buku memakai 540 kal/g. Di ujian, pakai angka yang diberikan soal. Bila soal tidak memberi angka, tulis asumsi yang kamu pakai.</div>
<div data-calc="fasa"></div>
<div data-gen="fasa"></div>
<label class="done-chk"><input type="checkbox" data-k="ter5"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-pindah" data-t="6. Perpindahan kalor">
<h2><span class="n">6</span>Perpindahan kalor: konduksi, konveksi, radiasi</h2>
<div class="baby">Ada tiga cara panas "bepergian": <b>konduksi</b> = estafet dari tangan ke tangan (partikel diam di tempat, panasnya yang lewat); <b>konveksi</b> = panas <b>menumpang</b> zat yang mengalir (air atau udara bergerak); <b>radiasi</b> = panas <b>terbang</b> sebagai gelombang, tanpa perlu perantara, seperti sinar matahari.</div>
<figure><svg viewBox="0 0 660 230" role="img" aria-label="Konduksi konveksi radiasi">
<defs><marker id="ta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0287a"/></marker></defs>
<g font-size="13" class="svgt" text-anchor="middle">
<path d="M50 110h110v80q0 15-15 15H65q-15 0-15-15z" fill="#bfe8ff" stroke="#5d5970" stroke-width="2"/><path d="M50 125h110" stroke="#e0287a" stroke-width="2"/>
<path d="M90 190L170 40" stroke="#8a8f98" stroke-width="8" stroke-linecap="round"/>
<path d="M110 150L160 58" stroke="#e0287a" stroke-width="3" marker-end="url(#ta)"/><text x="105" y="225" font-weight="700">Konduksi</text><text x="190" y="30" class="svgm">ujung sendok ikut panas</text>
<path d="M270 90h130v100q0 15-15 15H285q-15 0-15-15z" fill="#bfe8ff" stroke="#5d5970" stroke-width="2"/>
<path d="M300 185q-15-40 0-75M370 110q15 40 0 75" stroke="#e0287a" stroke-width="3" fill="none" marker-end="url(#ta)"/><path d="M300 110q35-10 70 0M370 185q-35 10-70 0" stroke="#2b59ff" stroke-width="3" fill="none" marker-end="url(#ta)"/>
<path d="M300 215q10-12 0-22q15 10 10 22M330 215q10-14 0-25q16 12 10 25M360 215q10-12 0-22q15 10 10 22" fill="#f06a12"/>
<text x="335" y="70" font-weight="700">Konveksi</text><text x="335" y="52" class="svgm">air panas naik, dingin turun</text>
<circle cx="500" cy="70" r="30" fill="#f6b917"/><g stroke="#f6b917" stroke-width="3"><path d="M500 25v-12M500 115v12M455 70h-12M545 70h12"/></g>
<path d="M530 95q10 10 20 0t20 0 20 0" stroke="#e0287a" stroke-width="3" fill="none"/><path d="M520 120q10 10 20 0t20 0 20 0" stroke="#e0287a" stroke-width="3" fill="none" marker-end="url(#ta)"/>
<rect x="580" y="130" width="60" height="60" fill="#f6d9b0" stroke="#a15c00" stroke-width="2"/><path d="M572 132l38-30 38 30" fill="#c86b5a"/>
<text x="560" y="225" font-weight="700">Radiasi</text><text x="560" y="210" class="svgm">tanpa medium</text>
</g></svg></figure>
<h3>6.1 Konduksi</h3>
<ul>
<li>Contoh slide: <b>ujung sendok</b> dicelup air panas, lama-lama gagangnya ikut panas.</li>
<li><b>Logam</b>: konduktivitas panas <b>k tinggi</b> karena <b>elektron bebas</b> bergerak cepat membawa energi.</li>
<li><b>Non-logam / berpori</b> (kayu, isolator, keramik berpori, polimer): <b>k kecil</b> karena hanya mengandalkan <b>getaran molekul/kisi (fonon)</b> yang lambat dan mudah terhambat.</li>
</ul>
<div class="tip"><b>Laju konduksi H = k A ΔT ÷ L</b> (pengayaan) · k konduktivitas (W/m·K), A luas, ΔT beda suhu, L tebal.</div>
<div class="tw"><table class="stack"><thead><tr><th>Material</th><th>k (W/m·K, kira-kira)</th><th>Golongan</th></tr></thead><tbody>
<tr><td>Tembaga</td><td>±400</td><td>Konduktor</td></tr>
<tr><td>Aluminium</td><td>±237</td><td>Konduktor</td></tr>
<tr><td>Baja karbon</td><td>±50</td><td>Konduktor</td></tr>
<tr><td>Beton</td><td>0,8–1,7</td><td>Sedang</td></tr>
<tr><td>Kaca</td><td>±1,0</td><td>Sedang</td></tr>
<tr><td>Bata merah</td><td>±0,7</td><td>Sedang</td></tr>
<tr><td>Bata ringan AAC</td><td>±0,15</td><td>Isolator</td></tr>
<tr><td>Kayu</td><td>±0,13</td><td>Isolator</td></tr>
<tr><td>Rockwool / glasswool</td><td>±0,035–0,04</td><td>Isolator sangat baik</td></tr>
<tr><td>Udara diam</td><td>±0,026</td><td>Isolator (itulah sebabnya material berpori isolatif)</td></tr>
</tbody></table></div>
<div class="ex"><b>Bata merah vs AAC.</b> Dinding 10 m², tebal 0,15 m, beda suhu luar-dalam 8 °C.<br>Bata merah: H = 0,7 × 10 × 8 ÷ 0,15 ≈ <b>373 W</b>. AAC: H = 0,15 × 10 × 8 ÷ 0,15 = <b>80 W</b>. AAC melewatkan panas hampir 5 kali lebih sedikit.</div>
<div data-calc="konduksi"></div>
<h3>6.2 Konveksi</h3>
<ul>
<li>Contoh slide: <b>air dipanaskan dalam panci</b>. Air di dasar panas, memuai, lebih ringan, lalu naik; air dingin turun menggantikan. Terbentuk <b>arus konveksi</b>.</li>
<li>Pemakaian: <b>pendingin komputer</b> (kipas mendorong udara melewati sirip logam: konduksi dari chip ke sirip, konveksi ke udara), <b>oven pembuat roti/kue</b> (oven konveksi meniupkan udara panas).</li>
</ul>
<h3>6.3 Radiasi</h3>
<ul>
<li>Perpindahan kalor lewat gelombang elektromagnetik (inframerah), <b>tidak butuh medium</b>.</li>
<li><b>Termogram</b> (foto kamera inframerah): warna <b>putih dan merah</b> = laju radiasi <b>terbesar</b> (paling panas); hitam = paling dingin (contoh slide: hidung anjing paling dingin).</li>
</ul>
<div class="tip"><b>Stefan-Boltzmann: P = e σ A T⁴</b><br>e = koefisien pemancaran/emisivitas (0–1) · σ = 5,67 × 10⁻⁸ W/m²K⁴ · A = luas permukaan (m²) · T = suhu (<b>kelvin</b>)</div>
<div class="ex">Permukaan hitam (e = 1), A = 1 m², 27 °C = 300 K: P = 5,67 × 10⁻⁸ × 300⁴ ≈ <b>459 W</b>. Jika 327 °C = 600 K (suhu kelvin 2 kali), P = 16 kali ≈ <b>7.348 W</b>.</div>
<div data-calc="radiasi"></div>
<div class="mem"><b>"Sendok, Panci, Matahari"</b> = Konduksi, Konveksi, Radiasi. Untuk Stefan-Boltzmann: <b>suhu wajib kelvin dan dipangkat empat</b>.</div>
<div data-gen="konduksi,radiasi"></div>
<label class="done-chk"><input type="checkbox" data-k="ter6"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-shock" data-t="7. Kejut termal (thermal shock)">
<h2><span class="n">7</span>Kejut termal (thermal shock)</h2>
<div class="baby">Gelas kaca yang baru diisi teh mendidih lalu langsung diguyur air es bisa <b>"krek"</b>. Kulit luarnya mendadak dingin dan ingin <b>mengecil</b>, sementara bagian dalamnya masih panas dan ingin <b>tetap besar</b>. Mereka "tarik-tarikan" sampai kacanya robek.</div>
<ul>
<li><b>Definisi</b>: kondisi saat material mengalami <b>kegagalan struktural</b> (retak, pecah, atau <b>spalling</b>/mengelupas) akibat <b>gradien suhu yang sangat drastis dalam waktu singkat</b>.</li>
<li><b>Mekanisme</b>: permukaan mendingin/memanas mendadak → pemuaian/penyusutan <b>tidak merata</b> antara lapisan luar dan dalam → timbul <b>tegangan internal (thermal stress)</b> → jika melebihi <b>kekuatan tarik (tensile strength)</b>, retakan terbentuk.</li>
</ul>
<figure><svg viewBox="0 0 640 220" role="img" aria-label="Mekanisme kejut termal">
<g font-size="13" class="svgt" text-anchor="middle">
<rect x="60" y="30" width="240" height="150" rx="10" fill="#9fd8f5"/><rect x="90" y="55" width="180" height="100" rx="8" fill="#ffb199"/>
<text x="180" y="100" font-weight="700">dalam: masih panas</text><text x="180" y="118">ingin tetap memuai</text><text x="180" y="22">kulit luar: mendadak dingin, ingin menyusut</text>
<g stroke="#2b59ff" stroke-width="3"><path d="M75 105h12M285 105h-12M180 42v10M180 168v-10"/></g>
<path d="M300 105H350" stroke="#5d5970" stroke-width="3"/><path d="M340 95l12 10-12 10" fill="none" stroke="#5d5970" stroke-width="3"/>
<rect x="380" y="30" width="240" height="150" rx="10" fill="#d9e6f2" stroke="#8a8f98" stroke-width="2"/>
<path d="M470 30l-10 30 18 18-14 30 16 22-8 50" fill="none" stroke="#e0287a" stroke-width="4" stroke-linejoin="round"/>
<text x="500" y="205">tegangan &gt; kekuatan tarik → RETAK</text><text x="180" y="205">beda suhu luar–dalam → tegangan termal</text>
</g></svg></figure>
<h3>Tiga faktor penyebab (hafalkan!)</h3>
<ol>
<li><b>Koefisien ekspansi termal (α) tinggi</b>: perbedaan muai antar-lapisan makin besar.</li>
<li><b>Konduktivitas panas (k) rendah</b>: panas tertahan di permukaan, memperbesar beda suhu antar-lapisan.</li>
<li><b>Modulus elastisitas (E) tinggi</b>: material sangat kaku/getas, tidak bisa "mengalah".</li>
</ol>
<div class="mem"><b>"Alfa Tinggi, Ka Rendah, E Tinggi"</b> = <b>A-K-E</b> → "AKE retak". Kebalikannya (α kecil, k besar, E kecil) = tahan kejut termal, seperti kaca Pyrex.</div>
<div class="tip"><b>Tegangan termal (pengayaan): σ = E α ΔT</b> untuk benda yang ditahan tidak bebas memuai. Contoh beton: 30 GPa × 10 × 10⁻⁶ × 40 °C = 12 MPa, jauh di atas kekuatan tarik beton (±3 MPa) → retak.</div>
<div data-calc="tegangan"></div>
<div data-gen="tegangan"></div>
<label class="done-chk"><input type="checkbox" data-k="ter7"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-bangunan" data-t="8. Sifat termal & struktur bangunan">
<h2><span class="n">8</span>Keterkaitan dengan ilmu material & struktur bangunan</h2>
<div class="tw"><table class="stack"><thead><tr><th>Parameter termal</th><th>Peran dalam ilmu material</th><th>Aplikasi pada struktur bangunan</th></tr></thead><tbody>
<tr><td><b>Konduktivitas panas (k)</b></td><td>Menentukan klasifikasi material sebagai <b>konduktor atau insulator</b> termal</td><td>Pemilihan <b>bata ringan (AAC)</b>, <b>wol batu (rockwool)</b>, atau <b>kaca Low-E</b> untuk mengurangi beban AC/HVAC</td></tr>
<tr><td><b>Kapasitas panas (C) & kalor jenis (c)</b></td><td>Menentukan <b>inersia termal</b>: kemampuan menyimpan panas dan memperlambat kenaikan suhu</td><td><b>Beton massa</b> menahan lonjakan suhu luar sehingga interior tetap sejuk pada siang hari</td></tr>
<tr><td><b>Kejut termal</b></td><td>Menentukan <b>batas ketahanan</b> material saat terpapar perubahan suhu ekstrem</td><td>Risiko <b>spalling beton saat kebakaran</b>, atau <b>retaknya kaca fasad</b> akibat terik matahari lalu hujan mendadak</td></tr>
</tbody></table></div>
<label class="done-chk"><input type="checkbox" data-k="ter8"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="t-isolasi" data-t="9. Bahan isolasi termal">
<h2><span class="n">9</span>Bahan isolasi termal</h2>
<div class="baby">Isolasi termal itu seperti <b>selimut untuk rumah</b>. Siang hari, ia menahan panas matahari agar tidak masuk; malam di daerah dingin, ia menahan hangat agar tidak keluar. Rahasianya: kebanyakan isolator menjebak <b>udara diam</b> di antara serat atau pori, dan udara diam adalah penghantar panas yang sangat buruk.</div>
<p><b>Prinsip dasar</b>: melindungi dari perpindahan panas antara bagian dalam dan luar bangunan dengan <b>membatasi aliran panas</b> melintasi atap, dinding, lantai, dan komponen struktural lain.</p>
<div class="tw"><table class="stack"><thead><tr><th>Jenis</th><th>Bahan & ciri (slide)</th><th>Keunggulan</th></tr></thead><tbody>
<tr><td><b>Fiberglass</b></td><td>Serat kaca berkualitas tinggi, lentur; bentuk lembaran, gulungan, serat lepas</td><td>Biaya rendah, kinerja termal mengesankan</td></tr>
<tr><td><b>Selulosa</b></td><td>Kertas daur ulang + penghambat api</td><td>Berkelanjutan; isolasi suara & termal</td></tr>
<tr><td><b>Busa semprot</b> (spray foam)</td><td>Busa yang mengisi setiap celah dan sudut</td><td>Kedap udara, cocok untuk bentuk rumit dan tidak beraturan</td></tr>
<tr><td><b>Wol mineral</b></td><td>Dari daur ulang & sumber daya alam (batuan, terak)</td><td>Ketahanan api luar biasa; isolasi akustik & termal sangat baik</td></tr>
<tr><td><b>Foil reflektif</b></td><td>Lembaran aluminium mengkilap, sering pelengkap bahan lain</td><td><b>Memantulkan</b> panas radiasi alih-alih menyerapnya</td></tr>
</tbody></table></div>
<h3>Manfaat isolasi termal (5)</h3>
<ol>
<li><b>Efisiensi energi</b>: membatasi pertukaran panas sehingga ketergantungan pada AC dan pemanas turun drastis.</li>
<li><b>Kenyamanan</b>: suhu ruang stabil, tanpa fluktuasi, angin, dan titik beku.</li>
<li><b>Ketenangan</b>: banyak isolator termal juga menyerap kebisingan (isolasi akustik).</li>
<li><b>Mencegah kondensasi</b>: permukaan dalam tidak terlalu dingin sehingga tidak berembun, mencegah jamur dan kerusakan struktur.</li>
<li><b>Ramah lingkungan</b>: energi lebih hemat → jejak karbon turun.</li>
</ol>
<div class="mem">Manfaat: <b>"EKoKoL"</b> = <b>E</b>nergi hemat, <b>Ko</b>nyaman, <b>Ko</b>ndensasi dicegah (plus tenang), <b>L</b>ingkungan. Jenis: <b>"Fi-Se-Bu-Wo-Fo"</b> = Fiberglass, Selulosa, Busa semprot, Wol mineral, Foil.</div>
<div class="app">Di iklim tropis Indonesia, panas terbesar masuk lewat <b>atap</b>. Kombinasi umum: genteng/atap metal + <b>foil reflektif</b> (memantulkan radiasi) + <b>glasswool</b> di atas plafon (menahan konduksi). Dinding barat yang terkena matahari sore diuntungkan oleh AAC atau dinding dengan rongga udara.</div>
<div data-fc="fc-termal"></div>
<h3>Latihan bab K7</h3><div data-quiz="q-termal"></div>
<label class="done-chk"><input type="checkbox" data-k="ter9"> Saya sudah paham bab K7</label>
</section>
`});

Object.assign(window.FC = window.FC || {}, {
'fc-termal': [['Kesetimbangan termal', 'Dua sistem bersentuhan akhirnya bersuhu sama'], ['Titik beku/didih F', '32 / 212'], ['Titik beku/didih R', '0 / 80'], ['C : R : (F−32) : (K−273)', '5 : 4 : 9 : 5'], ['Muai panjang', 'ΔL = L₀ α ΔT'], ['β dan γ', 'β = 2α, γ = 3α'], ['Kalor', 'Energi berpindah karena beda suhu'], ['1 kalori', 'Naikkan 1 g air sebesar 1 °C = 4,186 J'], ['Q = m c ΔT', 'Kalor untuk ubah suhu'], ['Kapasitas kalor', 'C = m c (bukan besaran khas)'], ['Kalor laten', 'Q = m L; suhu tetap'], ['L lebur es', '80 kal/g'], ['L uap air', '530 kal/g (slide), 540 (buku)'], ['Logam k tinggi', 'Elektron bebas'], ['Non-logam k rendah', 'Getaran molekul/fonon lambat'], ['Konveksi', 'Panas menumpang aliran fluida'], ['Stefan-Boltzmann', 'P = e σ A T⁴, T dalam kelvin'], ['σ', '5,67 × 10⁻⁸ W/m²K⁴'], ['Kejut termal', 'Retak karena gradien suhu drastis & singkat'], ['3 penyebab kejut termal', 'α tinggi, k rendah, E tinggi'], ['Inersia termal', 'Kapasitas panas tinggi, misal beton massa'], ['Foil reflektif', 'Memantulkan panas radiasi']]
});

Object.assign(window.QZ = window.QZ || {}, {
'q-termal': [
{q: 'Dua benda bersuhu berbeda saling bersentuhan. Akhirnya keduanya bersuhu sama. Keadaan ini disebut…', o: ['Kesetimbangan termal', 'Kejut termal', 'Kalor laten', 'Inersia termal', 'Konveksi'], a: 0},
{q: 'Suhu 50 °C setara dengan…', o: ['122 °F', '90 °F', '82 °F', '323 °F', '40 °F'], a: 0, e: 'F = 9/5 × 50 + 32 = 122.'},
{q: 'Suhu 60 °R setara dengan…', o: ['75 °C', '48 °C', '60 °C', '80 °C', '333 °C'], a: 0, e: 'C = 5/4 × 60 = 75 °C.'},
{q: 'Jika koefisien muai panjang α, maka koefisien muai volume γ adalah…', o: ['3α', '2α', 'α', 'α/3', 'α²'], a: 0},
{q: 'Batang aluminium 2 m (α = 24 × 10⁻⁶ /°C) dipanaskan 50 °C. Pertambahan panjangnya…', o: ['2,4 mm', '0,24 mm', '24 mm', '1,2 mm', '4,8 mm'], a: 0, e: 'ΔL = 2 × 24 × 10⁻⁶ × 50 = 0,0024 m = 2,4 mm.'},
{q: 'Satu kalori didefinisikan sebagai kalor untuk…', o: ['Menaikkan suhu 1 gram air sebesar 1 °C', 'Menaikkan suhu 1 kg air sebesar 1 °C', 'Mencairkan 1 gram es', 'Menguapkan 1 gram air', 'Menaikkan suhu 1 gram besi sebesar 1 °C'], a: 0},
{q: 'Kalor untuk menaikkan suhu 200 g air dari 20 °C ke 70 °C adalah…', o: ['10.000 kal', '1.000 kal', '14.000 kal', '4.000 kal', '50 kal'], a: 0},
{q: 'Pernyataan yang BENAR tentang kapasitas kalor adalah…', o: ['Makin besar massa, makin besar kapasitas kalornya', 'Kapasitas kalor adalah besaran khas zat', 'Zat yang sama selalu punya kapasitas kalor sama', 'Kapasitas kalor tidak bergantung massa', 'Satuannya kal/g°C'], a: 0, e: 'C = m c, jadi bergantung massa. Yang khas zat adalah kalor jenis c.'},
{q: 'Saat es sedang melebur, kalor yang diberikan digunakan untuk…', o: ['Mengubah wujud, suhu tetap', 'Menaikkan suhu es', 'Menurunkan suhu es', 'Memancarkan radiasi', 'Menambah massa'], a: 0},
{q: 'Kalor untuk meleburkan 50 g es pada 0 °C (L = 80 kal/g)…', o: ['4.000 kal', '400 kal', '130 kal', '1,6 kal', '27.000 kal'], a: 0},
{q: 'Logam memiliki konduktivitas panas tinggi terutama karena…', o: ['Pergerakan cepat elektron bebas', 'Getaran molekul yang lambat', 'Memiliki banyak pori', 'Ikatan van der Waals', 'Massa jenisnya rendah'], a: 0},
{q: 'Air yang dipanaskan di panci berputar naik-turun. Peristiwa ini adalah…', o: ['Konveksi', 'Konduksi', 'Radiasi', 'Kalor laten', 'Kejut termal'], a: 0},
{q: 'Pada persamaan Stefan-Boltzmann, suhu harus dinyatakan dalam…', o: ['Kelvin', 'Celsius', 'Fahrenheit', 'Reamur', 'Bebas'], a: 0},
{q: 'Jika suhu mutlak benda dinaikkan dua kali, daya radiasinya menjadi…', o: ['16 kali', '2 kali', '4 kali', '8 kali', 'Tetap'], a: 0, e: 'P ∝ T⁴ → 2⁴ = 16.'},
{q: 'Faktor yang MEMPERBESAR risiko kejut termal adalah…', o: ['Koefisien muai tinggi, konduktivitas rendah, modulus elastisitas tinggi', 'Koefisien muai rendah, konduktivitas tinggi, modulus rendah', 'Massa jenis rendah', 'Kalor jenis tinggi', 'Permukaan berwarna gelap'], a: 0},
{q: 'Pada hasil termogram, laju radiasi terbesar ditunjukkan oleh warna…', o: ['Putih dan merah', 'Hitam', 'Biru tua', 'Ungu', 'Hijau'], a: 0},
{q: 'Beton massa membuat ruangan tetap sejuk pada siang hari karena…', o: ['Kapasitas panasnya tinggi (inersia termal)', 'Konduktivitasnya sangat tinggi', 'Memantulkan semua radiasi', 'Mudah memuai', 'Bersifat konduktor listrik'], a: 0},
{q: 'Bahan isolasi termal yang memantulkan panas alih-alih menyerapnya adalah…', o: ['Foil reflektif', 'Selulosa', 'Busa semprot', 'Fiberglass', 'Wol mineral'], a: 0},
{q: 'Isolasi selulosa terbuat dari…', o: ['Kertas daur ulang yang diberi penghambat api', 'Serat kaca', 'Batuan vulkanik', 'Busa poliuretan', 'Aluminium foil'], a: 0},
{q: 'Spalling beton saat kebakaran gedung adalah contoh…', o: ['Kejut termal', 'Konveksi', 'Kesetimbangan termal', 'Kalor laten', 'Radiasi'], a: 0}]
});
