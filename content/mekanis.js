(window.PAGES = window.PAGES || []).push({id: 'mekanis', g: 'UTS', label: 'Praktikum Uji Mekanis', color: '#0a9b6e', title: 'UTS · Praktikum W5: Sifat Mekanis & Uji Mekanis', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#0a9b6e,#0d8bd9)">
<svg class="dots" viewBox="0 0 100 100"><path d="M10 90L30 30Q45 18 60 22Q75 28 85 50L90 60" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="90" cy="60" r="6" fill="#fff"/></svg>
<h1>UTS · Praktikum W5 · Uji mekanis</h1>
<p>Di lab, bahan "disiksa" dengan cara ditarik, ditekan, dipukul, dan ditusuk, lalu kita catat bagaimana ia melawan. Dari situ kita tahu seberapa <b>kuat</b>, <b>kaku</b>, <b>ulet</b>, <b>keras</b>, dan <b>tangguh</b> sebuah bahan. Halaman ini adalah modul praktikum versi bahasa bayi, lengkap dengan kalkulator untuk laporanmu.</p>
<div class="chips"><span class="chip">Sesi UTS</span><span class="chip">Praktikum · 28 slide</span><span class="chip">5 kalkulator</span><span class="chip">Generator soal hitungan</span><span class="chip">18 soal kuis</span></div>
</div>

<section class="sec card" id="m-jenis" data-t="1. Empat uji mekanis & benda uji">
<h2><span class="n">1</span>Empat uji mekanis dan bentuk benda uji</h2>
<div class="baby">Bayangkan menguji permen karet. <b>Ditarik</b> sampai putus (uji tarik). <b>Ditekuk</b> di tengah (uji lentur). <b>Dipukul</b> palu (uji impak). <b>Ditusuk</b> jarum, lihat bekasnya (uji kekerasan). Empat cara, empat sifat berbeda.</div>
<div class="tw"><table class="stack"><thead><tr><th>Pengujian</th><th>Yang diukur</th><th>Cara singkat</th></tr></thead><tbody>
<tr><td><b>Uji tarik (tensile)</b></td><td>Kekuatan tarik, perpanjangan (elongation), modulus Young</td><td>Benda uji "tulang anjing" ditarik pelan sampai putus</td></tr>
<tr><td><b>Uji lentur (flexural)</b></td><td>Kekuatan lentur</td><td>Ditumpu di 2 titik, ditekan di tengah (three-point bending)</td></tr>
<tr><td><b>Uji impak</b></td><td>Energi yang diserap saat dipatahkan beban kejut</td><td>Dipukul bandul (alat Izod/Charpy), benda uji bertakik</td></tr>
<tr><td><b>Uji kekerasan (hardness)</b></td><td>Ketahanan permukaan terhadap indentasi</td><td>Ditekan indentor, ukur jejaknya</td></tr>
</tbody></table></div>
<h3>Ukuran benda uji di slide 4</h3>
<figure><svg viewBox="0 0 540 150" role="img" aria-label="Benda uji tarik bentuk tulang anjing">
<path d="M20 40h90q20 0 30 18h260q10-18 30-18h90v70h-90q-20 0-30-18H140q-10 18-30 18H20z" fill="#0a9b6e40" stroke="#0a9b6e" stroke-width="3"/>
<path d="M175 75h190" stroke="#e0287a" stroke-width="3" stroke-dasharray="6 4"/><path d="M175 66v18M365 66v18" stroke="#e0287a" stroke-width="3"/>
<text x="270" y="68" text-anchor="middle" fill="#e0287a" font-size="13" font-weight="800">panjang ukur L₀ 65,87 mm</text>
<text x="270" y="140" text-anchor="middle" class="svgt" font-size="13" font-weight="800">panjang total 164 mm · bagian sempit 98,17 × 13,05 mm · ujung 18,97 mm · tebal 4,02 mm</text>
</svg></figure>
<ul><li><b>Impak:</b> panjang 64,00 mm, tebal 4,02 mm, takik V 45° di tengah.</li><li><b>Lentur:</b> batang 12,6 cm × 1,2 cm.</li></ul>
<label class="done-chk"><input type="checkbox" data-k="mk1"> Saya kenal 4 uji mekanis</label>
</section>

<section class="sec card" id="m-kurva" data-t="2. Kurva tegangan-regangan">
<h2><span class="n">2</span>Uji tarik dan kurva tegangan-regangan</h2>
<div class="baby"><b>Tegangan (σ)</b> = seberapa keras kamu menarik, dibagi luas penampang (supaya adil antara batang tipis dan tebal). <b>Regangan (ε)</b> = berapa persen bahan memanjang. Gambar keduanya jadi grafik, dan grafik itu adalah <b>"biodata"</b> sebuah bahan.</div>
<div class="tip">σ = F / A₀ (satuan N/mm² = MPa) · ε = ΔL / L₀ · Di daerah lurus: <b>σ = E ε</b> (seperti y = mx, E = kemiringan)</div>
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Kurva tegangan regangan baja ulet dengan titik P Y M B">
<path d="M50 20V260H520" fill="none" class="svgl" stroke-width="2"/>
<rect x="50" y="20" width="40" height="240" fill="#0d8bd915"/><rect x="90" y="20" width="430" height="240" fill="#f06a1210"/>
<path d="M50 260L85 110L92 100L98 112L104 104L112 108Q200 60 300 55Q380 58 420 90L460 140" fill="none" stroke="#0a9b6e" stroke-width="4"/>
<g fill="#e0287a"><circle cx="85" cy="110" r="6"/><circle cx="98" cy="112" r="6"/><circle cx="300" cy="55" r="6"/><circle cx="460" cy="140" r="6"/></g>
<g font-weight="800" font-size="15" fill="#e0287a"><text x="60" y="104">P</text><text x="104" y="130">Y</text><text x="292" y="45">M</text><text x="468" y="140">B</text></g>
<g font-size="12" class="svgm"><text x="55" y="250">elastis</text><text x="200" y="250">plastis</text><text x="380" y="120">necking</text><text x="160" y="40">pengerasan regangan</text></g>
<text x="16" y="150" class="svgt" font-size="13" font-weight="800" transform="rotate(-90 16 150)">tegangan σ</text><text x="250" y="285" class="svgt" font-size="13" font-weight="800">regangan ε</text>
<path d="M300 55V260" stroke="#9e9e9e" stroke-dasharray="4 4"/>
</svg><figcaption>Gambar 1.1 (baja ulet): P = batas proporsional, Y = titik luluh, M = tegangan maksimum (UTS), B = putus. Biru = daerah elastis, oranye = plastis.</figcaption></figure>
<div class="tw"><table class="stack"><thead><tr><th>Titik / besaran</th><th>Arti bahasa bayi</th><th>Rumus / catatan</th></tr></thead><tbody>
<tr><td><b>a. Batas proporsional (P)</b></td><td>Selama di bawah P, tarik 2× → memanjang 2×. Grafiknya lurus.</td><td>σ = E ε</td></tr>
<tr><td><b>b. Batas elastis</b></td><td>Batas terakhir bahan masih bisa <b>kembali</b> ke panjang semula seperti karet. Lewat sedikit → <b>bengkok permanen</b>.</td><td>Hampir berimpit dengan P</td></tr>
<tr><td><b>c. Titik luluh (Y)</b></td><td>Bahan terus memanjang <b>tanpa</b> tambahan beban, seperti "menyerah sebentar".</td><td>Baja lunak punya titik luluh atas & bawah</td></tr>
<tr><td><b>d. UTS (M)</b></td><td>Tegangan <b>paling tinggi</b> yang bisa ditahan.</td><td>UTS = F maks / A₀</td></tr>
<tr><td><b>e. Kekuatan putus (B)</b></td><td>Tegangan saat putus. Ulet: lebih kecil dari UTS (karena necking). Getas: sama dengan UTS.</td><td>F putus / A₀</td></tr>
<tr><td><b>f. Keuletan</b></td><td>Seberapa jauh bahan bisa "melar" sebelum patah.</td><td>ε% = (L_f − L₀)/L₀ × 100%; R% = (A₀ − A_f)/A₀ × 100%</td></tr>
<tr><td><b>g. Modulus elastisitas E</b></td><td>Ukuran <b>kekakuan</b>. E besar = susah diregangkan.</td><td>E = σ/ε = tan α. Ditentukan <b>energi ikat antaratom</b>, tidak bisa diubah tanpa mengubah struktur</td></tr>
<tr><td><b>h. Modulus kelentingan</b></td><td>Energi yang bisa diserap <b>tanpa rusak</b> (seperti pegas).</td><td>Luas segitiga daerah elastis; Ur = σy²/2E</td></tr>
<tr><td><b>i. Modulus ketangguhan</b></td><td>Energi yang bisa diserap <b>sampai patah</b>.</td><td>Luas seluruh daerah di bawah kurva</td></tr>
</tbody></table></div>
<div class="warn"><b>Aturan emas titik luluh:</b> titik luluh <b>tidak boleh dilewati</b> saat bahan dipakai sebagai struktur (in service), tetapi <b>harus dilewati</b> saat logam dibentuk (rolling, drawing, stretching). UTS sama sekali tidak boleh dilewati di keduanya.</div>
<h3>Metode offset (bahan tanpa titik luluh jelas)</h3>
<p>Baja kekuatan tinggi dan besi tuang yang getas tidak punya titik luluh yang jelas (Gambar 1.2). Caranya: tarik garis <b>sejajar daerah elastis</b> mulai dari regangan <b>0,1-0,2%</b>; perpotongan garis itu dengan kurva = <b>kekuatan luluh</b>.</p>
<div class="ex">Gambar 1.3: beberapa baja punya kemiringan elastis yang <b>sama</b> (E sama), tetapi titik luluhnya beda jauh: soft steel 0,1% C (±30-35 ksi), structural 0,2% C (±45 ksi), machine 0,6% C (±70 ksi), hard steel heat-treated 0,6% C (±100 ksi), spring steel 1% C (±160 ksi). <b>Pelajaran:</b> karbon dan perlakuan panas menaikkan kekuatan, tetapi tidak mengubah kekakuan.</div>
<h3>Kurva rekayasa vs sesungguhnya</h3>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Rekayasa (engineering)</th><th>Sesungguhnya (true)</th></tr></thead><tbody>
<tr><td>Dasar hitung</td><td>Ukuran awal (A₀)</td><td>Ukuran aktual saat itu (A)</td></tr>
<tr><td>Tegangan</td><td>σ = P/A₀</td><td>σ = P/A</td></tr>
<tr><td>Bentuk setelah puncak</td><td>Turun (karena A₀ dianggap tetap)</td><td>Terus naik sampai patah</td></tr>
</tbody></table></div>
<div class="flag">Label sumbu Gambar 1.4 di slide tertukar: sumbu tegak seharusnya tegangan, sumbu datar regangan.</div>
<div data-calc="tarik"></div>
<div data-calc="modulus"></div>
<div data-gen="tarik,modulus"></div>
<label class="done-chk"><input type="checkbox" data-k="mk2"> Saya bisa membaca kurva tegangan-regangan</label>
</section>

<section class="sec card" id="m-patah" data-t="3. Mode perpatahan">
<h2><span class="n">3</span>Mode perpatahan: ulet vs getas</h2>
<div class="cols2">
<div><h4 style="color:#0a9b6e">Patah ulet</h4><p>Permukaan <b>berserabut (fibrous)</b> dan <b>buram</b>. Bentuk kerucut-mangkuk (cup-cone) dengan penyempitan. <b>Lebih disukai</b> karena memberi peringatan sebelum rusak.</p></div>
<div><h4 style="color:#c2185b">Patah getas</h4><p>Permukaan <b>berbutir (granular)</b> dan <b>mengilap</b>. Rata tanpa penyempitan. <b>Patah tiba-tiba</b>.</p></div>
</div>
<h3>Tahapan patah ulet (Gambar 1.6)</h3>
<div class="bars steps"><div><b>a</b><span>Penyempitan awal (necking)</span></div><div><b>b</b><span>Terbentuk rongga-rongga kecil (cavity)</span></div><div><b>c</b><span>Rongga menyatu jadi retakan</span></div><div><b>d</b><span>Retak merambat</span></div><div><b>e</b><span>Patah geser akhir pada sudut 45° (tengah berserat, tepi geser)</span></div></div>
<div class="mem"><b>"Nek Rong Sa Ram Ge"</b>: <b>Nek</b>ing, <b>Rong</b>ga, <b>Sa</b>tu (menyatu), me<b>ram</b>bat, <b>ge</b>ser 45°.</div>
<p>Pengamatan: mata telanjang, <i>stereoscan macroscope</i>, atau lebih detail dengan <b>SEM</b>.</p>
<label class="done-chk"><input type="checkbox" data-k="mk3"> Saya bisa membedakan patah ulet & getas</label>
</section>

<section class="sec card" id="m-keras" data-t="4. Uji kekerasan">
<h2><span class="n">4</span>Uji kekerasan: gores, pantul, tusuk</h2>
<div class="baby">Kekerasan = seberapa susah permukaan bahan <b>dilukai</b>. Ada tiga cara: <b>digores</b> (siapa menggores siapa), <b>dipantulkan</b> (bola dijatuhkan, makin tinggi pantulan makin keras), dan <b>ditusuk</b> (makin kecil bekasnya, makin keras).</div>
<h3>1. Metode gores: skala Mohs</h3>
<div class="tw"><table><thead><tr><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><td>Talk</td><td>Gipsum</td><td>Kalsit</td><td>Fluorit</td><td>Apatit</td><td>Ortoklas</td><td>Kuarsa</td><td>Topaz</td><td>Korundum</td><td>Intan</td></tr></tbody></table></div>
<div class="mem"><b>"Tante Gina Kalau Flu Aplikasikan Obat, Kuat Tidur Kayak Intan"</b> = Talk, Gipsum, Kalsit, Fluorit, Apatit, Ortoklas, Kuarsa, Topaz, Korundum, Intan.</div>
<p><b>Prinsip:</b> tergores ortoklas (6) tapi tidak tergores apatit (5) → kekerasannya antara 5 dan 6. <b>Kekurangan:</b> tidak akurat; jarak 9 ke 10 sangat jauh. Sekarang lebih dipakai di mineralogi.</p>
<h3>2. Metode pantul (rebound): Scleroscope</h3>
<p>Palu berbobot tertentu dijatuhkan dari ketinggian tertentu. <b>Makin tinggi pantulannya, makin keras.</b></p>
<h3>3. Metode indentasi</h3>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Brinell</th><th>Vickers</th><th>Rockwell</th></tr></thead><tbody>
<tr><td>Indentor</td><td>Bola baja diperkeras, Ø 10 mm</td><td>Intan piramida sudut 136°</td><td>HRB: bola baja 1/16 inci · HRC: kerucut intan</td></tr>
<tr><td>Jejak</td><td>Lingkaran (ukur diameter d)</td><td>Bujur sangkar (ukur diagonal d)</td><td>Dibaca langsung (kedalaman)</td></tr>
<tr><td>Rumus</td><td>BHN = 2P / [πD(D − √(D² − d²))]</td><td>VHN = 1,854 P / d²</td><td>Baca dial: HRB beban 100 kg, HRC 150 kg</td></tr>
<tr><td>Standar</td><td>3000 kg (ferrous, ±10 s), 500 kg (non-ferrous, ±30 s)</td><td></td><td>Sebutkan skalanya, contoh 82 HRB</td></tr>
</tbody></table></div>
<div class="ex"><b>Membaca notasi Brinell:</b> "HB" saja = kondisi standar (bola 10 mm, 3000 kg, 10-15 detik). <b>75 HB 10/500/30</b> = kekerasan 75, bola 10 mm, beban 500 kg, 30 detik.</div>
<div class="flag">Slide menulis "1-15 detik" (standarnya 10-15 detik) dan Rockwell B "bola 1/6 inci" (standarnya 1/16 inci). Tabel 2.1 skala Rockwell yang dirujuk slide tidak ada di file.</div>
<div data-calc="brinell"></div>
<div data-calc="vickers"></div>
<div data-gen="brinell,vickers"></div>
<label class="done-chk"><input type="checkbox" data-k="mk4"> Saya bisa menghitung BHN dan VHN</label>
</section>

<section class="sec card" id="m-impak" data-t="5. Uji impak & temperatur transisi">
<h2><span class="n">5</span>Uji impak dan temperatur transisi</h2>
<div class="baby">Bandul raksasa diangkat setinggi h, lalu dilepas, menghantam benda uji sampai patah, lalu terus berayun sampai ketinggian h′. Energi yang "hilang" (h − h′) dimakan oleh benda uji. <b>Makin rendah ayunan akhirnya, makin tangguh bahannya</b>, karena ia menelan banyak energi.</div>
<figure><svg viewBox="0 0 540 230" role="img" aria-label="Skema bandul uji impak">
<circle cx="270" cy="30" r="7" class="svgt"/>
<path d="M270 30L120 110" stroke="#9e9e9e" stroke-width="4"/><circle cx="120" cy="110" r="22" fill="#0a9b6e"/><text x="120" y="115" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">awal</text>
<path d="M270 30L380 150" stroke="#9e9e9e" stroke-width="4" stroke-dasharray="6 4"/><circle cx="380" cy="150" r="22" fill="#e0287a"/><text x="380" y="155" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">akhir</text>
<rect x="255" y="190" width="30" height="14" fill="#f06a12"/><text x="270" y="222" text-anchor="middle" class="svgm" font-size="12">benda uji bertakik di atas landasan</text>
<path d="M60 110H150M60 210H150M90 110V210" stroke="#0a9b6e" stroke-width="2"/><text x="96" y="165" fill="#0a9b6e" font-size="15" font-weight="800">h</text>
<path d="M440 150H480M440 210H480M460 150V210" stroke="#e0287a" stroke-width="2"/><text x="466" y="185" fill="#e0287a" font-size="15" font-weight="800">h′</text>
</svg></figure>
<div class="tip">Energi serap <b>E = m g (h − h′)</b> (atau dibaca langsung di dial, joule) · Harga impak Charpy <b>HI = E / A</b> (A = luas penampang di bawah takik, mm²)</div>
<div class="tw"><table class="stack"><thead><tr><th></th><th>Charpy</th><th>Izod</th></tr></thead><tbody>
<tr><td>Dipakai di</td><td>Amerika Serikat</td><td>Inggris dan Eropa</td></tr>
<tr><td>Ukuran benda uji</td><td>10 × 10 × 55 mm</td><td>10 × 10 × 75 mm</td></tr>
<tr><td>Penampang</td><td>Bujur sangkar</td><td>Bujur sangkar atau lingkaran</td></tr>
<tr><td>Takik</td><td>V 45°, jari-jari dasar 0,25 mm, dalam 2 mm</td><td>V, dekat ujung yang dijepit</td></tr>
<tr><td>Posisi</td><td><b>Mendatar</b> di dua tumpuan</td><td><b>Tegak</b>, dijepit seperti kantilever</td></tr>
<tr><td>Suhu uji</td><td>Berbagai suhu (cari temperatur transisi)</td><td>Umumnya suhu ruang</td></tr>
</tbody></table></div>
<div class="mem"><b>"Charpy Tidur, Izod Berdiri"</b>. Charpy rebahan di dua tumpuan, Izod berdiri dijepit.</div>
<p><b>Takik (notch)</b> = pemusat tegangan agar patah terjadi tepat di situ. Bentuknya V 45° atau lubang kunci (key hole).</p>
<h3>Jenis permukaan patah impak</h3>
<ol><li><b>Berserat (fibrous):</b> bahan ulet, bentuk dimple, menyerap cahaya, <b>buram</b>.</li><li><b>Granular/kristalin:</b> pembelahan (cleavage) bahan rapuh, datar, <b>mengilap</b>.</li><li><b>Campuran.</b> Makin besar persentase berserat, makin tangguh.</li></ol>
<h3>Temperatur transisi</h3>
<figure><svg viewBox="0 0 540 250" role="img" aria-label="Kurva energi impak terhadap suhu untuk FCC, BCC dan bahan kekuatan tinggi">
<path d="M50 20V210H520" fill="none" class="svgl" stroke-width="2"/>
<path d="M60 60H510" stroke="#0d8bd9" stroke-width="4"/>
<path d="M60 190Q200 190 250 130Q300 70 510 80" fill="none" stroke="#0a9b6e" stroke-width="4"/>
<path d="M60 195H510" stroke="#c2185b" stroke-width="4"/>
<path d="M250 20V210" stroke="#9e9e9e" stroke-dasharray="5 5"/>
<g font-size="13" font-weight="800"><text x="380" y="52" fill="#0d8bd9">FCC (Cu, Al): ulet terus</text><text x="300" y="104" fill="#0a9b6e">BCC, keramik, polimer</text><text x="320" y="186" fill="#c2185b">kekuatan luluh tinggi: rapuh</text><text x="200" y="232" class="svgm">temperatur transisi</text></g>
<text x="20" y="150" class="svgt" font-size="13" font-weight="800" transform="rotate(-90 20 150)">energi serap</text><text x="460" y="232" class="svgt" font-size="13" font-weight="800">suhu →</text>
</svg><figcaption>Gambar 3.4: suhu tinggi = ulet, suhu rendah = getas (untuk BCC). Hampir semua baja karbon jembatan, kapal, dan pipa rapuh di suhu rendah.</figcaption></figure>
<div class="flag"><b>Penjelasan slide vs buku.</b> Slide menyebut vibrasi atom sebagai penghalang dislokasi. Buku teks (Callister) menjelaskan sebaliknya: energi termal di suhu tinggi <b>membantu</b> dislokasi bergerak (ulet); di suhu rendah, terutama logam BCC, dislokasi <b>sulit</b> bergerak (getas). Kesimpulannya sama: tinggi = ulet, rendah = getas.</div>
<div class="app">Contoh klasik di buku Callister: banyak kapal Liberty pada Perang Dunia II retak terbelah di perairan dingin, karena baja karbonnya bekerja di bawah temperatur transisi sehingga berubah getas. Data temperatur transisi wajib untuk alat yang bekerja dari di bawah 0 °C sampai di atas 100 °C, seperti <b>heat exchanger</b>.</div>
<div data-calc="impak"></div>
<div data-gen="impak"></div>
<label class="done-chk"><input type="checkbox" data-k="mk5"> Saya paham uji impak & temperatur transisi</label>
</section>

<section class="sec card" id="m-lapor" data-t="6. Panduan laporan praktikum">
<h2><span class="n">6</span>Panduan cepat laporan praktikum</h2>
<p>Bagian ini <b>bukan isi slide</b>, hanya kerangka bantu agar data praktikum langsung bisa diolah dengan kalkulator di atas. Ikuti format dari asisten praktikummu bila berbeda.</p>
<div class="bars steps">
<div><b>1</b><span><b>Ukur benda uji</b> sebelum diuji: L₀, lebar, tebal → A₀ = lebar × tebal.</span></div>
<div><b>2</b><span><b>Uji tarik:</b> catat F maks dan F putus dari mesin, lalu ukur L_f dan A_f setelah patah. Hitung UTS, ε%, R%, dan E dari kemiringan daerah lurus.</span></div>
<div><b>3</b><span><b>Uji kekerasan:</b> catat beban P, diameter bola D, lalu ukur d jejak (rata-rata minimal 3 titik). Hitung BHN/VHN.</span></div>
<div><b>4</b><span><b>Uji impak:</b> catat energi dial (atau h dan h′), ukur luas penampang di bawah takik. Hitung HI, amati permukaan patah (berserat/granular).</span></div>
<div><b>5</b><span><b>Pembahasan:</b> bandingkan dengan literatur, jelaskan ulet/getas, kaitkan dengan struktur kristal (W1-2) dan dislokasi (W4).</span></div>
</div>
<label class="done-chk"><input type="checkbox" data-k="mk6"> Saya siap menulis laporan</label>
</section>

<section class="sec card" id="m-latih" data-t="7. Kartu hafalan & kuis">
<h2><span class="n">7</span>Kartu hafalan & kuis</h2>
<div data-fc="mekanis"></div>
<div data-quiz="mekanis"></div>
<label class="done-chk"><input type="checkbox" data-k="mk7"> Saya sudah mengerjakan kuis Uji Mekanis</label>
</section>
`});
window.FC = window.FC || {};
window.FC.mekanis = [
['UTS', 'F maks / A₀'],
['Perpanjangan', '(L_f − L₀)/L₀ × 100%'],
['Reduksi penampang', '(A₀ − A_f)/A₀ × 100%'],
['Modulus Young', 'E = σ/ε = tan α (kekakuan)'],
['E ditentukan oleh', 'Energi ikat antaratom'],
['Offset kekuatan luluh', '0,1–0,2% regangan'],
['Modulus kelentingan', 'Luas segitiga elastis (σy²/2E)'],
['Modulus ketangguhan', 'Luas seluruh daerah di bawah kurva'],
['Patah ulet', 'Berserat, buram, cup-cone, ada necking'],
['Patah getas', 'Granular, mengilap, rata'],
['Skala Mohs 1 dan 10', 'Talk dan intan'],
['BHN', '2P / [πD(D − √(D² − d²))]'],
['VHN', '1,854 P / d², intan piramida 136°'],
['HRB vs HRC', 'Bola baja 1/16″ 100 kg vs kerucut intan 150 kg'],
['Charpy vs Izod', 'Mendatar 10×10×55 vs tegak kantilever 10×10×75'],
['h′ rendah artinya', 'Energi serap besar → tangguh'],
['Temperatur transisi', 'Suhu tinggi ulet, suhu rendah getas']
];
window.QZ = window.QZ || {};
window.QZ.mekanis = [
{q: 'Uji yang benda ujinya ditumpu di dua titik lalu ditekan di tengah adalah…', o: ['Uji lentur (three-point bending)', 'Uji tarik', 'Uji impak', 'Uji Brinell'], a: 0, e: 'Sesuai slide 2-3.', t: 'Jenis uji'},
{q: 'Batas ketika tegangan dan regangan masih sebanding disebut…', o: ['Batas proporsionalitas', 'Titik luluh', 'UTS', 'Kekuatan putus'], a: 0, e: 'Di bawah titik P berlaku σ = Eε.', t: 'Tarik'},
{q: 'Titik ketika material terus berdeformasi tanpa penambahan beban adalah…', o: ['Titik luluh', 'Batas elastis', 'UTS', 'Titik putus'], a: 0, e: 'Yield point (titik Y).', t: 'Tarik'},
{q: 'Titik luluh harus dilewati pada…', o: ['Proses pembentukan logam (rolling, drawing)', 'Penggunaan struktural jembatan', 'Kedua kondisi', 'Tidak keduanya'], a: 0, e: 'Tidak boleh dilewati in service, harus dilewati saat forming.', t: 'Tarik'},
{q: 'Garis offset untuk menentukan kekuatan luluh umumnya diambil pada regangan…', o: ['0,1–0,2%', '1–2%', '5%', '10%'], a: 0, e: 'Sesuai slide.', t: 'Tarik'},
{q: 'Pada bahan ulet, kekuatan putus dibandingkan UTS…', o: ['Lebih kecil', 'Lebih besar', 'Sama', 'Tidak bisa dibandingkan'], a: 0, e: 'Setelah M terjadi necking, beban turun sampai putus di B.', t: 'Tarik'},
{q: 'Benda uji L₀ = 50 mm menjadi L_f = 60 mm. Perpanjangannya…', o: ['20%', '10%', '16,7%', '83%'], a: 0, e: '(60 − 50)/50 × 100% = 20%.', t: 'Hitung'},
{q: 'Beban maksimum 15.000 N pada A₀ = 50 mm² memberi UTS…', o: ['300 MPa', '750 MPa', '30 MPa', '3000 MPa'], a: 0, e: '15000/50 = 300 N/mm² = 300 MPa.', t: 'Hitung'},
{q: 'Modulus elastisitas tidak bisa diubah oleh proses tanpa mengubah struktur karena…', o: ['Ditentukan energi ikat antaratom', 'Ditentukan ukuran benda uji', 'Ditentukan suhu ruang', 'Ditentukan kecepatan uji'], a: 0, e: 'Gambar 1.3: baja berbeda karbon tetap punya kemiringan elastis yang sama.', t: 'Tarik'},
{q: 'Luas seluruh daerah di bawah kurva tegangan-regangan disebut…', o: ['Modulus ketangguhan', 'Modulus kelentingan', 'Modulus Young', 'Kekerasan'], a: 0, e: 'Energi total yang diserap sampai patah.', t: 'Tarik'},
{q: 'Permukaan patahan yang berserabut dan buram menunjukkan…', o: ['Patah ulet', 'Patah getas', 'Patah lelah', 'Tidak patah'], a: 0, e: 'Getas = granular dan mengilap.', t: 'Patahan'},
{q: 'Pada skala Mohs, mineral nomor 7 adalah…', o: ['Kuarsa', 'Topaz', 'Ortoklas', 'Korundum'], a: 0, e: '6 ortoklas, 7 kuarsa, 8 topaz, 9 korundum.', t: 'Kekerasan'},
{q: 'Indentor uji Vickers berupa…', o: ['Intan piramida bersudut 136°', 'Bola baja 10 mm', 'Kerucut intan 120°', 'Palu scleroscope'], a: 0, e: 'Jejaknya bujur sangkar.', t: 'Kekerasan'},
{q: 'Notasi 75 HB 10/500/30 berarti…', o: ['Kekerasan Brinell 75, bola 10 mm, beban 500 kg, 30 detik', 'Kekerasan 10, beban 75 kg', 'Rockwell 75 skala B', 'Vickers 75 dengan beban 500 g'], a: 0, e: 'Sesuai slide 20.', t: 'Kekerasan'},
{q: 'Uji kekerasan yang hasilnya dibaca langsung (direct-reading) adalah…', o: ['Rockwell', 'Brinell', 'Vickers', 'Mohs'], a: 0, e: 'Brinell dan Vickers perlu mengukur jejak di mikroskop.', t: 'Kekerasan'},
{q: 'Pada uji impak, semakin tangguh bahan maka posisi akhir bandul h′…', o: ['Semakin rendah', 'Semakin tinggi', 'Sama dengan h', 'Tidak berpengaruh'], a: 0, e: 'Energi yang diserap = mg(h − h′).', t: 'Impak'},
{q: 'Benda uji Charpy diletakkan…', o: ['Mendatar di atas dua tumpuan', 'Tegak dijepit seperti kantilever', 'Digantung', 'Ditanam di beton'], a: 0, e: 'Izod yang tegak seperti kantilever.', t: 'Impak'},
{q: 'Logam FCC seperti tembaga dan aluminium memiliki temperatur transisi ulet-getas yang tajam.', a: false, e: 'Salah. Logam FCC tetap ulet di semua suhu; yang punya transisi adalah BCC, keramik, polimer.', t: 'Impak'}
];
