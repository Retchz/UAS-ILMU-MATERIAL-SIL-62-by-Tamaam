(window.PAGES = window.PAGES || []).push({id: 'fisis', g: 'UAS', label: 'Fisis & Akustik', color: '#0aa38a', title: 'K6 Sifat Fisis & Akustik Material', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#0aa38a,#16b3d9)">
<svg class="dots" viewBox="0 0 100 100"><path d="M10 50q10-30 20 0t20 0 20 0 20 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M10 70q10-20 20 0t20 0 20 0 20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>
<h1>UAS · Kuliah K6 · Sifat fisis & akustik material</h1>
<p>Bab ini menjawab dua pertanyaan sederhana: <b>seberapa "padat" sebuah material</b> (massa jenis, kenapa ada yang terapung) dan <b>bagaimana material memperlakukan suara</b> (dipantulkan, diserap, atau diteruskan).</p>
<div class="chips"><span class="chip">Sesi UAS</span><span class="chip">Massa jenis & Archimedes</span><span class="chip">Kecepatan bunyi v = √(E/ρ)</span><span class="chip">Insulasi vs penjerap suara</span><span class="chip">2 kalkulator</span></div>
</div>

<section class="sec card" id="f-dasar" data-t="1. Apa itu sifat fisis?">
<h2><span class="n">1</span>Apa itu sifat fisis?</h2>
<div class="baby">Bayangkan kamu memegang sebongkah batu. Tanpa merusaknya, kamu bisa tahu: <b>berat atau ringan</b>, <b>panas atau dingin kalau dijemur</b>, <b>berbunyi "tok" atau "dug" kalau diketuk</b>. Semua yang bisa diketahui <b>tanpa mengubah zatnya</b> itu disebut <b>sifat fisis</b>. Kalau batunya harus dibakar atau direndam asam dulu, itu sudah sifat kimia.</div>
<ul>
<li><b>Sifat fisis</b> = sifat material yang bisa diamati atau diukur <b>tanpa mengubah susunan kimianya</b>.</li>
<li>Contoh yang dibahas di kuliah ini: <b>massa jenis</b> (bab ini), <b>sifat akustik</b> (bab ini), <b>sifat termal</b> (bab K7: kalor jenis, konduktivitas, pemuaian).</li>
<li>Sifat lain yang juga termasuk sifat fisis: titik leleh, warna & kilap, daya hantar listrik.</li>
<li>Bandingkan: <b>sifat mekanik</b> = respons terhadap gaya (kuat, ulet, getas); <b>sifat kimia</b> = kecenderungan bereaksi (berkarat, terbakar).</li>
</ul>
<div class="mem"><b>"Fisis = Fisik tetap"</b>: diukur, dilihat, didengar, tapi zatnya tetap sama. <b>"Kimia = Ketemu reaksi"</b>.</div>
<label class="done-chk"><input type="checkbox" data-k="fis1"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="f-rho" data-t="2. Massa jenis & hukum Archimedes">
<h2><span class="n">2</span>Massa jenis & hukum Archimedes</h2>
<div class="baby">Satu kantong kapas 1 kg dan satu bola besi 1 kg sama beratnya, tapi kapasnya <b>jauh lebih besar</b>. Besi "lebih padat": massanya dijejalkan ke ruang yang kecil. Ukuran kepadatan ini disebut <b>massa jenis (ρ, dibaca "rho")</b>. Benda yang lebih padat dari air akan <b>tenggelam</b>; yang kurang padat akan <b>terapung</b>.</div>
<h3>2.1 Massa jenis</h3>
<div class="tip"><b>ρ = m ÷ V</b> (kg/m³). m = massa (kg), V = volume (m³). Air murni ±1.000 kg/m³ = 1 g/cm³.</div>
<div class="tw"><table class="stack"><thead><tr><th>Material</th><th>ρ (kg/m³, kira-kira)</th><th>Di air?</th></tr></thead><tbody>
<tr><td>Gabus / styrofoam</td><td>20–240</td><td>Terapung tinggi</td></tr>
<tr><td>Kayu (jati, meranti)</td><td>500–800</td><td>Terapung</td></tr>
<tr><td>Polietilena (PE)</td><td>920–960</td><td>Terapung (pas-pasan)</td></tr>
<tr><td>Es</td><td>917</td><td>Terapung, ±90% tercelup</td></tr>
<tr><td>Beton</td><td>±2.400</td><td>Tenggelam</td></tr>
<tr><td>Aluminium</td><td>2.700</td><td>Tenggelam</td></tr>
<tr><td>Baja</td><td>7.850</td><td>Tenggelam</td></tr>
<tr><td>Tembaga</td><td>8.960</td><td>Tenggelam</td></tr>
</tbody></table></div>
<h3>2.2 Hukum Archimedes</h3>
<ul>
<li>Benda yang dicelupkan ke fluida <b>didorong ke atas</b> (gaya apung) seberat fluida yang dipindahkannya.</li>
<li>Kalimat kunci di slide: <b>volume fluida yang dipindahkan sama dengan volume benda yang tercelup</b>.</li>
<li>Untuk benda yang <b>terapung</b>, berlaku rumus di slide:</li>
</ul>
<div class="tip"><b>V fluida (tercelup) ÷ V benda = ρ benda ÷ ρ fluida</b><br>ρ benda &lt; ρ fluida → terapung · ρ benda = ρ fluida → melayang · ρ benda &gt; ρ fluida → tenggelam</div>
<figure><svg viewBox="0 0 640 250" role="img" aria-label="Balok kayu dan es terapung">
<g font-size="13" class="svgt">
<rect x="30" y="110" width="260" height="110" fill="#bfe8ff"/><path d="M30 40V220H290V40" fill="none" stroke="#5d5970" stroke-width="3"/>
<rect x="110" y="70" width="100" height="80" rx="6" fill="#c98b4a" stroke="#7a4a1a" stroke-width="2"/>
<path d="M30 110H290" stroke="#2b59ff" stroke-width="2" stroke-dasharray="6 4"/>
<text x="160" y="240" text-anchor="middle">Kayu ρ 500 di air ρ 1.000</text>
<text x="160" y="30" text-anchor="middle" font-weight="700">500 ÷ 1.000 = 50% tercelup</text>
<path d="M222 110V150" stroke="#e0287a" stroke-width="3"/><text x="230" y="135" fill="#e0287a" font-weight="700">50%</text>
<rect x="350" y="100" width="260" height="120" fill="#9fd8f5"/><path d="M350 40V220H610V40" fill="none" stroke="#5d5970" stroke-width="3"/>
<rect x="430" y="89" width="100" height="100" rx="6" fill="#eefaff" stroke="#16b3d9" stroke-width="2"/>
<path d="M350 100H610" stroke="#2b59ff" stroke-width="2" stroke-dasharray="6 4"/>
<text x="480" y="240" text-anchor="middle">Es ρ 917 di air laut ρ 1.025</text>
<text x="480" y="30" text-anchor="middle" font-weight="700">917 ÷ 1.025 ≈ 89% tercelup</text>
<path d="M542 100V189" stroke="#e0287a" stroke-width="3"/><text x="550" y="150" fill="#e0287a" font-weight="700">89%</text>
</g></svg><figcaption>Makin dekat ρ benda ke ρ fluida, makin dalam benda tenggelam. Itulah sebabnya "puncak gunung es" yang terlihat hanya sekitar sepersepuluh.</figcaption></figure>
<div class="ex"><b>Soal:</b> Balok HDPE (ρ = 960 kg/m³) di air tawar. Berapa persen tercelup?<br>Jawab: 960 ÷ 1.000 = 0,96 → <b>96% tercelup</b>, hanya 4% yang muncul. Plastik PE memang terapung "tipis-tipis".</div>
<div data-calc="apung"></div>
<div class="app">Massa jenis menentukan <b>beban mati</b> bangunan: dinding bata merah (±1.700 kg/m³) jauh lebih berat daripada bata ringan AAC (±500–650 kg/m³), sehingga AAC mengurangi ukuran kolom dan fondasi. Prinsip Archimedes dipakai pada desain ponton, dermaga apung, dan untuk mengecek apakah tangki bawah tanah yang kosong bisa "terangkat" oleh air tanah.</div>
<label class="done-chk"><input type="checkbox" data-k="fis2"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="f-bunyi" data-t="3. Bunyi merambat di material">
<h2><span class="n">3</span>Bunyi merambat di dalam material</h2>
<div class="baby">Bunyi itu seperti <b>dorongan berantai</b>: partikel menyenggol tetangganya, tetangganya menyenggol yang lain. Di material yang <b>kaku</b> (baja), senggolannya cepat sampai. Di material yang <b>lembek</b> (karet) atau renggang (udara), senggolannya lambat. Coba tempelkan telinga ke rel atau meja lalu minta temanmu mengetuk ujungnya: suaranya sampai lebih cepat dan lebih jelas lewat benda padat.</div>
<ul>
<li>Bunyi = <b>gelombang mekanik</b>: butuh medium (padat, cair, gas). Di ruang hampa tidak ada bunyi.</li>
<li>Kecepatan rambat di padatan ditentukan oleh <b>kekakuan</b> (modulus elastisitas E) dibanding <b>massa jenis</b> (ρ):</li>
</ul>
<div class="tip"><b>v = √(E ÷ ρ)</b> · E dalam pascal (Pa), ρ dalam kg/m³, v dalam m/s.<br>E besar → v besar. ρ besar → v kecil. Logam & keramik padat: sangat cepat; udara & karet: lambat.</div>
<div class="bars" aria-label="Kecepatan bunyi kira-kira">
<div><span>Kaca</span><i style="width:100%;--c:#0aa38a"></i><b>±5.300 m/s</b></div>
<div><span>Aluminium</span><i style="width:96%;--c:#0aa38a"></i><b>±5.100 m/s</b></div>
<div><span>Baja</span><i style="width:95%;--c:#0aa38a"></i><b>±5.000 m/s</b></div>
<div><span>Kayu (searah serat)</span><i style="width:84%;--c:#16b3d9"></i><b>±4.500 m/s</b></div>
<div><span>Beton</span><i style="width:67%;--c:#16b3d9"></i><b>±3.500 m/s</b></div>
<div><span>Air</span><i style="width:28%;--c:#2b59ff"></i><b>±1.480 m/s</b></div>
<div><span>Udara 20 °C</span><i style="width:6.5%;--c:#f06a12"></i><b>±343 m/s</b></div>
<div><span>Karet</span><i style="width:2%;--c:#e0287a"></i><b>±50–150 m/s</b></div>
</div>
<p style="font-size:14px;color:var(--mute)">Angka padatan dihitung dari v = √(E/ρ) dengan E dan ρ umum (misal baja: √(200 × 10⁹ ÷ 7.850) ≈ 5.050 m/s).</p>
<h3>3.1 Apa yang terjadi saat bunyi menabrak dinding?</h3>
<figure><svg viewBox="0 0 640 230" role="img" aria-label="Bunyi dipantulkan diserap diteruskan">
<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0aa38a"/></marker><marker id="fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0287a"/></marker><marker id="fc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2b59ff"/></marker></defs>
<rect x="300" y="20" width="60" height="180" rx="6" fill="#f6d9b0" stroke="#a15c00" stroke-width="2"/>
<g fill="#a15c00" opacity=".5"><circle cx="315" cy="50" r="4"/><circle cx="340" cy="80" r="5"/><circle cx="318" cy="120" r="4"/><circle cx="342" cy="150" r="4"/><circle cx="325" cy="180" r="5"/></g>
<g stroke-width="4" fill="none"><path d="M60 80L292 110" stroke="#0aa38a" marker-end="url(#fa)"/><path d="M292 125L70 170" stroke="#e0287a" marker-end="url(#fb)"/><path d="M368 115L600 115" stroke="#2b59ff" stroke-width="2.5" marker-end="url(#fc)"/></g>
<g font-size="13" class="svgt"><text x="40" y="70">bunyi datang (100%)</text><text x="60" y="198">dipantulkan (gema)</text><text x="400" y="100">diteruskan (bocor)</text><text x="330" y="222" text-anchor="middle">diserap → jadi panas</text></g>
</svg><figcaption>Energi bunyi datang = dipantulkan + diserap + diteruskan. Tujuan desain akustik menentukan bagian mana yang mau diperbesar atau diperkecil.</figcaption></figure>
<div class="cols2">
<div><h4>Insulasi suara (menahan)</h4><p>Tujuan: suara <b>jangan tembus</b> ke ruang sebelah. Butuh material <b>berat, rapat, dan kedap</b>, atau sistem berlapis. Contoh: dinding bata, MLV, kaca ganda.</p></div>
<div><h4>Penyerapan suara (menjerap)</h4><p>Tujuan: suara di dalam ruang <b>tidak memantul-mantul</b> (gema). Butuh material <b>berpori/berserat</b>. Contoh: rockwool, busa akustik, panel PET.</p></div>
</div>
<div class="flag">Kesalahan paling umum: memasang busa akustik untuk "meredam suara tetangga". Busa itu ringan dan berpori, jadi suara tetap tembus. Busa bagus untuk mengurangi gema di dalam ruang, bukan untuk menahan suara keluar-masuk.</div>
<ul>
<li><b>Koefisien serap α</b> (0 sampai 1): 0 = dipantulkan semua, 1 = diserap semua. Kira-kira pada 1.000 Hz: beton ±0,02; kaca jendela ±0,1; karpet ±0,3; gorden tebal ±0,5; rockwool 50 mm ±0,9 (pengayaan).</li>
<li><b>Hukum massa</b> (pengayaan): setiap berat dinding per m² <b>digandakan</b>, kemampuan menahan suara naik sekitar <b>6 dB</b>.</li>
</ul>
<div data-calc="bunyi"></div>
<label class="done-chk"><input type="checkbox" data-k="fis3"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="f-insulasi" data-t="4. Material insulasi suara & redaman getaran">
<h2><span class="n">4</span>Material insulasi suara & redaman getaran</h2>
<div class="baby">Untuk menahan suara, ada empat "jurus": <b>bikin tembok berat</b>, <b>tempel lembaran berat yang lentur</b>, <b>bikin dua lapis kaca dengan ruang di tengah</b>, dan <b>pasang bantalan karet</b> supaya getaran mesin tidak merambat ke lantai.</div>
<figure><svg viewBox="0 0 660 210" role="img" aria-label="Empat jenis insulasi suara">
<g font-size="13" class="svgt" text-anchor="middle">
<g><rect x="40" y="30" width="70" height="130" fill="#b9b2a5" stroke="#5d5970" stroke-width="2"/><path d="M40 60H110M40 95H110M40 130H110M75 30V60M58 60V95M92 60V95M75 95V130M58 130V160M92 130V160" stroke="#7d766b"/><text x="75" y="185" font-weight="700">1. Massa tinggi</text><text x="75" y="202" class="svgm">bata, beton, gipsum tebal</text></g>
<g><rect x="200" y="30" width="12" height="130" fill="#d8c3a5"/><rect x="262" y="30" width="12" height="130" fill="#d8c3a5"/><rect x="232" y="30" width="8" height="130" fill="#2a2a2a"/><text x="237" y="185" font-weight="700">2. MLV</text><text x="237" y="202" class="svgm">lembaran vinil berat & lentur</text></g>
<g><rect x="372" y="30" width="10" height="130" fill="#bfe8ff" stroke="#16b3d9" stroke-width="2"/><rect x="420" y="30" width="10" height="130" fill="#bfe8ff" stroke="#16b3d9" stroke-width="2"/><text x="401" y="100" class="svgm" font-size="11">rongga</text><text x="401" y="185" font-weight="700">3. Kaca ganda</text><text x="401" y="202" class="svgm">2 kaca + rongga udara</text></g>
<g><rect x="520" y="40" width="110" height="50" rx="8" fill="#7b3fe4"/><text x="575" y="70" fill="#fff">mesin</text><rect x="530" y="90" width="22" height="22" rx="5" fill="#e0287a"/><rect x="598" y="90" width="22" height="22" rx="5" fill="#e0287a"/><rect x="505" y="112" width="140" height="14" fill="#b9b2a5"/><text x="575" y="185" font-weight="700">4. Redaman getaran</text><text x="575" y="202" class="svgm">pad karet neoprene</text></g>
</g></svg></figure>
<div class="tw"><table class="stack"><thead><tr><th>Jenis</th><th>Cara kerja</th><th>Contoh</th><th>Cocok untuk</th></tr></thead><tbody>
<tr><td>1. Massa tinggi</td><td>Material berat & rapat sulit digetarkan gelombang suara (hukum massa)</td><td>Dinding bata/beton, gipsum dua lapis</td><td>Dinding antar-kamar, ruang genset</td></tr>
<tr><td>2. MLV (Mass Loaded Vinyl)</td><td>Lembaran tipis tetapi berat (vinil berisi serbuk mineral) dan lentur, menambah massa tanpa menambah tebal</td><td>Dipasang di dalam partisi, plafon, pipa</td><td>Renovasi dengan ruang terbatas</td></tr>
<tr><td>3. Kaca ganda / sistem berlapis</td><td>Dua lapisan dipisah rongga udara: getaran terputus di rongga (decoupling)</td><td>Jendela double glazing, partisi dua lapis</td><td>Rumah di pinggir jalan, studio</td></tr>
<tr><td>4. Redaman getaran (vibration damping)</td><td>Material <b>elastis, fleksibel, viskoelastik</b> menyerap getaran mekanis <b>sebelum</b> menjadi suara yang terdengar (<i>structure-borne noise</i>)</td><td><b>Karet sintetis (neoprene)</b>, <b>vibration isolation pads</b>, <b>lembaran lem viskoelastik</b> (mis. Green Glue)</td><td>Mesin AC, pompa, genset, lantai atas</td></tr>
</tbody></table></div>
<div class="flag">File slide K6 yang terbaca hanya memuat sebagian bagian ini (judul MLV, kaca ganda, dan penjelasan lengkap redaman getaran). Penjelasan jenis 1–3 di atas dilengkapi dari prinsip umum akustik bangunan. Cocokkan dengan tabel "Ringkasan Perbandingan Karakteristik" di slide aslimu.</div>
<div class="mem"><b>"BeMeKa-Ret"</b> = <b>Be</b>rat (massa), <b>Me</b>mbran vinil (MLV), <b>Ka</b>ca ganda, ka<b>Ret</b> (redaman getaran).</div>
<label class="done-chk"><input type="checkbox" data-k="fis4"> Saya sudah paham bagian ini</label>
</section>

<section class="sec card" id="f-penjerap" data-t="5. Material penjerap akustik">
<h2><span class="n">5</span>Material penjerap akustik (sound absorber)</h2>
<div class="baby">Penjerap suara itu seperti <b>spons untuk bunyi</b>. Gelombang suara masuk ke pori-pori kecil, udaranya bergesekan dengan serat, lalu energinya berubah menjadi <b>panas yang sangat kecil</b>. Suaranya pun "habis" dan tidak memantul lagi.</div>
<p>Definisi slide: bahan penjerap akustik bekerja dengan memanfaatkan <b>struktur berpori atau serat</b> untuk meredam energi gelombang suara dan <b>mengubahnya menjadi energi panas</b>.</p>
<figure><svg viewBox="0 0 660 220" role="img" aria-label="Tiga jenis penjerap akustik">
<defs><marker id="fd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f06a12"/></marker></defs>
<g font-size="13" class="svgt" text-anchor="middle">
<rect x="30" y="30" width="170" height="120" rx="10" fill="#fff3c4" stroke="#d99a00" stroke-width="2"/>
<g stroke="#a15c00" stroke-width="1.6" fill="none"><path d="M40 50c30 10 50-10 80 5s50 0 70 8"/><path d="M40 75c25-8 55 12 85 0s45 10 65 2"/><path d="M40 100c30 12 50-8 80 4s50-6 70 6"/><path d="M40 125c25-6 55 10 85-2s45 8 65 0"/></g>
<path d="M10 90H60" stroke="#f06a12" stroke-width="3" marker-end="url(#fd)"/>
<text x="115" y="172" font-weight="700">Berpori / berserat</text><text x="115" y="190" class="svgm">rockwool, glasswool, foam, PET</text><text x="115" y="208" class="svgm">frekuensi menengah–tinggi</text>
<rect x="250" y="30" width="16" height="120" fill="#c98b4a"/><g fill="#fffaf0"><circle cx="258" cy="50" r="4"/><circle cx="258" cy="75" r="4"/><circle cx="258" cy="100" r="4"/><circle cx="258" cy="125" r="4"/></g>
<rect x="266" y="30" width="120" height="120" fill="#e6f7ff" stroke="#16b3d9" stroke-dasharray="5 4"/><text x="326" y="95" class="svgm">rongga udara</text><rect x="386" y="30" width="10" height="120" fill="#888"/>
<path d="M215 75H250" stroke="#f06a12" stroke-width="3" marker-end="url(#fd)"/>
<text x="323" y="172" font-weight="700">Resonator Helmholtz</text><text x="323" y="190" class="svgm">plywood / gipsum berlubang</text><text x="323" y="208" class="svgm">frekuensi tertentu (rendah)</text>
<path d="M470 30q8 60 0 120" stroke="#e0287a" stroke-width="5" fill="none"/><rect x="474" y="30" width="120" height="120" fill="#e6f7ff" stroke="#16b3d9" stroke-dasharray="5 4"/><text x="534" y="95" class="svgm">rongga udara</text><rect x="594" y="30" width="10" height="120" fill="#888"/>
<path d="M430 90H462" stroke="#f06a12" stroke-width="3" marker-end="url(#fd)"/>
<text x="537" y="172" font-weight="700">Membrane absorber</text><text x="537" y="190" class="svgm">lembaran tipis yang bergetar</text><text x="537" y="208" class="svgm">frekuensi rendah (bass trap)</text>
</g></svg></figure>
<h3>5.1 Porous absorbers (penjerap berpori)</h3>
<p>Paling umum dipakai karena efektif menyerap <b>frekuensi menengah hingga tinggi</b>.</p>
<div class="tw"><table class="stack"><thead><tr><th>Bahan</th><th>Asal & ciri (slide)</th><th>Kelebihan</th></tr></thead><tbody>
<tr><td><b>Rockwool</b> (mineral wool)</td><td>Batuan <b>vulkanik</b> dilelehkan lalu dipintal menjadi serat; densitas tinggi <b>40–100 kg/m³</b></td><td>Sangat efektif untuk frekuensi <b>menengah-rendah</b>, <b>tahan api</b></td></tr>
<tr><td><b>Glasswool</b></td><td>Serat <b>kaca</b></td><td>Lebih <b>ringan & ekonomis</b> dari rockwool; umum di rongga partisi gipsum dan plafon</td></tr>
<tr><td><b>Acoustic foam</b></td><td>Busa <b>poliuretan</b> berstruktur <b>open-cell</b> (pori terbuka), dibentuk piramida, egg crate, atau wedge</td><td>Mengendalikan pantulan <b>frekuensi tinggi</b> di studio musik</td></tr>
<tr><td><b>Panel serat polyester (PET felt)</b></td><td>Daur ulang <b>botol plastik</b></td><td>Ramah lingkungan, aman (bebas serat beracun), estetis untuk panel dinding</td></tr>
<tr><td><b>Serat alami</b></td><td>Sabut kelapa (cocomesh), wol, kapas/cotton batt, rami</td><td>Ramah lingkungan, performa sebanding serat sintetis</td></tr>
</tbody></table></div>
<h3>5.2 Resonance & panel absorbers</h3>
<p>Dirancang untuk menargetkan <b>rentang frekuensi tertentu</b>, terutama <b>frekuensi rendah</b> (<i>bass trap</i>).</p>
<ul>
<li><b>Plywood/gipsum berlubang (perforated)</b>: prinsip <b>Resonator Helmholtz</b>. Gelombang masuk lewat lubang kecil lalu terperangkap di rongga udara di belakangnya. Mirip bunyi "huu" saat kamu meniup mulut botol.</li>
<li><b>Membrane absorber</b>: lembaran fleksibel (kayu lapis tipis, vinil, membran karet) dipasang di depan rongga udara; energi bunyi frekuensi rendah habis untuk <b>menggetarkan membran</b>.</li>
</ul>
<div class="mem"><b>"Pori Tinggi, Papan Pendek"</b>: penjerap <b>Pori</b>/serat untuk frekuensi <b>Tinggi</b>-menengah; penjerap <b>Papan</b>/membran untuk gelombang <b>Panjang</b> (frekuensi rendah, bass).</div>
<div class="app">Aula, masjid besar, dan ruang kelas yang bergema dibantu dengan panel serap (PET felt, gipsum berlubang + glasswool) agar suara pengeras terdengar jelas. Studio rekaman memadukan foam (pantulan tinggi) dan bass trap di sudut. Plafon kantor memakai glasswool atau rockwool di atas gipsum, sekaligus menambah isolasi panas dan ketahanan api.</div>
<div data-fc="fc-fisis"></div>
<h3>Latihan bab K6</h3><div data-quiz="q-fisis"></div>
<label class="done-chk"><input type="checkbox" data-k="fis5"> Saya sudah paham bab K6</label>
</section>
`});

Object.assign(window.FC = window.FC || {}, {
'fc-fisis': [['Sifat fisis', 'Diukur tanpa mengubah susunan kimia zat'], ['Rumus massa jenis', 'ρ = m ÷ V (kg/m³)'], ['Archimedes (slide)', 'V tercelup ÷ V benda = ρ benda ÷ ρ fluida'], ['Syarat tenggelam', 'ρ benda > ρ fluida'], ['Kecepatan bunyi padat', 'v = √(E ÷ ρ)'], ['Bunyi paling lambat', 'Udara dan karet'], ['Insulasi vs penjerap', 'Menahan agar tidak tembus vs mengurangi gema di dalam ruang'], ['Penjerap berpori', 'Ubah energi suara jadi panas lewat gesekan udara di pori'], ['Rockwool', 'Batuan vulkanik, 40–100 kg/m³, tahan api'], ['Glasswool', 'Serat kaca, lebih ringan & murah'], ['Acoustic foam', 'Poliuretan open-cell, frekuensi tinggi'], ['PET felt', 'Daur ulang botol plastik'], ['Resonator Helmholtz', 'Panel berlubang + rongga udara'], ['Membrane absorber', 'Lembaran bergetar, frekuensi rendah (bass trap)'], ['Redaman getaran', 'Viskoelastik: neoprene, isolation pad, Green Glue'], ['MLV', 'Mass Loaded Vinyl: tipis, berat, lentur']]
});

Object.assign(window.QZ = window.QZ || {}, {
'q-fisis': [
{q: 'Rumus massa jenis yang benar adalah…', o: ['ρ = m ÷ V', 'ρ = V ÷ m', 'ρ = m × V', 'ρ = m × g', 'ρ = F ÷ A'], a: 0},
{q: 'Balok kayu (ρ = 600 kg/m³) terapung di air (ρ = 1.000 kg/m³). Bagian yang tercelup adalah…', o: ['40%', '60%', '100%', '1,67%', '6%'], a: 1, e: 'V tercelup ÷ V benda = 600 ÷ 1.000 = 0,6.'},
{q: 'Sebuah benda akan tenggelam di dalam fluida apabila…', o: ['ρ benda > ρ fluida', 'ρ benda < ρ fluida', 'ρ benda = ρ fluida', 'Volumenya besar', 'Massanya kecil'], a: 0},
{q: 'Menurut v = √(E/ρ), bunyi merambat paling cepat di…', o: ['Baja', 'Udara', 'Karet', 'Gabus', 'Busa poliuretan'], a: 0, e: 'Baja sangat kaku (E ±200 GPa) sehingga v ±5.000 m/s.'},
{q: 'Dua material memiliki E sama, tetapi massa jenis material B empat kali A. Kecepatan bunyi di B adalah…', o: ['Setengah kecepatan di A', 'Dua kali A', 'Empat kali A', 'Seperempat A', 'Sama dengan A'], a: 0, e: 'v ∝ 1/√ρ → √4 = 2, jadi v menjadi setengahnya.'},
{q: 'Penjerap akustik berpori meredam suara dengan cara mengubah energi bunyi menjadi…', o: ['Energi panas lewat gesekan udara di pori', 'Energi listrik', 'Energi cahaya', 'Energi kimia', 'Gelombang yang dipantulkan lebih keras'], a: 0},
{q: 'Rockwool dibuat dari…', o: ['Batuan vulkanik yang dilelehkan dan dipintal', 'Serat kaca', 'Botol plastik daur ulang', 'Sabut kelapa', 'Busa poliuretan'], a: 0},
{q: 'Panel serat polyester (PET felt) terbuat dari…', o: ['Daur ulang botol plastik', 'Batuan vulkanik', 'Serat kaca', 'Kertas daur ulang', 'Vinil berisi serbuk mineral'], a: 0},
{q: 'Penjerap yang paling tepat untuk frekuensi rendah (bass trap) adalah…', o: ['Membrane absorber', 'Acoustic foam piramida', 'Karpet tipis', 'Kaca polos', 'Cat dinding'], a: 0},
{q: 'Kayu lapis atau gipsum berlubang dengan rongga udara di belakangnya bekerja dengan prinsip…', o: ['Resonator Helmholtz', 'Hukum Archimedes', 'Stefan-Boltzmann', 'Hukum Fick', 'Efek piezoelektrik'], a: 0},
{q: 'Struktur busa akustik (acoustic foam) yang efektif menyerap suara adalah…', o: ['Open-cell (pori terbuka)', 'Closed-cell (pori tertutup)', 'Padat tanpa pori', 'Kristalin', 'Berlapis logam'], a: 0},
{q: 'Material redaman getaran (vibration damping) memiliki sifat…', o: ['Elastis, fleksibel, viskoelastik', 'Keras, getas, kaku', 'Berpori dan ringan', 'Konduktor listrik', 'Transparan'], a: 0},
{q: 'Material padat dan kaku cenderung memantulkan suara.', a: true, e: 'Slide K14: material padat dan kaku memantulkan suara, material berpori menyerapnya.'},
{q: 'Untuk mengurangi suara bising jalan raya yang masuk ke kamar, langkah yang PALING tepat adalah…', o: ['Memasang jendela kaca ganda dan menambah massa dinding', 'Menempel busa akustik tipis di dinding', 'Mengecat dinding warna gelap', 'Memasang karpet tipis', 'Membuka jendela'], a: 0, e: 'Menahan suara masuk = insulasi (massa, kedap, berlapis). Busa hanya mengurangi gema di dalam.'},
{q: 'Getaran mesin yang merambat lewat struktur bangunan lalu terdengar sebagai suara disebut…', o: ['Structure-borne noise', 'Airborne noise', 'Gema', 'Resonansi Helmholtz', 'Difraksi'], a: 0}]
});
