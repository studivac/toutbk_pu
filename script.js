// ================= LOGIN =================
const nama = localStorage.getItem("namaPeserta");
if (!nama) {
  window.location.href = "index.html"; // pastikan login.html diganti index.html
}

document.getElementById("namaPeserta").innerText = "Peserta : " + nama;

// ================= SOAL =================
const questions = [
  {
    question: "Beasiswa Bakti akan diberikan kepada peserta  didik yang berasal dari keluarga kurang mampu  dan menduduki peringkat tiga besar di kelas atau  peserta didik yang menjabat sebagai ketua  organisasi sekolah dan menduduki peringkat  sepuluh besar satu angkatan. Andi berasal dari  keluarga tidak mampu, selalu mendapatkan nilai  terbaik satu angkatan, dan tidak mengikuti  organisasi apapun. Simpulan berdasarkan informasi tersebut adalah  Andi mendapatkan beasiswa Bakti. Manakah pernyataan berikut yang  menggambarkan kualitas tersebut?",
    options: ["A. Simpulan tersebut pasti benar.", "B. Simpulan tersebut mungkin benar.", "C. Simpulan tersebut pasti salah.", "D. Simpulan tidak relevan dengan informasi  yang diberikan.", "E. Simpulan tidak dapat dinilai karena  informasi tidak cukup."],
    answer: "A. Simpulan tersebut pasti benar.",
    explanation: "Andi memenuhi syarat dalam menerima beasiswa."
  },
  {
    question: "Mahasiswa mendapat predikat berprestasi  apabila pernah mendapatkan juara minimal  tingkat kota dan mempunyai IPK minimal 3,5.  Tini bukan mahasiswa berprestasi. Manakah simpulan yang BENAR?",
    options: ["A. Tini belum pernah mendapatkan juara  minimal tingkat kota karena ia mempunyai  IPK kurang dari 3,5.", "B. Tini belum pernah mendapatkan juara  minimal tingkat kota dan ia mempunyai IPK  kurang dari 3,5.", "C. Tini belum pernah mendapatkan juara  minimal tingkat kota atau ia mempunyai  IPK kurang dari 3,5.", "D. Tini pernah mendapatkan juara minimal  tingkat kota atau ia mempunyai IPK kurang  dari 3,5.", "E. Tini pernah mendapatkan juara minimal  tingkat kota dan ia mempunyai IPK lebih  dari 3,5"],
    answer: "C. Tini belum pernah mendapatkan juara  minimal tingkat kota atau ia mempunyai  IPK kurang dari 3,5.",
    explanation: "opsi C sesuai dengan pernyataan"
  },
  {
    question: "Stunting adalah kondisi gagal tumbuh pada anak  balita. Kekurangan gizi dalam jangka waktu  panjang meningkatkan risiko  terjadinya stunting pada anak. Orang tua yang  tidak menerapkan konsep gizi seimbang dan  tidak melakukan pemeriksaan rutin sejak masih  hamil meningkatkan risiko anak mengalami  kekurangan gizi. Berdasarkan informasi tersebut, manakah  pernyataan berikut yang PASTI BENAR?",
    options: ["A. Anak berisiko gagal tumbuh apabila orang tua tidak menerapkan konsep gizi seimbang  dan tidak melakukan pemeriksaan rutin  sejak hamil.", "B. Anak tidak berisiko gagal tumbuh apabila  orang tua melakukan pemeriksaan rutin  sejak hamil atau tidak menerapkan konsep  gizi seimbang", "C. Meskipun tidak melakukan pemeriksaan  secara rutin, stunting dapat dicegah apabila  orang tua menerapkan konsep gizi  seimbang", "D. Stunting tidak akan terjadi pada anak balita  apabila anak kekurangan gizi dalam jangka  waktu pendek", "E. Risiko anak mengalami kekurangan gizi  berkurang apabila orang tua tidak  menerapkan konsep gizi seimbang"],
    answer: "A. Anak berisiko gagal tumbuh apabila orang tua tidak menerapkan konsep gizi seimbang  dan tidak melakukan pemeriksaan rutin  sejak hamil.",
    explanation: "opsi A sesuai dengan pernyataan"
  },
  {
    question: "Penderita penyakit tidak menular seperti  obesitas, infeksi gigi dan gusi, infeksi kulit,  katarak, atau kerusakan ginjal perlu  mengonsumsi obat-obatan secara rutin. Penyakit  ini disebabkan oleh kadar gula darah yang  tinggi. Penelitian menunjukkan bahwa hal ini  disebabkan oleh tingginya konsumsi minuman  manis dalam waktu lama. Manakah simpulan yang PALING DIDUKUNG  oleh bacaan tersebut?",
    options: ["A.  Orang yang selalu mengonsumsi minuman  manis berlebih perlu mengonsumsi obat obatan secara rutin", "B. Orang yang mengalami infeksi disebabkan  oleh konsumsi minuman manis", "C. Minuman yang sehat adalah minuman yang  tidak manis", "D. Orang yang mengonsumsi obat-obatan  secara rutin menderita penyakit tidak  menular", "E. Anak-anak boleh mengonsumsi minuman  manis secara berlebih karena memiliki  sistem metabolisme yang cepat"],
    answer: "A.  Orang yang selalu mengonsumsi minuman  manis berlebih perlu mengonsumsi obat obatan secara rutin",
    explanation: "opsi A yang paling sesuai dengan pernyataan."
  },
  {
    question: "Hana adalah penjual bunga dengan jenis yang  dibutuhkan dalam upacara adat di daerahnya.  Pada awal musim, jumlah penjualan bunganya  tidak banyak. Beberapa waktu kemudian,  tepatnya pada pertengahan musim, jumlah  penjualannya mengalami peningkatan. Manakah pernyataan berikut yang PALING  MUNGKIN menjelaskan perbedaan kedua  kondisi tersebut?",
    options: ["A.  Semua masyarakat di daerah Hana tinggal  rutin melaksanakan upacara adat", "B. Hanya sedikit dari masyarakat di daerah  Hana tinggal yang melakukan upacara adat", "C. Pada pertengahan musim, Hana hanya  berjualan pada setiap hari libur saja", "D. Pada awal musim, Hana berjualan di tempat  yang lebih strategis dibandingkan saat  pertengahan musim", "E. Pada pertengahan musim, ada lebih banyak  upacara adat yang diselenggarakan di daerah  Hana"],
    answer: "E. Pada pertengahan musim, ada lebih banyak  upacara adat yang diselenggarakan di daerah  Hana",
    explanation: "opsi E yang paling mungkin menjelaskan perbedaan."
  },
  {
    question: "Rata-rata dari 182, 191, 257, 235, 347, 510, 241,  605, 373, dan 487 adalah ...",
    options: ["A. 361,7", "B.  343,1", "C. 342,8", "D. 314", "E. 291,5"],
    answer: "C. 342,8",
    explanation: "jawabannya adalah C",
    image: "images/soal1.png"
  },
  {
    question: "Jumlah pengunjung kedai minuman A selama  lima hari berturut-turut adalah 20, 23, 22, 25,  dan 24 orang. Jumlah pengunjung kedai  minuman B dalam lima hari yang sama adalah  13, 14, 17, 22, dan 29 orang. Apabila tren  pengunjung tersebut bersifat konstan, banyak  pengunjung kedai minuman A dan B berturut turut pada hari keenam adalah ...",
    options: ["A. 33 orang dan 38 orang", "B. 33 orang dan 39 orang", "C. 33 orang dan 35 orang", "D. 27 orang dan 38 orang", "E. 27 orang dan 39 orang"],
    answer: "D. 27 orang dan 38 orang",
    explanation: "jawabannya adalah D.",
    images: "images/soal2.png"
  },
  {
    question: "Terdapat 5 truk yang akan menyeberang  menggunakan kapal feri. Truk A dan B beturut turut berkapasitas 2 dan 4 ton. Truk C dan D  berturut-turut berkapasitas 5,5 dan 3,5 ton. Jika  truk E memiliki kapasitas 1 ton lebih berat  daripada kapasitas rata-rata kelima truk tersebut,  pernyataan berikut yang bernilai benar adalah ....",
    options: ["A. kapasitas truk E paling besar", "B. kapasitas truk E kurang dari kapasitas truk D", "C. kapasitas truk E adalah 4 ton", "D.  kapasitas rata-rata kelima truk tersebut  adalah 4 ton", "E. kapasitas rata-rata truk C, D, dan E adalah 4  ton"],
    answer: "D.  kapasitas rata-rata kelima truk tersebut  adalah 4 ton",
    explanation: "jawabannya adalah D.",
    images:"images/soal3.png"
  },
  {
    question: "Tanaman padi yang mengalami kekeringan  berkepanjangan menyebabkan petani gagal  panen. Negara T adalah negara agraris. Musim  ini, mayoritas masyarakat negara T sukses panen  padi atau harga beras menjadi mahal. Berdasarkan informasi di atas, manakah  pernyataan berikut yang BENAR?",
    options: ["A. Saat musim hujan, harga beras di negara T  menjadi murah", "B. Apabila petani gagal panen, harga beras  menjadi murah", "C. Harga beras di negara T menjadi murah  ketika tanaman padi mengalami kekeringan  panjang", "D. Harga beras di negara T menjadi mahal  apabila tanaman padi mengalami kekeringan  panjang", "E. Tanaman padi mengalami kekeringan  panjang dan harga beras di negara T menjadi  mahal"],
    answer: "D. Harga beras di negara T menjadi mahal  apabila tanaman padi mengalami kekeringan  panjang",
    explanation: "opsi D merupakan jawaban yang benar."
  },
  {
    question: "Banjir menjadi masalah di Kota J yang belum  terselesaikan. Banjir di Kota J terjadi akibat  luapan air sungai. Meskipun pemerintah sudah  memberikan himbauan, masyarakat Kota J tetap  membuang sampah sembarangan di sungai yang  menyebabkan sumbatan aliran air sungai.  Padahal, hal tersebut yang menjadikan air sungai  meluap ketika musim hujan tiba. Berdasarkan informasi tersebut, manakah  pernyataan yang PASTI SALAH?",
    options: ["A. Apabila musim kemarau, Kota J tidak banjir", "B. Musim hujan meningkatkan risiko terjadinya  banjir di Kota J", "C. Kota J tidak banjir apabila masyarakat  memiliki kesadaran untuk tidak membuang  sampah sembarangan", "D. Membuang sampah di sungai tidak  mengganggu aliran air sungai", "E. Membuang sampah sembarangan di sungai  memicu terjadinya berbagai penyakit"],
    answer: "D. Membuang sampah di sungai tidak  mengganggu aliran air sungai",
    explanation: "opsi D tidak sesuai dengan pernyataan."
  },
  {
    question: "Nancy menghabiskan uang tabungannya untuk  menonton konser selama 3 bulan berturut-turut.  Ia menghabiskan 50% tabungannya pada bulan  Januari. Pada bulan Februari, uang tabungan yang ia habiskan Rp400.000,00 lebih sedikit  daripada bulan Januari. Uang yang dihabiskan  pada bulan Maret hanya  dari pengeluaran  bulan Februari. Uang tabungan Nancy mula mula adalah ....",
    options: ["A.  Rp3.200.000,00", "B.  Rp3.000.000,00", "C. Rp2.800.000,00", "D. Rp2.600.000,00", "E. Rp2.400.000,00"],
    answer: "A.  Rp3.200.000,00",
    explanation: "jawabannya adalah A.",
    images:"images/soal4.png"
  },
  {
    question: "Syarat minimal untuk menjadi karyawan di  perusahaan X adalah lulusan SMA atau  sederajat. Manajer di perusahaan X paling tidak  harus bergelar magister. Tira diterima sebagai  manajer 2 bulan setelah lulus S-1 Manajemen  dari universitas ternama. Simpulan berdasarkan informasi dalam teks  tersebut adalah Tira adalah manajer di  perusahaan X. Manakah pernyataan berikut yang  menggambarkan kualitas simpulan tersebut?",
    options: ["A. Simpulan tersebut pasti benar", "B. Simpulan tersebut mungkin benar", "C. Simpulan tersebut pasti salah", "D. Simpulan tersebut tidak relevan dengan  informasi yang diberikan", "E. Simpulan tersebut tidak dapat dinilai karena  informasi tidak cukup"],
    answer: "C. Simpulan tersebut pasti salah",
    explanation: "simpulan menyimpang dari pernyataan."
  },
  {
    question: "Special item dalam game online hanya bisa  dibeli dengan uang. Fungsinya adalah mampu  memperkuat karakter yang dimainkan sehingga  memperbesar peluang menang. Bagi developer  game online, penjualan special item dapat  menambah pemasukan. Semakin signifikan  dampak suatu produk untuk meningkatkan  pemasukan, semakin sering produk tersebut  dikembangkan. Berdasarkan informasi di atas, manakah  pernyataan sebab-akibat berikut yang PALING  MUNGKIN BENAR?",
    options: ["A. Special item paling efektif dalam  menghasilkan uang sehingga developer  game online hanya menggantungkan  harapannya pada produk tersebut", "B. Developer game online yang  mengembangkan special item karena  mampu meningkatkan pemasukan", "C. Pemain game online dengan rasio  kemenangan yang tinggi selalu  menggunakan special item karena dapat  meningkatkan peluang menang", "D. Banyak developer game online hanya  bergantung pada penjualan special item sebagai sumber pemasukan karena hanya  dapat diperoleh oleh pemain dengan cara  dibeli", "E. Beberapa pemain tidak menggunakan  special item karena menganggap  penggunaannya sebagai cara yang curang  untuk memperoleh kemenangan"],
    answer: "B. Developer game online yang  mengembangkan special item karena  mampu meningkatkan pemasukan",
    explanation: "opsi B mendekati jawaban yang paling mungkin benar."
  },
  {
    question: "Di suatu kelas diadakan sebuah survei. Hasil  survei menyebutkan bahwa terdapat 25% siswa  laki-laki dan 50% siswa perempuan gemar  menonton K-Drama. Sembilan puluh persen  penggemar K-Drama adalah siswa perempuan.  Jika terdapat 44 siswa di dalam kelas tersebut,  pernyataan berikut yang bernilai benar adalah ....",
    options: ["A. banyak siswa perempuan di dalam kelas  tersebut adalah 18 orang", "B.  banyak siswa laki-laki di dalam kelas  tersebut adalah 9 orang", "C. banyak siswa perempuan yang gemar  menonton K-Drama adalah 24 orang", "D. perbandingan banyak siswa laki-laki dan  siswa perempuan di kelas tersebut adalah  1:8", "E. perbandingan banyak siswa laki-laki yang  gemar K-Drama dan perempuan yang gemar  K-Drama adalah 1:9"],
    answer: "E. perbandingan banyak siswa laki-laki yang  gemar K-Drama dan perempuan yang gemar  K-Drama adalah 1:9",
    explanation: "jawabannya adalah E.",
    images:"images/soal5.png"
  },
  {
    question: "Tiga buah vas bunga berbeda warna diletakkan  di atas laci. Tiap vas ditanami jenis bunga yang  berbeda. Sebelah kanan vas hijau adalah bunga  mawar. Bunga alamanda terletak di kiri vas  hijau. Sebelah kiri bunga mawar adalah bunga  melati. Vas biru berada di sebelah kiri vas putih.  Pernyataan yang tepat berdasarkan informasi  tersebut adalah ...",
    options: ["A. bunga alamanda berada di tengah", "B. bunga mawar ditanam pada vas berwarna  biru", "C. bunga melati ditanam pada vas hijau", "D. bunga alamanda tidak ditanam pada vas biru", "E. vas hijau tidak bersebelahan tepat dengan  vas putih"],
    answer: "C. bunga melati ditanam pada vas hijau",
    explanation: "opsi C sesuai dengan pernyataan."
  },
  {
    question: "Kebiasaan belajar pada pukul 4 pagi pada siswa  sekolah dianggap lebih efektif karena beberapa  faktor seperti hawa yang lebih sejuk, suasana  yang lebih tenang, dan kondisi badan yang  masih segar. Namun, kebiasaan ini bisa  memunculkan rasa kantuk pada siang hari. Jika  hal tersebut terjadi pada hari sekolah, siswa  berisiko mengalami kerugian karena kehilangan  konsentrasi saat belajar di kelas. Manakah simpulan yang PALING DIDUKUNG  oleh bacaan tersebut?",
    options: ["A. Penyebab utama semua siswa yang sering  tidur di kelas adalah kebiasaan belajar pada  pukul 4 pagi", "B. Banyak siswa yang tidak suka belajar pada  pukul 4 pagi karena waktu yang terbatas", "C. Sebagian siswa lebih nyaman belajar pada  malam hari dibandingkan pagi hari", "D. Siswa yang aktivitas belajarnya tidak efektif  belum pernah mencoba belajar pada pukul 4  pagi", "E. Siswa yang memiliki kebiasaan belajar pada  pukul 4 pagi perlu tidur lebih awal pada  malam sebelumnya"],
    answer: "E. Siswa yang memiliki kebiasaan belajar pada  pukul 4 pagi perlu tidur lebih awal pada  malam sebelumnya",
    explanation: "opsi E mendukung pernyataan."
  },
  {
    question: "Rosemary adalah tanaman yang begitu indah  saat diletakkan di dalam ruangan karena mampu  membaur dengan dekorasi apa pun. Rosemary  milik Mipi terlihat cenderung layu dan berwarna  pudar ketika ia letakkan di dalam kamar. Ketika  dipindah ke ruang tamu, rosemary milik Mipi  menjadi lebih segar dan berwarna lebih cerah. Manakah pernyataan berikut yang PALING MUNGKIN menjelaskan perbedaan kedua  kondisi tersebut?",
    options: ["A. Rosemary milik Mipi tidak cocok dengan  dekorasi di dalam kamarnya yang  kemungkinan terlalu ramai", "B. Rosemary milik Mipi tidak berasal dari bibit  unggul karena Mipi tidak membelinya dari  toko yang terkenal", "C. Rosemary bukan merupakan tanaman  indoor, yaitu tidak cocok diletakkan di  dalam ruangan", "D. Mipi tidak terampil dalam merawat tanaman  sehingga sering gagal saat proses  memelihara tanaman apa saja", "E. Sirkulasi udara dan intensitas sinar matahari  di ruang tamu lebih sesuai dengan  kebutuhan rosemary milik Mipi"],
    answer: "E. Sirkulasi udara dan intensitas sinar matahari  di ruang tamu lebih sesuai dengan  kebutuhan rosemary milik Mipi",
    explanation: "opsi E paling mungkin menjelaskan perbedaan dari pernyataan."
  },
  {
    question: "Beberapa karyawan pabrik A bisa membeli  mobil mewah karena memiliki gaji yang tinggi.  Hal tersebut bisa didapatkan jika karyawan  memiliki jabatan manajer atau memiliki jam  lembur yang banyak. Manakah simpulan berikut yang SALAH?",
    options: ["A. Jika semua karyawan tidak bisa membeli  mobil mewah, tidak ada karyawan yang  memiliki jabatan manajer dan tidak ada  karyawan yang memiliki jam lembur  banyak", "B. Sebagian karyawan bisa membeli mobil  mewah apabila memiliki jabatan manajer  atau memiliki jam lembur banyak", "C. Tidak ada karyawan yang memiliki jabatan  manajer dan tidak ada karyawan yang  memiliki jam lembur banyak atau beberapa  karyawan bisa membeli mobil mewah", "D. Tidak ada karyawan yang memiliki jabatan  manajer atau tidak ada karyawan yang  memiliki jam lembur banyak apabila semua  karyawan bisa membeli mobil mewah", "E. Tidak ada karyawan yang memiliki jabatan  manajer dan tidak ada karyawan yang  memiliki jam lembur banyak apabila setiap  karyawan tidak bisa membeli mobil mewah"],
    answer: "D. Tidak ada karyawan yang memiliki jabatan  manajer atau tidak ada karyawan yang  memiliki jam lembur banyak apabila semua  karyawan bisa membeli mobil mewah",
    explanation: "opsi D bertentangan dengan pernyataan."
  },
  {
    question: "Paparan asap rokok meningkatkan risiko terkena  kanker paru-paru. Zat asap rokok merangsang  tumbuhnya sel abnormal dalam tubuh. Apabila Pak Tedi merupakan perokok pasif,  manakah simpulan yang BENAR?",
    options: ["A. Pak Tedi mempunyai paru-paru yang  normal", "B.  Pak Tedi terpapar asap rokok", "C. Pak Tedi sehat apabila rutin berolahraga", "D. Pak Tedi berisiko terkena kanker paru-paru", "E. Pak Tedi memiliki tubuh tidak sehat"],
    answer: "D. Pak Tedi berisiko terkena kanker paru-paru",
    explanation: "opsi D sesuai dengan pernyataan."
  },
  {
    question: "GERD (gastroesophageal reflux disease) terjadi  apabila otot bagian bawah kerongkongan  melemah sehingga tidak mampu menahan asam  lambung agar tidak naik ke kerongkongan.  Kondisi ini dapat menyebabkan rasa panas pada  kerongkongan. Mengonsumsi makanan  berlemak atau berbumbu pedas perlu dihindari  karena dapat memicu risiko terjadinya penyakit  GERD. Berdasarkan informasi tersebut, manakah  pernyataan berikut yang PASTI BENAR?",
    options: ["A. Penyakit GERD bisa menyerang seseorang  apabila memiliki lambung sehat", "B. Mengonsumsi makanan berlemak memicu  rasa panas pada kerongkongan", "C. Seseorang berisiko mempunyai penyakit  GERD apabila tidak mengonsumsi makanan  pedas", "D. Apabila seseorang tidak menderita GERD,  orang tersebut tidak merasakan rasa panas  pada kerongkongan", "E. Apabila seseorang menderita GERD, orang  tersebut dilarang mengonsumsi makanan  berlemak"],
    answer: "B. Mengonsumsi makanan berlemak memicu  rasa panas pada kerongkongan",
    explanation: "opsi B sesuai dengan pernyataan."
  }
];

// ================= RANDOMISASI SOAL =================
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ================= VARIABEL =================
let currentQuestion = 0;
let userAnswers = {};
let time = 25 * 60;
let timerInterval = null;

// ================= TIMER =================
function startTimer() {
  const timerDisplay = document.getElementById("timer");
  if (!timerDisplay) return;

  timerInterval = setInterval(() => {
    let m = Math.floor(time / 60);
    let s = time % 60;
    timerDisplay.innerText = `${m}:${String(s).padStart(2, "0")}`;
    time--;

    if (time < 0) {
      clearInterval(timerInterval);
      showResult();
    }
  }, 1000);
}

// ================= SAVE ANSWER =================
function saveAnswer() {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (selected) {
    userAnswers[currentQuestion] = selected.value;
  }
}

// ================= LOAD QUESTION =================
function loadQuestion() {
  window.scrollTo(0, 0);
  const q = questions[currentQuestion];
  document.getElementById("questionNumber").innerText = currentQuestion + 1;

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  document.getElementById("progress").style.width = progress + "%";

  const container = document.getElementById("question-container");
  container.innerHTML = `
    <h3>${q.question}</h3>
    ${q.options.map(opt => `
      <div>
        <label>
          <input type="radio" name="answer" value="${opt}" ${userAnswers[currentQuestion] === opt ? "checked" : ""}>
          ${opt}
        </label>
      </div>
    `).join("")}
  `;

  renderSidebar();
}

// ================= SIDEBAR =================
function renderSidebar() {
  const sidebar = document.getElementById("questionSidebar");
  if (!sidebar) return;

  sidebar.innerHTML = questions.map((_, index) => {
    let cls = "nav-number";
    if (index === currentQuestion) cls += " nav-active";
    if (userAnswers[index]) cls += " nav-done";
    return `<div class="${cls}" onclick="gotoQuestion(${index})">${index + 1}</div>`;
  }).join("");
}

// ================= NAVIGASI =================
function gotoQuestion(index) {
  saveAnswer();
  currentQuestion = index;
  loadQuestion();
}

// ================= BUTTON =================
document.getElementById("nextBtn").onclick = () => {
  saveAnswer();
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
};

document.getElementById("prevBtn").onclick = () => {
  saveAnswer();
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
};

// ================= RESULT =================
function showResult() {
  clearInterval(timerInterval);

  let benar = 0, salah = 0, kosong = 0;

  questions.forEach((q, index) => {
    const user = userAnswers[index];
    if (!user) {
      kosong++;
    } else if (user === q.answer) {
      benar++;
    } else {
      salah++;
    }
  });

  const skor = benar;

  document.body.innerHTML = `
    <div style="max-width:800px;margin:60px auto;text-align:center">
      <h1>Ujian Selesai</h1>
      <h2 style="margin-top:20px">Skor Kamu</h2>
      <h1 style="font-size:48px;color:#2563eb">${skor} / ${questions.length}</h1>
      <div style="display:flex;justify-content:center;gap:30px;margin:30px 0;font-size:18px">
        <div>Benar : <b style="color:green">${benar}</b></div>
        <div>Salah : <b style="color:red">${salah}</b></div>
        <div>Kosong : <b>${kosong}</b></div>
      </div>
      <button onclick="showReview()" style="padding:12px 25px;background:#2563eb;color:white;border:none;border-radius:8px;cursor:pointer;margin-right:10px">
        Lihat Pembahasan
      </button>
      <button onclick="ulangUjian()" style="padding:12px 25px;background:#2563eb;border:none;border-radius:8px;cursor:pointer">
        Kerjakan Lagi
      </button>
    </div>
  `;
}

// ================= REVIEW =================
function showReview() {
  let html = `<div style="max-width:800px;margin:50px auto"><h2 style="text-align:center">Pembahasan Soal</h2>`;
  questions.forEach((q, index) => {
    const user = userAnswers[index];
    const correct = q.answer;
    const status = user === correct ? "✔ Benar" : "❌ Salah";
    const color = user === correct ? "green" : "red";

    html += `
      <div style="margin:25px 0;padding:18px;border-radius:10px;box-shadow:0 0 6px rgba(0,0,0,0.1)">
        <h4>Soal ${index + 1}</h4>
        <p>${q.question}</p>
        <p>Jawaban kamu : <b style="color:${user === correct ? 'green' : 'red'}">${user || "-"}</b></p>
        <p>Jawaban benar : <b style="color:green">${correct}</b></p>
        <p style="color:${color}">Status : ${status}</p>
        <p><b>Pembahasan :</b></p>
${q.explanation ? `<p>${q.explanation}</p>` : ""}
${q.image ? `<img src="${q.image}" style="max-width:100%;margin-top:10px;border:1px solid #ccc;border-radius:6px">` : ""}
      </div>
    `;
  });
  html += `</div>`;
  document.body.innerHTML = html;
}

// ================= KERJAKAN LAGI =================
function ulangUjian() {
  localStorage.removeItem("namaPeserta"); // hapus data login
  window.location.href = "index.html"; // kembali ke halaman login
}

// ================= INIT =================
shuffleArray(questions); // random urutan soal
loadQuestion();
renderSidebar();
startTimer();