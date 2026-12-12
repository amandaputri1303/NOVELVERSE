export const INITIAL_NOVEL = {
  id: 'jejak-di-balik-kaca-hujan',
  title: 'Jejak di Balik Kaca Hujan',
  subtitle:
    'Ketika setiap tetes hujan menyimpan surat yang tak pernah sempat dikirimkan.',
  author: 'Nadia Paramita',
  authorRole: 'Penulis Fiksi & Pemerhati Arsip Kota',
  authorBio:
    'Menulis kisah-kisah bernuansa misteri sunyi, kota pelabuhan yang berkabut, dan kenangan yang tertinggal di balik benda-benda tua.',
  genre: 'Misteri · Drama',
  status: 'Ongoing',
  year: 2026,
  language: 'Bahasa Indonesia',
  ageRating: '15+',
  rating: 4.8,
  cover: '',
  coverPalette: {
    bg: '#5B1A2B',
    accent: '#EAD4D5',
    text: '#FAF7F2',
  },
  tags: [
    'Misteri Kota Tua',
    'Arsip Rahasia',
    'Surat Tak Terkirim',
    'Drama Keluarga',
    'Atmosferik',
  ],
  synopsis: [
    'Menara pos tua di ujung Dermaga Selatan tidak pernah dibuka lagi sejak malam badai tahun 1998. Ketika pemerintah kota memutuskan merenovasi bangunan itu menjadi ruang pamer sejarah, Raka Mahendra—seorang pengarsip muda yang terbiasa bekerja dalam sunyi—ditugaskan mendata seluruh dokumen yang tersisa di dalamnya.',
    'Di balik panel kaca buram menara jam yang berhenti tepat pukul lima sore, Raka menemukan sebuah kotak timah berisi dua belas pucuk surat beramplop merah marun. Tidak ada perangko, tidak ada alamat lengkap—hanya nama-nama penerima dan tanggal hujan yang berbeda di setiap lipatan kertas.',
    'Semakin Raka menelusuri pemilik nama-nama tersebut, semakin ia sadar bahwa surat-surat itu bukan sekadar peninggalan masa lalu. Seseorang sengaja menyembunyikannya untuk melindungi sebuah rahasia besar yang melibatkan keluarganya sendiri.',
  ],
  characters: [
    {
      name: 'Raka Mahendra',
      role: 'Protagonis · Pengarsip Muda',
      description:
        'Teliti, pendiam, dan lebih nyaman berbicara dengan kertas tua daripada keramaian. Penemuan kotak timah memaksanya membongkar masa lalu ayahnya.',
    },
    {
      name: 'Larasati Nirmala',
      role: 'Jurnalis Lokal',
      description:
        'Rekan lama Raka yang menyimpan kliping berita tentang kebakaran kecil di Dermaga Selatan pada November 1998.',
    },
    {
      name: 'Pak Darmanto',
      role: 'Mantan Kepala Pos',
      description:
        'Penjaga terakhir Menara Pos Selatan sebelum pensiun mendadak. Ia selalu membawa payung hitam meski langit cerah.',
    },
    {
      name: 'Sinta Kirana',
      role: 'Penerima Surat Pertama',
      description:
        'Pemilik toko buku bekas di Gang Cendana yang mengaku sudah bertahun-tahun menunggu kabar dari seseorang yang menghilang bersama hujan.',
    },
  ],
};

export const INITIAL_CHAPTERS = [
  {
    id: 'chap-0',
    number: 0,
    slug: 'prolog-jam-yang-berhenti',
    title: 'Prolog: Jam yang Berhenti di Pukul Lima',
    publishedAt: '2026-12-01',
    baseLikes: 48,
    authorNote:
      'Selamat datang di bab pembuka! Novel ini terinspirasi dari bangunan pos tua di kawasan kota lama yang jam dindingnya benar-benar berhenti berdetak puluhan tahun lalu.',
    content: [
      'Hujan selalu jatuh lebih berat di sekitar Dermaga Selatan, seolah-olah langit sengaja menumpahkan sisa airnya di atas atap seng menara pos sebelum beranjak ke laut lepas.',
      'Pada sore terakhir bulan November tahun 1998, seseorang naik ke lantai teratas menara itu dengan mantel basah dan sebuah kotak timah di balik lengannya. Tidak ada saksi mata selain bunyi roda gigi jam besar yang berdecit pelan di balik dinding kayu.',
      'Jarum panjang jam menara saat itu tinggal dua garis lagi menuju angka dua belas. Tepat ketika guntur pertama memecah cakrawala, sebuah tangan menyelipkan kotak timah ke celah sempit di belakang kaca buram, tepat di samping pendulum kuningan yang masih berayun.',
      'Kunci mekanik jam itu ditarik keluar. Detaknya terhenti. Pukul 17.00.',
      'Dua puluh delapan tahun kemudian, tidak ada seorang pun di kota pelabuhan ini yang ingat mengapa jam menara itu dibiarkan mati. Sebagian mengira mesinnya rusak dimakan karat angin laut. Sebagian lagi memilih tidak bertanya, karena di kota tua seperti ini, benda yang berhenti bergerak biasanya menyimpan sesuatu yang tidak ingin ditemukan.',
      'Hingga pada suatu Selasa pagi yang gerimis, Raka Mahendra menaiki tangga kayu menara itu dengan senter di tangan kanan dan buku catatan di tangan kiri.',
    ],
  },
  {
    id: 'chap-1',
    number: 1,
    slug: 'kota-dengan-payung-hitam',
    title: 'Bab 1: Kota dengan Payung Hitam',
    publishedAt: '2026-12-03',
    baseLikes: 64,
    authorNote:
      'Di bab ini kita mulai mengikuti sudut pandang Raka dan perkenalan pertamanya dengan Menara Pos Selatan.',
    content: [
      'Bau kertas lembap dan kayu jati tua menyambut Raka begitu pintu besi di lantai dasar menara pos berhasil dibuka dengan linggis kecil oleh petugas dinas bangunan.',
      '"Hati-hati di tangga lantai tiga, Mas," ujar Pak Harun, mandor proyek renovasi, sambil menyorotkan lampu kerja ke langit-langit yang penuh sarang laba-laba. "Kayunya masih kuat, tapi anak tangga ketujuh agak miring."',
      'Raka mengangguk singkat. Ia mengeluarkan masker kain dan sarung tangan katun dari tas kanvasnya. Sebagai pengarsip lepas yang sering disewa dinas kebudayaan, ia sudah terbiasa berhadapan dengan ruangan-ruangan yang dilupakan waktu.',
      'Tugasnya kali ini terdengar sederhana: mendata seluruh buku ekspedisi, stempel lama, serta surat-surat tak bertuan yang masih tertinggal di Menara Pos Selatan sebelum gedung itu dipugar bulan depan.',
      'Di lantai pertama, hanya ada meja loket marmer yang retak di sudutnya dan rak-rak besi kosong. Lantai kedua berisi tumpukan buku register dari tahun tujuh puluhan hingga pertengahan sembilan puluhan—sebagian sudah mengeras karena kelembapan.',
      'Namun saat Raka melangkah ke lantai tiga, tempat ruang mesin jam menara berada, udara terasa berbeda. Bukan hanya lebih dingin, tetapi seperti menyimpan gema langkah kaki lain.',
      'Di seberang jendela bundar yang menghadap langsung ke dermaga, seorang pria tua berdiri di trotoar basah sambil memegangi payung hitam. Padahal hujan baru saja reda menyisakan gerimis tipis. Pria itu menatap lurus ke arah jendela lantai tiga, seolah tahu persis di mana Raka berdiri.',
      'Ketika Raka berkedip untuk memastikan penglihatannya, pria berpayung hitam itu sudah berbalik dan menghilang di tikungan menuju Gang Cendana.',
    ],
  },
  {
    id: 'chap-2',
    number: 2,
    slug: 'laci-keempat-di-ruang-arsip',
    title: 'Bab 2: Laci Keempat di Ruang Arsip',
    publishedAt: '2026-12-05',
    baseLikes: 71,
    authorNote:
      'Kepingan misteri pertama muncul di balik kaca jam menara. Menurut kalian, siapa pemilik inisial D.M.?',
    content: [
      'Raka memutuskan mengabaikan sosok di trotoar itu untuk sementara dan memusatkan perhatian pada panel kayu di belakang mekanisme jam. Sesuai denah bangunan tahun 1954 yang ia bawa, ruang di balik muka jam seharusnya kosong—hanya cukup untuk perawatan roda gigi.',
      'Namun senter Raka menangkap pantulan logam yang tidak seharusnya ada di sana. Terselip di antara rangka besi dan kaca buram yang penuh embun kering, tergeletak sebuah kotak timah persegi panjang seukuran buku harian.',
      'Raka menahannya dengan hati-hati saat menariknya keluar. Debu tipis beterbangan di bawah sorot cahaya kuning senter. Di tutup kotak itu, tergores dua huruf kecil menggunakan benda tajam: D.M.',
      'Napanya tertahan sejenak. Inisial yang sama dengan nama mendiang ayahnya, Danu Mahendra, yang pernah bekerja sebagai kurir antar-kota sebelum menghilang tanpa jejak saat Raka masih duduk di bangku sekolah dasar.',
      '"Kebetulan," gumam Raka pelan, meski jemarinya mendadak terasa dingin saat membuka pengait kotak timah tersebut.',
      'Di dalamnya terdapat dua belas amplop berwarna merah marun gelap. Kertasnya tebal, bertekstur linen, dan seluruhnya masih tersegel rapat dengan lilin bening yang sudah menguning. Tidak ada perangko. Tidak ada cap pos resmi.',
      'Pada amplop teratas, tertulis satu nama dengan tinta biru yang nyaris pudar: Untuk Sinta Kirana — 14 November 1998.',
      'Raka membalik amplop itu berulang kali. Empat belas November 1998 adalah tanggal yang sama dengan malam ketika ayahnya terakhir kali terlihat meninggalkan rumah menuju dermaga.',
    ],
  },
  {
    id: 'chap-3',
    number: 3,
    slug: 'nama-yang-tidak-pernah-terdaftar',
    title: 'Bab 3: Nama yang Tidak Pernah Terdaftar',
    publishedAt: '2026-12-08',
    baseLikes: 85,
    authorNote:
      'Larasati masuk ke dalam cerita! Ada detail kecil di buku register yang menjadi petunjuk penting.',
    content: [
      'Malam harinya, Raka menemui Larasati di kedai kopi kecil di seberang kantor surat kabar kota. Di antara cangkir kopi tubruk dan dua map plastik berisi dokumen arsip, Larasati memeriksa amplop teratas tanpa menyentuh segel lilinnya.',
      '"Sinta Kirana..." Larasati mengetukkan ujung pulpen ke meja kayu. "Nama itu familier. Kalau tidak salah, dia pemilik Toko Buku Cendana—yang bangunan belandanya hampir roboh di dekat pasar pagi."',
      '"Kau yakin dia orang yang sama?" tanya Raka.',
      '"Di kota ini, tidak banyak orang bernama Sinta Kirana yang usianya cocok dengan tahun 1998," jawab Larasati sambil membuka laptopnya yang penuh stiker liputan. "Sebentar, aku punya salinan arsip koran lokal bulan November tahun itu."',
      'Cahaya layar menerangi wajah Larasati yang serius. Beberapa menit kemudian, ia memutar layar ke arah Raka. Di sana terpampang halaman koran pindaian bertanggal 16 November 1998: laporan singkat mengenai gangguan listrik di kawasan Dermaga Selatan akibat badai petir, serta penutupan sementara layanan pos malam.',
      '"Lihat bagian catatan kaki di berita sampingnya," tunjuk Larasati.',
      'Raka mencondongkan badan. Di kolom kecil di bawah berita cuaca, tertulis bahwa seluruh kiriman pos malam tanggal 14 November telah dipindahkan ke kantor pusat sebelum menara ditutup. Tidak ada catatan kehilangan. Tidak ada daftar surat tertunda.',
      '"Artinya," bisik Raka, "kedua belas surat ini memang tidak pernah masuk ke dalam buku register pos mana pun."',
      'Larasati mengangguk pelan. "Seseorang tidak berniat mengirimkannya lewat pos, Raka. Mereka menyembunyikannya di dalam jam menara supaya tidak pernah dibaca—atau supaya hanya ditemukan di waktu yang tepat."',
    ],
  },
  {
    id: 'chap-4',
    number: 4,
    slug: 'hujan-yang-mengingat',
    title: 'Bab 4: Hujan yang Mengingat',
    publishedAt: '2026-12-10',
    baseLikes: 93,
    authorNote:
      'Bab 4 membuka pintu menuju pertemuan dengan Sinta Kirana. Nantikan kelanjutan Bab 5 minggu depan!',
    content: [
      'Keesokan sorenya, hujan kembali turun tepat pukul empat. Raka berjalan menyusuri trotoar licin menuju Gang Cendana dengan kotak timah tersimpan rapat di dalam tasnya. Lonceng kuningan kecil di atas pintu Toko Buku Cendana berdenting lembut ketika ia mendorong daun pintu kayu yang cat hijaunya mulai mengelupas.',
      'Di dalam toko, aroma vanila dari kertas tua berpadu dengan wangi teh melati. Rak-rak buku menjulang hingga hampir menyentuh plafon, menyisakan lorong sempit yang hanya cukup untuk satu orang.',
      'Seorang perempuan paruh baya berkacamata tipis mendongak dari balik meja kasir. Rambutnya yang mulai beruban disanggul rapi dengan tusuk kayu.',
      '"Selamat sore. Cari buku tertentu, Nak?" suaranya hangat, namun matanya sempat tertuju pada jas hujan Raka yang meneteskan air ke lantai keramik.',
      '"Selamat sore, Bu. Saya Raka," katanya sambil melangkah mendekat. "Saya sedang mengerjakan pendataan arsip di Menara Pos Selatan."',
      'Senyum di wajah perempuan itu membeku sepersekian detik. Tangannya yang sedang merapikan pembatas buku berhenti di udara.',
      '"Menara Pos Selatan sudah lama tutup," ucapnya pelan.',
      '"Benar, Bu. Kemarin saya menemukan kotak ini di balik kaca jam menara," Raka mengeluarkan satu amplop merah marun dari map plastiknya dan meletakkannya di atas meja kasir. "Di depannya tertulis nama Ibu. Sinta Kirana."',
      'Untuk waktu yang lama, tidak ada suara apa pun di dalam toko selain rintik hujan yang mengetuk kaca jendela. Sinta Kirana menatap amplop itu seolah melihat hantu dari masa lalu yang sudah bertahun-tahun ia coba lupakan.',
      'Jari-jarinya bergetar pelan saat menyentuh sudut kertas linen tersebut. "Tulisan tangan ini..." bisiknya nyaris tak terdengar. "Kau mendapatkannya dari mana?"',
      '"Dari balik jam yang berhenti di pukul lima," jawab Raka. "Bolehkah saya tahu... siapa yang seharusnya menulis surat ini untuk Ibu?"',
      'Sinta menutup matanya sejenak sebelum menarik napas panjang. "Orang yang berjanji akan kembali sebelum hujan bulan November berakhir, Nak. Dan namanya... bukan Danu Mahendra."',
    ],
  },
];

export const INITIAL_CHAPTER_COMMENTS = {
  'chap-0': [
    {
      id: 'c-1',
      name: 'Alya Putri',
      content:
        'Atmosfer prolognya kerasa banget! Deskripsi menara pos dan jam yang berhenti pukul 5 bikin langsung penasaran.',
      createdAt: '2026-12-02T09:15:00.000Z',
    },
    {
      id: 'c-2',
      name: 'Bagas Prakoso',
      content: 'Baru prolog aja udah berasa vibe misteri kota tuanya.',
      createdAt: '2026-12-02T14:40:00.000Z',
    },
  ],
  'chap-1': [
    {
      id: 'c-3',
      name: 'Niken Sari',
      content:
        'Pria berpayung hitam di trotoar itu pasti Pak Darmanto ya? Merinding pas dia langsung menghilang.',
      createdAt: '2026-12-04T11:20:00.000Z',
    },
  ],
  'chap-4': [
    {
      id: 'c-4',
      name: 'Dimas Pratama',
      content:
        'Plot twist di kalimat terakhir bab 4! Jadi penasaran siapa sebenarnya pengirim suratnya.',
      createdAt: '2026-12-11T08:05:00.000Z',
    },
  ],
};

export const INITIAL_NOVEL_REVIEWS = [
  {
    id: 'nrev-1',
    name: 'Alya Putri',
    rating: 5,
    comment:
      'Gaya bahasanya tenang tapi penuh teka-teki. Setiap akhir bab selalu bikin ingin langsung klik bab berikutnya.',
    createdAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'nrev-2',
    name: 'Fajar Ramadhan',
    rating: 5,
    comment:
      'Setting kota pelabuhan dan toko buku tuanya terasa sangat hidup. Pengalaman bacanya juga nyaman banget di mode malam.',
    createdAt: '2026-12-11T07:30:00.000Z',
  },
];
