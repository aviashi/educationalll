import type { QuizQuestion } from '@/src/types/quiz';

export const QUIZ_QUESTION_BANK: QuizQuestion[] = [
  // Multimeter Digital (5 soal)
  {
    id: 'mmd-1',
    equipmentId: 'multimeter-digital',
    equipmentName: 'Multimeter Digital',
    question:
      'Tiga fungsi pengukuran utama yang digabungkan dalam satu perangkat Multimeter Digital (AVO Meter) adalah...',
    options: [
      'Voltmeter, Amperemeter, dan Ohmmeter',
      'Wattmeter, Frekuensimeter, dan Megger',
      'Oscilloscope, Test Pen, dan Tang Ampere',
      'Tachometer, Termometer, dan Luxmeter',
    ],
    correctAnswer: 'Voltmeter, Amperemeter, dan Ohmmeter',
    explanation:
      'AVO merupakan singkatan dari Ampere (arus), Volt (tegangan), dan Ohm (hambatan), sehingga multimeter menggabungkan voltmeter, amperemeter, dan ohmmeter.',
  },
  {
    id: 'mmd-2',
    equipmentId: 'multimeter-digital',
    equipmentName: 'Multimeter Digital',
    question:
      'Pada Multimeter Digital, kabel probe berwarna hitam selalu dicolokkan ke terminal soket bertanda...',
    options: ['COM', 'VΩmA', '10A', 'AC/DC'],
    correctAnswer: 'COM',
    explanation:
      'Terminal COM (Common) merupakan kutub referensi negatif/ground tempat kabel probe hitam selalu dipasangkan.',
  },
  {
    id: 'mmd-3',
    equipmentId: 'multimeter-digital',
    equipmentName: 'Multimeter Digital',
    question:
      'Komponen internal pada Multimeter Digital yang mengubah sinyal analog menjadi data digital untuk ditampilkan di layar LCD adalah...',
    options: [
      'Analog-to-Digital Converter (ADC)',
      'Transformator Arus (CT)',
      'Elemen Pemanas Keramik',
      'Resistor Pembatas Neon',
    ],
    correctAnswer: 'Analog-to-Digital Converter (ADC)',
    explanation:
      'Sinyal listrik analog yang masuk dikondisikan lalu dikonversi menjadi angka biner oleh Analog-to-Digital Converter (ADC) agar tampil sebagai angka desimal di LCD.',
  },
  {
    id: 'mmd-4',
    equipmentId: 'multimeter-digital',
    equipmentName: 'Multimeter Digital',
    question:
      'Apa risiko utama jika seseorang mengukur tegangan listrik langsung sementara sakelar pemilih Multimeter masih berada pada mode Ohm atau Ampere?',
    options: [
      'Dapat merusak sekering internal maupun merusak alat ukur',
      'Layar LCD hanya berubah warna sementara tanpa efek apa pun',
      'Baterai multimeter langsung terisi penuh secara otomatis',
      'Hasil ukur tegangan otomatis berubah menjadi satuan Watt',
    ],
    correctAnswer: 'Dapat merusak sekering internal maupun merusak alat ukur',
    explanation:
      'Mode Ohm atau Ampere memiliki jalur impedansi/rangkaian internal yang berbeda dengan Voltmeter, sehingga mengukur tegangan pada mode tersebut dapat membakar sekering atau merusak sirkuit meter.',
  },
  {
    id: 'mmd-5',
    equipmentId: 'multimeter-digital',
    equipmentName: 'Multimeter Digital',
    question:
      'Keunggulan pembacaan layar LCD pada Multimeter Digital dibandingkan multimeter jarum analog adalah...',
    options: [
      'Minim kesalahan paralaks saat membaca hasil pengukuran',
      'Dapat digunakan tanpa sumber baterai sama sekali',
      'Mampu mengukur arus besar tanpa memutus kabel seperti clamp meter',
      'Otomatis memutus tegangan MCB bila terjadi kelebihan beban',
    ],
    correctAnswer: 'Minim kesalahan paralaks saat membaca hasil pengukuran',
    explanation:
      'Tampilan angka langsung pada layar LCD menghilangkan kesalahan sudut pandang (kesalahan paralaks) yang sering terjadi pada pembacaan jarum analog.',
  },

  // Tang Ampere / Clamp Meter (5 soal)
  {
    id: 'ta-1',
    equipmentId: 'tang-ampere',
    equipmentName: 'Tang Ampere (Clamp Meter)',
    question:
      'Keunggulan utama Tang Ampere saat mengukur kuat arus listrik pada instalasi aktif adalah...',
    options: [
      'Dapat mengukur arus tanpa memutus jalur kabel penghantar',
      'Dapat memotong kabel tembaga sambil membaca tegangan',
      'Mampu mendeteksi kebocoran gas di dalam panel distribusi',
      'Menghasilkan panas tinggi untuk menyambung timah pada PCB',
    ],
    correctAnswer: 'Dapat mengukur arus tanpa memutus jalur kabel penghantar',
    explanation:
      'Tang ampere memanfaatkan rahang penjepit untuk mengukur arus secara non-invasif melalui induksi medan magnet tanpa memutus rangkaian.',
  },
  {
    id: 'ta-2',
    equipmentId: 'tang-ampere',
    equipmentName: 'Tang Ampere (Clamp Meter)',
    question:
      'Prinsip kerja utama rahang penjepit pada Tang Ampere saat melingkari kabel berarus AC adalah...',
    options: [
      'Menangkap medan magnet di sekitar kabel layaknya inti transformator arus',
      'Mengalirkan arus tinggi langsung ke tubuh pengguna sebagai ground',
      'Mengubah energi listrik menjadi panas melalui efek Joule',
      'Membagi tegangan AC menggunakan resistor bernilai mega-ohm',
    ],
    correctAnswer:
      'Menangkap medan magnet di sekitar kabel layaknya inti transformator arus',
    explanation:
      'Arus AC menimbulkan medan magnet berubah-ubah di sekeliling kabel; rahang bertindak sebagai inti transformator arus (CT) yang mengubah medan magnet menjadi arus induksi proporsional.',
  },
  {
    id: 'ta-3',
    equipmentId: 'tang-ampere',
    equipmentName: 'Tang Ampere (Clamp Meter)',
    question:
      'Mengapa Tang Ampere TIDAK boleh menjepit kabel fasa dan kabel netral secara bersamaan saat mengukur arus?',
    options: [
      'Medan magnet kedua kabel saling meniadakan sehingga pembacaan mendekati nol',
      'Rahang penjepit akan langsung memotong isolasi kedua kabel tersebut',
      'Layar LCD akan menampilkan nilai hambatan dalam satuan Ohm',
      'Tombol Hold pada tang ampere menjadi terkunci permanen',
    ],
    correctAnswer:
      'Medan magnet kedua kabel saling meniadakan sehingga pembacaan mendekati nol',
    explanation:
      'Arus pada kabel fasa dan netral mengalir berlawanan arah dengan besar sama, sehingga medan magnetnya saling menghapuskan dan hasil ukur mendekati nol.',
  },
  {
    id: 'ta-4',
    equipmentId: 'tang-ampere',
    equipmentName: 'Tang Ampere (Clamp Meter)',
    question:
      'Fungsi tombol "Hold" pada Tang Ampere ketika teknisi melakukan pengukuran di panel yang sulit dijangkau adalah...',
    options: [
      'Mengunci angka pembacaan terakhir di layar agar mudah dicatat',
      'Membuka rahang penjepit secara otomatis tanpa menekan tuas',
      'Mengubah batas ukur dari Ampere ke derajat Celcius',
      'Menyalakan lampu indikator neon di ujung kabel probe',
    ],
    correctAnswer: 'Mengunci angka pembacaan terakhir di layar agar mudah dicatat',
    explanation:
      'Tombol Hold mempertahankan angka hasil pengukuran pada layar LCD setelah rahang dilepaskan dari konduktor.',
  },
  {
    id: 'ta-5',
    equipmentId: 'tang-ampere',
    equipmentName: 'Tang Ampere (Clamp Meter)',
    question:
      'Bagian pada Tang Ampere yang ditekan dengan satu tangan untuk membuka dan menutup rahang penjepit disebut...',
    options: [
      'Tuas pembuka rahang (Trigger)',
      'Pelat sentuh logam (Touch Plate)',
      'Selongsong pelindung (Barrel)',
      'Poros engsel VDE',
    ],
    correctAnswer: 'Tuas pembuka rahang (Trigger)',
    explanation:
      'Trigger berada di sisi bodi agar teknisi dapat membuka dan menutup rahang penjepit dengan aman memakai satu tangan.',
  },

  // Test Pen (5 soal)
  {
    id: 'tp-1',
    equipmentId: 'test-pen',
    equipmentName: 'Test Pen',
    question:
      'Fungsi utama Test Pen dalam pemeriksaan instalasi listrik 1 fasa adalah...',
    options: [
      'Mendeteksi keberadaan tegangan listrik fasa dan membedakannya dari netral',
      'Mengukur nilai hambatan resistor dengan ketelitian miliohm',
      'Mengukur kuat arus beban motor listrik hingga 600 Ampere',
      'Memuntir kabel sambungan pigtail berdiameter besar',
    ],
    correctAnswer:
      'Mendeteksi keberadaan tegangan listrik fasa dan membedakannya dari netral',
    explanation:
      'Test pen adalah alat uji kualitatif untuk mengetahui ada tidaknya tegangan fasa aktif pada kabel, terminal, atau stopkontak.',
  },
  {
    id: 'tp-2',
    equipmentId: 'test-pen',
    equipmentName: 'Test Pen',
    question:
      'Komponen di dalam gagang Test Pen yang bernilai hambatan sangat tinggi (ratusan kilo-ohm hingga mega-ohm) untuk melindungi pengguna dari sengatan adalah...',
    options: [
      'Resistor pembatas arus',
      'Analog-to-Digital Converter',
      'Elemen pemanas nikelin',
      'Kapasitor elektrolit tegangan rendah',
    ],
    correctAnswer: 'Resistor pembatas arus',
    explanation:
      'Resistor bernilai sangat besar membatasi arus listrik ke tingkat mikroampere sehingga lampu neon menyala tanpa membahayakan pengguna.',
  },
  {
    id: 'tp-3',
    equipmentId: 'test-pen',
    equipmentName: 'Test Pen',
    question:
      'Mengapa jari pengguna harus menyentuh pelat logam di bagian atas ujung Test Pen saat menguji stopkontak?',
    options: [
      'Untuk melengkapi jalur referensi kapasitif ke tanah (ground) agar lampu menyala',
      'Untuk memanaskan elemen tembaga di ujung tip test pen',
      'Agar baterai 9V di dalam test pen dapat aktif mengisi daya',
      'Untuk mengunci nilai tegangan di layar indikator test pen',
    ],
    correctAnswer:
      'Untuk melengkapi jalur referensi kapasitif ke tanah (ground) agar lampu menyala',
    explanation:
      'Sentuhan jari pada pelat logam atas melengkapi jalur aliran arus mikroampere menuju tubuh sebagai referensi ke tanah sehingga lampu indikator neon dapat menyala.',
  },
  {
    id: 'tp-4',
    equipmentId: 'test-pen',
    equipmentName: 'Test Pen',
    question:
      'Rentang tegangan kerja AC yang umum untuk Test Pen listrik standar rumah tangga adalah...',
    options: ['100 V – 250 V AC', '1,5 V – 12 V DC', '1.000 V – 5.000 V DC', '0,1 V – 5 V AC'],
    correctAnswer: '100 V – 250 V AC',
    explanation:
      'Test pen neon standar umumnya bekerja efektif pada rentang tegangan fasa rumah tangga sekitar 100 V hingga 250 V AC.',
  },
  {
    id: 'tp-5',
    equipmentId: 'test-pen',
    equipmentName: 'Test Pen',
    question:
      'Larangan penggunaan Test Pen yang berkaitan dengan keawetan dan keselamatan komponen internalnya adalah...',
    options: [
      'Tidak boleh dipakai sebagai obeng berat untuk memutar sekrup yang keras',
      'Tidak boleh disentuh bagian pelat logam atasnya saat melakukan pengujian',
      'Tidak boleh digunakan untuk memeriksa lubang stopkontak 220 V',
      'Tidak boleh dibawa di dalam saku baju kerja teknisi',
    ],
    correctAnswer:
      'Tidak boleh dipakai sebagai obeng berat untuk memutar sekrup yang keras',
    explanation:
      'Beban puntir berat dapat merusak gagang plastik isolator, lampu neon, maupun sambungan resistor di dalam bodi test pen.',
  },

  // Solder Listrik (5 soal)
  {
    id: 'sl-1',
    equipmentId: 'solder-listrik',
    equipmentName: 'Solder Listrik',
    question:
      'Prinsip perubahan energi yang terjadi pada Solder Listrik saat menghasilkan panas untuk melelehkan timah adalah...',
    options: [
      'Energi listrik menjadi energi panas melalui efek pemanasan Joule pada elemen pemanas',
      'Energi mekanik tuas diubah menjadi gesekan panas pada mata solder',
      'Medan magnet induksi diubah langsung menjadi percikan busur listrik',
      'Energi kimia baterai diubah menjadi sinar inframerah terfokus',
    ],
    correctAnswer:
      'Energi listrik menjadi energi panas melalui efek pemanasan Joule pada elemen pemanas',
    explanation:
      'Arus AC melewati elemen pemanas berhambatan tertentu sehingga menghasilkan panas (efek Joule) yang merambat ke mata solder.',
  },
  {
    id: 'sl-2',
    equipmentId: 'solder-listrik',
    equipmentName: 'Solder Listrik',
    question:
      'Kisaran suhu ujung mata solder listrik standar saat digunakan untuk melelehkan paduan timah solder adalah sekitar...',
    options: ['300°C – 400°C', '40°C – 65°C', '80°C – 100°C', '900°C – 1.200°C'],
    correctAnswer: '300°C – 400°C',
    explanation:
      'Mata solder listrik berdaya 30W–60W umumnya mencapai suhu kerja ±300°C–400°C untuk melelehkan timah solder (titik leleh ±180°C–350°C).',
  },
  {
    id: 'sl-3',
    equipmentId: 'solder-listrik',
    equipmentName: 'Solder Listrik',
    question:
      'Bagian pada Solder Listrik yang berisi kawat nikelin atau pemanas keramik penghasil panas disebut...',
    options: [
      'Elemen pemanas (Heating Element)',
      'Gagang isolator (Handle)',
      'Pelindung jari (Finger Guard)',
      'Mata pisau samping (Side Cutter)',
    ],
    correctAnswer: 'Elemen pemanas (Heating Element)',
    explanation:
      'Elemen pemanas berupa kawat nikelin atau keramik berada di dalam selongsong baja dan menjadi sumber panas utama solder.',
  },
  {
    id: 'sl-4',
    equipmentId: 'solder-listrik',
    equipmentName: 'Solder Listrik',
    question:
      'Istilah untuk sambungan solderan yang retak, kusam, atau tidak menempel sempurna pada kaki komponen PCB adalah...',
    options: [
      'Cold solder joint',
      'Current clamp jaw',
      'Short circuit arc',
      'Parallax error',
    ],
    correctAnswer: 'Cold solder joint',
    explanation:
      'Cold solder joint terjadi ketika timah tidak meleleh atau menyatu dengan baik sehingga sambungan rapuh dan menghambat aliran listrik.',
  },
  {
    id: 'sl-5',
    equipmentId: 'solder-listrik',
    equipmentName: 'Solder Listrik',
    question:
      'Prosedur keselamatan (K3) yang wajib dilakukan saat bekerja menggunakan Solder Listrik adalah...',
    options: [
      'Meletakkan solder panas pada dudukannya (soldering stand) dan menjaga ventilasi ruangan',
      'Mendinginkan mata solder dengan mencelupkannya langsung ke air saat masih terhubung listrik',
      'Menyentuh selongsong logam barrel untuk mengecek suhu tanpa alat bantu',
      'Membiarkan steker tetap terpasang semalaman agar solder selalu siap pakai',
    ],
    correctAnswer:
      'Meletakkan solder panas pada dudukannya (soldering stand) dan menjaga ventilasi ruangan',
    explanation:
      'Soldering stand mencegah risiko terbakarnya meja kerja atau kulit, sedangkan ventilasi yang baik menghindari terhirupnya asap fluks.',
  },

  // Tang Kombinasi Berisolasi (5 soal)
  {
    id: 'tk-1',
    equipmentId: 'tang-kombinasi',
    equipmentName: 'Tang Kombinasi Berisolasi',
    question:
      'Tang Kombinasi Berisolasi bekerja berdasarkan prinsip mekanika berupa...',
    options: [
      'Tuas mekanis kelas pertama dengan poros engsel sebagai titik tumpu',
      'Induksi elektromagnetik pada rahang baja karbon',
      'Efek pemanasan Joule pada bagian gagang karet',
      'Pembagi tegangan seri menggunakan resistor tinggi',
    ],
    correctAnswer:
      'Tuas mekanis kelas pertama dengan poros engsel sebagai titik tumpu',
    explanation:
      'Gaya tekan pada gagang yang lebih panjang diperbesar pada rahang yang lebih pendek melalui poros engsel sebagai titik tumpu.',
  },
  {
    id: 'tk-2',
    equipmentId: 'tang-kombinasi',
    equipmentName: 'Tang Kombinasi Berisolasi',
    question:
      'Standar ketahanan isolasi listrik pada perkakas bertanda IEC 60900 / VDE (seperti Tang Kombinasi dan Obeng Isolasi) adalah hingga...',
    options: ['1.000 V AC', '50 V AC', '220 V DC saja', '10.000 V AC'],
    correctAnswer: '1.000 V AC',
    explanation:
      'Perkakas tangan berisolasi standar IEC 60900 / VDE teruji memberikan perlindungan isolasi hingga 1.000 V AC.',
  },
  {
    id: 'tk-3',
    equipmentId: 'tang-kombinasi',
    equipmentName: 'Tang Kombinasi Berisolasi',
    question:
      'Bagian pada rahang Tang Kombinasi yang berfungsi khusus untuk memotong kabel tembaga atau kawat instalasi adalah...',
    options: [
      'Mata pisau pemotong di pangkal rahang (Side Cutter)',
      'Ujung rahang datar bergerigi paling depan',
      'Pembatas jari (Finger Guard) pada pangkal gagang',
      'Lekukan penjepit bulat di bagian tengah rahang',
    ],
    correctAnswer: 'Mata pisau pemotong di pangkal rahang (Side Cutter)',
    explanation:
      'Side cutter di pangkal rahang dirancang tajam dengan daya ungkit terbesar untuk memotong kabel dan kawat tembaga.',
  },
  {
    id: 'tk-4',
    equipmentId: 'tang-kombinasi',
    equipmentName: 'Tang Kombinasi Berisolasi',
    question:
      'Fungsi pembatas jari (finger guard) pada gagang Tang Kombinasi Berisolasi VDE adalah...',
    options: [
      'Menahan jari pengguna agar tidak tergelincir menyentuh bagian rahang logam',
      'Mempercepat pembuangan panas saat memotong kabel aktif',
      'Mengukur diameter kabel dalam satuan milimeter persegi',
      'Mengunci rahang tang agar tetap tertutup di dalam kotak perkakas',
    ],
    correctAnswer:
      'Menahan jari pengguna agar tidak tergelincir menyentuh bagian rahang logam',
    explanation:
      'Finger guard mencegah jari tangan meluncur ke depan menyentuh bagian logam konduktif pada rahang tang.',
  },
  {
    id: 'tk-5',
    equipmentId: 'tang-kombinasi',
    equipmentName: 'Tang Kombinasi Berisolasi',
    question:
      'Mengapa mata pisau Tang Kombinasi standar kabel tembaga sebaiknya tidak dipakai untuk memotong kawat baja keras?',
    options: [
      'Dapat menumpulkan atau merusak ketajaman mata pisau rahang',
      'Akan membuat lapisan karet gagang meleleh seketika',
      'Menyebabkan kawat baja menjadi bermuatan listrik statis 1.000 V',
      'Mengubah poros engsel menjadi magnet permanen',
    ],
    correctAnswer: 'Dapat menumpulkan atau merusak ketajaman mata pisau rahang',
    explanation:
      'Kawat baja keras memiliki kekerasan lebih tinggi daripada kabel tembaga sehingga dapat membuat mata pisau tang gompal atau tumpul.',
  },

  // Obeng Isolasi (5 soal)
  {
    id: 'oi-1',
    equipmentId: 'obeng-isolasi',
    equipmentName: 'Obeng Isolasi (Plus & Minus)',
    question:
      'Perbedaan fisik paling mencolok antara Obeng Isolasi listrik dengan obeng bengkel biasa adalah...',
    options: [
      'Hampir seluruh batang logamnya dibungkus selubung isolator hingga mendekati ujung mata obeng',
      'Seluruh bagian mata obengnya terbuat dari plastik lunak non-logam',
      'Dilengkapi layar LCD digital pada gagangnya untuk membaca ampere',
      'Memiliki rahang penjepit di bagian ujung gagang pegangan',
    ],
    correctAnswer:
      'Hampir seluruh batang logamnya dibungkus selubung isolator hingga mendekati ujung mata obeng',
    explanation:
      'Selubung isolator di sepanjang batang logam mencegah korsleting dan sengatan listrik apabila batang menyentuh terminal aktif di area sempit.',
  },
  {
    id: 'oi-2',
    equipmentId: 'obeng-isolasi',
    equipmentName: 'Obeng Isolasi (Plus & Minus)',
    question:
      'Dalam spesifikasi Obeng Isolasi, kode ukuran seperti PH0, PH1, dan PH2 merujuk pada jenis mata obeng...',
    options: [
      'Obeng kembang (Phillips / +)',
      'Obeng pipih (Slotted / −)',
      'Obeng bintang (Torx)',
      'Obeng segi enam (Hex)',
    ],
    correctAnswer: 'Obeng kembang (Phillips / +)',
    explanation:
      'Kode PH (Phillips) seperti PH0, PH1, dan PH2 adalah ukuran standar untuk mata obeng kembang/silang (+).',
  },
  {
    id: 'oi-3',
    equipmentId: 'obeng-isolasi',
    equipmentName: 'Obeng Isolasi (Plus & Minus)',
    question:
      'Prinsip mekanika yang dimanfaatkan Obeng Isolasi untuk mengencangkan atau melonggarkan baut terminal adalah...',
    options: [
      'Prinsip torsi (momen puntir) yang diperbesar oleh diameter gagang',
      'Prinsip induksi magnetik non-kontak di sekitar baut',
      'Prinsip tuas pemotong ganda pada ujung mata obeng',
      'Prinsip pembagi arus melalui resistor seri',
    ],
    correctAnswer: 'Prinsip torsi (momen puntir) yang diperbesar oleh diameter gagang',
    explanation:
      'Gaya putar pada gagang berdiameter lebih besar diteruskan ke batang logam menghasilkan momen puntir (torsi) yang lebih efektif.',
  },
  {
    id: 'oi-4',
    equipmentId: 'obeng-isolasi',
    equipmentName: 'Obeng Isolasi (Plus & Minus)',
    question:
      'Tujuan menggunakan ukuran mata obeng yang benar-benar pas dengan alur kepala sekrup terminal adalah...',
    options: [
      'Agar kepala sekrup tidak aus (dol) dan pengencangan tetap maksimal',
      'Agar ujung mata obeng otomatis menghasilkan panas saat diputar',
      'Supaya tegangan listrik pada terminal langsung turun menjadi nol',
      'Agar selubung isolator batang dapat dilepas dengan mudah',
    ],
    correctAnswer: 'Agar kepala sekrup tidak aus (dol) dan pengencangan tetap maksimal',
    explanation:
      'Mata obeng yang terlalu kecil atau kebesaran mudah selip dan merusak alur kepala sekrup (aus/dol).',
  },
  {
    id: 'oi-5',
    equipmentId: 'obeng-isolasi',
    equipmentName: 'Obeng Isolasi (Plus & Minus)',
    question:
      'Fungsi fitur ujung magnetis yang sering terdapat pada Obeng Isolasi pekerjaan listrik adalah...',
    options: [
      'Menahan sekrup kecil agar tidak mudah jatuh ke dalam rangkaian atau panel saat dipasang',
      'Mendeteksi apakah kabel pada terminal memiliki tegangan AC atau DC',
      'Mengukur besar kuat arus yang mengalir pada baut MCB',
      'Menggantikan fungsi solder untuk menyambung kaki komponen',
    ],
    correctAnswer:
      'Menahan sekrup kecil agar tidak mudah jatuh ke dalam rangkaian atau panel saat dipasang',
    explanation:
      'Ujung magnetis memudahkan teknisi memegang sekrup kecil di ruang panel yang sempit agar tidak terjatuh dan memicu korsleting.',
  },
];
