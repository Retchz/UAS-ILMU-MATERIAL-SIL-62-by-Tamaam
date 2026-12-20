(window.PAGES = window.PAGES || []).push({id: 'kristal', g: 'UTS', label: 'Struktur Kristal', color: '#0d8bd9', title: 'UTS · Kuliah W1-2: Struktur Kristal', html: String.raw`
<div class="ph" style="background:linear-gradient(135deg,#0d8bd9,#6a4cff)">
<svg class="dots" viewBox="0 0 100 100"><g fill="none" stroke="#fff" stroke-width="4"><path d="M20 35h45v45H20z"/><path d="M35 20h45v45H35z"/><path d="M20 35l15-15M65 35l15-15M65 80l15-15M20 80l15-15"/></g></svg>
<h1>UTS · Kuliah W1-2 · Struktur kristal</h1>
<p>Atom di dalam logam dan keramik tidak berantakan. Mereka berbaris rapi seperti kotak telur atau jeruk yang disusun di pasar. Bab ini mengajari cara "membaca" barisan itu: kisi, sel satuan, SC/BCC/FCC/HCP, sampai indeks Miller.</p>
<div class="chips"><span class="chip">Sesi UTS</span><span class="chip">Kuliah · 40 slide</span><span class="chip">2 kalkulator</span><span class="chip">Generator soal Miller & kisi</span><span class="chip">16 soal kuis</span></div>
</div>

<section class="sec card" id="k-kristal" data-t="1. Kristal vs amorf">
<h2><span class="n">1</span>Kristal vs amorf</h2>
<div class="baby">Bayangkan dua kelas TK. Kelas pertama anak-anaknya duduk rapi berbaris, setiap baris sama persis, sampai ke belakang. Itu <b>kristal</b>. Kelas kedua anak-anaknya duduk asal, cuma rapi kalau dilihat 2-3 anak di sebelahnya. Itu <b>amorf</b> (contohnya kaca).</div>
<ul>
<li><b>Kristal pasti zat padat</b>, tetapi zat padat <b>belum tentu</b> kristal.</li>
<li>Zat padat disebut kristal bila atomnya tertata <b>teratur dan periodik</b> (berulang) dalam 3 dimensi, berlanjut sampai ratusan molekul.</li>
<li><b>Amorf</b>: keteraturannya pendek saja.</li>
</ul>
<figure><svg viewBox="0 0 520 170" role="img" aria-label="Susunan atom kristal yang teratur dan amorf yang acak">

<text x="120" y="160" text-anchor="middle" class="svgt" font-size="14" font-weight="800">Kristal (teratur, berulang)</text>
<text x="390" y="160" text-anchor="middle" class="svgt" font-size="14" font-weight="800">Amorf (acak)</text>
<g fill="#0d8bd9">
<circle cx="40" cy="25" r="11"/><circle cx="80" cy="25" r="11"/><circle cx="120" cy="25" r="11"/><circle cx="160" cy="25" r="11"/><circle cx="200" cy="25" r="11"/>
<circle cx="40" cy="65" r="11"/><circle cx="80" cy="65" r="11"/><circle cx="120" cy="65" r="11"/><circle cx="160" cy="65" r="11"/><circle cx="200" cy="65" r="11"/>
<circle cx="40" cy="105" r="11"/><circle cx="80" cy="105" r="11"/><circle cx="120" cy="105" r="11"/><circle cx="160" cy="105" r="11"/><circle cx="200" cy="105" r="11"/></g>
<g fill="#e0287a">
<circle cx="300" cy="30" r="11"/><circle cx="335" cy="48" r="11"/><circle cx="372" cy="22" r="11"/><circle cx="410" cy="50" r="11"/><circle cx="455" cy="30" r="11"/><circle cx="480" cy="72" r="11"/>
<circle cx="310" cy="80" r="11"/><circle cx="352" cy="92" r="11"/><circle cx="392" cy="85" r="11"/><circle cx="436" cy="98" r="11"/><circle cx="298" cy="120" r="11"/><circle cx="340" cy="130" r="11"/><circle cx="420" cy="132" r="11"/><circle cx="465" cy="118" r="11"/></g>
</svg><figcaption>Contoh kristal di slide: CsCl dan NaCl (garam dapur).</figcaption></figure>
<label class="done-chk"><input type="checkbox" data-k="kr1"> Saya bisa membedakan kristal dan amorf</label>
</section>

<section class="sec card" id="k-kisi" data-t="2. Kisi + basis = struktur kristal">
<h2><span class="n">2</span>Kisi + basis = struktur kristal</h2>
<div class="baby"><b>Kisi</b> itu seperti titik-titik di kertas berpola (kertas titik). <b>Basis</b> itu stiker yang kamu tempel di setiap titik. Tempel stiker yang sama di semua titik, jadilah gambar utuh = <b>struktur kristal</b>.</div>
<div class="tip"><b>Kisi (latis) + Basis = Struktur kristal</b></div>
<div class="tw"><table class="stack"><thead><tr><th>Istilah</th><th>Arti</th></tr></thead><tbody>
<tr><td><b>Kisi (lattice)</b></td><td>Sekumpulan titik yang tersusun periodik dalam ruang. Sifat geometrinya sama dengan kristalnya.</td></tr>
<tr><td><b>Kisi Bravais</b></td><td>Kisi yang <b>semua titiknya ekuivalen</b> (lingkungannya identik), jadi ditempati atom sejenis.</td></tr>
<tr><td><b>Basis</b></td><td>Atom atau sekumpulan atom yang menempati setiap titik kisi.</td></tr>
<tr><td><b>Unit sel (sel satuan)</b></td><td>Bagian terkecil kisi. Diulang-ulang tanpa celah, jadilah seluruh kisi. Dideskripsikan oleh 3 vektor a, b, c.</td></tr>
</tbody></table></div>
<p><b>Jumlah atom dalam satu basis (slide 4):</b> H₂O → 3 atom; H₂SO₄ → 7 atom; kristal monoatomik → 1 atom.</p>
<h3>Enam parameter unit sel (slide 9)</h3>
<figure><svg viewBox="0 0 520 220" role="img" aria-label="Sel satuan dengan rusuk a b c dan sudut alfa beta gamma">
<g fill="none" stroke-width="3"><path d="M120 170L300 170L360 120L180 120Z" stroke="#9e9e9e"/><path d="M120 170V60M300 170V60M360 120V10M180 120V10" stroke="#9e9e9e"/><path d="M120 60L300 60L360 10L180 10Z" stroke="#9e9e9e"/>
<path d="M120 170L300 170" stroke="#e0287a" stroke-width="5"/><path d="M120 170L180 120" stroke="#0aa38a" stroke-width="5"/><path d="M120 170V60" stroke="#2b59ff" stroke-width="5"/></g>
<text x="205" y="194" fill="#e0287a" font-size="16" font-weight="800">a</text><text x="135" y="140" fill="#0aa38a" font-size="16" font-weight="800">b</text><text x="98" y="118" fill="#2b59ff" font-size="16" font-weight="800">c</text>
<text x="390" y="60" class="svgt" font-size="14" font-weight="800">α = sudut b dan c</text><text x="390" y="88" class="svgt" font-size="14" font-weight="800">β = sudut c dan a</text><text x="390" y="116" class="svgt" font-size="14" font-weight="800">γ = sudut a dan b</text>
</svg><figcaption>3 panjang (a, b, c) + 3 sudut (α, β, γ) = 6 variabel.</figcaption></figure>
<div class="mem"><b>Sudut "lawan" rusuk:</b> α tidak menyentuh a (ia di antara b dan c), β tidak menyentuh b, γ tidak menyentuh c. Seperti anak yang duduk di antara dua temannya, bukan di sebelah namanya sendiri.</div>
<label class="done-chk"><input type="checkbox" data-k="kr2"> Saya paham kisi, basis, unit sel</label>
</section>

<section class="sec card" id="k-vektor" data-t="3. Vektor translasi & sel primitif">
<h2><span class="n">3</span>Vektor translasi & sel primitif</h2>
<div class="baby">Vektor translasi itu "petunjuk jalan" dari satu titik kisi ke titik lain: "jalan 3 langkah ke kiri, 2 langkah ke atas". Kalau petunjuknya berakhir tepat di titik kisi, itu vektor translasi. Kalau berakhir di tempat kosong, bukan.</div>
<div class="tip">2D: <b>T = n₁a₁ + n₂a₂</b> · 3D: <b>T = n₁a₁ + n₂a₂ + n₃a₃</b> (n bilangan bulat).<br>Posisi atom dalam basis: <b>r = x a₁ + y a₂ + z a₃</b>, dengan 0 ≤ x, y, z ≤ 1.<br>Volume sel primitif: <b>V = |a₁ · (a₂ × a₃)|</b></div>
<div class="ex">Contoh slide: T = −3a₁ + 2a₂ artinya mundur 3 langkah di arah a₁ lalu maju 2 langkah di arah a₂ (n₁ = −3, n₂ = 2).</div>
<h3>Sel primitif</h3>
<ul><li>Luas/volumenya <b>terkecil</b>.</li><li>Hanya berisi <b>1 titik kisi</b>.</li><li>Lawan dari sel konvensional (yang bisa berisi lebih dari 1 titik).</li><li>Bentuknya paralelepipedum yang dibentuk a₁, a₂, a₃. Pasangan a₁, a₂ boleh berbeda-beda, asal isinya tetap 1 titik.</li></ul>
<h3>Cara Wigner-Seitz</h3>
<div class="bars steps"><div><b>1</b><span>Hubungkan satu titik kisi dengan semua tetangganya.</span></div><div><b>2</b><span>Di tengah setiap garis penghubung, gambar garis (2D) atau bidang (3D) yang tegak lurus.</span></div><div><b>3</b><span>Daerah terkecil yang terkurung = <b>sel Wigner-Seitz</b>. Pada kisi heksagonal 2D bentuknya segi enam.</span></div></div>
<h3>Lima tipe kisi dua dimensi</h3>
<p>Miring (oblique), bujur sangkar (square), heksagonal, segi panjang (rectangular), segi panjang berpusat (centered rectangular).</p>
<div class="tw"><table class="stack"><thead><tr><th>Kisi</th><th>Syarat</th><th>Titik di sel konvensional</th><th>Titik di sel primitif</th></tr></thead><tbody>
<tr><td>Bujur sangkar</td><td>|a₁| = |a₂|, φ = 90°</td><td>4 × ¼ = 1</td><td>1</td></tr>
<tr><td>Segi panjang berpusat</td><td>|a₁| ≠ |a₂|, φ = 90°</td><td>4 × ¼ + 1 = 2</td><td>1</td></tr>
<tr><td>Heksagonal</td><td>|a₁| = |a₂|, φ = 120°</td><td>4 × ¼ + 1 = 2</td><td>1</td></tr>
</tbody></table></div>
<label class="done-chk"><input type="checkbox" data-k="kr3"> Saya paham vektor translasi & sel primitif</label>
</section>

<section class="sec card" id="k-bravais" data-t="4. 7 sistem kristal & 14 kisi Bravais">
<h2><span class="n">4</span>7 sistem kristal & 14 kisi Bravais</h2>
<div class="baby">Kotak sel satuan cuma bisa punya <b>7 bentuk dasar</b> (seperti 7 bentuk kardus). Kalau titik tambahannya ditaruh di tengah badan, di tengah muka, atau di alas, total jadi <b>14 variasi</b>. Itulah 14 kisi Bravais.</div>
<div class="tw"><table class="stack"><thead><tr><th>Sistem</th><th>Jumlah kisi</th><th>Sumbu</th><th>Sudut</th></tr></thead><tbody>
<tr><td>Triklinik</td><td>1</td><td>a ≠ b ≠ c</td><td>α ≠ β ≠ γ</td></tr>
<tr><td>Monoklinik</td><td>2</td><td>a ≠ b ≠ c</td><td>α = γ = 90° ≠ β</td></tr>
<tr><td>Ortorombik</td><td>4</td><td>a ≠ b ≠ c</td><td>α = β = γ = 90°</td></tr>
<tr><td>Tetragonal</td><td>2</td><td>a = b ≠ c</td><td>α = β = γ = 90°</td></tr>
<tr><td>Kubik</td><td>3</td><td>a = b = c</td><td>α = β = γ = 90°</td></tr>
<tr><td>Trigonal (rombohedral)</td><td>1</td><td>a = b = c</td><td>α = β = γ &lt; 120°, ≠ 90°</td></tr>
<tr><td>Heksagonal</td><td>1</td><td>a = b ≠ c</td><td>α = β = 90°, γ = 120°</td></tr>
<tr><td><b>Jumlah</b></td><td><b>14</b></td><td></td><td></td></tr>
</tbody></table></div>
<p><b>Tipe pemusatan:</b> P = primitif · I = pusat badan · F = pusat muka · C = pusat alas/sisi.</p>
<div class="tw"><table><thead><tr><th>Sistem</th><th>P</th><th>I</th><th>F</th><th>C</th></tr></thead><tbody>
<tr><td>Kubik</td><td>✓</td><td>✓</td><td>✓</td><td></td></tr><tr><td>Heksagonal</td><td>✓</td><td></td><td></td><td></td></tr><tr><td>Tetragonal</td><td>✓</td><td>✓</td><td></td><td></td></tr><tr><td>Rombohedral</td><td>✓</td><td></td><td></td><td></td></tr><tr><td>Ortorombik</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>Monoklinik</td><td>✓</td><td></td><td></td><td>✓</td></tr><tr><td>Triklinik</td><td>✓</td><td></td><td></td><td></td></tr>
</tbody></table></div>
<div class="mem"><b>Jumlah kisi per sistem = "1-2-4-2-3-1-1"</b> (triklinik, monoklinik, ortorombik, tetragonal, kubik, trigonal, heksagonal). Kalimat bantu: <i>"Tiga Monyet Ompong Tidur Kenyang Tanpa Hambatan"</i>. Ortorombik paling "rakus": punya semua tipe P, I, F, C = 4.</div>
<label class="done-chk"><input type="checkbox" data-k="kr4"> Saya hafal 7 sistem & 14 kisi</label>
</section>

<section class="sec card" id="k-kubik" data-t="5. SC, BCC, FCC & HCP">
<h2><span class="n">5</span>Tiga kisi kubik: SC, BCC, FCC (plus HCP)</h2>
<div class="baby">Ambil kardus kubus. <b>SC</b>: taruh bola di 8 pojoknya saja. <b>BCC</b>: 8 pojok + 1 bola di tengah kardus. <b>FCC</b>: 8 pojok + 1 bola di tengah setiap dinding (6 dinding). Bola di pojok itu "dipakai bareng" 8 kardus tetangga, jadi cuma 1/8 yang milik kardus kita. Bola di dinding dipakai bareng 2 kardus, jadi 1/2.</div>
<figure><svg viewBox="0 0 540 200" role="img" aria-label="Sel satuan SC, BCC dan FCC">
<g fill="none" stroke="#9e9e9e" stroke-width="2">
<path d="M30 160h100v-100h-100zM60 130h100v-100h-100zM30 160l30-30M130 160l30-30M130 60l30-30M30 60l30-30"/>
<path d="M210 160h100v-100h-100zM240 130h100v-100h-100zM210 160l30-30M310 160l30-30M310 60l30-30M210 60l30-30"/>
<path d="M390 160h100v-100h-100zM420 130h100v-100h-100zM390 160l30-30M490 160l30-30M490 60l30-30M390 60l30-30"/></g>
<g fill="#0d8bd9"><circle cx="30" cy="160" r="9"/><circle cx="130" cy="160" r="9"/><circle cx="30" cy="60" r="9"/><circle cx="130" cy="60" r="9"/><circle cx="60" cy="130" r="9"/><circle cx="160" cy="130" r="9"/><circle cx="60" cy="30" r="9"/><circle cx="160" cy="30" r="9"/>
<circle cx="210" cy="160" r="9"/><circle cx="310" cy="160" r="9"/><circle cx="210" cy="60" r="9"/><circle cx="310" cy="60" r="9"/><circle cx="240" cy="130" r="9"/><circle cx="340" cy="130" r="9"/><circle cx="240" cy="30" r="9"/><circle cx="340" cy="30" r="9"/>
<circle cx="390" cy="160" r="9"/><circle cx="490" cy="160" r="9"/><circle cx="390" cy="60" r="9"/><circle cx="490" cy="60" r="9"/><circle cx="420" cy="130" r="9"/><circle cx="520" cy="130" r="9"/><circle cx="420" cy="30" r="9"/><circle cx="520" cy="30" r="9"/></g>
<circle cx="275" cy="95" r="12" fill="#e0287a"/>
<g fill="#f06a12"><circle cx="455" cy="95" r="10"/><circle cx="440" cy="110" r="10"/><circle cx="470" cy="80" r="10"/><circle cx="405" cy="95" r="10"/><circle cx="505" cy="95" r="10"/><circle cx="455" cy="145" r="10"/></g>
<g font-size="15" font-weight="800" text-anchor="middle" class="svgt"><text x="95" y="192">SC · 1 atom</text><text x="275" y="192">BCC · 2 atom</text><text x="455" y="192">FCC · 4 atom</text></g>
</svg><figcaption>Biru = atom pojok (1/8). Pink = atom pusat badan (1 penuh). Oranye = atom pusat muka (1/2).</figcaption></figure>
<div class="tip">Hitung titik kisi per sel: <b>N = Nᵢ + N_f/2 + Nₑ/8</b> (Nᵢ = di dalam, N_f = di muka, Nₑ = di sudut)</div>
<div class="tw"><table class="stack"><thead><tr><th></th><th>SC</th><th>BCC</th><th>FCC</th><th>HCP</th></tr></thead><tbody>
<tr><td>Atom per sel</td><td>8 × ⅛ = <b>1</b></td><td>8 × ⅛ + 1 = <b>2</b></td><td>8 × ⅛ + 6 × ½ = <b>4</b></td><td>12 × ⅙ + 2 × ½ + 3 = <b>6</b></td></tr>
<tr><td>Bilangan koordinasi (tetangga terdekat)</td><td>6</td><td>8</td><td>12</td><td>12</td></tr>
<tr><td>Atom bersinggungan di…</td><td>rusuk</td><td>diagonal ruang</td><td>diagonal muka</td><td>dalam lapisan</td></tr>
<tr><td>Hubungan a dan R</td><td>a = 2R</td><td>a = 4R/√3</td><td>a = 2√2 R</td><td>c/a ideal = 1,633</td></tr>
<tr><td>Jarak tetangga terdekat</td><td>a</td><td>√3 a/2</td><td>√2 a/2</td><td>a</td></tr>
<tr><td>Faktor tumpukan (APF)</td><td>0,52 (52,36%)</td><td>0,68 (68,01%)</td><td>0,74</td><td>0,74</td></tr>
<tr><td>Sudut antarsumbu primitif</td><td>90°</td><td>109°28′ (≈109,47°)</td><td>60°</td><td></td></tr>
<tr><td>Contoh</td><td>Po; tipe CsCl (CsCl, CuZn, CsBr, LiAg)</td><td>Na, Li, K, Rb, Cs, Cr, Fe-α, Nb</td><td>Cu, Ag, Au, Al, Pb, Ni (Fe hanya di suhu tinggi)</td><td>Mg, Zn, Ti</td></tr>
</tbody></table></div>
<div class="ex"><b>Membuktikan APF BCC (slide 27-28).</b> Diagonal muka f = a√2. Diagonal ruang b² = f² + a² = 3a² → b = a√3. Atom bersinggungan di diagonal ruang: b = 4R → <b>a = 4R/√3</b>.<br>APF = 2 × (4/3)πR³ ÷ a³ = 2 × (4/3)πR³ ÷ (4R/√3)³ = <b>π√3/8 = 0,6801</b>.<br><br><b>SC:</b> a = 2R → APF = (4/3)πR³ ÷ 8R³ = <b>π/6 = 0,5236</b>.<br><b>FCC:</b> a√2 = 4R → APF = 4 × (4/3)πR³ ÷ (2√2R)³ = <b>π/(3√2) = 0,7405</b>.</div>
<div class="mem"><b>"1-2-4, 6-8-12, 52-68-74"</b>. SC-BCC-FCC: atomnya 1-2-4, tetangganya 6-8-12, tumpukannya 52-68-74 persen. Makin banyak atom, makin padat.</div>
<div class="flag"><b>Catatan slide vs buku:</b> (1) Slide menulis volume sel BCC = a³/2 dan FCC = a³/4: itu volume sel <b>primitif</b>; volume sel konvensional tetap a³. (2) Slide menulis sudut BCC 109,28°: maksudnya 109°28′. (3) Contoh FCC "Fe, Nb" di slide: Fe hanya FCC di suhu tinggi (austenit), Nb sebenarnya BCC. (4) Contoh SC "CsCl, CuZn" sebenarnya tipe CsCl (SC dengan basis 2 atom). Unsur SC murni: polonium.</div>
<div data-calc="kisi"></div>
<div data-gen="kisi,apf"></div>
<label class="done-chk"><input type="checkbox" data-k="kr5"> Saya bisa menghitung atom per sel dan APF</label>
</section>

<section class="sec card" id="k-miller" data-t="6. Indeks Miller">
<h2><span class="n">6</span>Indeks Miller: "alamat" sebuah bidang</h2>
<div class="baby">Indeks Miller itu cara memberi nama sebuah irisan (bidang) di dalam kristal, ditulis tiga angka dalam kurung: <b>(h k l)</b>. Resepnya cuma 3 langkah: <b>cari titik potong → dibalik → bulatkan</b>.</div>
<div class="bars steps">
<div><b>1</b><span><b>Titik potong</b> bidang dengan sumbu a, b, c. Contoh slide: ¼, ⅔, ½.</span></div>
<div><b>2</b><span><b>Dibalik</b> (resiprok): 4, 3/2, 2. Kalau bidangnya <b>sejajar</b> sumbu, titik potongnya ∞ dan kebalikannya <b>0</b>.</span></div>
<div><b>3</b><span><b>Kalikan</b> penyebut bersama supaya jadi bilangan bulat terkecil: × 2 → 8, 3, 4. Jadi <b>(834)</b>.</span></div>
</div>
<div class="tip">Aturan: tulis dalam kurung ( ) tanpa koma · sejajar sumbu → 0 · memotong arah negatif → angka diberi garis di atas, misalnya (<span class="ov">1</span>00).</div>
<div class="tw"><table class="stack"><thead><tr><th>No.</th><th>Titik potong</th><th>Resiprok</th><th>Indeks Miller</th></tr></thead><tbody>
<tr><td>1</td><td>½, 1, ½</td><td>2, 1, 2</td><td>(212)</td></tr>
<tr><td>2</td><td>∞, 1, ∞ (sejajar x dan z)</td><td>0, 1, 0</td><td>(010)</td></tr>
<tr><td>3</td><td>1, 1, ∞ (sejajar z)</td><td>1, 1, 0</td><td>(110)</td></tr>
</tbody></table></div>
<h3>Tugas 1 (slide 40): gambar bidang (001), (111), (002), (110), (210)</h3>
<p>Trik menggambar: <b>balik dulu</b> indeksnya untuk mendapat titik potong. Indeks 0 berarti sejajar sumbu itu.</p>
<figure><svg viewBox="0 0 560 175" role="img" aria-label="Lima bidang Miller dalam kubus">
<defs><g id="cb"><path d="M0 110h80v-80h-80zM26 86h80v-80h-80zM0 110l26-24M80 110l26-24M80 30l26-24M0 30l26-24" fill="none" stroke="#9e9e9e" stroke-width="1.5"/></g></defs>
<g transform="translate(5 20)"><use href="#cb"/><path d="M0 30h80l26-24h-80z" fill="#0d8bd980" stroke="#0d8bd9" stroke-width="2"/><text x="50" y="140" text-anchor="middle" class="svgt" font-size="14" font-weight="800">(001)</text><text x="50" y="156" text-anchor="middle" class="svgm" font-size="11">∞, ∞, 1 → atap</text></g>
<g transform="translate(118 20)"><use href="#cb"/><path d="M80 110L26 86L0 30z" fill="#e0287a80" stroke="#e0287a" stroke-width="2"/><text x="50" y="140" text-anchor="middle" class="svgt" font-size="14" font-weight="800">(111)</text><text x="50" y="156" text-anchor="middle" class="svgm" font-size="11">1, 1, 1 → segitiga</text></g>
<g transform="translate(231 20)"><use href="#cb"/><path d="M0 70h80l26-24h-80z" fill="#f06a1280" stroke="#f06a12" stroke-width="2"/><text x="50" y="140" text-anchor="middle" class="svgt" font-size="14" font-weight="800">(002)</text><text x="50" y="156" text-anchor="middle" class="svgm" font-size="11">∞, ∞, ½ → tengah</text></g>
<g transform="translate(344 20)"><use href="#cb"/><path d="M80 110L26 86V6L80 30z" fill="#0aa38a80" stroke="#0aa38a" stroke-width="2"/><text x="50" y="140" text-anchor="middle" class="svgt" font-size="14" font-weight="800">(110)</text><text x="50" y="156" text-anchor="middle" class="svgm" font-size="11">1, 1, ∞ → diagonal</text></g>
<g transform="translate(457 20)"><use href="#cb"/><path d="M40 110L26 86V6L40 30z" fill="#7b3fe480" stroke="#7b3fe4" stroke-width="2"/><text x="50" y="140" text-anchor="middle" class="svgt" font-size="14" font-weight="800">(210)</text><text x="50" y="156" text-anchor="middle" class="svgm" font-size="11">½, 1, ∞</text></g>
</svg><figcaption>Sumbu a ke kanan, b ke belakang, c ke atas, titik asal di pojok kiri-bawah-depan. (002) sejajar (001) tapi memotong c di ½.</figcaption></figure>
<div data-calc="miller"></div>
<div data-gen="miller"></div>
<label class="done-chk"><input type="checkbox" data-k="kr6"> Saya bisa menentukan indeks Miller</label>
</section>

<section class="sec card" id="k-latih" data-t="7. Kartu hafalan & kuis">
<h2><span class="n">7</span>Kartu hafalan & kuis</h2>
<div data-fc="kristal"></div>
<div data-quiz="kristal"></div>
<label class="done-chk"><input type="checkbox" data-k="kr7"> Saya sudah mengerjakan kuis Struktur Kristal</label>
</section>
`});
window.FC = window.FC || {};
window.FC.kristal = [
['Kisi + basis =', 'Struktur kristal'],
['Kisi Bravais', 'Semua titik kisi ekuivalen'],
['6 parameter unit sel', 'a, b, c, α, β, γ'],
['α adalah sudut antara', 'b dan c'],
['Sel primitif', 'Volume terkecil, hanya 1 titik kisi'],
['Jumlah sistem kristal / kisi Bravais', '7 sistem, 14 kisi'],
['Kubik punya berapa kisi?', '3: P (SC), I (BCC), F (FCC)'],
['Atom per sel SC / BCC / FCC / HCP', '1 / 2 / 4 / 6'],
['Bilangan koordinasi SC / BCC / FCC', '6 / 8 / 12'],
['APF SC / BCC / FCC', '0,52 / 0,68 / 0,74'],
['BCC: a dan R', 'a = 4R/√3 (singgung di diagonal ruang)'],
['FCC: a dan R', 'a = 2√2 R (singgung di diagonal muka)'],
['c/a ideal HCP', '1,633'],
['Resep indeks Miller', 'Titik potong → dibalik → bulatkan'],
['Bidang sejajar sumbu', 'Indeksnya 0'],
['¼, ⅔, ½ →', '(834)']
];
window.QZ = window.QZ || {};
window.QZ.kristal = [
{q: 'Pernyataan yang BENAR…', o: ['Kristal pasti padat, tetapi padatan tidak selalu kristal', 'Semua zat padat berstruktur kristal', 'Kristal bisa berupa gas', 'Amorf punya keteraturan jangka panjang'], a: 0, e: 'Sesuai slide 2: kaca padat tetapi amorf.', t: 'Dasar'},
{q: 'Struktur kristal terbentuk dari…', o: ['Kisi + basis', 'Kisi + vektor', 'Basis + sudut', 'Unit sel + amorf'], a: 0, e: 'Kisi (titik-titik periodik) ditempati basis (atom/kelompok atom).', t: 'Dasar'},
{q: 'Satu basis H₂SO₄ berisi berapa atom?', o: ['7', '3', '4', '1'], a: 0, e: '2 H + 1 S + 4 O = 7 atom (slide 4).', t: 'Dasar'},
{q: 'Sudut β pada unit sel adalah sudut antara…', o: ['c dan a', 'a dan b', 'b dan c', 'a dan a'], a: 0, e: 'α = b-c, β = c-a, γ = a-b.', t: 'Dasar'},
{q: 'Ciri sel primitif adalah…', o: ['Volumenya terkecil dan hanya memuat 1 titik kisi', 'Selalu berbentuk kubus', 'Memuat 4 titik kisi', 'Sama dengan sel konvensional FCC'], a: 0, e: 'Sel primitif = sel terkecil dengan tepat 1 titik kisi.', t: 'Sel'},
{q: 'Sistem kristal dengan a = b ≠ c, α = β = 90°, γ = 120° adalah…', o: ['Heksagonal', 'Tetragonal', 'Trigonal', 'Ortorombik'], a: 0, e: 'Heksagonal: dua sumbu sama dan bersudut 120°.', t: 'Bravais'},
{q: 'Sistem kristal yang punya 4 kisi Bravais (P, I, F, C) adalah…', o: ['Ortorombik', 'Kubik', 'Tetragonal', 'Monoklinik'], a: 0, e: 'Ortorombik satu-satunya yang punya keempat tipe.', t: 'Bravais'},
{q: 'Jumlah titik kisi pada sel konvensional FCC adalah…', o: ['4', '2', '1', '6'], a: 0, e: '8 × ⅛ (sudut) + 6 × ½ (muka) = 1 + 3 = 4.', t: 'Kubik'},
{q: 'Bilangan koordinasi BCC adalah…', o: ['8', '6', '12', '4'], a: 0, e: 'Atom pusat menyentuh 8 atom sudut.', t: 'Kubik'},
{q: 'Pada BCC, hubungan rusuk a dengan jari-jari atom R adalah…', o: ['a = 4R/√3', 'a = 2R', 'a = 2√2 R', 'a = 4R'], a: 0, e: 'Atom bersinggungan di diagonal ruang: a√3 = 4R.', t: 'Kubik'},
{q: 'Faktor tumpukan atom FCC adalah…', o: ['0,74', '0,68', '0,52', '0,34'], a: 0, e: 'FCC dan HCP adalah susunan paling rapat: 74%.', t: 'Kubik'},
{q: 'Sel satuan HCP berisi berapa atom?', o: ['6', '4', '2', '12'], a: 0, e: '12 × ⅙ + 2 × ½ + 3 = 2 + 1 + 3 = 6.', t: 'Kubik'},
{q: 'Bidang memotong sumbu di ½, 1, ½. Indeks Millernya…', o: ['(212)', '(121)', '(111)', '(202)'], a: 0, e: 'Dibalik: 2, 1, 2 → sudah bulat → (212).', t: 'Miller'},
{q: 'Bidang yang memotong sumbu y di 1 dan sejajar sumbu x dan z adalah…', o: ['(010)', '(100)', '(001)', '(110)'], a: 0, e: '∞, 1, ∞ → dibalik 0, 1, 0.', t: 'Miller'},
{q: 'Titik potong 1/3, 1/2, 1 menghasilkan indeks…', o: ['(321)', '(123)', '(632)', '(231)'], a: 0, e: 'Dibalik: 3, 2, 1. Sudah bulat.', t: 'Miller'},
{q: 'Menurut catatan slide, Nb (niobium) adalah contoh FCC.', a: false, e: 'Salah. Slide memang menulisnya di contoh FCC, tetapi Nb sebenarnya BCC. Fe juga hanya FCC pada suhu tinggi.', t: 'Kubik', d: 'Kalau dosen menanyakan "contoh FCC menurut slide", jawaban slide mencantumkan Nb. Ketahui keduanya.'}
];
