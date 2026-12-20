(window.PAGES = window.PAGES || []).push({id: 'polimer', g: 'UAS', label: 'Polimer', color: '#e0287a', title: 'K10 Polimer', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#e0287a,#7b3fe4)">
<svg class="dots" viewBox="0 0 100 100"><g fill="#fff"><circle cx="12" cy="50" r="7"/><circle cx="30" cy="38" r="7"/><circle cx="48" cy="50" r="7"/><circle cx="66" cy="38" r="7"/><circle cx="84" cy="50" r="7"/></g><path d="M12 50L30 38L48 50L66 38L84 50" stroke="#fff" stroke-width="4" fill="none"/></svg>
<h1>UAS · Kuliah K10 · Polimer</h1>
<p>Plastik botol, karet ban, benang nilon, sampai DNA di tubuhmu: semuanya polimer. Kita mulai dari "manik-manik" kecil bernama monomer, lalu melihat cara merangkainya, sifat-sifatnya, cara mencetaknya, dan polimer yang bisa terurai.</p>
<div class="chips"><span class="chip">Sesi UAS</span><span class="chip">Termoplastik vs termoset</span><span class="chip">Kopolimer & kristalinitas</span><span class="chip">Mn, Mw, DP</span><span class="chip">Injection, extrusion, blow molding</span><span class="chip">Polimer biodegradable</span></div>
</div>

<section class="sec card" id="p-apa" data-t="1. Apa itu polimer?">
<h2><span class="n">1</span>Apa itu polimer?</h2>
<div class="baby">Ambil satu manik-manik: itu <b>monomer</b>. Rangkai ribuan manik-manik yang sama menjadi <b>kalung super panjang</b>: itu <b>polimer</b>. Kata polimer berasal dari bahasa Yunani <b>poli</b> (banyak) dan <b>mer</b> (bagian). Jadi polimer = "banyak bagian yang diulang".</div>
<figure><svg viewBox="0 0 640 170" role="img" aria-label="Monomer dirangkai menjadi polimer">
<defs><marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0287a"/></marker></defs>
<g fill="#e0287a"><circle cx="40" cy="60" r="12"/><circle cx="85" cy="95" r="12"/><circle cx="60" cy="125" r="12"/><circle cx="115" cy="50" r="12"/><circle cx="130" cy="120" r="12"/></g>
<path d="M170 90H230" stroke="#e0287a" stroke-width="4" marker-end="url(#pa)"/>
<path d="M260 90L290 70L320 90L350 70L380 90L410 70L440 90L470 70L500 90L530 70L560 90L590 70L620 90" stroke="#7b3fe4" stroke-width="4" fill="none"/>
<g fill="#e0287a"><circle cx="260" cy="90" r="10"/><circle cx="290" cy="70" r="10"/><circle cx="320" cy="90" r="10"/><circle cx="350" cy="70" r="10"/><circle cx="380" cy="90" r="10"/><circle cx="410" cy="70" r="10"/><circle cx="440" cy="90" r="10"/><circle cx="470" cy="70" r="10"/><circle cx="500" cy="90" r="10"/><circle cx="530" cy="70" r="10"/><circle cx="560" cy="90" r="10"/><circle cx="590" cy="70" r="10"/><circle cx="620" cy="90" r="10"/></g>
<g font-size="13" class="svgt" text-anchor="middle"><text x="85" y="160">monomer (mis. etilena C₂H₄)</text><text x="200" y="75">polimerisasi</text><text x="440" y="130">polimer (polietilena, rantai ribuan unit)</text></g>
</svg></figure>
<ul>
<li><b>Polimer</b> = material <b>makromolekul</b> yang tersusun atas <b>perulangan unit struktur kecil (monomer)</b>.</li>
<li>Memahami sifat mekanik, termal, dan fisik polimer perlu pemahaman dari struktur molekul sampai pemrosesan industri.</li>
<li><b>Semua plastik adalah polimer, tetapi tidak semua polimer adalah plastik</b> (karet, protein, selulosa, DNA juga polimer).</li>
</ul>
<h3>Contoh polimer sehari-hari</h3>
<ul><li><b>Plastik</b>: botol minum, kantong belanja, pembungkus makanan (PE, PP).</li><li><b>Karet</b>: ban kendaraan, karet gelang.</li><li><b>Serat sintetis</b>: pakaian dari nilon dan poliester.</li><li><b>Biopolimer</b>: DNA dan RNA di dalam sel.</li></ul>
<label class="done-chk"><input type="checkbox" data-k="pol1"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-jenis" data-t="2. Jenis-jenis polimer">
<h2><span class="n">2</span>Jenis-jenis polimer</h2>
<h3>2.1 Berdasarkan sumber</h3>
<div class="tw"><table class="stack"><thead><tr><th>Jenis</th><th>Arti</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>Alami</b></td><td>Berasal dari alam</td><td>Wol, karet alam, protein, selulosa, amilum</td></tr>
<tr><td><b>Sintetis</b></td><td>Dibuat secara kimia di pabrik/laboratorium</td><td>Polietilena, polipropilena, nilon, teflon</td></tr>
<tr><td><b>Semi sintetis</b></td><td>Polimer alami yang dimodifikasi secara kimia</td><td><b>Rayon</b> (dari selulosa)</td></tr>
</tbody></table></div>
<h3>2.2 Berdasarkan sifat terhadap panas</h3>
<div class="baby"><b>Termoplastik</b> itu seperti <b>cokelat batangan</b>: dipanaskan meleleh, didinginkan keras lagi, bisa dicetak ulang berkali-kali. <b>Termoset</b> itu seperti <b>telur dadar</b>: sekali dipanaskan jadi keras permanen; dipanaskan lagi tidak meleleh, malah gosong.</div>
<div class="tw"><table class="stack"><thead><tr><th>Karakteristik</th><th>Termoplastik</th><th>Termoset (thermosetting)</th></tr></thead><tbody>
<tr><td>Struktur</td><td>Rantai <b>linear atau bercabang</b>; antar-rantai diikat gaya <b>van der Waals</b> (lemah)</td><td><b>Jaringan tersambung-silang kovalen 3D</b></td></tr>
<tr><td>Respons terhadap panas</td><td><b>Melunak</b> saat dipanaskan, mengeras saat didinginkan → <b>dapat didaur ulang</b></td><td><b>Tidak melunak</b>; terdegradasi/terbakar jika terlalu panas</td></tr>
<tr><td>Sifat mekanik</td><td>Lebih fleksibel dan daktil</td><td>Keras, kaku, rapuh</td></tr>
<tr><td>Contoh</td><td><b>PE, PP, PVC, PS</b></td><td><b>Resin epoksi, bakelit, melamin</b></td></tr>
</tbody></table></div>
<p><b>Bakelit</b> = hasil <b>polimerisasi kondensasi fenol dan formaldehida</b> (termoset pertama yang dibuat manusia; dipakai untuk gagang panci dan sakelar listrik).</p>
<div class="mem"><b>"Termo-PLASTIK = PLASTIS lagi"</b> (bisa lunak lagi). <b>"Termo-SET = SETel permanen"</b>. Contoh termoset: <b>"EBM"</b> = Epoksi, Bakelit, Melamin.</div>
<h3>2.3 Berdasarkan monomer: homopolimer & kopolimer</h3>
<ul><li><b>Homopolimer</b>: tersusun dari <b>satu jenis</b> monomer (PE: hanya etilena).</li><li><b>Kopolimer</b>: tersusun dari <b>dua atau lebih jenis</b> monomer berbeda dalam rantai yang sama.</li></ul>
<figure><svg viewBox="0 0 660 330" role="img" aria-label="Tipe-tipe kopolimer">
<g font-size="13" class="svgt">

<text x="10" y="32" font-weight="700">1. Statistical</text>
<g transform="translate(190 27)"><path d="M0 0H420" stroke="#999" stroke-width="2"/><g fill="#e0287a"><circle cx="0" cy="0" r="11"/><circle cx="105" cy="0" r="11"/><circle cx="175" cy="0" r="11"/><circle cx="210" cy="0" r="11"/><circle cx="315" cy="0" r="11"/><circle cx="385" cy="0" r="11"/></g><g fill="#2b59ff"><circle cx="35" cy="0" r="11"/><circle cx="70" cy="0" r="11"/><circle cx="140" cy="0" r="11"/><circle cx="245" cy="0" r="11"/><circle cx="280" cy="0" r="11"/><circle cx="350" cy="0" r="11"/><circle cx="420" cy="0" r="11"/></g></g>
<text x="10" y="82" font-weight="700">2. Alternating</text>
<g transform="translate(190 77)"><path d="M0 0H420" stroke="#999" stroke-width="2"/><g fill="#e0287a"><circle cx="0" cy="0" r="11"/><circle cx="70" cy="0" r="11"/><circle cx="140" cy="0" r="11"/><circle cx="210" cy="0" r="11"/><circle cx="280" cy="0" r="11"/><circle cx="350" cy="0" r="11"/><circle cx="420" cy="0" r="11"/></g><g fill="#2b59ff"><circle cx="35" cy="0" r="11"/><circle cx="105" cy="0" r="11"/><circle cx="175" cy="0" r="11"/><circle cx="245" cy="0" r="11"/><circle cx="315" cy="0" r="11"/><circle cx="385" cy="0" r="11"/></g></g>
<text x="10" y="132" font-weight="700">3. Periodic</text>
<g transform="translate(190 127)"><path d="M0 0H420" stroke="#999" stroke-width="2"/><g fill="#e0287a"><circle cx="0" cy="0" r="11"/><circle cx="35" cy="0" r="11"/><circle cx="105" cy="0" r="11"/><circle cx="140" cy="0" r="11"/><circle cx="210" cy="0" r="11"/><circle cx="245" cy="0" r="11"/><circle cx="315" cy="0" r="11"/><circle cx="350" cy="0" r="11"/><circle cx="420" cy="0" r="11"/></g><g fill="#2b59ff"><circle cx="70" cy="0" r="11"/><circle cx="175" cy="0" r="11"/><circle cx="280" cy="0" r="11"/><circle cx="385" cy="0" r="11"/></g></g>
<text x="10" y="182" font-weight="700">4. Block</text>
<g transform="translate(190 177)"><path d="M0 0H420" stroke="#999" stroke-width="2"/><g fill="#e0287a"><circle cx="0" cy="0" r="11"/><circle cx="35" cy="0" r="11"/><circle cx="70" cy="0" r="11"/><circle cx="105" cy="0" r="11"/><circle cx="140" cy="0" r="11"/><circle cx="175" cy="0" r="11"/></g><g fill="#2b59ff"><circle cx="210" cy="0" r="11"/><circle cx="245" cy="0" r="11"/><circle cx="280" cy="0" r="11"/><circle cx="315" cy="0" r="11"/><circle cx="350" cy="0" r="11"/><circle cx="385" cy="0" r="11"/><circle cx="420" cy="0" r="11"/></g></g>
<text x="10" y="232" font-weight="700">5. Graft</text>
<g transform="translate(190 227)"><path d="M0 0H420M105 0V36M315 0V36" stroke="#999" stroke-width="2"/><g fill="#e0287a"><circle cx="0" cy="0" r="11"/><circle cx="35" cy="0" r="11"/><circle cx="70" cy="0" r="11"/><circle cx="105" cy="0" r="11"/><circle cx="140" cy="0" r="11"/><circle cx="175" cy="0" r="11"/><circle cx="210" cy="0" r="11"/><circle cx="245" cy="0" r="11"/><circle cx="280" cy="0" r="11"/><circle cx="315" cy="0" r="11"/><circle cx="350" cy="0" r="11"/><circle cx="385" cy="0" r="11"/><circle cx="420" cy="0" r="11"/></g><g fill="#2b59ff"><circle cx="105" cy="26" r="9"/><circle cx="105" cy="46" r="9"/><circle cx="315" cy="26" r="9"/><circle cx="315" cy="46" r="9"/></g></g>
<text x="10" y="300" font-weight="700">6. Cross-linked</text>
<g transform="translate(190 290)"><path d="M0 0H420M0 30H420M70 0V30M280 0V30" stroke="#999" stroke-width="2"/><g fill="#e0287a"><circle cx="0" cy="0" r="9"/><circle cx="70" cy="0" r="9"/><circle cx="140" cy="0" r="9"/><circle cx="210" cy="0" r="9"/><circle cx="280" cy="0" r="9"/><circle cx="350" cy="0" r="9"/><circle cx="420" cy="0" r="9"/></g><g fill="#2b59ff"><circle cx="0" cy="30" r="9"/><circle cx="70" cy="30" r="9"/><circle cx="140" cy="30" r="9"/><circle cx="210" cy="30" r="9"/><circle cx="280" cy="30" r="9"/><circle cx="350" cy="30" r="9"/><circle cx="420" cy="30" r="9"/></g></g>
</g></svg><figcaption><span style="color:#e0287a;font-weight:800">●</span> monomer A, <span style="color:#2b59ff;font-weight:800">●</span> monomer B. Statistical = acak mengikuti peluang; alternating = A-B-A-B; periodic = pola berulang (A-A-B); block = -A-A-A-B-B-B-; graft = rantai utama A bercabang B; cross-linked = rantai dihubungkan jembatan.</figcaption></figure>
<div class="mem">Enam tipe kopolimer: <b>"Si Ali Pergi Bawa Gerobak Kayu"</b> = <b>S</b>tatistical, <b>Al</b>ternating, <b>P</b>eriodic, <b>B</b>lock, <b>G</b>raft, <b>C</b>ross-linked (silang).</div>
<h3>2.4 Berdasarkan struktur molekul</h3>
<figure><svg viewBox="0 0 660 190" role="img" aria-label="Empat struktur molekul polimer">
<g font-size="13" text-anchor="middle" fill="none" stroke-width="4" stroke-linecap="round">
<path d="M20 60q20-30 40 0t40 0 40 0" stroke="#e0287a"/><path d="M20 110q20-30 40 0t40 0 40 0" stroke="#e0287a"/>
<path d="M190 60q20-30 40 0t40 0 40 0M230 60l-10 25M270 60l12-28M290 45l10-20M215 75l-15 10" stroke="#7b3fe4"/><path d="M190 120q20-30 40 0t40 0 40 0M250 110l8 25M210 110l-12-20" stroke="#7b3fe4"/>
<path d="M360 60q20-30 40 0t40 0 40 0M360 120q20-30 40 0t40 0 40 0" stroke="#2b59ff"/><path d="M400 60V120M460 50V110" stroke="#f06a12"/>
<path d="M530 40L580 60L630 40M530 40V100M580 60V120M630 40V100M530 100L580 120L630 100M555 50V110M605 50V110M530 70L630 70" stroke="#0aa38a"/>
<g stroke="none"><text x="80" y="165" font-weight="700" fill="currentColor" class="svgt">Linear</text><text x="80" y="182" class="svgm">HDPE</text><text x="250" y="165" font-weight="700" class="svgt">Bercabang</text><text x="250" y="182" class="svgm">LDPE</text><text x="420" y="165" font-weight="700" class="svgt">Tersambung-silang</text><text x="420" y="182" class="svgm">karet vulkanisasi</text><text x="580" y="165" font-weight="700" class="svgt">Jaringan</text><text x="580" y="182" class="svgm">resin epoksi</text></g>
</g></svg></figure>
<div class="tw"><table class="stack"><thead><tr><th>Struktur</th><th>Ciri</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>Linear</b></td><td>Rantai lurus panjang, bisa tersusun rapat</td><td>HDPE (botol sampo, pipa)</td></tr>
<tr><td><b>Bercabang (branched)</b></td><td>Cabang samping mengurangi kerapatan susunan (packing)</td><td>LDPE (kantong plastik lentur)</td></tr>
<tr><td><b>Tersambung-silang (cross-linked)</b></td><td>Rantai dihubungkan ikatan kovalen antar-rantai</td><td>Karet tervulkanisasi (ban)</td></tr>
<tr><td><b>Jaringan (network)</b></td><td>Jaringan kovalen 3D berikatan kuat</td><td>Resin epoksi</td></tr>
</tbody></table></div>
<div class="flag">Kenapa HDPE lebih kaku dan padat dari LDPE padahal monomernya sama? HDPE rantainya <b>linear</b> sehingga bisa tersusun rapat dan banyak bagian kristalin. LDPE <b>bercabang</b> sehingga rantai sulit berdempetan, lebih renggang dan lentur.</div>
<label class="done-chk"><input type="checkbox" data-k="pol2"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-kristal" data-t="3. Kristalinitas & konfigurasi">
<h2><span class="n">3</span>Kristalinitas & konfigurasi molekul</h2>
<div class="baby">Bayangkan sepiring <b>mi</b>. Sebagian besar mi kusut tidak beraturan (<b>amorf</b>), tapi ada bagian yang tersusun <b>sejajar rapi</b> seperti mi yang baru keluar dari bungkus (<b>kristalin</b>). Polimer selalu campuran keduanya, tidak pernah 100% rapi.</div>
<figure><svg viewBox="0 0 640 200" role="img" aria-label="Polimer semi-kristalin">
<rect x="20" y="10" width="600" height="160" rx="14" fill="#fdeef5"/>
<g fill="none" stroke="#7b3fe4" stroke-width="3" stroke-linecap="round">
<path d="M40 40c40 60 70-30 110 20s30 80 80 40"/><path d="M60 140c30-50 80 10 100-40s50-30 60 10"/><path d="M470 30c-40 50 20 70-20 110s60 10 70-20"/><path d="M520 150c20-40 60-20 80-60"/>
</g>
<rect x="250" y="40" width="190" height="100" rx="10" fill="none" stroke="#e0287a" stroke-width="2" stroke-dasharray="6 4"/>
<g stroke="#e0287a" stroke-width="3"><path d="M265 55H425M265 70H425M265 85H425M265 100H425M265 115H425M265 130H425"/></g>
<g font-size="13" class="svgt" text-anchor="middle"><text x="345" y="190" font-weight="700" fill="#e0287a">daerah kristalin (rapi, sejajar)</text><text x="120" y="190">daerah amorf (kusut)</text><text x="530" y="190">daerah amorf</text></g>
</svg></figure>
<ul>
<li><b>Kristalinitas</b> = tingkat <b>keteraturan</b> penyusunan rantai molekul. Polimer <b>tidak pernah 100% kristalin</b>, melainkan <b>semi-kristalin</b> (ada daerah kristalin dan amorf).</li>
<li><b>Faktor pendorong kristalinitas</b>: rantai <b>linear tanpa cabang</b>, <b>gugus samping kecil</b>, konfigurasi <b>isotaktik/sindiotaktik</b>, adanya <b>ikatan hidrogen</b>.</li>
<li>Makin kristalin → makin <b>padat, kaku, kuat, tahan panas</b>, dan biasanya makin <b>buram</b>. Amorf → lebih transparan dan lentur.</li>
</ul>
<h3>Konfigurasi (stereoisomerisme)</h3>
<figure><svg viewBox="0 0 660 170" role="img" aria-label="Isotaktik sindiotaktik ataktik">
<g font-size="13" class="svgt" text-anchor="middle">
<g transform="translate(20 0)"><path d="M0 90L30 70L60 90L90 70L120 90L150 70L180 90" stroke="#888" stroke-width="3" fill="none"/><g stroke="#e0287a" stroke-width="3"><path d="M30 70V40M90 70V40M150 70V40"/></g><g fill="#e0287a"><circle cx="30" cy="35" r="8"/><circle cx="90" cy="35" r="8"/><circle cx="150" cy="35" r="8"/></g><text x="90" y="140" font-weight="700">Isotaktik</text><text x="90" y="158" class="svgm">gugus samping satu sisi</text></g>
<g transform="translate(240 0)"><path d="M0 90L30 70L60 90L90 70L120 90L150 70L180 90" stroke="#888" stroke-width="3" fill="none"/><g stroke="#e0287a" stroke-width="3"><path d="M30 70V40M90 70V40M150 70V40"/></g><g stroke="#2b59ff" stroke-width="3"><path d="M60 90V118M120 90V118"/></g><g fill="#e0287a"><circle cx="30" cy="35" r="8"/><circle cx="90" cy="35" r="8"/><circle cx="150" cy="35" r="8"/></g><g fill="#2b59ff"><circle cx="60" cy="123" r="8"/><circle cx="120" cy="123" r="8"/></g><text x="90" y="150" font-weight="700">Sindiotaktik</text><text x="90" y="166" class="svgm">selang-seling teratur</text></g>
<g transform="translate(460 0)"><path d="M0 90L30 70L60 90L90 70L120 90L150 70L180 90" stroke="#888" stroke-width="3" fill="none"/><g stroke="#e0287a" stroke-width="3"><path d="M30 70V40M60 90V62M150 70V40"/></g><g stroke="#2b59ff" stroke-width="3"><path d="M90 70V100M120 90V118"/></g><g fill="#e0287a"><circle cx="30" cy="35" r="8"/><circle cx="60" cy="57" r="8"/><circle cx="150" cy="35" r="8"/></g><g fill="#2b59ff"><circle cx="90" cy="105" r="8"/><circle cx="120" cy="123" r="8"/></g><text x="90" y="150" font-weight="700">Ataktik</text><text x="90" y="166" class="svgm">acak, sulit mengkristal</text></g>
</g></svg></figure>
<div class="mem"><b>"ISO = Sama sisi"</b> (iso = sama), <b>"SINDIO = Silih"</b> berganti, <b>"A-taktik = Acak"</b>. Yang rapi (iso, sindio) mudah mengkristal; yang acak (ataktik) sulit.</div>
<label class="done-chk"><input type="checkbox" data-k="pol3"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-polimerisasi" data-t="4. Hidrokarbon & polimerisasi">
<h2><span class="n">4</span>Molekul hidrokarbon & polimerisasi</h2>
<ul>
<li><b>Molekul hidrokarbon</b>: senyawa organik sederhana yang hanya berisi <b>karbon (C) dan hidrogen (H)</b>. Ikatan kovalen <b>di dalam</b> molekul kuat, tetapi ikatan <b>antar</b> molekul (van der Waals) lemah. Contoh: metana CH₄, etena C₂H₄.</li>
<li><b>Molekul polimer</b>: makromolekul rantai panjang hasil <b>polimerisasi</b> monomer. Polimer hidrokarbon seperti <b>polietilena (PE)</b> = rantai karbon utama dengan atom H di sisinya.</li>
<li><b>High polymer</b> = derajat polimerisasi <b>tinggi</b>; <b>oligopolimer (oligomer)</b> = derajat polimerisasi <b>rendah</b>.</li>
</ul>
<div class="cols2">
<div><h4>Polimerisasi adisi</h4><p>Monomer (biasanya punya ikatan rangkap C=C) <b>langsung bergabung</b> satu per satu dengan reaksi cepat, <b>tanpa produk samping</b>.</p><p>Contoh: etena → polietilena; vinil klorida → PVC.</p><p class="pill">Di slide tertulis "polimerisasi cabang"</p></div>
<div><h4>Polimerisasi kondensasi</h4><p>Dua monomer bereaksi sambil <b>melepaskan produk samping sederhana</b> (biasanya air H₂O, kadang HCl atau metanol).</p><p>Contoh: fenol + formaldehida → <b>bakelit</b>; nilon, poliester.</p></div>
</div>
<div class="flag">Slide menyebut cara pertama "polimerisasi cabang: penambahan beberapa monomer secara langsung sehingga terjadi reaksi kimia secara cepat". Istilah baku di buku adalah <b>polimerisasi adisi</b>. Kalau soal ujian memakai kata "cabang", maksudnya sama dengan adisi.</div>
<div class="mem"><b>"Adisi = Ambil semua"</b> (tidak ada yang dibuang). <b>"Kondensasi = Keluar air"</b> (seperti embun/kondensasi).</div>
<label class="done-chk"><input type="checkbox" data-k="pol4"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-berat" data-t="5. Berat molekul & derajat polimerisasi">
<h2><span class="n">5</span>Berat molekul, ukuran molekul & derajat polimerisasi</h2>
<div class="baby">Dalam satu kantong plastik, panjang rantai polimernya <b>tidak sama</b>: ada yang 800 manik, ada yang 1.200 manik. Jadi kita tidak bisa bilang "berat molekulnya sekian" dengan satu angka. Kita pakai <b>rata-rata</b>, dan ada dua cara menghitung rata-rata itu.</div>
<div class="tip"><b>Mn = Σ xᵢ Mᵢ</b> (rata-rata jumlah; xᵢ = fraksi <b>jumlah</b> rantai)<br><b>Mw = Σ wᵢ Mᵢ</b> (rata-rata berat; wᵢ = fraksi <b>berat</b>)<br><b>DP = Mn ÷ m</b> (derajat polimerisasi; m = berat molekul unit pengulang)</div>
<ul>
<li>Polimer punya <b>distribusi</b> berat molekul, bukan satu nilai tunggal.</li>
<li>Mw selalu ≥ Mn karena rantai berat "lebih dihitung" di Mw.</li>
<li><b>Ukuran molekul</b> ditentukan panjang rantai utama yang teregang penuh, serta <b>konformasi acak (random coil)</b> di ruang 3D (rantai biasanya menggulung seperti benang kusut).</li>
</ul>
<div class="tw"><table class="stack"><thead><tr><th>Polimer</th><th>Unit ulang</th><th>m (g/mol)</th></tr></thead><tbody>
<tr><td>Polietilena (PE)</td><td>C₂H₄</td><td>28</td></tr><tr><td>Polipropilena (PP)</td><td>C₃H₆</td><td>42</td></tr><tr><td>PVC</td><td>C₂H₃Cl</td><td>62,5</td></tr><tr><td>Polistirena (PS)</td><td>C₈H₈</td><td>104</td></tr><tr><td>Teflon (PTFE)</td><td>C₂F₄</td><td>100</td></tr>
</tbody></table></div>
<div class="ex"><b>Soal 1:</b> PE dengan Mn = 28.000 g/mol. DP = 28.000 ÷ 28 = <b>1.000</b>.<br><br>
<b>Soal 2:</b> 10 rantai M = 10.000; 20 rantai M = 20.000; 10 rantai M = 40.000.<br>
xᵢ = 0,25; 0,5; 0,25 → Mn = 0,25(10.000) + 0,5(20.000) + 0,25(40.000) = <b>22.500 g/mol</b><br>
Berat tiap kelompok: 100.000; 400.000; 400.000 (total 900.000) → wᵢ = 0,111; 0,444; 0,444<br>
Mw = 0,111(10.000) + 0,444(20.000) + 0,444(40.000) ≈ <b>27.778 g/mol</b> (lebih besar dari Mn).</div>
<div data-calc="dp"></div><div data-calc="mnmw"></div>
<div data-gen="dp,mnmw"></div>
<label class="done-chk"><input type="checkbox" data-k="pol5"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-sifat" data-t="6. Karakteristik, cacat & difusi">
<h2><span class="n">6</span>Karakteristik, cacat & difusi pada polimer</h2>
<h3>6.1 Karakteristik polimer (8 sifat dari slide)</h3>
<div class="grid">
<div class="tile" style="--c:#0aa38a"><h3>Kelebihan</h3><p>1. Kerapatan rendah (ringan)<br>2. Koefisien friksi rendah (licin)<br>3. Penghambat korosi yang baik<br>5. Kemampuan cetak baik<br>8. Bisa transparan atau diberi warna</p></div>
<div class="tile" style="--c:#e0287a"><h3>Kekurangan</h3><p>4. Kuat tarik rendah<br>6. Sifat mekanik rendah<br>7. Tidak tahan panas</p></div>
</div>
<h3>6.2 Cacat pada polimer</h3>
<ul>
<li><b>Cacat titik</b>: kekosongan unit pengulang (vacancy), atom/gugus samping <b>interstisial</b> atau <b>substitusi</b>.</li>
<li><b>Cacat garis & permukaan</b>: dislokasi pada kristalit, batas domain antara daerah kristalin (<b>spherulite</b>) dan amorf.</li>
<li><b>Cacat makro</b>: porositas, retakan mikro (<b>crazing</b> = pembentukan rongga mikro yang dihubungkan <b>fibril terorientasi</b> sebelum patah). Crazing tampak seperti garis putih saat penggaris plastik ditekuk.</li>
</ul>
<h3>6.3 Mekanisme difusi</h3>
<ul>
<li><b>Difusi molekul kecil</b> (gas/pelarut): molekul penetran menyusup lewat ruang kosong di <b>wilayah amorf</b>. Berlaku <b>hukum Fick: J = −D (dC/dx)</b> (J = fluks, D = koefisien difusi, dC/dx = gradien konsentrasi; tanda minus = mengalir dari konsentrasi tinggi ke rendah).</li>
<li><b>Reptasi (reptation model)</b>: gerak termal rantai polimer itu sendiri di dalam lelehan/larutan, <b>meliuk-liuk seperti ular</b> di dalam "tabung" yang dibatasi jepitan rantai di sekitarnya.</li>
</ul>
<div class="mem"><b>"REPtasi = REPtil"</b> (ular). <b>"Fick = Fluks"</b>, dari banyak ke sedikit.</div>
<div class="app">Botol PET air minum harus menahan difusi gas: CO₂ minuman bersoda lama-lama keluar lewat daerah amorf. Itu sebabnya kemasan tertentu memakai lapisan penghalang. Pipa air PE/PVC dipilih karena tahan korosi dan licin (friksi rendah) sehingga aliran lancar.</div>
<label class="done-chk"><input type="checkbox" data-k="pol6"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-olah" data-t="7. Pengolahan & aplikasi polimer">
<h2><span class="n">7</span>Pengolahan & aplikasi polimer</h2>
<div class="baby">Mencetak plastik mirip <b>membuat kue</b>: lelehkan bahan, lalu bentuk. Bisa <b>disuntik</b> ke cetakan (injection), <b>diperas</b> seperti pasta gigi (extrusion), <b>ditiup</b> seperti balon (blow), <b>disedot menempel</b> ke cetakan (thermoforming), atau <b>dipres</b> seperti waffle (compression).</div>
<div class="tw"><table class="stack"><thead><tr><th>Metode</th><th>Cara</th><th>Produk</th></tr></thead><tbody>
<tr><td><b>Injection molding</b></td><td>Lelehan disuntikkan ke cetakan tertutup dengan tekanan tinggi</td><td>Komponen kompleks: casing elektronik, tutup botol</td></tr>
<tr><td><b>Extrusion</b></td><td>Lelehan didorong keluar <b>kontinu</b> lewat die berprofil</td><td>Pipa, lembaran plastik, filamen 3D printing</td></tr>
<tr><td><b>Blow molding</b></td><td>Plastik hasil ekstrusi <b>ditiup udara</b> di dalam cetakan hingga mengembang</td><td>Botol plastik cair</td></tr>
<tr><td><b>Thermoforming</b></td><td>Lembaran termoplastik dipanaskan lalu ditempel ke cetakan dengan <b>vakum</b> atau tekanan</td><td>Kemasan makanan (container, mika)</td></tr>
<tr><td><b>Compression molding</b></td><td>Material dipanaskan dan <b>ditekan</b> di cetakan terbuka</td><td>Umum untuk <b>termoset</b> dan elastomer (piring melamin)</td></tr>
</tbody></table></div>
<div class="mem"><b>"Suntik, Peras, Tiup, Sedot, Pres"</b> = Injection, Extrusion, Blow, Thermoforming, Compression.</div>
<h3>Aplikasi industri</h3>
<div class="tw"><table class="stack"><thead><tr><th>Bidang</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Komoditas</td><td>Kemasan makanan (PE, PP), pipa saluran (PVC)</td></tr>
<tr><td>Teknik (engineering)</td><td>Komponen otomotif & gir presisi (nilon, POM, polikarbonat)</td></tr>
<tr><td>Biomedis</td><td>Benang jahit bedah terserap (PGA), implan (PMMA, PEEK)</td></tr>
<tr><td>Elektronik</td><td>Isolator kabel (PVC, XLPE), papan sirkuit (resin epoksi)</td></tr>
</tbody></table></div>
<label class="done-chk"><input type="checkbox" data-k="pol7"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="p-bio" data-t="8. Polimer biodegradable">
<h2><span class="n">8</span>Polimer biodegradable</h2>
<div class="baby">Plastik biasa itu seperti <b>kalung yang manik-maniknya dilas</b>: bakteri tidak bisa memotongnya, jadi butuh ratusan tahun untuk hancur. Polimer biodegradable punya <b>"gunting" kecil</b> di rantainya (ikatan ester, amida, eter) yang bisa dipotong air atau enzim bakteri. Setelah terpotong, bakteri memakannya jadi CO₂, air, dan biomassa.</div>
<ul>
<li>Polimer yang <b>terdegradasi oleh aktivitas organisme hidup</b> (bakteri, jamur, alga) menjadi <b>CO₂, H₂O, biomassa, atau metana</b>.</li>
<li>Punya <b>gugus terhidrolisis</b>: ikatan <b>ester, amida, atau eter</b>.</li>
<li>Plastik berbasis minyak bumi butuh <b>ratusan tahun</b>; polimer biodegradable memutus rantai lebih cepat lewat <b>hidrolisis atau reaksi enzimatis</b>.</li>
</ul>
<div class="cols2">
<div><h4>1. Alami (berbasis hayati/biomassa)</h4><ul><li><b>Pati & selulosa</b>: kantong ramah lingkungan, kemasan.</li><li><b>PHA (polihidroksialkanoat)</b>: poliester alami dari <b>mikroorganisme</b>, terurai di tanah & air laut.</li><li><b>Protein & kitosan</b>: medis dan bahan pelapis.</li></ul></div>
<div><h4>2. Sintetis biodegradable</h4><ul><li><b>PLA (asam polilaktat)</b>: dari <b>fermentasi pati jagung/tebu</b>; kemasan, sedotan, filamen 3D.</li><li><b>PCL (polikaprolakton)</b>: poliester sintetis, <b>titik leleh rendah</b>, aplikasi medis.</li><li><b>PBAT</b>: berbahan dasar <b>fosil</b>, lentur, terurai penuh pada kondisi <b>kompos</b>.</li></ul></div>
</div>
<div class="flag">Jebakan soal: <b>PLA itu sintetis</b> (dibuat lewat sintesis kimia) walaupun bahan bakunya terbarukan (jagung). <b>PHA itu alami</b> (dibuat langsung oleh mikroba). <b>PBAT dari fosil</b> tapi tetap biodegradable.</div>
<div class="tw"><table class="stack"><thead><tr><th>Keunggulan</th><th>Keterbatasan</th></tr></thead><tbody>
<tr><td><b>Ramah lingkungan</b>: mengurangi mikroplastik</td><td><b>Biaya produksi</b> lebih mahal</td></tr>
<tr><td><b>Jejak karbon lebih rendah</b>: bahan terbarukan</td><td><b>Kondisi penguraian khusus</b>: PLA butuh kompos industri bersuhu tertentu</td></tr>
<tr><td><b>Biokompatibel</b>: aman di dalam tubuh</td><td><b>Sifat mekanis</b> & ketahanan kelembapan lebih rendah</td></tr>
</tbody></table></div>
<h3>Aplikasi</h3>
<ul><li><b>Medis</b>: benang jahit terserap (asam poliglikolat), implan sementara, pelepasan obat lambat (controlled drug delivery).</li><li><b>Kemasan & sekali pakai</b>: kantong compostable, wadah makanan, alat tulis, pembungkus.</li><li><b>Pertanian</b>: <b>mulsa plastik</b> (mulch film) yang menyatu dengan tanah tanpa perlu dibongkar setelah panen.</li></ul>
<div class="mem">Alami: <b>"PaSe PHA ProKi"</b> (Pati-Selulosa, PHA, Protein-Kitosan). Sintetis: <b>"PLA PCL PBAT"</b> → "<b>P</b>lastik <b>L</b>ama <b>A</b>khirnya, <b>P</b>asti <b>C</b>epat <b>L</b>apuk, <b>P</b>enting <b>BA</b>gi <b>T</b>anah".</div>
<div data-fc="fc-polimer"></div>
<h3>Latihan bab K10</h3><div data-quiz="q-polimer"></div>
<label class="done-chk"><input type="checkbox" data-k="pol8"> Saya sudah paham bab K10</label>
</section>
`});

Object.assign(window.FC = window.FC || {}, {
'fc-polimer': [['Arti polimer', 'Poli = banyak, mer = bagian'], ['Plastik vs polimer', 'Semua plastik polimer, tidak semua polimer plastik'], ['Semi sintetis', 'Rayon'], ['Termoplastik', 'Lunak saat dipanaskan, bisa didaur ulang (PE, PP, PVC, PS)'], ['Termoset', 'Jaringan kovalen 3D, tidak melunak (epoksi, bakelit, melamin)'], ['Bakelit', 'Kondensasi fenol + formaldehida'], ['Kopolimer', '≥2 jenis monomer dalam satu rantai'], ['Block copolymer', '-A-A-A-B-B-B-'], ['Graft copolymer', 'Rantai A dengan cabang B'], ['Kristalinitas', 'Selalu semi-kristalin'], ['Pendorong kristalinitas', 'Linear, gugus kecil, iso/sindiotaktik, ikatan H'], ['Ataktik', 'Acak, sulit mengkristal'], ['HDPE vs LDPE', 'Linear vs bercabang'], ['Polimerisasi kondensasi', 'Melepas produk samping (air)'], ['Mn', 'Σ xᵢ Mᵢ (fraksi jumlah)'], ['Mw', 'Σ wᵢ Mᵢ (fraksi berat)'], ['DP', 'Mn ÷ m unit ulang'], ['Crazing', 'Rongga mikro + fibril sebelum patah'], ['Hukum Fick', 'J = −D dC/dx'], ['Reptasi', 'Rantai meliuk seperti ular dalam tabung'], ['Blow molding', 'Ditiup → botol'], ['Thermoforming', 'Lembaran + vakum → container makanan'], ['Compression molding', 'Untuk termoset & elastomer'], ['Gugus biodegradable', 'Ester, amida, eter'], ['PHA', 'Poliester alami dari mikroorganisme'], ['PLA', 'Fermentasi pati jagung/tebu, sintetis'], ['PBAT', 'Berbasis fosil, terurai di kompos']]
});

Object.assign(window.QZ = window.QZ || {}, {
'q-polimer': [
{q: 'Kata "polimer" berasal dari bahasa Yunani yang berarti…', o: ['Banyak bagian', 'Rantai panjang', 'Bahan plastik', 'Satu bagian', 'Ikatan kuat'], a: 0},
{q: 'Pernyataan yang benar adalah…', o: ['Semua plastik adalah polimer, tetapi tidak semua polimer adalah plastik', 'Semua polimer adalah plastik', 'Plastik bukan polimer', 'Polimer hanya berasal dari minyak bumi', 'Protein bukan polimer'], a: 0},
{q: 'Rayon tergolong polimer…', o: ['Semi sintetis', 'Alami', 'Sintetis murni', 'Anorganik', 'Termoset'], a: 0},
{q: 'Polimer yang dapat dilunakkan berulang kali dengan panas dan dicetak ulang adalah…', o: ['Termoplastik', 'Termoset', 'Bakelit', 'Resin epoksi', 'Melamin'], a: 0},
{q: 'Struktur molekul termoset adalah…', o: ['Jaringan tersambung-silang kovalen 3D', 'Rantai linear dengan ikatan van der Waals', 'Rantai bercabang pendek', 'Kristal ionik', 'Monomer bebas'], a: 0},
{q: 'Contoh polimer termoset adalah…', o: ['Bakelit', 'Polietilena', 'Polipropilena', 'PVC', 'Polistirena'], a: 0},
{q: 'Kopolimer dengan susunan -A-A-A-B-B-B- disebut…', o: ['Block copolymer', 'Alternating copolymer', 'Graft copolymer', 'Statistical copolymer', 'Homopolimer'], a: 0},
{q: 'Kopolimer dengan rantai utama monomer A dan cabang rantai monomer B disebut…', o: ['Graft copolymer', 'Block copolymer', 'Alternating copolymer', 'Periodic copolymer', 'Isotaktik'], a: 0},
{q: 'Faktor berikut MENDORONG kristalinitas polimer, KECUALI…', o: ['Konfigurasi ataktik', 'Rantai linear tanpa cabang', 'Gugus samping kecil', 'Konfigurasi isotaktik', 'Adanya ikatan hidrogen'], a: 0},
{q: 'Mengapa polimer disebut semi-kristalin?', o: ['Karena memiliki daerah kristalin dan daerah amorf', 'Karena setengah logam setengah keramik', 'Karena hanya setengah rantai yang terbentuk', 'Karena meleleh di setengah suhu', 'Karena 100% kristalin'], a: 0},
{q: 'LDPE lebih lentur dan kurang padat daripada HDPE karena…', o: ['Rantai LDPE bercabang sehingga packing berkurang', 'LDPE adalah termoset', 'LDPE tersusun dari monomer berbeda', 'LDPE sangat kristalin', 'LDPE tersambung-silang'], a: 0},
{q: 'Polimerisasi yang melepaskan produk samping sederhana seperti air disebut…', o: ['Polimerisasi kondensasi', 'Polimerisasi adisi', 'Reptasi', 'Vulkanisasi', 'Kristalisasi'], a: 0},
{q: 'Polietilena memiliki Mn = 56.000 g/mol. Derajat polimerisasinya…', o: ['2.000', '1.000', '28', '56', '20.000'], a: 0, e: 'DP = 56.000 ÷ 28 = 2.000.'},
{q: 'Rumus berat molekul rata-rata berat (Mw) adalah…', o: ['Σ wᵢ Mᵢ', 'Σ xᵢ Mᵢ', 'Mn ÷ m', 'Σ Mᵢ', 'Mn × m'], a: 0},
{q: 'Karakteristik polimer berikut yang BENAR adalah…', o: ['Kerapatan rendah dan penghambat korosi yang baik', 'Kuat tarik sangat tinggi', 'Sangat tahan panas', 'Konduktor listrik yang baik', 'Koefisien friksi tinggi'], a: 0},
{q: 'Pembentukan rongga mikro yang dihubungkan fibril terorientasi sebelum polimer patah disebut…', o: ['Crazing', 'Reptasi', 'Vakansi', 'Spherulite', 'Difusi'], a: 0},
{q: 'Gerakan rantai polimer yang meliuk seperti ular di dalam "tabung" disebut…', o: ['Reptasi', 'Difusi Fick', 'Crazing', 'Kristalisasi', 'Polimerisasi'], a: 0},
{q: 'Botol plastik untuk cairan dibuat dengan metode…', o: ['Blow molding', 'Compression molding', 'Thermoforming', 'Injection molding saja', 'Ekstrusi kawat'], a: 0},
{q: 'Pipa plastik dan filamen 3D printing dibuat dengan metode…', o: ['Extrusion', 'Blow molding', 'Thermoforming', 'Compression molding', 'Casting logam'], a: 0},
{q: 'Metode pengolahan yang umum dipakai untuk termoset dan elastomer adalah…', o: ['Compression molding', 'Blow molding', 'Thermoforming', 'Extrusion pipa', 'Drawing'], a: 0},
{q: 'Gugus yang membuat polimer mudah terhidrolisis (biodegradable) adalah…', o: ['Ester, amida, eter', 'C–C dan C–H saja', 'Ikatan logam', 'Ikatan ionik', 'Ikatan van der Waals'], a: 0},
{q: 'Poliester alami yang dihasilkan oleh mikroorganisme adalah…', o: ['PHA', 'PLA', 'PBAT', 'PCL', 'PVC'], a: 0},
{q: 'PLA dibuat dari…', o: ['Fermentasi pati jagung atau tebu', 'Minyak bumi tanpa modifikasi', 'Mikroorganisme langsung', 'Kitosan', 'Fenol dan formaldehida'], a: 0},
{q: 'Keterbatasan polimer biodegradable adalah…', o: ['Biaya lebih mahal dan sebagian butuh kompos industri', 'Tidak biokompatibel', 'Jejak karbon lebih tinggi', 'Tidak bisa dicetak', 'Tidak bisa terurai'], a: 0},
{q: 'Mulsa plastik biodegradable dipakai di bidang…', o: ['Pertanian', 'Elektronik', 'Otomotif', 'Dirgantara', 'Pertambangan'], a: 0}]
});
