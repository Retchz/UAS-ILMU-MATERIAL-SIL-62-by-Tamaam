(window.PAGES = window.PAGES || []).push({id: 'soaluts', g: 'UTS', label: 'Bank Soal UTS', color: '#3949ab', title: 'Bank Soal Latihan & Prediksi UTS Ilmu Material', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#3949ab,#0d8bd9 55%,#0a9b6e)">
<svg class="dots" viewBox="0 0 100 100"><rect x="18" y="12" width="64" height="76" rx="10" fill="none" stroke="#fff" stroke-width="5"/><path d="M30 34l8 8 14-16M30 60h40M30 74h24" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/></svg>
<h1>Bank soal latihan & prediksi UTS</h1>
<p>Semua soal ditulis baru dari isi slide Pendahuluan, W1-2, W3, W4, dan praktikum W5 (bukan salinan soal ujian lama). Kerjakan tanpa melihat pembahasan, lalu cek. Jawabanmu tersimpan di perangkat ini.</p>
<div class="chips"><span class="chip">30 pilihan ganda berlabel topik</span><span class="chip">12 benar-salah</span><span class="chip">8 hitungan bertahap</span><span class="chip">6 esai + jawaban model</span><span class="chip">Generator tak terbatas</span></div>
</div>

<section class="sec card" id="u-peta" data-t="1. Peta prioritas UTS">
<h2><span class="n">1</span>Peta prioritas belajar UTS</h2>
<p>Perkiraan bobot berdasarkan banyaknya slide dan rumus tiap bab. Ini perkiraan, bukan statistik soal lama.</p>
<div class="bars">
<div><span>Struktur kristal (SC/BCC/FCC, APF, Miller)</span><i style="width:95%;--c:#0d8bd9"></i><b>sangat tinggi</b></div>
<div><span>Uji mekanis (kurva σ-ε, kekerasan, impak)</span><i style="width:92%;--c:#0a9b6e"></i><b>sangat tinggi</b></div>
<div><span>Diagram Fe-Fe₃C & diagram fasa</span><i style="width:80%;--c:#e2560f"></i><b>tinggi</b></div>
<div><span>Cacat kristal & dislokasi</span><i style="width:75%;--c:#c2185b"></i><b>tinggi</b></div>
<div><span>Klasifikasi material & jenis ikatan</span><i style="width:70%;--c:#6a4cff"></i><b>tinggi</b></div>
<div><span>Sudut kontak & keterbasahan</span><i style="width:45%;--c:#7b3fe4"></i><b>sedang</b></div>
</div>
<div class="tip"><b>Rumus yang wajib lancar:</b> N = Nᵢ + N_f/2 + Nₑ/8 · a = 2R, 4R/√3, 2√2R · APF 0,52/0,68/0,74 · ρ = nM/(N_A a³) · Miller (potong → balik → bulatkan) · σ = F/A₀ · ε% = ΔL/L₀ × 100% · R% = ΔA/A₀ × 100% · E = σ/ε · BHN = 2P/[πD(D − √(D² − d²))] · VHN = 1,854P/d² · E = mg(h − h′) · HI = E/A · γs = γsl + γl cos θ</div>
<label class="done-chk"><input type="checkbox" data-k="su1"> Saya sudah membaca peta prioritas UTS</label>
</section>

<section class="sec card" id="u-pg" data-t="2. Pilihan ganda campuran (30)">
<h2><span class="n">2</span>Pilihan ganda campuran</h2>
<p>Pakai menu <b>"Semua topik"</b> untuk menyaring per bab, dan <b>Acak urutan</b> untuk simulasi ujian.</p>
<div data-quiz="uts-pg"></div>
<label class="done-chk"><input type="checkbox" data-k="su2"> Saya sudah mengerjakan 30 pilihan ganda UTS</label>
</section>

<section class="sec card" id="u-bs" data-t="3. Benar atau salah (12)">
<h2><span class="n">3</span>Benar atau salah (cek konsep kilat)</h2>
<div data-quiz="uts-bs"></div>
<label class="done-chk"><input type="checkbox" data-k="su3"> Saya sudah mengerjakan benar-salah UTS</label>
</section>

<section class="sec card" id="u-hitung" data-t="4. Hitungan bertahap (8)">
<h2><span class="n">4</span>Soal hitungan bertahap</h2>
<p>Kerjakan dulu di kertas, baru buka pembahasan.</p>
<details><summary>1. Tembaga (FCC, R = 0,128 nm, M = 63,55 g/mol). Hitung a dan ρ.</summary><ol><li>FCC: 4 atom/sel, a = 2√2 R = 2 × 1,4142 × 0,128 = 0,362 nm = 3,62 × 10⁻⁸ cm</li><li>a³ = 4,74 × 10⁻²³ cm³</li><li>ρ = 4 × 63,55 ÷ (6,022 × 10²³ × 4,74 × 10⁻²³) = 254,2 ÷ 28,5 ≈ <b>8,9 g/cm³</b> (sesuai data tembaga ±8,96)</li></ol></details>
<details><summary>2. Besi-α (BCC, R = 0,124 nm). Hitung rusuk a dan jarak tetangga terdekat.</summary><ol><li>a = 4R/√3 = 4 × 0,124 ÷ 1,732 = <b>0,2864 nm</b></li><li>Jarak tetangga terdekat = √3 a/2 = 0,248 nm = 2R (masuk akal, atom bersinggungan)</li></ol></details>
<details><summary>3. Buktikan APF struktur SC = 52,36%.</summary><ol><li>SC: 1 atom/sel, a = 2R</li><li>V atom = (4/3)πR³; V sel = (2R)³ = 8R³</li><li>APF = (4/3)π ÷ 8 = π/6 = 0,5236 → <b>52,36%</b></li></ol></details>
<details><summary>4. Bidang memotong a, b, c di 2, 3, ∞. Tentukan indeks Miller.</summary><ol><li>Dibalik: ½, ⅓, 0</li><li>Kalikan 6: 3, 2, 0</li><li>Indeks Miller = <b>(320)</b></li></ol></details>
<details><summary>5. Uji tarik: A₀ = 20 mm², F maks = 8.400 N, L₀ = 50 mm, L_f = 61 mm, A_f = 12 mm². Hitung UTS, ε%, R%.</summary><ol><li>UTS = 8400 ÷ 20 = <b>420 MPa</b></li><li>ε = (61 − 50)/50 × 100% = <b>22%</b></li><li>R = (20 − 12)/20 × 100% = <b>40%</b> → bahan ulet</li></ol></details>
<details><summary>6. Daerah elastis: σ = 140 MPa saat ε = 0,2%. Berapa E, dan apa kira-kira bahannya?</summary><ol><li>ε = 0,002</li><li>E = 140 ÷ 0,002 = 70.000 MPa = <b>70 GPa</b></li><li>Mirip aluminium (±70 GPa)</li></ol></details>
<details><summary>7. Brinell: P = 3000 kg, D = 10 mm, d = 4 mm. Hitung BHN.</summary><ol><li>√(100 − 16) = √84 = 9,165</li><li>D − 9,165 = 0,835</li><li>BHN = 6000 ÷ (π × 10 × 0,835) = 6000 ÷ 26,23 ≈ <b>228,7</b></li></ol></details>
<details><summary>8. Charpy: bandul 20 kg dari h = 1,5 m terayun sampai h′ = 0,5 m; luas di bawah takik 80 mm². Hitung energi serap dan HI.</summary><ol><li>E = 20 × 9,81 × (1,5 − 0,5) = <b>196,2 J</b></li><li>HI = 196,2 ÷ 80 = <b>2,45 J/mm²</b></li></ol></details>
<label class="done-chk"><input type="checkbox" data-k="su4"> Saya sudah mengerjakan 8 hitungan bertahap</label>
</section>

<section class="sec card" id="u-gen" data-t="5. Generator soal hitungan UTS">
<h2><span class="n">5</span>Generator soal hitungan UTS (tak terbatas)</h2>
<p>Setiap klik membuat soal baru dengan angka acak: indeks Miller, kisi kubik, APF, uji tarik, modulus, Brinell, Vickers, impak, dan jenis baja.</p>
<div data-gen="miller,kisi,apf,tarik,modulus,brinell,vickers,impak,fec"></div>
<label class="done-chk"><input type="checkbox" data-k="su5"> Saya sudah berlatih dengan generator</label>
</section>

<section class="sec card" id="u-esai" data-t="6. Esai + jawaban model (6)">
<h2><span class="n">6</span>Esai + jawaban model</h2>
<details><summary>1. Jelaskan rantai processing-structure-properties-performance dengan contoh!</summary><p>Rantai ini menyatakan bahwa cara membuat bahan (processing) menentukan susunan dalamnya (structure), susunan menentukan sifat (properties), dan sifat menentukan kinerja saat dipakai (performance). Contoh dari slide: baja diberi heat treatment (proses), mikrostrukturnya berubah (struktur), kekerasannya naik (sifat), sehingga ketahanan ausnya meningkat (kinerja).</p></details>
<details><summary>2. Mengapa logam ulet sedangkan keramik getas? Kaitkan dengan ikatan dan dislokasi.</summary><p>Logam berikatan logam yang <b>tidak berarah</b>: ion positif dikelilingi lautan elektron. Saat ditekan, lapisan atom bisa bergeser lewat gerak dislokasi tanpa memutus ikatan, jadi bahan melengkung (deformasi plastis) dulu sebelum patah. Keramik berikatan ionik/kovalen yang kuat dan <b>berarah</b> (kovalen) atau dibatasi muatan (ionik: menggeser ion bisa mempertemukan muatan sejenis yang tolak-menolak). Akibatnya dislokasi hampir tidak bisa bergerak, energi tidak bisa diserap lewat deformasi, dan retak langsung menjalar: keramik pecah tiba-tiba.</p></details>
<details><summary>3. Bandingkan SC, BCC, dan FCC dari jumlah atom, bilangan koordinasi, dan APF. Mana yang paling rapat?</summary><p>SC: 1 atom/sel, koordinasi 6, APF 0,52. BCC: 2 atom/sel, koordinasi 8, APF 0,68. FCC: 4 atom/sel, koordinasi 12, APF 0,74. <b>FCC paling rapat</b> (bersama HCP, juga 0,74). Makin banyak tetangga, makin rapat tumpukan atomnya.</p></details>
<details><summary>4. Jelaskan pembagian baja berdasarkan diagram Fe-Fe₃C dan struktur mikronya!</summary><p>Menurut slide: baja adalah paduan Fe-C dengan C &lt; 2%. Baja hipoeutektoid (C &lt; 0,83%) berstruktur ferit + perlit, lunak dan ulet. Baja eutektoid (0,83%) 100% perlit. Baja hipereutektoid (0,83-2%) berstruktur perlit + sementit, lebih keras tetapi lebih getas karena sementit (Fe₃C) keras dan rapuh. Di atas 2% C disebut besi tuang. Reaksi kuncinya eutektoid pada 723 °C: austenit (FCC) → perlit (ferit BCC + sementit). Buku modern memakai 0,76% C dan 727 °C.</p></details>
<details><summary>5. Mengapa ukuran butir kecil membuat logam lebih kuat, dan bagaimana mengaturnya?</summary><p>Batas butir adalah daerah atom tidak teratur yang menghambat difusi atom dan gerak dislokasi. Makin kecil butir, makin banyak batas butir per volume, sehingga dislokasi makin sering "terhenti" dan deformasi plastis makin sulit: logam makin kuat (hubungan Hall-Petch). Ukuran butir diatur lewat laju pendinginan: pendinginan cepat menghasilkan butir kecil, pendinginan lambat menghasilkan butir besar.</p></details>
<details><summary>6. Jelaskan perbedaan uji Charpy dan Izod serta arti temperatur transisi!</summary><p>Charpy: benda uji 10 × 10 × 55 mm dengan takik V 45°, diletakkan mendatar di dua tumpuan, dipukul tepat di belakang takik, dipakai di AS dan pada berbagai suhu. Izod: 10 × 10 × 75 mm, dijepit tegak seperti kantilever, takik dekat jepitan, umumnya pada suhu ruang, dipakai di Inggris/Eropa. Temperatur transisi adalah suhu ketika jenis patahan berubah dari ulet (suhu tinggi, energi serap besar, permukaan berserat) menjadi getas (suhu rendah, energi kecil, permukaan granular mengilap). Penting untuk logam BCC (baja karbon) yang dipakai di suhu rendah, misalnya kapal, pipa, jembatan.</p></details>
<label class="done-chk"><input type="checkbox" data-k="su6"> Saya sudah berlatih 6 esai</label>
</section>

<section class="sec card" id="u-strategi" data-t="7. Strategi mengerjakan UTS">
<h2><span class="n">7</span>Strategi mengerjakan UTS</h2>
<div class="bars steps">
<div><b>1</b><span><b>Tulis rumus di pojok kertas</b> begitu ujian mulai (APF, a-R, Miller, σ, ε, BHN, VHN, HI).</span></div>
<div><b>2</b><span><b>Gambar dulu</b> untuk soal kristal dan Miller: kubus, sumbu a-b-c, titik potong.</span></div>
<div><b>3</b><span><b>Satuan!</b> nm ke cm (× 10⁻⁷), N/mm² = MPa, GPa = 1000 MPa, regangan % dibagi 100.</span></div>
<div><b>4</b><span><b>Sebut dua versi angka</b> bila slide berbeda dengan buku (eutektoid 0,83% / 723 °C vs 0,76% / 727 °C).</span></div>
<div><b>5</b><span><b>Esai: struktur → sifat.</b> Selalu kaitkan jawaban dengan ikatan atom, struktur kristal, atau dislokasi.</span></div>
</div>
<label class="done-chk"><input type="checkbox" data-k="su7"> Saya siap UTS</label>
</section>
`});
window.QZ = window.QZ || {};
window.QZ['uts-pg'] = [
{q: 'Lima pertimbangan pemilihan material menurut slide adalah…', o: ['Fungsi, sifat, proses, biaya, keberlanjutan', 'Warna, bentuk, berat, harga, merek', 'Kekuatan, kekerasan, warna, suhu, tekanan', 'Logam, keramik, polimer, komposit, busa'], a: 0, e: 'Slide 2 Pendahuluan.', t: 'Pendahuluan'},
{q: 'Contoh komposit dalam diagram world of materials adalah…', o: ['CFRP dan plywood', 'Alumina dan SiC', 'PE dan PP', 'Baja dan besi tuang'], a: 0, e: 'GFRP, CFRP, KFRP, plywood.', t: 'Pendahuluan'},
{q: 'Ikatan yang terjadi melalui transfer elektron dari Na ke Cl adalah…', o: ['Ionik', 'Kovalen', 'Logam', 'van der Waals'], a: 0, e: 'Na⁺ ↔ Cl⁻.', t: 'Pendahuluan'},
{q: 'Al (2-8-3) dalam padatan cenderung membentuk ikatan…', o: ['Metalik', 'Ionik', 'Kovalen', 'Hidrogen'], a: 0, e: 'Elektron valensinya relatif bebas.', t: 'Pendahuluan'},
{q: 'Pada kurva energi potensial antaratom, gaya tolak dominan ketika…', o: ['Atom sangat dekat', 'Atom sangat jauh', 'Atom di r₀', 'Energi nol'], a: 0, e: 'Terlalu dekat → awan elektron dan inti saling tolak.', t: 'Pendahuluan'},
{q: 'Zat padat dengan keteraturan atom jangka pendek disebut…', o: ['Amorf', 'Kristal', 'Polikristal', 'Kisi Bravais'], a: 0, e: 'Contoh kaca.', t: 'Kristal'},
{q: 'Unit sel memiliki berapa parameter?', o: ['6', '3', '7', '14'], a: 0, e: 'a, b, c, α, β, γ.', t: 'Kristal'},
{q: 'Sistem kristal dengan a ≠ b ≠ c dan α = β = γ = 90° adalah…', o: ['Ortorombik', 'Triklinik', 'Tetragonal', 'Monoklinik'], a: 0, e: 'Semua sudut 90° tetapi ketiga sumbu beda.', t: 'Kristal'},
{q: 'Jumlah kisi Bravais tiga dimensi adalah…', o: ['14', '7', '5', '32'], a: 0, e: '7 sistem kristal, 14 kisi.', t: 'Kristal'},
{q: 'Kisi 2D segi panjang berpusat memiliki berapa titik kisi pada sel konvensional?', o: ['2', '1', '4', '3'], a: 0, e: '4 × ¼ + 1 = 2.', t: 'Kristal'},
{q: 'Logam berikut yang berstruktur BCC pada suhu kamar adalah…', o: ['Fe (besi-α)', 'Cu', 'Al', 'Au'], a: 0, e: 'Cu, Al, Au adalah FCC.', t: 'Kristal'},
{q: 'Jarak tetangga terdekat pada FCC adalah…', o: ['√2 a/2', '√3 a/2', 'a', '2a'], a: 0, e: 'Atom bersinggungan di diagonal muka a√2 = 4R → jarak 2R = √2a/2.', t: 'Kristal'},
{q: 'Rasio c/a ideal struktur HCP adalah…', o: ['1,633', '1,414', '1,732', '1,000'], a: 0, e: 'Slide 33.', t: 'Kristal'},
{q: 'Titik potong 1, ∞, ∞ menghasilkan indeks…', o: ['(100)', '(010)', '(001)', '(111)'], a: 0, e: 'Dibalik 1, 0, 0.', t: 'Kristal'},
{q: 'Titik potong 2, 2, 1 menghasilkan indeks…', o: ['(112)', '(221)', '(211)', '(122)'], a: 0, e: 'Dibalik ½, ½, 1 → × 2 → 1, 1, 2.', t: 'Kristal'},
{q: 'Titik kritis air kira-kira pada…', o: ['374 °C dan 218 atm', '0,01 °C dan 0,006 atm', '100 °C dan 1 atm', '0 °C dan 1 atm'], a: 0, e: '647 K; 22,064 MPa.', t: 'Fasa'},
{q: 'Garis batas kelarutan dalam keadaan padat pada diagram biner disebut…', o: ['Solvus', 'Liquidus', 'Solidus', 'Eutektik'], a: 0, e: 'Contoh di diagram Cu-Ag.', t: 'Fasa'},
{q: 'Austenit memiliki struktur kristal…', o: ['FCC', 'BCC', 'HCP', 'Ortorombik'], a: 0, e: 'Austenit γ = FCC.', t: 'Fasa'},
{q: 'Reaksi eutektik pada diagram Fe-Fe₃C menghasilkan…', o: ['Ledeburit (austenit + sementit)', 'Perlit', 'Martensit', 'Ferit murni'], a: 0, e: 'Pada 4,3% C, 1130 °C (slide).', t: 'Fasa'},
{q: 'Baja dengan 1,2% C (angka slide) berstruktur…', o: ['Perlit + sementit', 'Ferit + perlit', '100% perlit', 'Ledeburit'], a: 0, e: '0,83 < 1,2 < 2 → hipereutektoid.', t: 'Fasa'},
{q: 'Cacat yang terdiri dari kekosongan dan ion pindah ke posisi interstisial disebut…', o: ['Frenkel', 'Schottky', 'Substitusi', 'Dislokasi'], a: 0, e: 'Frenkel = "ferpindah".', t: 'Cacat'},
{q: 'Vektor Burgers sejajar garis dislokasi terjadi pada…', o: ['Dislokasi ulir', 'Dislokasi tepi', 'Batas butir', 'Kekosongan'], a: 0, e: 'USe: ulir sejajar.', t: 'Cacat'},
{q: 'Batas butir menyebabkan bahan…', o: ['Lebih kuat karena gerak dislokasi terhambat', 'Lebih lunak', 'Lebih konduktif', 'Tidak berubah'], a: 0, e: 'Slide 10.', t: 'Cacat'},
{q: 'Sudut kontak 30° menandakan permukaan…', o: ['Hidrofilik', 'Hidrofobik', 'Superhidrofobik', 'Superhidrofilik'], a: 0, e: '5°–90°.', t: 'Cacat'},
{q: 'Besaran yang ditunjukkan kemiringan daerah elastis kurva σ-ε adalah…', o: ['Modulus Young', 'UTS', 'Keuletan', 'Kekerasan'], a: 0, e: 'E = σ/ε = tan α.', t: 'Mekanis'},
{q: 'Kemampuan menyerap energi tanpa terjadi kerusakan permanen disebut…', o: ['Modulus kelentingan (resilience)', 'Modulus ketangguhan', 'Keuletan', 'Kekerasan'], a: 0, e: 'Luas segitiga daerah elastis.', t: 'Mekanis'},
{q: 'Kurva tegangan-regangan sesungguhnya (true) terus naik setelah titik maksimum karena…', o: ['Memakai luas penampang aktual yang terus mengecil', 'Memakai luas awal', 'Bahan mengeras karena dingin', 'Beban terus bertambah'], a: 0, e: 'σ = P/A dengan A aktual.', t: 'Mekanis'},
{q: 'Uji kekerasan menggunakan bola baja diperkeras dan mengukur diameter jejak adalah…', o: ['Brinell', 'Vickers', 'Rockwell C', 'Scleroscope'], a: 0, e: 'Brinell (J.A. Brinell, 1900).', t: 'Mekanis'},
{q: 'Ukuran benda uji Charpy standar adalah…', o: ['10 × 10 × 55 mm', '10 × 10 × 75 mm', '164 × 13 × 4 mm', '12,6 × 1,2 cm'], a: 0, e: 'Izod 10 × 10 × 75 mm.', t: 'Mekanis'},
{q: 'Permukaan patahan impak yang datar dan mengilap terjadi karena mekanisme…', o: ['Pembelahan (cleavage) pada bahan rapuh', 'Pergeseran bidang pada bahan ulet', 'Necking', 'Pembentukan dimple'], a: 0, e: 'Granular/kristalin.', t: 'Mekanis'}
];
window.QZ['uts-bs'] = [
{q: 'Komposit ditempatkan di tengah diagram world of materials karena merupakan gabungan kelompok lain.', a: true, e: 'Benar.', t: 'Pendahuluan'},
{q: 'Ikatan van der Waals lebih kuat daripada ikatan kovalen.', a: false, e: 'Salah. Van der Waals paling lemah.', t: 'Pendahuluan'},
{q: 'Sel primitif selalu memuat tepat satu titik kisi.', a: true, e: 'Benar, itu definisinya.', t: 'Kristal'},
{q: 'Volume sel konvensional BCC adalah a³/2.', a: false, e: 'Salah. a³/2 adalah volume sel PRIMITIF BCC. Sel konvensional tetap a³.', t: 'Kristal', d: 'Slide 30 menulis "volume sel = a³/2" tanpa menyebut primitif.'},
{q: 'Bilangan koordinasi FCC sama dengan HCP, yaitu 12.', a: true, e: 'Benar. APF keduanya juga 0,74.', t: 'Kristal'},
{q: 'Indeks Miller negatif ditulis dengan garis di atas angkanya.', a: true, e: 'Benar, contoh (1̄00).', t: 'Kristal'},
{q: 'Diagram Fe-Fe₃C berlaku untuk pendinginan cepat seperti quenching.', a: false, e: 'Salah. Ini diagram kesetimbangan untuk pendinginan/pemanasan lambat.', t: 'Fasa'},
{q: 'Sementit memiliki kadar karbon 6,67%.', a: true, e: 'Benar.', t: 'Fasa'},
{q: 'Dislokasi tepi memiliki vektor Burgers sejajar garis dislokasi.', a: false, e: 'Salah. Tepi = tegak lurus; ulir = sejajar.', t: 'Cacat'},
{q: 'Pendinginan lambat menghasilkan butir kecil.', a: false, e: 'Salah. Pendinginan lambat → butir besar.', t: 'Cacat'},
{q: 'Pada bahan getas, kekuatan putus sama dengan kekuatan tarik maksimum.', a: true, e: 'Benar, bahan getas tidak mengalami necking.', t: 'Mekanis'},
{q: 'Pada uji impak, semakin tinggi h′ berarti bahan semakin tangguh.', a: false, e: 'Salah. h′ tinggi = sedikit energi diserap = kurang tangguh.', t: 'Mekanis'}
];
