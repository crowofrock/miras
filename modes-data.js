// Oyun kiplerinin verisi: tarihsel seçim etiketleri, başlangıçlar, meydan okumalar, soru havuzu.

// Gerçek tarihte hangi yolun izlendiği açıkça söylenebilen kartlar. Tartışmalı ya da
// bütünüyle karşı-olgusal sahneler bilerek dışarıda bırakıldı.
const L = "left", R = "right";
export const HISTORICAL = {
  hurriyet: R, sabahaddin: R, jurnals: R, bulgaria_bosnia: L, march_31: R, army_politics: R,
  march31_tribunal: R, public_debt: L, crete_crisis: R, tripoli: R, turk_ocagi: L, itilaf_opposition: R,
  balkan_league: L, babiali: R, babiali_nazim_case: R, shevket_assassination: R, edirne: R,
  west_thrace_treaty: L, special_org: R, liman_mission: L, national_economy: R, british_battleships: R,
  cavid_entente_mission: R, alliance_1914: R, war_cabinet: R, goben: R, special_org_reorganization: R,
  capitulations: R, black_sea: R, sarıkamis_council: R, sarıkamis: R, sarıkamis_execution: R, sinai: R,
  sar_disaster_report: R, dardanelles: R, gallipoli_land: R, italy_choice_1915: R, sinai_rush_result: L,
  gallipoli_resist_result: R, cemal_syria_power: R, gallipoli_aftermath: R, erzurum_winter_1916: R,
  kut: L, arab_revolt: L, wartime_economy: R, yakup_cemil_plot: L, galicia: R, baghdad: L, us_entry: R,
  peace_1917: L, mustafa_halep_report: R, balfour: R, brest_litovsk: R, caucasus_expansion_result: L,
  damascus_fate: L, mudros: L, aleppo_after_damascus: L, leaders_escape: R, occupation_istanbul: R,
  paris_izmir_decision: R, izmir: R, samsun: R, erzurum_sivas: R, ali_galip_plot: L, sivas_mandate: L,
  amasya_protocol: L, misak: R, tbmm: R, sevres: R, eastern_front: R, soviet_ankara_terms: L,
  regular_army: R, inonu: L, london_conference: L, regular_army_result: L, talat_berlin: R, soviet_gold: R,
  france_cilicia_policy: L, enver_return_bid: L, greek_ankara_plan: L, sakarya: R, allied_split: L,
  ankara_agreement: L, cemal_tiflis: R, great_offensive: R, enver_basmachi: R, mudanya: L, sultanate: R,
  lausanne: R, republic_1923: R, sheikh_said: R
};

// Sivil felaketleri anlatan sahneler. Bunlar hiçbir kipte puana, tahmine ya da rastgele desteye girmez;
// "Tarihin İzinde" kipinde yalnız tanıklık kartı olarak gösterilir.
export const SOLEMN = {
  van_civilians: R, april24: L, tehcir: L, emval: L, kocgiri: L, izmir_fire: L, population_exchange: L
};

// Metni önceki bir karara gönderme yapan kartlar, bağlamı olmayan kısa destelerde kullanılmaz.
export const NEEDS_CONTEXT = new Set([
  "sinai_rush_result", "gallipoli_resist_result", "aleppo_after_damascus", "regular_army_result",
  "caucasus_expansion_result", "sar_disaster_report", "sarıkamis_execution", "sarıkamis", "gallipoli_aftermath",
  "babiali_nazim_case", "west_thrace_treaty", "enver_return_bid", "special_org_reorganization"
]);

export const TRACE_BOOKS = [
  { id: "1", title: "Birinci bölüm", years: "1908–1914", art: 7, from: [1908, 7], to: [1914, 6], text: "Meşrutiyet’in ilanından Dünya Savaşı’na kadar." },
  { id: "2", title: "İkinci bölüm", years: "1914–1918", art: 3, from: [1914, 7], to: [1918, 10], text: "Birinci Dünya Savaşı yılları." },
  { id: "3", title: "Üçüncü bölüm", years: "1918–1925", art: 15, from: [1918, 11], to: [1925, 12], text: "İşgalden Millî Mücadele’ye ve cumhuriyete." }
];

export const TRACE_RANKS = [
  [90, "Tarih Ustası", "Neredeyse her kararı bildiniz."],
  [75, "Usta Okur", "Bu dönemi çok iyi biliyorsunuz."],
  [55, "Meraklı Okur", "Çoğunu bildiniz. Yanıldıklarınız genellikle dönemin en tartışmalı kararları."],
  [0, "Yeni Başlayan", "Bu kez az bildiniz. Yanıldığınız kararların doğrusu yukarıda; bir daha deneyin."]
];

const M = (legitimacy, army, treasury, diplomacy) => ({ legitimacy, army, treasury, diplomacy });
export const SCENARIOS = [
  {
    id: "1913", title: "Baskın Gecesi", from: "babiali", when: "Ocak 1913 · İstanbul", metrics: M(41, 38, 34, 33),
    text: "Balkan Savaşı kaybediliyor ve Edirne kuşatıldı. Hükûmeti silahla devirecek misiniz?",
    intro: [
      { date: "Ekim 1912 · Rumeli", title: "Dört devlet birden saldırdı", text: "Karadağ, Sırbistan, Bulgaristan ve Yunanistan birlikte saldırdı. Askerlerin bir kısmı evine gönderilmişti. Rumeli birkaç haftada kaybedildi.", art: 14 },
      { date: "Kasım 1912 · Çatalca", title: "Savaş İstanbul’un kapısında", text: "Bulgar ordusu Çatalca’da durduruldu. İstanbul’un camileri göçmenlerle doldu. Selanik savaşılmadan teslim edildi.", art: 6 },
      { date: "Ocak 1913 · İstanbul", title: "Edirne bırakılacak mı?", text: "Büyük devletler Edirne’yi bırakmanızı istiyor. Hükûmet cevap hazırlıyor. Enver ve Talat ise bir baskın planlıyor.", art: 7 }
    ]
  },
  {
    id: "1914", title: "Savaşın Eşiğinde", from: "british_battleships", when: "Temmuz 1914 · İstanbul", metrics: M(46, 47, 36, 44),
    text: "Avrupa savaşa giriyor. Tarafınızı seçecek misiniz, yoksa savaşın dışında mı kalacaksınız?",
    intro: [
      { date: "28 Haziran 1914 · Saraybosna", title: "Savaşı başlatan suikast", text: "Avusturya-Macaristan veliahdı öldürüldü. Avrupa devletleri birbirini tehdit etmeye başladı.", art: 8 },
      { date: "Temmuz 1914 · İstanbul", title: "Yalnız kalma korkusu", text: "Osmanlı’nın müttefiki yok. Hükûmet, savaş çıkarsa ülkenin paylaşılacağından korkuyor. Parası ödenen iki savaş gemisi de Britanya’da bekliyor.", art: 26 },
      { date: "Temmuz 1914 · Tarabya", title: "Enver’in gizli görüşmesi", text: "Savaş Bakanı Enver, Alman elçisiyle gizlice görüşüyor. Bakanların çoğunun bundan haberi yok.", art: 11 }
    ]
  },
  {
    id: "1915", title: "Çanakkale Önünde", from: "dardanelles", when: "Mart 1915 · Çanakkale", metrics: M(43, 41, 28, 34),
    text: "Sarıkamış’ta bir ordu kaybedildi. Şimdi düşman donanması Çanakkale’de. Boğaz’ı savunun.",
    intro: [
      { date: "Ocak 1915 · Allahuekber Dağları", title: "Karda kaybolan ordu", text: "Sarıkamış’ta on binlerce asker soğuktan ve savaştan öldü. Gazeteler bunu yazmıyor.", art: 25 },
      { date: "Şubat 1915 · Çanakkale", title: "Düşman gemileri geldi", text: "Britanya ve Fransa gemileri Boğaz’ın girişini topa tutuyor. Cephane az. Hükûmet, Eskişehir’e taşınmaya hazırlanıyor.", art: 26 },
      { date: "Mart 1915 · Çanakkale", title: "Nusret’in mayınları", text: "Küçük Nusret gemisi gece Boğaz’a yirmi altı mayın bıraktı. Düşmanın bundan haberi yok.", art: 3 }
    ]
  },
  {
    id: "1918", title: "Savaşın Sonu", from: "german_collapse", when: "Eylül 1918 · İstanbul", metrics: M(33, 32, 21, 31),
    text: "Müttefikleriniz yeniliyor. Ateşkesi imzalayacak mısınız, yoksa savaşı sürdürecek misiniz?",
    intro: [
      { date: "Temmuz 1918 · İstanbul", title: "Yeni padişah", text: "Mehmed Reşad öldü, Vahdeddin tahta çıktı. Yeni padişah hükûmete güvenmiyor.", art: 30 },
      { date: "Eylül 1918 · Filistin", title: "Cephe yarıldı", text: "Britanya süvarileri Filistin’deki cepheyi yardı. Ordumuz kuzeye çekiliyor. Şam yolu açık.", art: 24 },
      { date: "Eylül 1918 · Makedonya", title: "Bulgaristan çekiliyor", text: "Bulgaristan ateşkes istedi. Almanya’yla kara bağlantınız kesiliyor. Düşman İstanbul’a yürüyebilir.", art: 2 }
    ]
  },
  {
    id: "1919", title: "Samsun’a Çıkış", from: "samsun", when: "Mayıs 1919 · Samsun", metrics: M(36, 30, 20, 27),
    text: "İzmir işgal edildi. Mustafa Kemal Paşa Samsun’a çıkıyor. İstanbul’u mu, milleti mi dinleyecek?",
    intro: [
      { date: "Kasım 1918 · İstanbul", title: "İşgal gemileri Boğaz’da", text: "İşgal donanması İstanbul’a geldi. Mustafa Kemal Paşa aynı gün şehre döndü ve bu gemileri gördü.", art: 26 },
      { date: "15 Mayıs 1919 · İzmir", title: "İzmir işgal edildi", text: "Yunan ordusu İzmir’e çıktı. Haber telgrafla Anadolu’ya yayıldı. Halk meydanlarda toplanıyor.", art: 16 },
      { date: "16 Mayıs 1919 · İstanbul", title: "Bandırma Vapuru", text: "Mustafa Kemal Paşa müfettiş olarak Anadolu’ya gönderiliyor. İstanbul’un ondan istediği, bölgede düzeni sağlaması. Onun aklında ise bağımsızlık var.", art: 12 }
    ]
  },
  {
    id: "1922", title: "Büyük Taarruz", from: "great_offensive", when: "Ağustos 1922 · Kocatepe", metrics: M(52, 57, 24, 43),
    text: "Ordu bir yıldır hazırlanıyor. Zaferi ve ardından gelecek barışı siz yöneteceksiniz.",
    intro: [
      { date: "Eylül 1921 · Polatlı", title: "Sakarya’da zafer", text: "Yunan ordusu yirmi iki gün süren savaşta durduruldu. Şimdi sıra onu ülkeden çıkarmakta.", art: 14 },
      { date: "Temmuz 1922 · Akşehir", title: "Futbol maçı bahanesi", text: "Komutanlar bir futbol maçı bahanesiyle Akşehir’de buluştu. Saldırı planını orada gizlice konuştular.", art: 2 },
      { date: "25 Ağustos 1922 · Afyon", title: "Son hazırlık", text: "Ülkenin dışarıyla haberleşmesi kesildi. Askerler ve cephane gece karanlığında cepheye taşınıyor.", art: 13 }
    ]
  }
];

const every = (state, test) => Object.keys(state.metrics).every(key => test(key));
export const CHALLENGES = [
  { id: "barutsuz", title: "Savaşsız Yıllar", art: 16, rule: "Dünya Savaşı’na hiç girmeden bir finale ulaş.",
    broken: s => s.flags.includes("world_war"), won: s => !s.flags.includes("world_war") },
  { id: "hazine", title: "Dolu Hazine", art: 9, rule: "En az 40 karar ver. Hazine hiç 20’nin altına inmesin.",
    broken: s => s.low.treasury < 20, won: s => s.turn >= 40 },
  { id: "terazi", title: "Tam Denge", art: 20, rule: "En az 40 karar ver. Hiçbir denge 0’a ya da 100’e ulaşmasın.",
    broken: s => every(s, key => s.low[key] > 0 && s.high[key] < 100) === false, won: s => s.turn >= 40 },
  { id: "meclis", title: "Söz Meclisin", art: 15, rule: "Meclisi güçlendiren kararlar ver ve cumhuriyeti ilan et. Meclisi zayıflatan kararlar ağır basarsa kural bozulur.",
    broken: s => (s.qualities.constitutionalism || 0) < 0, won: s => s.flags.includes("republic_declared") },
  { id: "imzasiz", title: "Mondros’a Hayır", art: 11, rule: "Dünya Savaşı’na gir ama Mondros Ateşkesi’ni imzalama.",
    broken: s => s.flags.includes("mudros_signed"), won: s => s.flags.includes("world_war") },
  { id: "surgun", title: "Üç Paşa Hayatta", art: 26, rule: "Talat, Enver ve Cemal Paşalar 1922’nin sonunda hayatta olsun.",
    broken: s => ["talat_killed", "cemal_killed", "enver_killed"].some(flag => s.flags.includes(flag)),
    won: s => ["talat_survives", "cemal_survives", "enver_survives"].every(flag => s.flags.includes(flag)) },
  { id: "vakanuvis", title: "Gerçek Tarih", art: 21, rule: "En az 50 kararın yüzde 85’inde tarihte yapılanı seç.",
    broken: () => false, won: (s, match) => match.total >= 50 && match.hit / match.total >= .85 },
  { id: "ters", title: "Tersine Tarih", art: 1, rule: "En az 20 kararın yüzde 75’inde tarihte yapılanın tersini seç.",
    broken: () => false, won: (s, match) => match.total >= 20 && match.hit / match.total <= .25 }
];

// Zor Mod’da bir denge sıfıra inerse oyun orada biter.
export const COLLAPSES = {
  legitimacy: { id: "fall_legitimacy", title: "Kimse Emre Uymadı", symbol: "∅", subtitle: "Meşruiyet sıfıra indi", body: "Halk ve memurlar hükûmeti dinlemez oldu. Valiler emirlere cevap vermedi, meclis toplanmadı. Hükûmet düştü." },
  army: { id: "fall_army", title: "Cephe Dağıldı", symbol: "∅", subtitle: "Ordu sıfıra indi", body: "Askerler cepheyi bırakıp evlerine döndü. Ülkeyi savunacak ordu kalmadı." },
  treasury: { id: "fall_treasury", title: "Devlet İflas Etti", symbol: "∅", subtitle: "Hazine sıfıra indi", body: "Maaşlar ödenemedi, fırınlar kapandı. Yabancı alacaklılar ülkenin parasını yönetmeye başladı." },
  diplomacy: { id: "fall_diplomacy", title: "Yapayalnız Kaldınız", symbol: "∅", subtitle: "Diplomasi sıfıra indi", body: "Elçiler ülkeyi birer birer terk etti. Büyük devletler ülkenin geleceğine sizsiz karar verdi." }
};
export const FOG_WORDS = [[12, "Çöküyor"], [28, "Kritik"], [44, "Zayıf"], [62, "Dengeli"], [82, "Güçlü"], [101, "Aşırı"]];

export const DAILY_TITLES = [
  "Kriz büyüdü", "Zor bir gün", "Yarı yarıya", "Az kaldı", "Kriz çözüldü"
];

export const DUO_GOALS = [
  { key: "legitimacy", title: "Meclis Başkanı", text: "Oyun bittiğinde Meşruiyet mümkün olduğu kadar yüksek olsun." },
  { key: "army", title: "Savaş Bakanı", text: "Oyun bittiğinde Ordu mümkün olduğu kadar yüksek olsun." },
  { key: "treasury", title: "Maliye Bakanı", text: "Oyun bittiğinde Hazine mümkün olduğu kadar yüksek olsun." },
  { key: "diplomacy", title: "Dışişleri Bakanı", text: "Oyun bittiğinde Diplomasi mümkün olduğu kadar yüksek olsun." }
];

const Q = (id, year, place, title, text, answer, note, art = 1) => ({ id, year, place, title, text, answer, note, art });
export const QUIZ = [
  Q("fes", "1908", "İstanbul", "Fes boykotu", "Avusturya-Macaristan Bosna’yı topraklarına katınca halk Avusturya mallarını boykot etti; Avusturya yapımı fesler başlardan çıkarıldı.", true, "1908 boykotu limanlara ve çarşılara yayıldı. Feslerin çoğu Avusturya’dan geldiği için külah ve kalpak birer protesto işareti oldu.", 7),
  Q("kopekler", "1910", "İstanbul", "Adaya sürülen köpekler", "Şehrin sokak köpekleri toplanıp Marmara’daki ıssız bir adaya bırakıldı.", true, "1910’da on binlerce köpek Sivriada’ya götürüldü ve orada açlıktan öldü. Ada halk arasında Hayırsızada diye anılır.", 26),
  Q("bomba", "1911", "Trablusgarp", "Uçaktan atılan ilk bombalar", "Bir İtalyan pilot, Osmanlı mevzilerine uçaktan elle bomba attı. Bu, havadan bombardımanın ilk örneklerinden sayılır.", true, "Teğmen Giulio Gavotti 1 Kasım 1911’de uçağından küçük bombalar bıraktı.", 24),
  Q("murettebat", "1914", "Newcastle", "Gemisiz mürettebat", "Britanya, Sultan Osman zırhlısına el koyduğunda onu teslim alacak Osmanlı mürettebatı çoktan İngiltere’ye gelmişti.", true, "Rauf Bey ve denizciler gemiyi teslim almak için oradaydı. Paranın büyük kısmı halktan toplanan bağışlarla ödenmişti.", 26),
  Q("alman_fes", "1914", "Boğaziçi", "Fes giyen Alman denizciler", "Goeben ve Breslau Osmanlı donanmasına geçirilince Alman mürettebat başına fes giydi.", true, "Gemiler Yavuz ve Midilli adını aldı; komuta ve mürettebat Alman kaldı.", 26),
  Q("belkis", "1913", "Yeşilköy", "Göğe çıkan Belkıs Şevket", "Kadınların hakları için çalışan bir cemiyetin üyesi, uçağa binerek İstanbul semalarında uçtu ve aşağı bildiri attı.", true, "Belkıs Şevket Hanım Aralık 1913’te Müdafaa-i Hukuk-ı Nisvan Cemiyeti adına uçtu.", 7),
  Q("takvim", "1917", "İstanbul", "Kaybolan on üç gün", "Rumi takvimle Batı takvimi arasındaki farkı kapatmak için takvimden on üç gün silindi.", true, "15 Şubat 1332’nin ertesi günü 1 Mart 1333 sayıldı. Yıl hesabı ise 1926’ya kadar Rumi kaldı.", 18),
  Q("baskent", "1923", "Ankara", "Cumhuriyetten önce başkent", "Ankara, cumhuriyet ilan edilmeden önce başkent yapıldı.", true, "Ankara 13 Ekim 1923’te başkent oldu; cumhuriyet on altı gün sonra ilan edildi.", 15),
  Q("maarif", "1921", "Ankara", "Top sesleri altında eğitim kongresi", "Yunan ordusu ilerlerken Ankara’da öğretmenler bir eğitim kongresi topladı.", true, "Kongre Temmuz 1921’de, Kütahya–Eskişehir muharebeleri sürerken açıldı.", 17),
  Q("mars", "1921", "Ankara", "Yedi yüz şiir", "İstiklal Marşı için açılan yarışmaya yedi yüzden fazla şiir gönderildi.", true, "724 şiir geldi. Mehmed Âkif’in şiiri 12 Mart 1921’de Meclis’te kabul edildi.", 15),
  Q("selanik", "1909", "Selanik", "Alatini Köşkü", "Tahttan indirilen II. Abdülhamid, kendisini deviren hareketin merkezi olan şehre sürüldü.", true, "Selanik’teki Alatini Köşkü’nde tutuldu. Balkan Harbi çıkınca 1912’de İstanbul’a, Beylerbeyi Sarayı’na getirildi.", 30),
  Q("yildiz", "1905", "Yıldız", "Birkaç dakikalık gecikme", "Abdülhamid, cuma namazı çıkışında patlayan arabalı bombadan, birkaç dakika geciktiği için kurtuldu.", true, "Padişah şeyhülislamla ayaküstü konuştuğu için her zamanki dakikada arabasına varmamıştı.", 30),
  Q("medine", "1908", "Medine", "Hicaz Demiryolu", "Şam’dan başlayan demiryolu Medine’ye ulaştı; yapımında bütün İslam dünyasından bağış toplandı.", true, "Hat Eylül 1908’de Medine’ye vardı. Mekke bağlantısı hiç yapılmadı.", 31),
  Q("tahliye", "1916", "Gelibolu", "Sessiz tahliye", "İtilaf birlikleri Gelibolu’yu gece gece boşalttı ve tahliye sırasında çok az kayıp verdi.", true, "Aylar süren kanlı muharebelerin ardından harekâtın en düzgün yürüyen kısmı çekilme oldu.", 3),
  Q("nuri", "1918", "Bakü", "Kardeşin ordusu", "Eylül 1918’de Bakü’ye giren Kafkas İslam Ordusu’nun başında Enver Paşa’nın kardeşi vardı.", true, "Orduyu Nuri Paşa yönetti. Ateşkes altı hafta sonra imzalandı ve şehir boşaltıldı.", 27),
  Q("kut13", "1916", "Kut", "Teslim olan tümen", "Kut’ta kuşatılan yaklaşık on üç bin kişilik İngiliz-Hint kuvveti teslim oldu.", true, "General Townshend 29 Nisan 1916’da teslim oldu. Kurtarma harekâtları daha da fazla kayba yol açmıştı.", 28),
  Q("ocak", "1912", "İstanbul", "Siyasetsiz dernek", "Türk Ocağı’nın tüzüğünde derneğin siyasetle uğraşmayacağı yazılıydı.", true, "1912 tüzüğü, amacı bilimde, toplumda ve ekonomide gelişme olarak anlatıyordu.", 1),
  Q("enverolum", "1922", "Pamir etekleri", "Süvari hücumu", "Enver Paşa, Orta Asya’da Kızıl Ordu’ya karşı savaşırken öldü.", true, "4 Ağustos 1922’de bugünkü Tacikistan’da, Basmacı hareketinin başındayken öldürüldü.", 14),
  Q("serbest", "1930", "Ankara", "Üç ay yaşayan parti", "Ali Fethi Bey’in kurduğu Serbest Cumhuriyet Fırkası yaklaşık üç ay sonra kendini kapattı.", true, "Parti 12 Ağustos 1930’da kuruldu, 17 Kasım’da kendini feshetti.", 35),
  Q("manda", "1919", "Sivas", "Manda tartışması", "Sivas Kongresi’nde Amerikan mandası isteyen delegeler vardı ve konu ciddi biçimde tartışıldı.", true, "Kongre manda ve himayeyi kabul etmedi; yalnızca bir Amerikan inceleme heyeti çağrıldı.", 15),

  Q("abdsavas", "1917", "Washington", "Amerika’nın savaş ilanı", "Amerika Birleşik Devletleri 1917’de Osmanlı Devleti’ne savaş ilan etti.", false, "Diplomatik ilişkiler kesildi ama iki devlet birbirine savaş ilan etmedi.", 11),
  Q("italya", "1915", "Roma", "Müttefik İtalya", "İtalya Birinci Dünya Savaşı’na Osmanlı’nın müttefiki olarak girdi.", false, "Savaştan önce Almanya ve Avusturya ile müttefikti; 1915’te Londra Antlaşması’yla İtilaf’a katıldı.", 11),
  Q("kemalreis", "1913", "İstanbul", "Partinin genç başkanı", "Mustafa Kemal 1913’te İttihat ve Terakki’nin başkanı seçildi.", false, "Bu, Miras’ın kurduğu bir ihtimaldir. Mustafa Kemal o yıl Sofya’ya ataşemiliter gönderildi.", 7),
  Q("sevr", "1920", "Ankara", "Meclisin onayladığı antlaşma", "Büyük Millet Meclisi Sevr Antlaşması’nı şartlı olarak onayladı.", false, "Ankara antlaşmayı tanımadı, imzalayanları vatan haini saydı. Sevr hiçbir zaman yürürlüğe girmedi.", 15),
  Q("lozan", "1923", "Ankara", "Lozan’dan önce cumhuriyet", "Cumhuriyet ilan edildiğinde Lozan Antlaşması henüz imzalanmamıştı.", false, "Lozan 24 Temmuz 1923’te imzalandı; cumhuriyet üç ay sonra ilan edildi.", 11),
  Q("enveresir", "1915", "Sarıkamış", "Esir düşen Savaş Bakanı", "Enver Paşa Sarıkamış’ta Ruslara esir düştü ve bir ay sonra takas edildi.", false, "Enver cepheden İstanbul’a döndü ve görevini sürdürdü. Yenilginin boyutu uzun süre konuşulmadı.", 25),
  Q("hamiddonus", "1912", "İstanbul", "Yeniden tahta", "Balkan bozgununun ardından II. Abdülhamid kısa süreliğine tahta döndü.", false, "İstanbul’a getirildi ama tahta çıkmadı. 1918’de Beylerbeyi Sarayı’nda öldü.", 30),
  Q("bagdat", "1918", "Bağdat", "Elde kalan şehir", "Kut zaferi sayesinde Bağdat savaşın sonuna kadar Osmanlı’da kaldı.", false, "Britanya kuvvetleri 11 Mart 1917’de şehre girdi.", 28),
  Q("kacak", "1919", "Samsun", "Görevsiz yolcu", "Mustafa Kemal Samsun’a resmî bir görevi olmadan, gizlice gitti.", false, "İstanbul hükûmeti onu Dokuzuncu Ordu Müfettişi olarak görevlendirmişti.", 12),
  Q("sakarya3", "1921", "Polatlı", "Üç günlük muharebe", "Sakarya Meydan Muharebesi üç günde sonuçlandı.", false, "Yirmi iki gün yirmi iki gece sürdü.", 14),
  Q("shevketharp", "1914", "İstanbul", "Savaş hükûmetinde Mahmud Şevket", "Mahmud Şevket Paşa 1914’te seferberlik kararını veren hükûmetin başbakanıydı.", false, "11 Haziran 1913’te makam otomobilinde öldürüldü. 1914’te başbakan Said Halim Paşa’ydı.", 2),
  Q("talatmalta", "1921", "Malta", "Malta’daki mezar", "Talat Paşa, İngilizlerin sürgün yeri olan Malta’da öldü.", false, "Ateşkesten sonra Almanya’ya kaçtı; 15 Mart 1921’de Berlin’de vurularak öldürüldü.", 16),
  Q("misakred", "1920", "İstanbul", "Reddedilen yemin", "Son Osmanlı Meclisi Misak-ı Millî’yi oylayıp reddetti.", false, "Meclis Ocak 1920’de kabul etti. İki ay sonra İstanbul resmen işgal edildi.", 5),
  Q("ankaraisgal", "1921", "Ankara", "İşgal edilen Ankara", "Yunan ordusu 1921 yazında birkaç günlüğüne Ankara’ya girdi.", false, "İlerleyiş Sakarya’da, Polatlı yakınında durduruldu. Meclis Kayseri’ye taşınmaya hazırlanmıştı.", 15),
  Q("halifelik", "1922", "Ankara", "Aynı gün biten iki makam", "Saltanat ve halifelik aynı gün kaldırıldı.", false, "Saltanat 1 Kasım 1922’de, halifelik 3 Mart 1924’te kaldırıldı.", 5),
  Q("onsekizmart", "1915", "Çanakkale", "Marmara’ya geçen zırhlılar", "18 Mart 1915’te iki İtilaf zırhlısı Boğaz’ı geçip Marmara’ya girdi.", false, "O gün üç zırhlı battı ve filo geri çekildi. Boğaz’ı daha sonra yalnız denizaltılar geçebildi.", 26),
  Q("otuzbir", "1909", "İstanbul", "Nisanda olan 31 Mart", "31 Mart Vakası, bugünkü takvimle de 31 Mart 1909 günü başladı.", false, "Ad Rumi takvimden gelir. Bugünkü takvimle ayaklanma 13 Nisan 1909’da başladı.", 7),
  Q("almankap", "1914", "İstanbul", "Berlin’in alkışı", "Kapitülasyonlar kaldırılınca müttefik Almanya karara hemen destek verdi.", false, "Almanya da diğer büyük devletlerle birlikte itiraz etti; o da ayrıcalıklarını kaybediyordu.", 11),
  Q("hakimiyet", "1920", "Kayseri", "Kayseri’de açılan meclis", "Büyük Millet Meclisi ilk toplantısını Kayseri’de yaptı.", false, "Meclis 23 Nisan 1920’de Ankara’da açıldı. Kayseri Meclisi, Miras’taki alternatif bir yoldur.", 32),
  Q("cavidlondra", "1914", "Londra", "İmzalanan üçlü ittifak", "Cavid Bey’in görüşmeleri sonunda Osmanlı, Britanya ve Rusya ile gizli bir ittifak imzaladı.", false, "Temaslar oldu ama ittifak çıkmadı. Osmanlı 2 Ağustos 1914’te Almanya ile anlaştı.", 11)
];
