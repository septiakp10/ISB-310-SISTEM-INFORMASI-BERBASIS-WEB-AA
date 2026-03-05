// ── Populate tanggal 1-31 ──
(function populateTanggal() {
  var sel = document.getElementById('selTanggal');
  for (var i = 1; i <= 31; i++) {
    var opt = document.createElement('option');
    opt.value = i;
    opt.textContent = i;
    sel.appendChild(opt);
  }
})();

// ── Populate tahun 2000-2026 ──
(function populateTahun() {
  var sel = document.getElementById('selTahun');
  for (var y = 1950; y <= 2026; y++) {
    var opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    sel.appendChild(opt);
  }
})();

// ── Helper: sum all digits of a number ──
function sumDigits(n) {
  return String(n)
    .split('')
    .reduce(function(acc, d) { return acc + parseInt(d); }, 0);
}

// ── Helper: reduce to single digit 1-9 ──
function reduceToSingle(n) {
  while (n > 9) {
    n = sumDigits(n);
  }
  return n === 0 ? 9 : n;
}

// ── Garis Hidup descriptions ──
var garisHidup = {
  1: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 1",
    deskripsi: "<p>Garis hidup 1 melambangkan jiwa pemimpin yang kuat, mandiri, dan penuh ambisi. Anda adalah pribadi yang tidak takut berdiri sendiri dan memimpin jalan menuju tujuan besar. Kreativitas dan inovasi mengalir deras dalam diri Anda — setiap tantangan bukan penghalang, melainkan bahan bakar semangat. Anda memiliki tekad baja dan visi yang tajam sehingga orang-orang di sekitar Anda seringkali kagum dengan keberanian dan determinasi yang Anda tunjukkan dalam setiap situasi.</p><p>Anda lahir untuk menjadi yang pertama, yang terdepan, yang membuka jalan bagi orang lain. Kemandirian adalah mahkota Anda dan inovasi adalah senjata terkuat Anda. Namun Anda bisa menjadi terlalu dominan dan keras kepala. Belajarlah untuk mendengarkan orang lain dan menerima bahwa kolaborasi juga merupakan kekuatan besar. Kesuksesan sejati lahir bukan hanya dari kerja keras pribadi, tetapi juga dari kemampuan menggerakkan orang-orang di sekitar Anda menuju visi bersama.</p>"
  },
  2: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 2",
    deskripsi: "<p>Garis hidup 2 adalah jiwa diplomasi, keseimbangan, dan kepekaan yang luar biasa. Anda memiliki kemampuan alami untuk membaca suasana hati orang lain dan menjembatani perbedaan dengan elegan. Anda adalah perekat dalam setiap hubungan — sosial, profesional, maupun personal. Kerja sama tim adalah arena terbaik Anda karena Anda selalu mencari solusi yang adil dan harmonis untuk semua pihak.</p><p>Intuisi Anda sangat kuat sehingga Anda mampu merasakan apa yang orang lain butuhkan bahkan sebelum mereka mengatakannya. Kesabaran dan ketulusan hati adalah mahkota Anda. Namun Anda perlu belajar untuk lebih tegas dan percaya diri dalam mengambil keputusan. Terlalu mengedepankan perasaan orang lain bisa membuat Anda mengabaikan kebutuhan diri sendiri. Ingat, menjaga diri sendiri adalah fondasi agar Anda bisa terus memberi untuk orang lain.</p>"
  },
  3: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 3",
    deskripsi: "<p>Bagi mereka yang jumlah angka harinya adalah 3, ekspresi, sosialisasi, dan kreativitas sebagai pelajaran yang harus ditempuh dalam hidupnya. Entertainer kelas dunia, orang-orang yang berkilau dan optimistik termasuk di dalamnya. Orang-orang dengan garis hidup 3 yang telah mengasah bakatnya mempunyai bakat kreatif yang istimewa, biasanya dalam verbal, tulisan, akting, atau semacamnya. Misi yang harus dicapainya dalam hidup adalah kesuksesan dalam berekreasi. Sisi cerah bagi orang-orang ini berterima harmoni, keindahan dan kesenangan, serta membagi kemampuan kreatif Anda dengan dunia. Mengasah kemampuan Anda dalam ekspresi kreatif adalah misi tertinggi bagi angka garis hidup ini. Karakter mereka hangat dan bersahabat, pembicara yang baik, sosial dan terbuka.</p><p>Berbicara yang trampil dalam arti bukan hanya seseorang yang menyenangkan untuk didengar, tapi lebih penting lagi, seseorang yang mampu untuk mendengarkan. Mereka adalah individu-individu yang selalu diterima dengan baik dalam setiap situasi sosial, dan juga mengerti bagaimana membuat orang lain merasa diterima. Potensi imajinasi kreatif selalu ada, walaupun bisa berupa hal yang laten, karena mereka tidak selalu tergerak untuk mengembangkan potensi ini. Sikapnya melihat kehidupan hampir selalu positif, dan pembawaannya riang dan terbuka. Anda bisa menghadapi banyak halangan dalam hidup dengan efektif dan langsung kembali bersemangat. Anda mempunyai tata krama yang baik dan tampaknya cukup peka akan perasaan dan emosi orang lain. Hidup dijalani sepenuhnya, seringkali tanpa kekhawatiran akan hari esok.</p><p>Anda tidak terlalu pandai menangani perihal keuangan karena tidak menganggap penting hal itu. Uang akan dibelanjakan saat Anda punya, dan tidak dikeluarkan saat Anda tidak ada uang. Sisi negatifnya, sikap mereka dalam hidup bisa sangat ringan sampai membuatnya jadi tidak realistis. Kemampuan Anda seringkali tersebar dan jadi kehilangan fokus. Mereka dengan angka garis hidup 3 ini adalah teka-teki, dan Anda seringkali berganti mood dan cenderung menghindar. Sulit bagi Anda untuk menetap di satu tempat. Jaga agar tidak selalu mengkritik orang lain, ataupun terlalu optimistis. Garis hidup 3 ini memberikan kemampuan di atas rata-rata dalam seni. Baik melukis, disain interior, lansekap, menulis, musik, teater, ataupun mampu seluruhnya. Anda selalu gembira, penuh inspirasi, dan selalu mencari stimulasi dari orang-orang yang sealiran. Sifat Anda yang rami itu mendukung Anda untuk bisa melesat, apalagi jika Anda mampu memfokuskan energi dan talenta Anda pada minat yang tepat.</p>"
  },
  4: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 4",
    deskripsi: "<p>Garis hidup 4 adalah simbol kestabilan, ketekunan, dan fondasi yang kokoh. Anda adalah orang yang bisa diandalkan — ketika semua orang panik, Anda tetap tenang dan berpikir jernih. Kedisiplinan adalah nafas Anda, dan kerja keras adalah bahasa ibu Anda. Anda membangun segala sesuatu dengan teliti dan terencana.</p><p>Tidak ada yang terjadi secara kebetulan di tangan Anda — semuanya adalah hasil dari perencanaan yang matang dan eksekusi yang konsisten. Orang-orang mempercayai Anda karena Anda selalu menepati janji dan bertanggung jawab atas setiap keputusan. Kelemahan Anda adalah kecenderungan untuk terlalu kaku dan resisten terhadap perubahan. Fleksibilitas bukan kelemahan — itu adalah senjata tersembunyi yang akan membawa Anda ke puncak lebih cepat dari yang Anda bayangkan.</p>"
  },
  5: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 5",
    deskripsi: "<p>Garis hidup 5 adalah energi kebebasan, petualangan, dan perubahan yang tiada henti. Anda adalah jiwa yang haus akan pengalaman baru — tempat baru, orang baru, ide-ide segar yang terus mengalir. Kebosanan adalah musuh terbesar Anda, dan dinamisme adalah nafas kehidupan Anda. Anda sangat adaptif dan mampu berkembang di berbagai situasi sulit sekalipun.</p><p>Di mana orang lain melihat kekacauan, Anda melihat peluang. Kemampuan komunikasi Anda luar biasa — Anda bisa menyesuaikan diri dengan siapa saja dari berbagai latar belakang dan budaya. Namun impulsivitas bisa menjadi jebakan besar. Belajarlah untuk membedakan antara perubahan yang produktif dan pelarian dari tanggung jawab. Kebebasan sejati berarti memilih secara sadar apa yang layak diperjuangkan dan memberikan seluruh diri Anda untuk hal tersebut.</p>"
  },
  6: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 6",
    deskripsi: "<p>Garis hidup 6 adalah lambang cinta, pengabdian, dan tanggung jawab yang mendalam. Anda adalah pelindung alami — hati Anda selalu terbuka untuk mereka yang membutuhkan pertolongan. Keluarga, komunitas, dan orang-orang terdekat adalah prioritas utama dalam hidup Anda. Anda memiliki kemampuan luar biasa untuk menciptakan keharmonisan di manapun Anda berada.</p><p>Estetika dan keindahan berbicara kepada jiwa Anda — Anda punya selera yang halus dan kemampuan untuk menciptakan lingkungan yang nyaman dan indah bagi orang-orang di sekitar Anda. Empati Anda adalah kekuatan terbesar yang membuat orang merasa aman di dekat Anda. Sisi yang perlu diwaspadai adalah kecenderungan untuk terlalu berkorban hingga mengabaikan diri sendiri. Belajarlah menetapkan batasan yang sehat karena memberi bantuan yang tulus dimulai dari diri yang utuh dan bahagia.</p>"
  },
  7: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 7",
    deskripsi: "<p>Garis hidup 7 adalah jiwa pencari kebenaran, filosof, dan pemikir mendalam yang jarang ada tandingannya. Anda lahir dengan rasa ingin tahu intelektual yang luar biasa — pertanyaan-pertanyaan besar tentang kehidupan, alam semesta, dan eksistensi manusia selalu memenuhi pikiran Anda. Intuisi dan analitis berpadu sempurna dalam diri Anda sehingga Anda mampu melihat pola dan hubungan yang orang lain lewatkan.</p><p>Ketenangan dan introspeksi bukan kesendirian bagi Anda — itu adalah cara Anda mengisi ulang energi dan menemukan jawaban-jawaban terdalam. Kebijaksanaan Anda sering membuat orang datang mencari nasihat. Tantangan Anda adalah kecenderungan untuk menarik diri dan menjadi terlalu analitis hingga sulit mengambil keputusan. Ingatlah bahwa kebenaran sejati tidak selalu ditemukan dalam kesendirian — terkadang ia muncul dalam keberanian untuk membuka diri dan terhubung dengan orang lain.</p>"
  },
  8: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 8",
    deskripsi: "<p>Garis hidup 8 adalah simbol kekuasaan, kemakmuran, dan pencapaian material yang luar biasa. Anda lahir dengan naluri bisnis yang tajam dan kemampuan untuk melihat nilai di mana orang lain hanya melihat masalah. Ambisi besar dan kemampuan eksekusi yang kuat adalah kombinasi mematikan milik Anda. Anda memiliki aura otoritas alami — ketika Anda masuk ke sebuah ruangan, orang merasakannya.</p><p>Kemampuan Anda untuk mengorganisir sumber daya, baik manusia maupun material, adalah luar biasa. Ketangguhan mental Anda memungkinkan Anda untuk bangkit dari kegagalan lebih kuat dari sebelumnya. Kekuasaan dan uang bisa menjadi godaan terbesar Anda. Perlu diingat bahwa kemakmuran sejati mencakup keseimbangan antara dunia material dan spiritual. Gunakan pengaruh dan kekayaan Anda untuk memberi dampak positif yang lebih besar bagi masyarakat sekitar Anda.</p>"
  },
  9: {
    judul: "Tanggal Lahir Anda Berada Pada Garis Hidup 9",
    deskripsi: "<p>Garis hidup 9 adalah jiwa kemanusiaan, belas kasih universal, dan kebijaksanaan yang telah terasah melalui berbagai pengalaman hidup. Anda adalah jiwa lama — seseorang yang membawa pemahaman mendalam tentang siklus kehidupan dan memiliki kemampuan untuk melihat gambaran besar yang orang lain tidak mampu lihat. Hati Anda cukup besar untuk mencintai seluruh umat manusia.</p><p>Anda terinspirasi oleh cita-cita keadilan, keindahan, dan perdamaian dunia. Kreativitas Anda sering digunakan sebagai alat untuk menyentuh hati dan menginspirasi perubahan nyata. Orang-orang merasakan kedalaman dan ketulusan dari setiap kata yang Anda ucapkan. Perjalanan Anda tidak selalu mudah — Anda sering harus melepaskan sesuatu yang berharga untuk bisa melangkah maju. Belajarlah untuk merelakan dengan ikhlas dan tidak terjebak dalam kepahitan masa lalu agar cahaya Anda terus bersinar bagi orang lain.</p>"
  }
};

// ── Bulan names ──
var bulanNames = [
  '', 'Januari','Februari','Maret','April','Mei','Juni',
  'Juli','Agustus','September','Oktober','November','Desember'
];

// ── Main calculation ──
function hitungGarisHidup() {
  var tanggal = parseInt(document.getElementById('selTanggal').value);
  var bulan   = parseInt(document.getElementById('selBulan').value);
  var tahun   = parseInt(document.getElementById('selTahun').value);

  // Digit string: all digits of tanggal + bulan + tahun concatenated
  var digitStr = String(tanggal) + String(bulan) + String(tahun);

  // Hasil 1: sum all digits once
  var hasil1 = digitStr.split('').reduce(function(acc, d) {
    return acc + parseInt(d);
  }, 0);

  // Hasil 2: sum digits of hasil1 (one more step)
  var hasil2 = sumDigits(hasil1);

  // Hasil Akhir: keep reducing until single digit 1-9
  var hasilAkhir = reduceToSingle(hasil2);

  // Fill output fields
  document.getElementById('outTanggal').value   = tanggal;
  document.getElementById('outBulan').value     = bulan;
  document.getElementById('outTahun').value     = tahun;
  document.getElementById('outHasil1').value    = hasil1;
  document.getElementById('outHasil2').value    = hasil2 !== hasil1 ? hasil2 : '';
  document.getElementById('outHasilAkhir').value = hasilAkhir;

  // Show result description
  var info = garisHidup[hasilAkhir];
  document.getElementById('resultHeadline').textContent = info.judul;
  document.getElementById('resultBody').innerHTML = info.deskripsi;
  document.getElementById('resultSection').style.display = 'block';
}

// ── Reset ──
function resetForm() {
  document.getElementById('selTanggal').selectedIndex = 0;
  document.getElementById('selBulan').selectedIndex   = 0;
  document.getElementById('selTahun').selectedIndex   = 0;

  var fields = ['outTanggal','outBulan','outTahun','outHasil1','outHasil2','outHasilAkhir'];
  fields.forEach(function(id) {
    document.getElementById(id).value = '';
  });

  document.getElementById('resultSection').style.display = 'none';
}