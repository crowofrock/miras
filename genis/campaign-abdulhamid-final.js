// II. Abdülhamid hikâyesinin kararlara göre değişen parçaları: tavır, yankı, final ve miras resimleri.
// Kararlar "sahne.yön" biçiminde anılır (ör. "ab_okul.right"); "@temkin" o anki baskın tavırdır.

export const TAVIR = {
  sefkat: { name: "Şefkatli", title: "Baba Hünkâr", light: true, about: "İnsanı devletten önce görürsünüz.",
    final: "Size “Baba Hünkâr” dediler. Bir çocuğun ateşi, bir askerin bacağı, bir annenin dilekçesi sizi büyük devletlerin notasından daha çok uykusuz bıraktı. Merhametiniz her derde yetmedi. Ama kapınızı çalanlar bunu bilir: Kapı açıldı." },
  temkin: { name: "Temkinli", title: "Yıldız’ın Uykusuz Bekçisi", light: false, about: "Tehlikeyi herkesten önce ararsınız.",
    final: "Size “Yıldız’ın Uykusuz Bekçisi” dediler. Her mektubu iki kez okudunuz, her kapıyı üç kez kilitlediniz. Belki de bu yüzden hayatta kaldınız. Ama kilitli bir kapı iki tarafa da kapalıdır; dışarıda kimin beklediğini çoğu zaman göremediniz." },
  yenilik: { name: "Yenilikçi", title: "Okulların Padişahı", light: true, about: "Geleceği okulda, rayda ve telgrafta ararsınız.",
    final: "Size “Okulların Padişahı” dediler. Ray, telgraf teli, mikroskop ve kara tahta bıraktınız. Okuttuğunuz çocuklar büyüdü; bir kısmı size karşı çıktı. Bu, bir okulun başarabileceği en zor şeydi: Kendi başına düşünen insan yetiştirmek." },
  gurur: { name: "Gururlu", title: "Eğilmeyen Sultan", light: false, about: "Onurunuzdan pay vermezsiniz.",
    final: "Size “Eğilmeyen Sultan” dediler. Elçiler sesini yükselttiğinde siz alçaltmadınız; sadece sustunuz. Başınız hep dikti. Dik duran bir baş uzağı iyi görür. Ayağının dibindekini görmesi ise daha zordur." }
};

// Yüzün yaşı: 1884'e kadar genç, 1908'e kadar olgun, sonra yaşlı.
export const FACE_YEARS = [1884, 1908];

// Sahne açıldığında, eski bir karara göre metnin altına gelen söz. İlk uyan satır gösterilir.
export const ECHOES = {
  ab_surgun: [["ab_soz.left", "Midhat Paşa haber yolladı: “Sözünü tuttu, ben de sözümde dururum.”"], ["ab_soz.right", "Midhat Paşa haber yolladı: “İlk gün doktor raporu istemişti. Bana hiç güvenmedi.”"]],
  ab_ilkmeclis: [["ab_surgun.right", "Bir sandalye boş. Kimse Midhat Paşa’nın adını söylemiyor."], ["ab_surgun.left", "Midhat Paşa ön sırada oturuyor. İlk alkışı o başlatıyor."], ["ab_anayasa.left", "Milletvekilleri çıkarttığınız maddeyi konuşuyor. Size güvenen gözler görüyorsunuz."]],
  ab_plevne: [["ab_savas.right", "Aylar önce sizi alkışlayan kalabalık bugün sarayın önünde sessiz bekliyor."], ["ab_savas.left", "Savaşı önlemeye çalıştınız. Tarih, denemeyi zafer saymıyor."]],
  ab_gocmen: [["ab_plevne.left", "Kalabalıkta bir kadın, gönderdiğiniz son yedeklerdeki oğlunu soruyor."], ["ab_plevne.right", "Kalabalıkta bir asker size bakıyor. Ateşkes istediğiniz için hayatta."]],
  ab_yildiz: [["ab_perestu.right", "Bunu ilk Perestu Kadın duymuştu. “Gözün kulağın olurum demiştim,” diye fısıldadı."], ["ab_perestu.left", "Perestu Kadın hiçbir şey sormadı. Yalnız elinizi tuttu."]],
  ab_kibris: [["ab_yildiz.right", "Layard duvarların yükseldiğini fark etti: “Güzel bahçe, Majeste. Biraz yüksek.”"]],
  ab_dava: [["ab_surgun.right", "Onu ilk gönderen de sizdiniz. Rıhtımdaki bavulu hatırlıyorsunuz."], ["ab_surgun.left", "Bir zamanlar onu görevinde tutmuştunuz. Şimdi dosyası masanızda."]],
  ab_okul: [["ab_gocmen.left", "Listedeki ilk okul, konaklarda ağırladığınız göçmen çocukları için."], ["ab_gocmen.right", "İlk istek, kurduğunuz göçmen köylerinden geldi: “Evimiz oldu, okulumuz da olsun.”"]],
  ab_kuduz: [["@yenilik", "Zoeros Paşa gülümsüyor: “Siz zaten evet diyeceksiniz efendim.”"], ["@temkin", "Zoeros Paşa bütün hesapları önceden hazırlamış. Soracağınızı biliyor."]],
  ab_ertugrul: [["ab_kibris.right", "Donanma Kıbrıs’tan beri Haliç’te. Denizciler açık denizi özledi."]],
  ab_foto: [["ab_okul.right", "En üstteki fotoğrafta, açtığınız okulun ilk öğrencileri var."], ["ab_okul.left", "Albümde çok kışla var. Okul sayfaları ince kalmış."]],
  ab_gece: [["ab_tiyatro.left", "“Baba, sen oyunun sonunu değiştirmiştin. Rüyamı da değiştirsene.”"], ["ab_tiyatro.right", "“Baba, oyundaki kadın rüyama girdi. Sen neden kurtarmadın?”"]],
  ab_atolye: [["ab_gece.left", "Tezgâhın altında Ayşe için yonttuğunuz küçük bir at duruyor."], ["ab_gece.right", "Kapıda nöbetçi var. Artık atölyenizde bile yalnız değilsiniz."]],
  ab_hatice: [["ab_kuduz.right", "Kuduzu yenen doktorlarınız var. Kuşpalazına karşı ellerinde bir şey yok."]],
  ab_kayser: [["ab_foto.right", "Wilhelm albümünüzü görmüş: “Bunları Avrupa’da kimse bilmiyor,” diyor."], ["ab_foto.left", "Wilhelm okulları görünce şaşırdı: “Bunları neden kimseye anlatmadınız?”"]],
  ab_etfal: [["ab_gece.left", "Ayşe de geldi. Yonttuğunuz tahta atı bir hasta çocuğa verdi."], ["@sefkat", "Bir çocuk elinizi tuttu ve bırakmadı. Program yarım saat gecikti."]],
  ab_hicaz: [["ab_kayser.right", "Alman mühendisler teklif verdi. Siz bu hattın kendi paranızla yapılmasını istiyorsunuz."]],
  ab_herzl: [["ab_borc.right", "Borç anlaşmasını imzaladığınız günü hatırlıyorsunuz. Her teklifin arkasında bir bedel vardı."], ["ab_kibris.right", "Aklınıza Kıbrıs geldi. O da “geçici” diye istenmişti."]],
  ab_jurnal: [["ab_perestu.right", "Artık gözünüz kulağınız yalnız anneniz değil. Yüzlerce kişi."], ["@temkin", "Mektupların kokusunu tanıyorsunuz. Geceleri en çok onlar uyutmuyor."]],
  ab_ogrenci: [["ab_okul.right", "Okulun açılış fotoğrafında, en öndeki küçük çocuk o."], ["ab_jurnal.right", "Onu ihbar eden mektup masanızda. Yazan, oda arkadaşı."], ["ab_jurnal.left", "Bu kez mektup yok. Kelimeyi bütün okul görmüş."]],
  ab_bomba: [["ab_yildiz.left", "Yıllarca halkın içine çıktınız. Bombayı kuranlar da her cuma sizi izledi."], ["ab_yildiz.right", "Bunca yüksek duvardan sonra, tehlike yine kapının önündeydi."]],
  ab_kardes: [["ab_bomba.right", "Bombadan sonra ilk geçmiş olsun notu Reşad’dan gelmişti."]],
  ab_hurriyet: [["ab_ogrenci.left", "Telgraflardan birinde tanıdık bir ad var: Doktor Rıfat. “Vuruşmak istemiyoruz,” diye yazmış."], ["ab_ogrenci.right", "Telgraflardan birinde tek kelime var: “Hürriyet.” El yazısı tanıdık."]],
  ab_meclis30: [["ab_kursu.left", "Yirmi yıl önce hesap verdiğiniz o genç vekil bugün en ön sırada, saçları ağarmış."], ["ab_kursu.right", "Yirmi yıl önce sizi eleştiren vekil bugün de kürsüde. Bu kez salonda kalıyorsunuz."]],
  ab_31mart: [["@temkin", "Otuz yıl bu geceye hazırlandınız. Gece geldiğinde hiçbir kilit işe yaramıyor."], ["@sefkat", "Askerlerin çoğu çocuk yaşta. Birinin eli titriyor."]],
  ab_hal: [["ab_saat.right", "Aynı saatte, diktirdiğiniz bütün kuleler çalıyor."], ["ab_atolye.right", "Gözünüz, kendi elinizle yaptığınız dolaba takılıyor."]],
  ab_tren: [["ab_kayser.right", "Vagonun penceresinde Alman fabrikasının adı var. Aklınıza Wilhelm geliyor."], ["ab_hicaz.right", "Hicaz’a tren götürmüştünüz. Hiç binmemiştiniz."]],
  ab_alatini: [["ab_etfal.right", "Bir subay alçak sesle konuştu: “Kardeşim sizin hastanenizde iyileşti efendim.”"], ["ab_etfal.left", "Bir subay alçak sesle konuştu: “Kızım Şişli’deki hastanede doğruldu efendim.”"]],
  ab_selanik: [["ab_alatini.right", "Bağışladığınız parayla donatılan alaylar şimdi geri çekiliyor."]],
  ab_bogaz: [["ab_ziyaret.left", "Reşad’dan bir not geldi: “Sen ne dersen ben onu yapacağım, ağabey.”"], ["@gurur", "Talat Bey cevabınızı biliyor gibi. Yine de soruyor."]],
  ab_koltuk: [["ab_gocmen.right", "Hasan, 1878’de kurdurduğunuz göçmen köyünde doğmuş."], ["ab_okul.right", "Hasan’ın elinde bir mektup var. Okumayı sizin açtığınız okulda öğrenmiş."]],
  ab_hatira: [["ab_ogrenci.left", "Masada bir mektup daha var. Doktor Rıfat yazmış: “Kapıda dönüp verdiğim selam hâlâ geçerli.”"], ["ab_koltuk.left", "Dışarıdan tak, tak, tak sesi geliyor. Hasan rıhtımda yürüyor."], ["ab_koltuk.right", "Odada yeni bir sandalye var. Altına “Hasan” yazılmış."]]
};

// Finaldeki "Ardınızda kalanlar": [sahne, sol karar yazısı, sağ karar yazısı]. Resim: assets/miras/<ad>-left|right.jpg
export const LEGACY = [
  ["gocmen", "ab_gocmen", "Konaklarda ısınan çocuklar büyüdü ve İstanbullu oldu.", "Göçmenlerin ektiği tarlalar bugün hâlâ sürülüyor."],
  ["eser", "ab_eser", "Heykeller uzak müzelerde. Altlarında sizin toprağınızın adı yazıyor.", "Taşlar evinde kaldı. Müzenin kapısı her sabah açılıyor."],
  ["okul", "ab_okul", "Kışlalar doldu. Köydeki okulun kapısı kapalı kaldı.", "İlk mezunlar diplomalarını kaldırdı. İçlerinden biri sizi eleştirecek."],
  ["kuduz", "ab_kuduz", "Eski hastaneler onarıldı. Aşı ise yıllar sonra geldi.", "Bir köy çocuğu aşı oldu ve evine yürüyerek döndü."],
  ["ertugrul", "ab_ertugrul", "Ertuğrul Haliç’te yaşlandı. Denizciler akşam evine gitti.", "Japonya’da bir kayalıkta, dönmeyen denizciler için anıt var."],
  ["album", "ab_foto", "Fotoğraflar kilitli dolapta sarardı. Kimse sizi sizden dinlemedi.", "Uzak bir kütüphanede biri hâlâ o öğrencilerin yüzüne bakıyor."],
  ["atolye", "ab_atolye", "Yaşlı bir kadın, cevap bulan dilekçesini ömrü boyunca sakladı.", "Sedefli dolap müzede. Altında ne savaş yazıyor ne taht: “Yapan: Abdülhamid.”"],
  ["dogu", "ab_dogu", "Bazı suçlular yargılandı. Ölenler geri gelmedi; ama biri adlarını sordu.", "Köyler sustu. Bir mum yandı. Bu sessizlik adınızın yanından hiç ayrılmadı."],
  ["hatice", "ab_hatice", "Selviler arasındaki küçük camide Hatice’nin adı anılıyor.", "Hatice büyümedi. Hastanesinde binlerce çocuk büyüdü."],
  ["hicaz", "ab_hicaz", "Buğday trenle indi. Anadolu’da o kış daha az ev aç kaldı.", "İlk tren Medine’ye girdi. Yaşlı bir hacı raylara dokunup ağladı."],
  ["jurnal", "ab_jurnal", "Mektuplar yandı. Kimin kimi ihbar ettiğini artık kimse bilmeyecek.", "Bir evde akşam yemeğinde bir sandalye hep boş kaldı."],
  ["kardes", "ab_kardes", "Reşad’la içtiğiniz kahvenin hatırı uzun sürdü.", "Reşad’ın perdesi kapalı kaldı. Siz de onun gölgesine baktınız."]
];

// Her finalin aydınlık ve gölgeli kapanışı. Şefkat ve yenilik ağır basarsa ilki, temkin ve gurur ağır basarsa ikincisi gelir.
export const CLOSINGS = {
  ab_open_end: ["O gün salondan çıkarken genç bir vekil kapıyı size tuttu. “Buyurun efendim,” dedi, “birlikte çıkalım.”", "Ama salon hiçbir zaman tam dolmadı. Meclisi açık tuttunuz; güvenmeyi ise öğrenemediniz. Son oturumda sıraların yarısı boştu."],
  ab_abdicated_end: ["Çiftlik yolunda torununuz elinizi tuttu. “Dede, artık padişah değil misin?” diye sordu. “Hayır,” dediniz. Yıllar sonra ilk kez rahat bir nefes aldınız.", "Geceleri fenerle bahçeye çıktınız. Kimse sizi beklemiyordu, kimse sizden korkmuyordu. Hangisinin daha ağır geldiğini kimseye söylemediniz."],
  ab_resisted_end: ["Sabaha karşı iki taraf da silahını yere bıraktı. Bir asker, vurduğu askerin yarasını sardı. Son emriniz bu oldu: “Önce yaralılar.”", "Duman dağılınca merdivenin başında tek başınaydınız. Kapıyı korumuştunuz. İçeride korunacak kimse kalmamıştı."],
  ab_stayed_end: ["Balkonun altında komşular toplandı. Müslüman, Yahudi, Hristiyan… Bir kadın seslendi: “Gitmediğin için sağ ol.”", "Beyaz gemi ufukta küçüldü. Bahçe boşaldı. O akşam yağmur, sizinle Selanik arasında kalan son konuşmaydı."],
  ab_anatolia_end: ["Köylüler önünüze ekmek ve su koydu. Yaşlı bir adam sordu: “Sen kimsin efendi?” Düşündünüz. “Misafirim,” dediniz.", "Toz fırtınasında arkanıza baktınız. İstanbul görünüyor gibiydi. Göz kırptınız, yok oldu. Yol önünüzde uzayıp gidiyordu."],
  ab_memoir_end: ["Son sayfaya şunu yazdırdınız: “Beni sevin diye anlatmadım. Aynı kapıya gelirseniz, hangi basamağın kırık olduğunu bilin.”", "Defterin son sayfasını boş bıraktınız. Orada söylemediğiniz bir ad vardı. Doktorunuz sordu. Siz mumu üflediniz."],
  ab_brother_end: ["Cebinde sizin yonttuğunuz küçük bir at vardı. Güneş doğarken onu avucunda sıktı ve gülümsedi.", "Banktaki yerinize baktı, sonra denize. İki kardeş birbirini bulmuştu; yalnız çok geç bulmuştu."],
  ab_real_end: ["Kar durdu. Pencerelerden kadınlar çiçek attı. Biri yanındaki çocuğa fısıldadı: “Bunu iyi hatırla. Bir devir geçiyor.”", "Kar akşama kadar yağdı. Kalabalık sustu. Sizi sevenler de sizden korkanlar da aynı lambanın ışığında yürüdü."]
};
