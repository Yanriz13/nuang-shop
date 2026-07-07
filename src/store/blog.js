import { reactive } from 'vue'

export const blogStore = reactive({
  posts: [
    {
      id: 1,
      type: 'video',
      videoUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c022fcf171a4f0b9d9cbef45&profile_id=139&oauth2_token_id=57447761',
      coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800',
      title: 'GRAND OPENING SHOWROOM: BUTIK UTAMA YR DI SENAYAN CITY JAKARTA',
      excerpt: 'Kunjungi showroom eksklusif kami untuk merayakan peresmian butik utama YR Indonesia. Temukan penawaran spesial pembukaan butik.',
      content: `Kami dengan bangga mengumumkan pembukaan butik utama (flagship store) YR Indonesia terbaru yang berlokasi di Senayan City Mall Lantai 1, Jakarta.

Butik ini hadir dengan konsep arsitektur minimalis modern yang memadukan keindahan material alami dengan sentuhan aksen emas mewah yang mencerminkan esensi dari logo YR. Di butik ini, Anda dapat mencoba secara langsung koleksi signature kami secara eksklusif.

Dalam rangka peresmian butik, dapatkan suvenir eksklusif YR minimalis untuk setiap pembelian minimal Rp 2.500.000 (selama persediaan masih ada) dan nikmati layanan Personal Stylist gratis dari Head Stylist kami, Siti Rahma. Kunjungi butik kami pada akhir pekan ini dan nikmati sajian minuman spesial dalam suasana luxury yang intim.`,
      category: 'Exhibition',
      date: 'JULY 6, 2026',
      author: 'aria.permana',
      likes: 1240,
      comments: [
        { username: 'budi.santoso', text: 'Tempatnya keren banget, sukses grand opening-nya! 🙌' },
        { username: 'clara_putri', text: 'Wah besok weekend harus mampir ke Senayan City nih.' },
        { username: 'dian.style', text: 'Koleksi gold polo-nya sudah ready di store ini kak?' }
      ]
    },
    {
      id: 2,
      type: 'carousel',
      mediaList: [
        'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800',
        'https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=800',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800'
      ],
      title: 'GOLD EXCLUSIVE: DISKON PROMO 15% UNTUK PELANGGAN BARU KAMI',
      excerpt: 'Daftarkan email Anda sekarang di newsletter YR Style untuk mendapatkan kode kupon belanja perdana eksklusif senilai 15% tanpa minimal transaksi.',
      content: `Di YR Style, kami percaya bahwa kenyamanan dan kemewahan minimalis harus dirasakan oleh semua orang. Oleh karena itu, kami memberikan apresiasi khusus untuk Anda yang baru bergabung dalam perjalanan gaya kami.

Dapatkan diskon instan 15% untuk pembelanjaan pertama Anda baik melalui situs resmi kami maupun di butik offline. Cukup masukkan email Anda pada form newsletter di bagian bawah halaman utama, dan kode promo unik akan otomatis dikirimkan ke kotak masuk email Anda.

Promo ini berlaku untuk seluruh item reguler, termasuk koleksi terbaru kami seperti YR Tech Mesh Runner dan YR Luxury Varsity Jacket Set. Bergabunglah sekarang juga dengan keluarga besar YR Style.`,
      category: 'Promo',
      date: 'JULY 5, 2026',
      author: 'dewi.lestari',
      likes: 852,
      comments: [
        { username: 'rahma.yanti', text: 'Udah daftar dan langsung dapet kodenya, thank you! 😍' },
        { username: 'johan_d', text: 'Promo diskonnya berlaku di store offline juga kan?' },
        { username: 'anita_sari', text: 'Bahannya juara banget emang YR Style!' }
      ]
    },
    {
      id: 3,
      type: 'video',
      videoUrl: 'https://player.vimeo.com/external/485642646.sd.mp4?s=086f68bb6e8a4a5840d0f5ee83b4b88dcdbfd1d3&profile_id=165&oauth2_token_id=57447761',
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800',
      title: 'YR EXHIBITION: SARTORIAL ART DI JAKARTA FASHION WEEK 2026',
      excerpt: 'Mengintip instalasi seni minimalis YR bertajuk "Timeless Refined You" di JFW 2026. Menampilkan perpaduan busana dan detail pinstripe emas.',
      content: `YR Indonesia turut meramaikan pagelaran busana terbesar, Jakarta Fashion Week (JFW) 2026. Tahun ini, kami hadir dengan instalasi seni dan eksibisi bertajuk "Timeless. Refined. You." yang bertempat di Fashion Tent JFW.

Eksibisi ini menampilkan 10 karya adibusana (haute couture) edisi terbatas dari perancang kami, Marcus Chen. Setiap helai busana dirajut menggunakan benang organik terbaik dengan siluet boxy berkarakter kuat, serta diperindah dengan jahitan emas yang menyatu indah dengan logo monograf YR yang ikonik.

Instalasi ini terbuka untuk umum mulai tanggal 12 hingga 18 Juli 2026. Datang dan saksikan secara langsung bagaimana material serat ramah lingkungan bertransformasi menjadi karya seni mode yang bernilai tinggi. Kami juga menyediakan photo booth khusus dengan latar bertema kemewahan pinstripe emas.`,
      category: 'Exhibition',
      date: 'JUNE 28, 2026',
      author: 'marcus.chen',
      likes: 2105,
      comments: [
        { username: 'hendra_w', text: 'Instalasi seni yang luar biasa. Sangat menginspirasi.' },
        { username: 'fanny.lia', text: 'Karya Marcus Chen emang ga pernah gagal! 🌟' },
        { username: 'bima_putra', text: 'Keren parah pinstripe emasnya!' }
      ]
    },
    {
      id: 4,
      type: 'carousel',
      mediaList: [
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800'
      ],
      title: 'EXCLUSIVES: INTRODUCING THE CURATED OUTFITS APPAREL PACKS',
      excerpt: 'Edisi Terbatas: Koleksi outfit set lengkap YR kini hadir dengan harga spesial. Kombinasi jaket, kaos, dan sepatu dalam satu paket luxury.',
      content: `Untuk memudahkan Anda menyusun lemari pakaian minimalis yang berkelas, tim stylist kami merilis Curated Outfit Sets edisi terbatas.

Setiap paket look dirancang secara cermat oleh Siti Rahma untuk menciptakan harmoni visual sempurna. Sebagai contoh, "YR Varsity Jacket Outfit Set" memadukan Varsity Jacket hitam-emas legendaris dengan jeans premium hitam dan sneakers YR Signature Leather. Dengan membeli satu paket lengkap, Anda mendapatkan keuntungan harga khusus yang lebih hemat dibandingkan pembelian satuan.

Koleksi ini diproduksi dalam jumlah sangat terbatas untuk menjaga eksklusivitas pemakainya. Dapatkan sekarang di butik Senayan City atau melalui platform online kami. Nikmati gratis ongkos kirim ke seluruh kota besar di Indonesia.`,
      category: 'Collection',
      date: 'JUNE 15, 2026',
      author: 'siti.rahma',
      likes: 1842,
      comments: [
        { username: 'andi_su', text: 'Varsity jacket-nya keren banget! Auto-buy.' },
        { username: 'kartika.d', text: 'Hemat banyak kalau beli langsung satu set.' },
        { username: 'widya_s', text: 'Modelnya minimalis dan berkelas.' }
      ]
    }
  ]
})
