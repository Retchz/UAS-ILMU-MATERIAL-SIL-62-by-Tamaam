(window.PAGES = window.PAGES || []).push({id: 'fasa', g: 'UTS', label: 'Diagram Fasa', color: '#e2560f', title: 'UTS · Kuliah W3: Diagram Fasa', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#e2560f,#f6b917)">
<svg class="dots" viewBox="0 0 100 100"><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M10 90L45 40L90 20"/><path d="M45 40L60 90"/><path d="M10 60Q30 55 45 40"/></g><circle cx="45" cy="40" r="7" fill="#fff"/></svg>
<h1>UTS · Kuliah W3 · Diagram fasa</h1>
<p>Diagram fasa itu <b>peta cuaca</b> untuk bahan: di suhu dan tekanan (atau komposisi) berapa ia padat, cair, atau gas. Puncaknya adalah peta paling terkenal di dunia baja: <b>diagram Fe-Fe₃C</b>.</p>
<div class="chips"><span class="chip">Sesi UTS</span><span class="chip">Kuliah · 9 slide</span><span class="chip">Kalkulator jenis baja</span><span class="chip">14 soal kuis</span></div>
</div>

<section class="sec card" id="f-apa" data-t="1. Apa itu diagram fasa?">
<h2><span class="n">1</span>Apa itu diagram fasa?</h2>
<div class="baby"><b>Fasa</b> itu "wujud" yang seragam: es, air, uap. <b>Diagram fasa</b> adalah peta yang menunjukkan wujud mana yang muncul kalau suhunya sekian dan tekanannya (atau campurannya) sekian. Garis di peta itu "perbatasan negara" antara wujud.</div>
<ul>
<li>Hubungan antara <b>temperatur</b> (pendinginan & pemanasan) dengan perubahan keadaan fasa makro dan mikro.</li>
<li>Menunjukkan titik dan garis yang memisahkan berbagai fasa zat.</li>
<li>Dipakai untuk memahami struktur dan sifat material saat suhu dan tekanan berubah.</li>
</ul>
<h3>Enam perubahan fasa (slide 5)</h3>
<figure><svg viewBox="0 0 520 210" role="img" aria-label="Segitiga perubahan fasa padat cair gas">
<g font-weight="800" font-size="15" text-anchor="middle"><circle cx="90" cy="160" r="40" fill="#0d8bd9"/><text x="90" y="165" fill="#fff">PADAT</text><circle cx="430" cy="160" r="40" fill="#0aa38a"/><text x="430" y="165" fill="#fff">CAIR</text><circle cx="260" cy="45" r="40" fill="#e2560f"/><text x="260" y="50" fill="#fff">GAS</text></g>
<g stroke-width="3" fill="none"><path d="M135 150H385" stroke="#e0287a"/><path d="M385 172H135" stroke="#2b59ff"/><path d="M398 128L294 66" stroke="#e0287a"/><path d="M282 78L386 140" stroke="#2b59ff"/><path d="M122 128L226 66" stroke="#e0287a"/><path d="M238 78L134 140" stroke="#2b59ff"/></g>
<g font-size="13" class="svgt" text-anchor="middle"><text x="260" y="143">melebur →</text><text x="260" y="192">← membeku</text><text x="370" y="92">← menguap</text><text x="316" y="122">mengembun →</text><text x="150" y="92">menyublim →</text><text x="205" y="125">← deposisi</text></g>
</svg><figcaption>Sublimasi: padat → gas langsung (kapur barus). Deposisi: gas → padat langsung (embun beku).</figcaption></figure>
<label class="done-chk"><input type="checkbox" data-k="fs1"> Saya paham arti diagram fasa</label>
</section>

<section class="sec card" id="f-air" data-t="2. Diagram fasa air">
<h2><span class="n">2</span>Diagram fasa air (tekanan vs suhu)</h2>
<div class="baby">Air itu unik: <b>es mencair kalau ditekan</b>. Makanya garis padat-cair di diagram air miring ke kiri. Itu juga sebabnya pisau sepatu skate bisa meluncur di atas lapisan tipis air.</div>
<figure><svg viewBox="0 0 520 260" role="img" aria-label="Diagram fasa air dengan titik tripel dan titik kritis">
<path d="M60 20V220H500" fill="none" class="svgl" stroke-width="2"/>
<rect x="60" y="20" width="440" height="200" fill="none"/>
<path d="M70 215Q150 205 180 160" fill="none" stroke="#0d8bd9" stroke-width="4"/>
<path d="M180 160L160 25" stroke="#0d8bd9" stroke-width="4"/>
<path d="M180 160Q300 100 420 60" fill="none" stroke="#0aa38a" stroke-width="4"/>
<circle cx="180" cy="160" r="7" fill="#e0287a"/><circle cx="420" cy="60" r="7" fill="#e2560f"/>
<g font-weight="800" font-size="16"><text x="85" y="90" fill="#0d8bd9">PADAT (es)</text><text x="250" y="60" fill="#0aa38a">CAIR</text><text x="330" y="180" fill="#e2560f">GAS (uap)</text></g>
<g font-size="12.5" class="svgm"><text x="190" y="180">titik tripel</text><text x="190" y="195">0,01 °C; 611,657 Pa</text><text x="380" y="45">titik kritis 374 °C; 218 atm</text></g>
<text x="20" y="120" class="svgt" font-size="13" font-weight="800" transform="rotate(-90 20 120)">tekanan</text><text x="270" y="245" class="svgt" font-size="13" font-weight="800">suhu</text>
</svg><figcaption>Garis biru kanan (padat-cair) miring ke KIRI: khas air.</figcaption></figure>
<div class="tw"><table class="stack"><thead><tr><th>Titik</th><th>Suhu</th><th>Tekanan</th></tr></thead><tbody>
<tr><td>Titik beku (1 atm)</td><td>273,15 K (0 °C)</td><td>101,325 kPa</td></tr>
<tr><td>Titik didih (1 atm)</td><td>373,15 K (100 °C)</td><td>101,325 kPa</td></tr>
<tr><td><b>Titik tripel</b> (padat, cair, gas hidup bersama)</td><td>273,16 K (0,01 °C)</td><td>611,657 Pa (≈ 0,006 atm)</td></tr>
<tr><td><b>Titik kritis</b> (cair dan gas tak bisa dibedakan lagi)</td><td>647 K (≈ 374 °C)</td><td>22,064 MPa (≈ 218 atm)</td></tr>
</tbody></table></div>
<div class="mem"><b>Tripel = "tiga sahabat"</b> (padat, cair, gas) ketemu di satu titik. <b>Kritis = "batas akhir"</b> garis cair-gas, setelah itu cair dan gas melebur jadi satu (fluida superkritis).</div>
<label class="done-chk"><input type="checkbox" data-k="fs2"> Saya hafal titik-titik diagram air</label>
</section>

<section class="sec card" id="f-tipe" data-t="3. Tipe diagram & diagram Cu-Ag">
<h2><span class="n">3</span>Tipe diagram fasa & contoh biner Cu-Ag</h2>
<div class="cols2">
<div><h4>Tunggal (uner)</h4><p>Satu zat saja. Contoh slide: diagram tekanan-suhu <b>besi</b> dengan fasa α, γ, δ, ε, cair, gas (garis di 910, 1394, 1539, 3000 °C).</p></div>
<div><h4>Biner</h4><p>Dua zat. Contoh: H₂O-NaCl (punya titik peritektik), <b>Cu-Ag</b> (eutektik), dan Fe-Fe₃C.</p></div>
<div><h4>Terner</h4><p>Tiga zat. Contoh: Di-An-Fo (diopsida-anortit-forsterit) pada 1 atm, digambar sebagai segitiga.</p></div>
</div>
<div class="baby">Di diagram <b>biner</b>, sumbu datarnya bukan tekanan lagi, tapi <b>resep campuran</b> (berapa persen bahan B). Sumbu tegaknya suhu. Jadi kita bisa tanya: "campuran 30% perak, dipanaskan sampai 900 °C, wujudnya apa?"</div>
<figure><svg viewBox="0 0 520 260" role="img" aria-label="Diagram eutektik Cu-Ag">
<path d="M50 20V220H490V20" fill="none" class="svgl" stroke-width="2"/>
<path d="M50 40Q200 90 335 150Q400 100 490 70" fill="none" stroke="#e2560f" stroke-width="4"/>
<path d="M50 40Q70 120 85 150L335 150L450 150Q470 110 490 70" fill="none" stroke="#0d8bd9" stroke-width="3"/>
<path d="M85 150Q70 190 62 220M450 150Q462 190 470 220" fill="none" stroke="#7b3fe4" stroke-width="3" stroke-dasharray="6 4"/>
<circle cx="335" cy="150" r="7" fill="#e0287a"/>
<g font-weight="800" font-size="15"><text x="240" y="60" fill="#e2560f">L (cair)</text><text x="150" y="125" class="svgt">α + L</text><text x="390" y="128" class="svgt">β + L</text><text x="230" y="195" class="svgt">α + β</text><text x="58" y="190" class="svgt" font-size="13">α</text><text x="474" y="190" class="svgt" font-size="13">β</text></g>
<g font-size="12" class="svgm"><text x="300" y="172">E: 779 °C, 71,9% Ag</text><text x="20" y="40">A</text><text x="494" y="68">F</text><text x="62" y="148">B 8%</text><text x="420" y="168">G 91,2%</text></g>
<text x="40" y="240" class="svgm" font-size="12">Cu 0%</text><text x="440" y="240" class="svgm" font-size="12">100% Ag</text>
</svg><figcaption>Oranye = liquidus, biru = solidus, ungu putus-putus = solvus. A = titik lebur Cu, F = titik lebur Ag.</figcaption></figure>
<div class="tw"><table class="stack"><thead><tr><th>Istilah</th><th>Arti bahasa bayi</th></tr></thead><tbody>
<tr><td><b>Liquidus</b></td><td>Di atas garis ini semuanya cair.</td></tr>
<tr><td><b>Solidus</b></td><td>Di bawah garis ini semuanya padat.</td></tr>
<tr><td><b>Solvus</b></td><td>Batas kelarutan dalam keadaan padat (berapa banyak Ag bisa "larut" di dalam Cu padat).</td></tr>
<tr><td><b>Eutektik (E)</b></td><td>Campuran ajaib yang meleleh di suhu <b>paling rendah</b> dan langsung berubah cair ↔ dua padat. Cu-Ag: 779 °C pada 71,9% Ag.</td></tr>
<tr><td><b>Kelarutan maksimum</b></td><td>α: 8,0% Ag (titik B). β: 91,2% Ag (titik G).</td></tr>
</tbody></table></div>
<p><b>Diagram tekanan-komposisi dua cairan (slide 4):</b> garis <b>bubble point</b> (di atasnya cair) dan <b>dew point</b> (di bawahnya gas), kemungkinan sistem benzena-toluena.</p>
<label class="done-chk"><input type="checkbox" data-k="fs3"> Saya bisa membaca diagram biner</label>
</section>

<section class="sec card" id="f-fec" data-t="4. Diagram Fe-Fe₃C (baja)">
<h2><span class="n">4</span>Diagram Fe-Fe₃C: peta rahasia baja</h2>
<div class="baby">Baja = besi + sedikit karbon. Sumbu datar diagram ini = <b>berapa persen karbon</b> (0 sampai 6,67%). Sumbu tegak = <b>suhu</b>. Sedikit karbon → baja lunak dan ulet. Banyak karbon → keras tapi getas. Lebih dari 2% → sudah bukan baja lagi, tapi <b>besi tuang</b>.</div>
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Diagram Fe-Fe3C sederhana dengan titik eutektoid dan eutektik">
<path d="M50 15V265H520" fill="none" class="svgl" stroke-width="2"/>
<path d="M50 50L180 110L300 110L520 60" fill="none" stroke="#e2560f" stroke-width="3"/>
<path d="M150 110H520" stroke="#e0287a" stroke-width="3"/>
<path d="M50 150L100 195L150 110" fill="none" stroke="#0d8bd9" stroke-width="3"/>
<path d="M100 195H520" stroke="#7b3fe4" stroke-width="3"/>
<path d="M50 195H58" stroke="#0aa38a" stroke-width="3"/>
<circle cx="100" cy="195" r="7" fill="#7b3fe4"/><circle cx="300" cy="110" r="7" fill="#e0287a"/>
<g font-size="14" font-weight="800"><text x="250" y="70" fill="#e2560f">L (cair)</text><text x="70" y="145" fill="#0d8bd9">γ austenit (FCC)</text><text x="140" y="160" class="svgt" font-size="12">γ + Fe₃C</text><text x="310" y="155" class="svgt" font-size="13">γ + Fe₃C + ledeburit</text><text x="56" y="235" fill="#0aa38a" font-size="12">α + perlit</text><text x="140" y="235" class="svgt" font-size="12">perlit + Fe₃C</text><text x="320" y="235" class="svgt" font-size="13">besi tuang</text></g>
<g font-size="12" class="svgm"><text x="104" y="212">eutektoid 723 °C · 0,83% C</text><text x="304" y="104">eutektik 1130 °C · 4,3% C</text><text x="150" y="104">2%</text></g>
<path d="M150 110V265" stroke="#9e9e9e" stroke-dasharray="5 5"/>
<text x="60" y="285" class="svgm" font-size="12">0%</text><text x="140" y="285" class="svgm" font-size="12">2% C</text><text x="490" y="285" class="svgm" font-size="12">6,67%</text>
<text x="70" y="30" class="svgt" font-size="13" font-weight="800">BAJA ←│→ BESI TUANG</text>
</svg><figcaption>Versi sederhana (tidak berskala) dengan angka slide 7. Garis ungu = eutektoid (A₁), garis pink = eutektik.</figcaption></figure>
<h3>Simbol fasa</h3>
<div class="tw"><table class="stack"><thead><tr><th>Fasa</th><th>Struktur kristal</th><th>Sifat</th><th>Kelarutan karbon</th></tr></thead><tbody>
<tr><td><b>Ferit (α)</b></td><td>BCC</td><td>Lunak, ulet, konduktivitas listrik baik</td><td>Sedikit: maks 0,025% pada 723 °C, 0,008% pada suhu kamar</td></tr>
<tr><td><b>Austenit (γ)</b></td><td>FCC</td><td>Lunak, ulet</td><td>Banyak: maks ±2% (slide 7) atau 2,11% pada 1147 °C (slide 8)</td></tr>
<tr><td><b>Sementit (Fe₃C, CM)</b></td><td>Ortorombik (senyawa intermetalik)</td><td><b>Keras dan rapuh</b>, menaikkan kekerasan baja</td><td>6,67% C</td></tr>
<tr><td>δ (besi delta), L</td><td>BCC / cair</td><td>Hanya di suhu sangat tinggi</td><td></td></tr>
<tr><td><b>Perlit</b></td><td>Lapisan-lapisan ferit + sementit</td><td>Campuran, kuat sedang</td><td>Komposisi eutektoid</td></tr>
<tr><td><b>Ledeburit</b></td><td>Austenit + sementit</td><td>Hasil eutektik</td><td>4,3% C</td></tr>
</tbody></table></div>
<h3>Titik dan garis penting (slide 7)</h3>
<div class="tw"><table class="stack"><thead><tr><th>Titik/garis</th><th>Suhu</th><th>% C</th><th>Reaksi</th></tr></thead><tbody>
<tr><td>Titik lebur besi murni</td><td>1539 °C</td><td>0</td><td></td></tr>
<tr><td><b>Eutektik</b></td><td>1130 °C</td><td>4,3</td><td>Cair → austenit + sementit (ledeburit)</td></tr>
<tr><td><b>Eutektoid (A₁)</b></td><td>723 °C</td><td>0,83</td><td>Austenit → perlit (ferit + sementit)</td></tr>
<tr><td>Titik magnetik A₂</td><td>≈ 768 °C</td><td></td><td>Besi kehilangan sifat magnet di atasnya</td></tr>
<tr><td>Transformasi A₃</td><td>910 °C (0% C)</td><td></td><td>Batas α + γ</td></tr>
<tr><td>Magnetik Fe₃C (A₀)</td><td>210 °C</td><td></td><td></td></tr>
</tbody></table></div>
<div class="tip"><b>Pembagian menurut kadar karbon:</b><br>Baja: C &lt; 2% → <b>hipoeutektoid</b> C &lt; 0,83% (perlit + ferit) · <b>hipereutektoid</b> 0,83-2% (perlit + sementit)<br>Besi tuang: C &gt; 2%</div>
<div class="mem"><b>"Eutek-TOID = TOIDak cair"</b>: eutektoid terjadi dari padat ke padat (austenit → perlit). <b>Eutektik</b> dari cair ke padat. <b>Hipo</b> = di bawah (kurang karbon), <b>hiper</b> = di atas (kelebihan karbon), seperti hipotermia vs hipertermia.</div>
<div class="flag"><b>Angka slide vs buku modern.</b> Slide 7 memakai versi lama: eutektoid 0,83% C / 723 °C, eutektik 1130 °C, batas baja 2%. Callister memakai 0,76% C / 727 °C, 1147 °C, dan 2,14% C. Slide 8 sendiri memakai 1147 °C dan 2,11%. Catatan lain: diagram ini berlaku untuk pendinginan <b>dan</b> pemanasan yang <b>lambat</b> (kesetimbangan); bainit dan martensit <b>tidak</b> ada di diagram ini (terbentuk saat pendinginan cepat, dibaca dari diagram TTT/CCT); titik lebur sementit sekitar 1227 °C, bukan 1147 °C. Untuk ujian, pakai angka dosen tapi ketahui versi buku.</div>
<div class="app">Kaitan dengan K9 (Logam): <b>quenching</b> (celup cepat) membuat austenit berubah jadi martensit yang sangat keras; <b>tempering</b> dilakukan di bawah suhu eutektoid untuk mengurangi getasnya.</div>
<div data-calc="fec"></div>
<div data-gen="fec"></div>
<label class="done-chk"><input type="checkbox" data-k="fs4"> Saya bisa membaca diagram Fe-Fe₃C</label>
</section>

<section class="sec card" id="f-latih" data-t="5. Kartu hafalan & kuis">
<h2><span class="n">5</span>Kartu hafalan & kuis</h2>
<div data-fc="fasa"></div>
<div data-quiz="fasa"></div>
<label class="done-chk"><input type="checkbox" data-k="fs5"> Saya sudah mengerjakan kuis Diagram Fasa</label>
</section>
`});
window.FC = window.FC || {};
window.FC.fasa = [
['Sublimasi', 'Padat → gas tanpa cair'],
['Deposisi', 'Gas → padat tanpa cair'],
['Titik tripel air', '0,01 °C; 611,657 Pa'],
['Titik kritis air', '≈ 374 °C; 22,064 MPa (≈ 218 atm)'],
['Kenapa garis padat-cair air miring ke kiri?', 'Es mencair bila ditekan'],
['3 tipe diagram fasa', 'Tunggal (uner), biner, terner'],
['Eutektik Cu-Ag', '779 °C; 71,9% Ag'],
['Liquidus / solidus / solvus', 'Batas cair penuh / padat penuh / kelarutan padat'],
['Eutektoid (slide)', '723 °C; 0,83% C: austenit → perlit'],
['Eutektik Fe-C (slide)', '1130 °C; 4,3% C: cair → ledeburit'],
['Ferit / austenit / sementit', 'BCC lunak / FCC lunak / Fe₃C keras-rapuh'],
['Batas baja dan besi tuang', '2% C (slide) atau 2,14% (Callister)'],
['Hipoeutektoid', 'C < 0,83%: ferit + perlit'],
['Hipereutektoid', '0,83–2% C: perlit + sementit']
];
window.QZ = window.QZ || {};
window.QZ.fasa = [
{q: 'Perubahan padat langsung menjadi gas disebut…', o: ['Sublimasi', 'Deposisi', 'Kondensasi', 'Peleburan'], a: 0, e: 'Contoh: kapur barus yang lama-lama habis.', t: 'Dasar'},
{q: 'Titik tempat padat, cair, dan gas air berada bersama-sama disebut…', o: ['Titik tripel', 'Titik kritis', 'Titik eutektik', 'Titik didih'], a: 0, e: 'Air: 0,01 °C dan 611,657 Pa.', t: 'Air'},
{q: 'Garis padat-cair pada diagram fasa air miring ke kiri karena…', o: ['Es mencair jika ditekan', 'Air tidak bisa membeku', 'Uap air lebih berat', 'Titik kritisnya rendah'], a: 0, e: 'Menaikkan tekanan menurunkan titik leleh es.', t: 'Air'},
{q: 'Diagram yang menggambarkan kesetimbangan tiga zat disebut…', o: ['Terner', 'Biner', 'Uner', 'Eutektik'], a: 0, e: 'Contoh slide: Di-An-Fo.', t: 'Tipe'},
{q: 'Titik eutektik Cu-Ag terletak pada…', o: ['779 °C dan 71,9% Ag', '723 °C dan 0,83% Ag', '1130 °C dan 4,3% Ag', '1083 °C dan 8% Ag'], a: 0, e: 'Sesuai slide 3.', t: 'Biner'},
{q: 'Garis yang di atasnya seluruh campuran berwujud cair disebut…', o: ['Liquidus', 'Solidus', 'Solvus', 'Eutektoid'], a: 0, e: 'Liquidus = garis "semua cair".', t: 'Biner'},
{q: 'Menurut slide, reaksi eutektoid baja terjadi pada…', o: ['723 °C, 0,83% C', '1130 °C, 4,3% C', '910 °C, 0% C', '1539 °C, 0% C'], a: 0, e: 'Austenit → perlit. Buku modern: 727 °C, 0,76% C.', t: 'Fe-C', d: 'Callister memakai 0,76% C dan 727 °C.'},
{q: 'Reaksi eutektoid pada diagram Fe-Fe₃C adalah…', o: ['Austenit → perlit (ferit + sementit)', 'Cair → ledeburit', 'Ferit → cair', 'Sementit → grafit'], a: 0, e: 'Eutektoid = padat berubah menjadi dua padat lain.', t: 'Fe-C'},
{q: 'Ferit (α) memiliki struktur kristal…', o: ['BCC', 'FCC', 'HCP', 'Ortorombik'], a: 0, e: 'Ferit BCC, austenit FCC, sementit ortorombik.', t: 'Fe-C'},
{q: 'Fasa yang keras dan rapuh serta meningkatkan kekerasan baja adalah…', o: ['Sementit (Fe₃C)', 'Ferit', 'Austenit', 'Cairan'], a: 0, e: 'Sementit mengandung 6,67% C.', t: 'Fe-C'},
{q: 'Baja dengan 0,4% C (angka slide) termasuk…', o: ['Hipoeutektoid: ferit + perlit', 'Hipereutektoid: perlit + sementit', 'Eutektoid: 100% perlit', 'Besi tuang'], a: 0, e: '0,4 < 0,83 → hipoeutektoid.', t: 'Fe-C'},
{q: 'Paduan besi dengan 3% C termasuk…', o: ['Besi tuang', 'Baja hipoeutektoid', 'Baja hipereutektoid', 'Besi murni'], a: 0, e: 'Di atas 2% C (slide) disebut besi tuang.', t: 'Fe-C'},
{q: 'Sumbu horizontal diagram Fe-Fe₃C berhenti di 6,67% C karena…', o: ['Itu komposisi senyawa sementit Fe₃C', 'Besi meleleh di sana', 'Itu titik eutektoid', 'Karbon tidak bisa diukur lebih dari itu'], a: 0, e: 'Catatan transkrip: 6,67% C adalah komposisi Fe₃C.', t: 'Fe-C'},
{q: 'Martensit dapat dibaca langsung pada diagram kesetimbangan Fe-Fe₃C.', a: false, e: 'Salah. Martensit dan bainit terbentuk pada pendinginan cepat dan dibaca dari diagram TTT/CCT, walaupun slide 8 menyebutnya.', t: 'Fe-C', d: 'Slide 8 menyebut bainit dan martensit sebagai "fasa lain" di diagram ini.'}
];
