import { scene as K, outcome as O } from "./campaign-kit.js";
import { ABDULHAMID } from "./campaign-abdulhamid.js";

// Her karakter kendi masasından görür: göstergelerin adı ve anlamı karaktere göre değişir.
export const CHARACTERS = [
{
  id: "enver", kind: "character", title: "Enver Paşa", years: "1908–1922", art: 2, portrait: "enver-art.jpg",
  tagline: "Genç subaylıktan ordunun başına, oradan sürgüne.",
  goal: "Enver’in hayatını siz yönetirsiniz. Bu dört dengeden biri sıfıra inerse yolunuz yarıda kapanır.",
  labels: { legitimacy: "İtibar", army: "Ordu", treasury: "Parti", diplomacy: "Almanya" },
  guide: { legitimacy: "Halkın ve subayların gözündeki adınız.", army: "Emrinizdeki birliklerin gücü.", treasury: "İttihat ve Terakki yöneticilerinin size desteği.", diplomacy: "Alman ordusu ve hükûmetiyle ilişkiniz." },
  start: { legitimacy: 45, army: 40, treasury: 48, diplomacy: 34 },
  chapters: [[1911, "HÜRRİYET"], [1914, "YÜKSELİŞ"], [1919, "SAVAŞ YILLARI"], [1999, "SÜRGÜN"]],
  intro: [
    { date: "1906 · Manastır", title: "Genç bir subaysınız", text: "Makedonya dağlarında silahlı çetelerle savaşıyorsunuz. Devletin zayıfladığını her gün görüyorsunuz. Artık bir şeylerin değişmesi gerektiğine inanıyorsunuz.", art: 14 },
    { date: "Haziran 1908 · Selanik", title: "Saraydan gelen davet", text: "Saray sizi İstanbul’a çağırıyor ve terfi sözü veriyor. Gizli örgütteki arkadaşlarınız bunun bir tuzak olduğunu söylüyor.", art: 30 }
  ],
  scenes: [
    K("en_dag", "1908-7", "Tikveş dağları", "Talat Bey", "Partinin Selanik lideri", "Bir Kahraman Aranıyor", "Saraya gitmediniz, dağa çıktınız. Şimdi köy meydanlarında özgürlük kutlanıyor ve halk bir kahraman arıyor. Arkadaşınız Niyazi de yanınızda.", "Enver ve Resneli Niyazi 1908 yazında dağa çıktı. Padişah kısa süre sonra anayasayı geri getirdi. İkisi de “hürriyet kahramanı” diye anıldı.",
      ["Kürsüye tek başına çık", "Adınız bir gecede bütün ülkeye yayılır; arkadaşlarınız bunu unutmaz.", "m14 h-6"], ["Niyazi’yle birlikte çık", "Ünü paylaşırsınız; arkadaşlarınızın size güveni artar.", "m6 h9"], "", 7),
    K("en_hareket", "1909-4", "Berlin", "Mahmud Şevket Paşa", "Üçüncü Ordu Komutanı", "Berlin mi, İstanbul mu?", "Berlin’de askerî ataşesiniz. İstanbul’da ayaklanma çıktı, ordu şehre yürüyor. Dönebilir ya da Almanya’da öğrenmeye devam edebilirsiniz.", "Enver, 31 Mart ayaklanması çıkınca Berlin’den dönüp Hareket Ordusu’na katıldı. Sonra yine Berlin’e gitti.",
      ["Berlin’de kal, öğrenmeye devam et", "Almanlar size güvenir; İstanbul sizi bir süre unutur.", "d13 m-8 o4"], ["İlk trenle İstanbul’a dön", "Ayaklanma bastırılırken en öndesiniz.", "m9 o6 d-4"], "", 2),
    K("en_derne", "1911-11", "Derne", "Şeyh Ahmed eş-Şerif", "Senûsî lideri", "Çölde Direniş", "İtalya Libya’ya saldırdı. Kılık değiştirip çöle geçtiniz. Yerel kabileler savaşmaya hazır ama kimin emrinde olacaklarını soruyorlar.", "Enver 1911–12’de Libya’nın Derne kentinde İtalya’ya karşı savaştı. Padişahın ailesine damat olması, kabilelerin ona saygısını artırdı.",
      ["Komutayı kabile liderlerine ver", "Direniş güçlenir; İstanbul kendi başınıza davrandığınızı düşünür.", "m8 o7 h-7"], ["Komutayı Osmanlı subaylarına ver", "Emirler düzene girer; kabilelerin hevesi azalır.", "o9 m-4 h3"], "", 24),
    K("en_babiali", "1913-1", "Bâbıâli", "Talat Bey", "Parti yöneticisi", "Hükûmet Baskını", "Hükûmet Edirne’yi bırakmayı konuşuyor. Siz kapıdasınız ve yanınızdaki adamlar silahlı. İçeri girerseniz kan dökülebilir.", "Enver ve arkadaşları 23 Ocak 1913’te hükûmet binasını bastı. Savaş Bakanı Nâzım Paşa öldürüldü, Sadrazam Kâmil Paşa istifa ettirildi.",
      ["Silahlı adamları dışarıda bırak", "Kimse ölmez; iktidar pazarlıkla ve daha yavaş değişir.", "m6 h-9", "en_bloodless"], ["Hep birlikte içeri gir", "Hükûmet düşer ama Nâzım Paşa öldürülür; iktidar partinizindir.", "h13 m-8 o4", "en_coup"], "", 7),
    K("en_edirne", "1913-7", "Meriç", "Hurşid Paşa", "Kolordu komutanı", "Edirne’ye Kim Girecek?", "Balkan devletleri birbirine düştü, Edirne neredeyse savunmasız. Yaşlı komutan orduyu beklemenizi istiyor. Siz bu gece varabilirsiniz.", "Enver 1913 yazında öndeki süvarilerle Edirne’ye girdi. Bu başarının kime ait olduğu subaylar arasında tartışıldı.",
      ["Orduyu bekle, birlikte gir", "Şehir birlikte kurtarılır; yaşlı komutanlar sizi destekler.", "o10 m4 h3"], ["Süvarilerle önden gir", "Edirne’nin kurtarıcısı diye anılırsınız; geride kalan paşalar size kızar.", "m15 o-7"], "", 14),
    K("en_nazir", "1914-1", "Harbiye Nezareti", "Liman von Sanders", "Alman askerî heyeti", "Otuz İki Yaşında Bakan", "Otuz iki yaşında savaş bakanı oldunuz. Orduyu gençleştirmek istiyorsunuz. Önünüzde emekli edilecek bin yüz subayın listesi var.", "Enver 1914’ün başında savaş bakanı oldu ve yüzlerce yaşlı subayı emekli etti. Ordu gençleşti ama tecrübe de azaldı.",
      ["Emekliliği üç yıla yay", "Tecrübeli subaylar kalır; ordunun yenilenmesi yavaşlar.", "o-4 m7 d-8", "en_slow_reform"], ["Hepsini hemen emekli et", "Ordu bir gecede gençleşir; kırgın subaylar size düşman olur.", "o12 d9 m-8"], "", 2),
    K("en_ittifak", "1914-8", "Tarabya", "Baron von Wangenheim", "Alman büyükelçisi", "Almanya’yla Gizli İmza", "Dünya Savaşı başladı. Almanya’yla gizli ittifak metni hazır. Bakanların çoğunun haberi yok ve elçi acele ediyor.", "Almanya’yla gizli ittifak 2 Ağustos 1914’te Said Halim Paşa’nın yalısında imzalandı. Bazı bakanlar bunu sonradan öğrendi.",
      ["Önce bütün bakanlara sor", "Hükûmet tarafsız kalmaya karar verir; Almanya sizden soğur.", "m7 d-14 h4", "en_neutral"], ["İttifakı hemen imzala", "Almanya artık müttefikiniz; ülke savaşa sürüklenir.", "d15 m-5", "en_war"], "", 11),
    K("en_sarikamis", "1914-12", "Köprüköy", "Hafız Hakkı Bey", "Kurmay subay", "Eksi Yirmi Altı Derece", "Rus ordusunu karlı dağlarda kuşatmak istiyorsunuz. Komutanlar askerin kışlık elbisesi olmadığını söylüyor. Hava eksi yirmi altı derece.", "Sarıkamış’ta on binlerce asker soğuk, hastalık ve çatışma yüzünden öldü. Enver, itiraz eden Hasan İzzet Paşa’nın yerine orduyu kendisi yönetti.",
      ["Baharı bekle", "Ordu ayakta kalır; Almanya gecikmeye kızar.", "o9 d-9 m-3", "en_waited"], ["Kuşatma emrini ver", "On binlerce asker karda ölür. Döndüğünüzde kimse yüzünüze bakamaz.", "o-22 m-10 d5", "en_sarikamis_lost"], "+en_war", 25),
    K("en_tehcir", "1915-5", "Harbiye Nezareti", "Talat Bey", "İçişleri Bakanı", "Tehcir Emri", "Talat, savaş bölgesindeki Ermenilerin zorla göç ettirilmesi için ordunun desteğini istiyor. Dosyada yol, yiyecek ve koruma için hiçbir plan yok.", "1915–16’da Ermeniler zorla göç ettirildi. Yüz binlerce sivil öldürüldü ya da açlık ve hastalıktan öldü. Ordunun ve hükûmetin sorumluluğu bu tarihin parçasıdır. Emrin reddedilmesi gerçekte yaşanmadı.",
      ["Destek verme", "Partiniz sizi zayıflıkla suçlar. Binlerce aile evinde kalır.", "h-15 m3", "en_refused"], ["Emri imzala", "Yollar göç edenlerle, sonra ölülerle dolar. Bu imza ömür boyu peşinizi bırakmaz.", "m-14 h5", "en_deportation"], "+en_war", 6),
    K("en_nobet", "1915-6", "Harbiye Nezareti", "Cemal Paşa", "Denizcilik Bakanı", "Savaşmayan Ordu", "Avrupa’da ordular eriyor, bizimki kışlada. Cemal Paşa ordunun küçültülmesini istiyor. Hazine bu kadar askeri besleyemiyor.", "Gerçekte Osmanlı 1914’te savaşa girdi. Bu yol, girmeseydi ne olurdu sorusuna cevap arar.",
      ["Askerlerin bir kısmını evine gönder", "Köyler yeniden canlanır; sizin gücünüz azalır.", "o-12 m10 h4", "en_demobilized"], ["Orduyu hazır tut", "Kimse size karşı çıkamaz; parti masrafı sorgular.", "o11 h-10 m-3"], "+en_neutral", 0),
    K("en_galicya", "1916-7", "Pless Karargâhı", "Erich von Falkenhayn", "Alman Genelkurmayı", "Avrupa’ya Asker", "Almanya, Çanakkale’de savaşmış en iyi askerlerinizi Avrupa’ya istiyor. Aynı askerlere Bağdat’ın da ihtiyacı var.", "Osmanlı askerleri 1916–17’de Galiçya, Romanya ve Makedonya’da da savaştı. Bu sırada kendi cepheleri zayıf kaldı.",
      ["Askerleri Bağdat’a gönder", "Güney cephesi rahatlar; Almanya size soğuk davranır.", "o8 d-11 m5"], ["Askerleri Avrupa’ya gönder", "Almanya size teşekkür eder; Bağdat yalnız kalır.", "d13 o-10"], "+en_war", 4),
    K("en_baku", "1918-9", "Bakü önleri", "Nuri Paşa", "Kafkas İslam Ordusu Komutanı", "Bakü Kapısında", "Kardeşiniz Nuri Paşa Bakü’nün önünde. Almanya petrolü kendine istiyor ve durmanızı söylüyor. Filistin cephesi de çökmek üzere.", "Kafkas İslam Ordusu 15 Eylül 1918’de Bakü’ye girdi. Aynı günlerde Filistin cephesi çöktü.",
      ["Askerleri Filistin’e gönder", "Bakü alınmaz; Halep yolu bir süre daha korunur.", "o7 m-4 d5"], ["Bakü’ye gir", "Bakü’de kahraman ilan edilirsiniz; altı hafta sonra şehir boşaltılır.", "m12 d-12 o-5", "en_baku_taken"], "+en_war", 27),
    K("en_vapur", "1918-11", "Boğaziçi", "Talat Paşa", "Eski başbakan", "Gece Kaçışı", "Savaş kaybedildi. Talat ve Cemal bu gece bir Alman gemisiyle kaçıyor. Kalırsanız mahkeme sizi bekliyor.", "İttihatçı önderler 2–3 Kasım 1918 gecesi ülkeyi terk etti. Enver 1919’da gıyabında idama mahkûm edildi.",
      ["İstanbul’da kal, yargılan", "Mahkemede hesap verirsiniz; bir dönem böyle kapanır.", "m9 o-9 h-9", "en_trial"], ["Gemiye bin, ülkeden ayrıl", "Işıklar geride kalır; artık ne ordunuz ne rütbeniz var.", "m-9 h-5", "en_exile"], "+en_war", 26),
    K("en_kurultay", "1920-9", "Bakü", "Grigori Zinovyev", "Sovyet temsilcisi", "Bakü Kongresi", "Bakü’de iki bin delegenin katıldığı büyük bir kongre var. Sovyetler sizi kürsüye çıkarmıyor, yalnız mektubunuzun okunmasına izin veriyor.", "Enver, Eylül 1920’de Bakü Kurultayı’na bir bildiri gönderdi; delegelerin bir bölümü okunmasını protesto etti.",
      ["Mektubunu geri çek", "Sovyetler size kızar; kendi yolunuzda kalırsınız.", "m7 d-8"], ["Mektubun okunmasına izin ver", "Kimi alkışlar, kimi yuhalar. Sovyetler sizi yanında tutar.", "d9 m-7"], "+en_exile", 11),
    K("en_batum", "1921-7", "Batum", "Halil Paşa", "Amcanız, Kut komutanı", "Ankara’ya Geçmek", "Yunan ordusu Ankara’ya yaklaşıyor. Siz sınırdasınız ve Anadolu’ya geçmek istiyorsunuz. Ankara, geçerseniz tutuklanacağınızı bildirdi.", "Enver 1921 yazında Batum’da Anadolu’ya geçmek için bekledi. Sakarya zaferinden sonra umudu kalmadı ve Türkistan’a gitti.",
      ["Vazgeç, Türkistan’a git", "Anadolu hayali biter; yolunuz doğuya döner.", "m4 h-6", "en_turkistan"], ["Sınırı gizlice geç", "Hopa’da yakalanır ve Ankara’ya götürülürsünüz. Kararı meclis verecek.", "m-6 o6", "en_ankara"], "+en_exile", 12),
    K("en_cegan", "1922-8", "Çegan Tepesi", "Devletmend Bey", "Basmacı direnişçisi", "Bayram Sabahı", "Bayram sabahı. Rus süvarileri köyü sardı. Dağ yolu hâlâ açık. Atınız hazır, kılıcınız elinizde.", "Enver Paşa 4 Ağustos 1922’de Kızıl Ordu birliklerine karşı süvari hücumunda öldü. Naaşı 1996’da İstanbul’a getirildi.",
      ["Dağlara çekil", "Hayatta kalırsınız. Adınız Asya’da bir söylentiye dönüşür.", "m-5 o3", "en_survived"], ["Son hücumu başlat", "Yirmi beş atlıyla makineli tüfeklere doğru sürersiniz.", "m10 o-12", "en_died"], "+en_turkistan", 14)
  ],
  endings: [
    O("en_neutral_end", "+en_neutral", "Savaşa Girmeyen Bakan", "Alternatif tarih · 1915", "⚖", "Avrupa savaşırken ülkeniz barış içinde kaldı. Sarıkamış hiç yaşanmadı. Okul kitapları sizi orduyu gençleştiren bakan olarak anlattı.", "Almanya’yla ittifakı imzalamadan önce bakanlara sor."),
    O("en_trial_end", "+en_trial", "Mahkemede Hesap", "Alternatif tarih · 1919", "⌛", "Kaçmadınız ve mahkemeye çıktınız. Sarıkamış’ın kayıpları ve tehcir emirleri yüksek sesle okundu. Halk, bir komutanın ilk kez hesap verdiğini gördü.", "Savaş bitince gemiye binme, İstanbul’da kal."),
    O("en_ankara_end", "+en_ankara", "Ankara’da Gözaltında", "Alternatif tarih · 1921", "◇", "Ankara sizi ne kahraman ne hain ilan etti. Bir evde gözaltında tutuldunuz. Sakarya zaferini bekçinizden öğrendiniz.", "Batum’da vazgeçme, sınırı gizlice geç."),
    O("en_ghost_end", "+en_survived", "Kaybolan Paşa", "Alternatif tarih · 1922", "✧", "Son savaşa girmediniz ve dağlarda kayboldunuz. Kimse sizi bir daha görmedi. Asya’da yıllarca beyaz atlı bir paşanın hikâyesi anlatıldı.", "Bayram sabahı dağlara çekil."),
    O("en_real_end", "", "Çegan Tepesi", "Tarihte olduğu gibi · 1922", "†", "Hürriyetle başlayan yolunuz, İstanbul’dan çok uzakta bir tepede bitti. Kırk yaşındaydınız. Geride büyük bir ün, kaybedilmiş bir savaş ve hesabı hâlâ sorulan emirler kaldı.", "Tarihte olduğu gibi son hücumu başlat.")
  ],
  falls: {
    legitimacy: "Halk size olan güvenini kaybetti. Artık adınızı kimse kahraman diye anmıyor.",
    army: "Emrinizde asker kalmadı. Ordusu olmayan bir komutanın sözünü kimse dinlemedi.",
    treasury: "Parti sizden desteğini çekti. Bir sabah odanızın kilidini değiştirilmiş buldunuz.",
    diplomacy: "Almanya sizinle bağını kesti. Verdiğiniz bütün sözler karşılıksız kaldı."
  },
  // Her sonun kendi resmi: assets/final/<ad>.jpg
  finals: ["en_neutral_end", "en_trial_end", "en_ankara_end", "en_ghost_end", "en_real_end"],
  // [resimler, kart, sol sonuç, sağ sonuç]
  legacy: [
    [["sahne/23", "sahne/7"], "en_babiali", "İktidar pazarlıkla değişti. O gün kimse ölmedi.", "Kapıdan silahla girildi. Nâzım Paşa o gün öldürüldü."],
    [["miras/edirne-right", "sahne/14"], "en_edirne", "Edirne’ye bütün orduyla girildi. Zafer paylaşıldı.", "Şehre süvarilerin önünde girdiniz. Adınız Edirne’yle anıldı."],
    [["sahne/0", "sahne/22"], "en_nazir", "Tecrübeli subaylar görevde kaldı. Gençler sırasını bekledi.", "Bin yüz subay bir günde emekli oldu. Ordu gençleşti, kırgınlık büyüdü."],
    [["sahne/11", "sahne/18"], "en_ittifak", "İmzayı bakanlara sordunuz. Ülke savaşın dışında kaldı.", "Gizli imza atıldı. Savaşın kapısı açıldı."],
    [["sahne/130", "sahne/3"], "en_nobet", "Askerler köylerine döndü. Tarlalar yeniden ekildi.", "Ordu bütün savaş boyunca nöbet tuttu. Hazine boşaldı."],
    [["sahne/4", "sahne/25"], "en_sarikamis", "Bahar beklendi. Askerler dağda donmadı.", "On binlerce asker karda kaldı. O dağları hiç unutmadınız."],
    [["miras/dogu-right", "miras/bos-ev"], "en_tehcir", "Desteği vermediniz. Binlerce aile evinde kaldı.", "Yola çıkarılanların çoğu dönemedi. Bu kapı açık kaldı."],
    [["sahne/28", "sahne/27"], "en_galicya", "En iyi askerler Bağdat’ın yolunu tuttu.", "Çanakkale’nin askerleri Avrupa’ya gitti. Bağdat yalnız kaldı."],
    [["sahne/10", "sahne/12"], "en_vapur", "Kaçmadınız. Hesabı mahkemede verdiniz.", "Işıklar geride kaldı. İstanbul’u bir daha göremediniz."],
    [["sahne/56", "sahne/16"], "en_batum", "Anadolu hayali bitti. Yolunuz Türkistan’a döndü.", "Hopa’da yakalandınız. Kararı Ankara verdi."]
  ]
},
{
  id: "kemal", kind: "character", title: "Mustafa Kemal", years: "1911–1923", art: 5, portrait: "mustafa-kemal-art.jpg",
  tagline: "Derne’den Çankaya’ya, on iki yıllık bir yol.",
  goal: "Ordu, ikmal ve diplomasi birlikte yürümeli. Bunları birbirine bağlayan şey ise temsil: Kimin adına konuştuğunuz.",
  labels: { legitimacy: "Temsil", army: "Ordu", treasury: "İkmal", diplomacy: "Diplomasi" },
  guide: { legitimacy: "Kongrelerin, meclisin ve halkın sizi kendi adına konuşur sayması.", army: "Birliklerin disiplini ve muharebe gücü.", treasury: "Cephane, erzak, taşıma ve para.", diplomacy: "Rakipleri birbirinden ayırma ve tanınma gücü." },
  start: { legitimacy: 36, army: 44, treasury: 34, diplomacy: 36 },
  chapters: [[1914, "CEPHE SUBAYI"], [1919, "BÜYÜK HARP"], [1922, "MİLLÎ MÜCADELE"], [1999, "BARIŞ VE REJİM"]],
  intro: [
    { date: "1905 · Şam", title: "Sürgün gibi bir tayin", text: "Harp Akademisi’nden mezun olur olmaz Şam’a gönderildiniz. Orada kurduğunuz küçük cemiyetin adı Vatan ve Hürriyet’ti.", art: 1 },
    { date: "1909 · Selanik", title: "Kongrede bir itiraz", text: "İttihat ve Terakki kongresinde subayların ya kışlada ya siyasette kalması gerektiğini söylediniz. Alkışlayan az oldu, not alan çok.", art: 1 }
  ],
  scenes: [
    K("mk_derne", "1911-12", "Derne", "Enver Bey", "Bingazi umum kumandanı", "Çölde İki Görüş", "Enver büyük bir gece hücumu istiyor. Elinizde birkaç yüz subay, birkaç bin gönüllü var; su kuyuları ise sayılı.", "Mustafa Kemal 1911–12’de Tobruk ve Derne’de savaştı; Derne komutanlığını üstlendi. Enver ile yöntem farkları bu yıllarda belirginleşti.",
      ["Kuyuları tutup yıprat", "İtalyanlar kıyıdan ilerleyemez; İstanbul bunu heyecansız bulur.", "o8 h5 m-3"], ["Gece hücumuna katıl", "Bir siper alınır, geri verilir. Adınız cesaretle anılır.", "m9 o-6 h-4"]),
    K("mk_sofya", "1914-12", "Sofya", "Ali Fethi Bey", "Sofya elçisi", "Cephe İsteyen Ataşe", "Sofya’da ataşemilitersiniz. Savaş başladı ama size görev verilmiyor. Enver’e yazabilir ya da burada kalıp Bulgarların hangi tarafa döneceğini izleyebilirsiniz.", "Mustafa Kemal ısrarla cephe görevi istedi ve 1915 başında henüz kurulmakta olan 19. Tümen’in başına getirildi.",
      ["Sofya’da kalıp rapor yaz", "Balkan siyasetini içeriden öğrenirsiniz; ordu sizi beklemez.", "d13 o-5 m-4"], ["Cephe için ısrar et", "Kâğıt üzerinde duran bir tümen verilir. Onu kendiniz kuracaksınız.", "o9 m5 d-3"]),
    K("mk_ariburnu", "1915-4", "Conkbayırı", "Hüseyin Avni Bey", "57. Alay Kumandanı", "Cephanesi Biten Alay", "Çıkarma beklenen yerde değil, Arıburnu’nda başladı. Kolordudan emir yok. Geri çekilen erler “cephanemiz yok” diyor. 57. Alay yanınızda.", "Mustafa Kemal 25 Nisan 1915’te emir beklemeden 57. Alay’ı Conkbayırı’na sürdü. Alay çok ağır kayıp verdi, sırt tutuldu.",
      ["Kolordunun emrini bekle", "Emir üç saat sonra gelir. Sırt kısmen kaybedilir, tümen dinç kalır.", "o4 m-9 h4", "mk_wait"], ["Süngü tak emri ver", "Sırt tutulur. Alaydan geriye bir avuç insan kalır.", "m13 o-6", "mk_ridge"]),
    K("mk_anafarta", "1915-8", "Anafartalar", "Liman von Sanders", "Beşinci Ordu Kumandanı", "Sorumluluğu Almak", "Suvla’ya yeni kolordular çıktı. Ordu komutanı ne istediğinizi soruyor. Üç gündür uyumadınız.", "8 Ağustos 1915’te Anafartalar Grubu komutanlığı Mustafa Kemal’e verildi. Conkbayırı’nda göğsüne gelen şarapnel cebindeki saate çarptı.",
      ["İkinci hattı tahkim et", "Kayıp azalır, muharebe sonbahara uzar.", "h7 o6 m-3"], ["Bütün birlikleri emrime ver", "Anafartalar tutulur. Harbiye Nezareti adınızı gazetelere yazdırmak istemez.", "m12 o4 h-8"]),
    K("mk_dogu", "1916-8", "Muş", "İzzeddin Bey", "Kolordu kurmay başkanı", "Doğuda Bir Kış Hazırlığı", "Muş ve Bitlis geri alındı. Asker çıplak ayak. Kaputları subaylardan mı toplayacaksınız, yoksa cepheyi geri çekip ordunun bir kısmını köylere mi yayacaksınız?", "16. Kolordu Ağustos 1916’da Muş ve Bitlis’i geri aldı. Kış açlık ve hastalıkla geçti. Sahnedeki konuşma kurgudur.",
      ["Cepheyi geri çek", "Askerin yarısı kurtulur, dağlar elden çıkar.", "h9 o3 m-5"], ["Hattı yerinde tut", "Bahara kadar dayanırsınız. Mezarlıklar büyür.", "o-7 m8 h-5"]),
    K("mk_halep", "1917-9", "Halep", "İsmet Bey", "Kolordu kumandanı", "Halep Raporu", "Yıldırım Orduları Bağdat’ı geri almak için kuruluyor. Size göre ordu bir sefer daha kaldıramaz. Bunu Enver ve Talat’a yazarsanız görevinizi kaybedebilirsiniz.", "Mustafa Kemal 20 Eylül 1917 tarihli raporunda ülkenin ve ordunun tükendiğini yazdı, ardından görevinden ayrıldı.",
      ["Raporu açıkça yaz", "Görev biter, kanaatiniz kayda geçer.", "m11 o-6 d3", "mk_report"], ["Komutada kalıp düzelt", "Birkaç tümeni kurtarırsınız. Raporunuz çekmecede kalır.", "o9 m-5"]),
    K("mk_istanbul", "1918-11", "Haydarpaşa", "Rauf Bey", "Eski Bahriye Nazırı", "Kabineye Girmek", "Boğaz’da düşman gemileri var. Rauf Bey, önce İstanbul’da bir kabine kurulmasını istiyor. Siz ise altı aydır burada kapı kapı dolaşıyorsunuz.", "Mustafa Kemal Kasım 1918–Mayıs 1919 arasında İstanbul’da kaldı; Harbiye Nazırı olarak bir kabineye girmeyi denedi, sonra Anadolu’ya geçmeye karar verdi.",
      ["Nazırlık için bekle", "Kabineler üst üste düşer. Zaman geçer, birkaç dost kazanırsınız.", "d7 h4 m-9"], ["Anadolu görevini kabul et", "Müfettişlik belgesindeki yetkileri kendiniz yazdırırsınız.", "m9 h3 d-3"]),
    K("mk_erzurum", "1919-7", "Erzurum", "Kazım Karabekir Paşa", "On Beşinci Kolordu Kumandanı", "Çıkarılan Üniforma", "İstanbul sizi görevden aldı. Üniformanızı çıkardınız. Karabekir’e tutuklama emri geldi; atıyla kapınızda duruyor.", "Mustafa Kemal 8–9 Temmuz 1919’da askerlikten istifa etti. Karabekir tutuklama emrini uygulamadı ve kolordusuyla emrinde olduğunu söyledi.",
      ["Kongreyi askerler yönetsin", "Kolordular sağlam durur, delegeler dinleyici kalır.", "o11 m-8"], ["Kongreye sivil katıl", "Artık yetkiniz rütbeden değil, delegelerin oyundan gelir.", "m14 o-3", "mk_civil"]),
    K("mk_sivas", "1919-9", "Sivas", "Rauf Bey", "Heyet-i Temsiliye üyesi", "Gece Tartışması", "Bazı delegeler Amerikan mandasının tek çıkış yolu olduğunu düşünüyor. Tıbbiyeli genç bir delege ise mandayı kim kabul ederse etsin karşı çıkacağını söylüyor.", "Sivas Kongresi mandayı kabul etmedi. Tıbbiyeli Hikmet’in çıkışı kongrenin hatırlanan anlarından biridir.",
      ["Heyet çağırıp zaman kazan", "Bir Amerikan heyeti gelir, rapor yazar. Kongre bölünmeden dağılır.", "d10 m-4"], ["Mandayı kesin reddet", "Salon ayağa kalkar. Artık geri dönülecek bir kapı yoktur.", "m10 d-6"]),
    K("mk_meclis", "1920-4", "Ankara", "İsmet Paşa", "Erkân-ı Harbiye Reisi", "Meclisin Yetkisi", "Taş binada gaz lambasıyla çalışan bir meclis var. Yürütmeyi kendi içinden mi seçsin, yoksa savaş bitene kadar bir kişiye mi bıraksın?", "Büyük Millet Meclisi 23 Nisan 1920’de açıldı ve kuvvetler birliği ilkesiyle çalıştı. Vekiller meclisçe seçiliyordu.",
      ["Yetkiyi meclis kullansın", "Kararlar uzun tartışmalarla çıkar, çıktığında bütün Anadolu’nun kararı olur.", "m12 o-5 h-3", "mk_assembly"], ["Savaş kabinesi kur", "Emirler hızlanır. İlk muhalefet grubu da o hafta doğar.", "o9 h5 m-8"]),
    K("mk_sakarya", "1921-8", "Alagöz", "Fevzi Paşa", "Genelkurmay Reisi", "Sathı Müdafaa", "Ordu Sakarya’nın doğusuna çekildi. Halkın elinde ne varsa yüzde kırkını isteyen emirler hazır. Cephe yüz kilometre ve bir yerinden yarılırsa Ankara düşer.", "Tekâlif-i Milliye emirleri Ağustos 1921’de yayımlandı. Sakarya’da hat savunması yerine bütün yüzeyin savunulması emredildi.",
      ["Ankara’yı boşaltıp uzat", "Meclis Kayseri yoluna çıkar, düşman ikmali kopar; temsil gücünüz sarsılır.", "o6 h6 m-13", "mk_kayseri"], ["Vatanın her karışını savun", "Yirmi iki gün sonra top sesleri uzaklaşır.", "m8 o5 h-12", "mk_sakarya"]),
    K("mk_ankara", "1921-10", "Ankara", "Henry Franklin-Bouillon", "Fransız temsilcisi", "Güneydeki İmza", "Fransa Adana’dan çekilmeye hazır. Karşılığında İskenderun için özel bir idare ve ekonomik ayrıcalık istiyor. Meclisin yarısı masadan kalkmanızı bekliyor.", "20 Ekim 1921 Ankara Anlaşması’yla Fransa Kilikya’dan çekildi. İskenderun Sancağı için özel yönetim öngörüldü.",
      ["Anlaşmayı imzala", "Güney cephesi kapanır. Fransız depolarındaki tüfekler batıya gider.", "d13 h9 m-5"], ["Bütün sınırı iste", "Fransızlar kalır, itibarınız mecliste büyür, tümenleriniz ikiye bölünür.", "m7 d-10 o-5"]),
    K("mk_kocatepe", "1922-8", "Kocatepe", "İsmet Paşa", "Batı Cephesi Kumandanı", "Şafaktan Önce", "Ordunun neredeyse tamamı güneye kaydı. Kuzey boş. Plan tutmazsa Ankara yolu açılacak. Topçu işaretinizi bekliyor.", "Büyük Taarruz 26 Ağustos 1922 sabahı başladı. 30 Ağustos’ta Yunan ordusunun ana kuvveti Dumlupınar’da yenildi.",
      ["Kuzeye bir kolordu ayır", "Risk azalır, kuşatma tamamlanmaz. Savaş bir mevsim daha sürer.", "o-4 h-6 d4", "mk_partial"], ["İşareti şimdi ver", "On dört gün sonra süvariler Kordon’dadır.", "o10 m10 h-7", "mk_victory"]),
    K("mk_mudanya", "1922-10", "Mudanya", "İsmet Paşa", "Baş delege", "Boğazlar’da Bekleyen Tümen", "Süvariler Çanakkale’de İngiliz siperlerinin önünde, tüfekleri ters asılı. Londra ultimatom yazıyor. Doğu Trakya masada istenebilir.", "Mudanya Mütarekesi 11 Ekim 1922’de imzalandı. Doğu Trakya savaşılmadan geri alındı; Çanakkale krizi Lloyd George hükûmetinin sonunu getirdi.",
      ["Trakya’yı masada al", "Tek kurşun atılmadan Edirne’ye dönülür.", "d14 m5", "mk_peace"], ["Boğazı geçmeyi dene", "İngiliz siperlerinden ilk ateş açılır. Kazanılmış bir savaşın üstüne yenisi eklenir.", "o-12 d-14 m4", "mk_chanak"], "+mk_victory"),
    K("mk_saltanat", "1922-11", "Ankara", "Rauf Bey", "İcra Vekilleri Reisi", "İki Davetiye", "İtilaf devletleri Lozan’a hem Ankara’yı hem İstanbul’u çağırdı. Rauf Bey makama bağlılığını saklamıyor. Komisyonda hocalar uzun uzun tartışıyor.", "Saltanat 1 Kasım 1922’de kaldırıldı. Mustafa Kemal’in karma komisyondaki konuşması kararı hızlandırdı.",
      ["Kararı barışa bırak", "İstanbul heyeti de Lozan’a gider. Masada iki Türkiye konuşur.", "d-9 m-5 o3", "mk_two_heads"], ["Saltanatı ayır ve kaldır", "Lozan’a tek heyet gider.", "m9 d6", "mk_abolished"], "+mk_peace"),
    K("mk_cumhuriyet", "1923-10", "Çankaya", "İsmet Paşa", "Lozan başdelegesi", "Yemekteki Cümle", "Kabine bunalımı çözülmüyor. Sofrada birkaç arkadaşınız var. Rejimin adını yarın söylemek istiyorsunuz. Karabekir ve Rauf İstanbul’da, haberleri yok.", "Mustafa Kemal 28 Ekim 1923 akşamı “Yarın cumhuriyeti ilan edeceğiz” dedi. Cumhuriyet ertesi gün meclisin oyuyla ve “Yaşasın Cumhuriyet” sesleriyle ilan edildi.",
      ["Arkadaşları da çağır", "İlan birkaç hafta gecikir. Eski kadro aynı masada kalır.", "m9 d3 o-4", "mk_broad"], ["Yarın ilan et", "Ertesi akşam yüz bir pare top atılır.", "m8 o5 d3", "mk_republic"], "+mk_abolished")
  ],
  endings: [
    O("mk_broad_end", "+mk_broad", "Geniş Kadrolu Cumhuriyet", "Karşı-olgusal yol · 1923", "★", "cumhuriyet, Millî Mücadele’yi birlikte yürüten bütün kumandanların imzasıyla ilan edildi. Tartışmalar bitmedi; ama gazetelerde değil, aynı meclisin sıralarında sürdü.", "Son akşam sofrasını genişlet."),
    O("mk_real_end", "+mk_republic", "Yüz Bir Pare Top", "Tarihte olduğu gibi · 1923", "★", "Derne’de su kuyusu sayan subay, yeni bir devletin ilk cumhurbaşkanı seçildi. Önünüzde yıkılmış şehirler, boş bir hazine ve ilk kez kendi adına konuşan bir millet vardı.", "Taarruz, mütareke, ilan: hiçbirini erteleme."),
    O("mk_two_end", "+mk_two_heads", "Lozan’da İki Heyet", "Karşı-olgusal yol · 1923", "◇", "barış masasında iki heyet birbirini düzeltti. Antlaşma imzalandı fakat kapitülasyonların bir bölümü geri geldi. Meclis zaferi kazanmış, sözünü paylaşmak zorunda kalmıştı.", "Saltanatın geleceğini konferansa bırak."),
    O("mk_chanak_end", "+mk_chanak", "Çanakkale’de İkinci Savaş", "Karşı-olgusal yol · 1923", "⌛", "İzmir’in sevinci Boğaz siperlerinde söndü. İngiltere’yle çatışma kısa sürdü ama Doğu Trakya bir yıl daha yabancı işgalinde kaldı.", "Zaferin hızıyla Boğaz’ı zorla."),
    O("mk_long_end", "", "Bir Mevsim Daha", "Karşı-olgusal yol · 1923", "⌛", "taarruz kesin sonuç vermedi. Ordu İzmir’i göremeden kışladı; barış, haritada yarım kalmış bir çizgiyle konuşuldu.", "Kocatepe’de ihtiyatlı davran.")
  ],
  falls: {
    legitimacy: "kongreler başka isimler aramaya başladı. Kimin adına konuştuğunuzu soran telgrafa verecek cevabınız kalmadı.",
    army: "elde muharebeye girecek alay kalmadı. Harita üzerinde haklıydınız, arazide yalnız.",
    treasury: "son mermi sandığı da açıldı ve içi samandı. Kağnı kolları boş döndü.",
    diplomacy: "bütün devletler aynı tarafta birleşti. Mücadele, her cephede birden sürmek zorunda kaldı ve sürdürülemedi."
  }
},
{
  id: "sabahaddin", kind: "character", title: "Prens Sabahaddin", years: "1899–1948", art: 1, portrait: "sabahaddin-art.jpg",
  tagline: "Saraydan kaçan prens, yerinden yönetimin savunucusu.",
  goal: "Ordunuz yok, fikriniz var. Taraftar toplayın ama fikrinizi taraftara feda etmeyin; kese boşalmadan ve kapınıza zabıta gelmeden.",
  labels: { legitimacy: "Taraftar", army: "Emniyet", treasury: "Kese", diplomacy: "Avrupa" },
  guide: { legitimacy: "Yerinden yönetim fikrini savunan insanlar.", army: "Tutuklanmadan yaşayabilme payınız.", treasury: "Gazete, yolculuk ve sürgün parası.", diplomacy: "Avrupa’daki dostlarınız ve onların beklentileri." },
  start: { legitimacy: 34, army: 44, treasury: 52, diplomacy: 42 },
  chapters: [[1908, "JÖN TÜRK PARİS’İ"], [1914, "MEŞRUTİYET MUHALEFETİ"], [1920, "SAVAŞ VE MÜTAREKE"], [1999, "SON SÜRGÜN"]],
  intro: [
    { date: "1877 · Kuruçeşme", title: "Sultanın yeğeni", text: "Anneniz Seniha Sultan, II. Abdülhamid’in kız kardeşi. Çocukluğunuz özel hocalarla, piyano ve kimya dersleriyle, bir de konağın önündeki hafiyelerle geçti.", art: 0 },
    { date: "Aralık 1899 · Marsilya vapuru", title: "Babanın kararı", text: "Babanız Damad Mahmud Paşa, iki oğlunu alıp Avrupa’ya kaçtı. Sultan geri dönmeniz için önce para, sonra tehdit gönderdi.", art: 1 }
  ],
  scenes: [
    K("sb_mektup", "1900-3", "Paris", "Damad Mahmud Paşa", "Babası", "Dayının Teklifi", "Saraydan gelen elçi affedileceğinizi, borçlarınızın ödeneceğini söylüyor. Babanız mektubu masaya bıraktı ve kararı size sordu.", "Abdülhamid, kız kardeşinin ailesini geri getirmek için birçok kez elçi gönderdi. Damad Mahmud Paşa 1903’te Brüksel’de sürgünde öldü.",
      ["Parayı alıp oyala", "Kasa dolar, Jön Türkler arasında fısıltı başlar.", "h13 m-9"], ["Mektubu gazetede yayımla", "Bütün Paris okur. Geri dönüş yolu kapanır.", "m11 h-8 o-4"]),
    K("sb_kongre", "1902-2", "Paris", "Ahmed Rıza Bey", "Meşveret başyazarı", "Pontalis’in Evinde Kongre", "Kırk küsur muhalif bir salonda. Siz, reform için büyük devletlerin güvencesini istiyorsunuz. Ahmed Rıza “yabancı müdahalesi ihanettir” diyor.", "1902 Paris Kongresi müdahale meselesinde ikiye bölündü. Sabahaddin’in grubu çoğunluktaydı ama hareket parçalandı.",
      ["Müdahale maddesini çıkar", "Ahmed Rıza salonda kalır. Avrupa’daki dostlarınız şaşırır.", "m9 d-10", "sb_united"], ["Maddede ısrar et", "Oylamayı kazanır, hareketi ikiye bölersiniz.", "d11 m-6", "sb_split"]),
    K("sb_demolins", "1905-5", "Paris", "Edmond Demolins", "Toplumbilimci", "Okunan Bir Kitap", "Demolins, toplumları memur yetiştirenler ve kendi işini kuranlar diye ayırıyor. Bu fikir size aradığınız anahtarı veriyor. Şimdi onu Türkçeye çevirmek gerek.", "Sabahaddin, Le Play ve Demolins’in toplumbilim okulundan etkilendi; şahsî teşebbüs ve adem-i merkeziyet fikirlerini bu temelde kurdu.",
      ["Önce kalın bir kitap yaz", "Az kişi okur, okuyan değişir.", "m4 h-5 d6", "sb_book"], ["Kısa bildirilerle yay", "Bildiriler Anadolu’ya bavul diplerinde girer.", "m10 h-7 o-3"]),
    K("sb_erzurum", "1906-10", "Erzurum", "Hüseyin Tosun Bey", "Cemiyet elçisi", "Erzurum’dan Haber", "Şahsî vergiye karşı esnaf kepenk kapattı. Kılık değiştiren arkadaşınız oradan yazıyor: Halk hazır, yalnız bir örgüt eksik.", "1906–07 Erzurum vergi ayaklanmasında Sabahaddin’in cemiyetinden Hüseyin Tosun’un payı olduğu bilinir.",
      ["Silahsız kalmalarını iste", "Vergi geri çekilir. Kan dökülmez.", "m9 o4 h-3"], ["Ayaklanma parası gönder", "Vali kovulur, ardından tutuklamalar başlar.", "m6 h-11 o-9"]),
    K("sb_ikinci", "1907-12", "Paris", "Ahmed Rıza Bey", "Terakki ve İttihat", "Yıkmakta Birleşmek", "İkinci kongre toplandı. Ermeni Devrimci Federasyonu da masada. Herkes Abdülhamid’in gitmesini istiyor, kimse sonrasını konuşmak istemiyor.", "Aralık 1907 kongresi ortak eylem kararı aldı. Kurulacak devletin biçimi açıkta bırakıldı.",
      ["Sonrası için söz iste", "Metne vilayet meclisleri maddesi girer; imza atanlar azalır.", "m-5 d7", "sb_pledge"], ["Ortak bildiriyi imzala", "Kapanışta herkes ayakta. Anlaşmazlık cebinizde kalır.", "m10"]),
    K("sb_donus", "1908-9", "Galata Rıhtımı", "Talat Bey", "İttihat ve Terakki", "Rıhtımda Bir Tabut", "Babanızın naaşıyla döndünüz, binlerce kişi karşıladı. Talat size İttihat ve Terakki’de saygın bir köşe öneriyor. Karşılığında adem-i merkeziyet sözünü daha az kullanacaksınız.", "Sabahaddin 2 Eylül 1908’de babasının naaşıyla İstanbul’a döndü. Adem-i merkeziyet fikri kısa sürede “bölücülük” diye suçlandı.",
      ["Cemiyetle çalışmayı dene", "Kapılar açılır, konuşmalarınız kısalır.", "o11 m-8", "sb_inside"], ["Ahrar’a omuz ver", "Seçime üç ay kala muhalefetin adı olursunuz.", "m9 o-8", "sb_ahrar"]),
    K("sb_ders", "1908-11", "Beyoğlu", "Rum ve Ermeni gazeteciler", "Muhabirler", "Kelimenin Bedeli", "Tanin’e göre “adem-i merkeziyet” imparatorluğu bölmek demek. Kelimeyi açıklamak mı, değiştirmek mi gerekiyor?", "Sabahaddin, fikrinin siyasî özerklik değil idarî yetki paylaşımı olduğunu açıklayan yazılar yayımladı.",
      ["Sabırla açıklayan yazı yaz", "Üç mektup yayımlanır. Okuyan anlar, bağıran okumaz.", "m5 h-5 d3", "sb_book"], ["Adını “tevsi-i mezuniyet” koy", "Kelime Kanun-ı Esasi’den alınma, saldırı hafifler. Bazıları geri adım sayar.", "o8 m-3"]),
    K("sb_31mart", "1909-4", "İstanbul", "Mahmud Şevket Paşa", "Hareket Ordusu Kumandanı", "Savaş Gemisindeki Subaylar", "Ayaklanma sürerken bazı deniz subayları size geldi: Saray topa tutulsun mu? Şimdi Hareket Ordusu şehirde ve adınız tutuklananlar listesinde.", "Sabahaddin 31 Mart Vakası sonrasında tutuklandı, Mahmud Şevket ve Hurşid Paşaların araya girmesiyle serbest bırakıldı.",
      ["Divan-ı Harp’e kendin git", "Bir gece sorgulanır, özürle bırakılırsınız.", "m9 o-4"], ["Fransız vapuruna geç", "Güvendesiniz. Şehirde “kaçtı” denir.", "o9 m-9 d4"]),
    K("sb_halaskar", "1912-7", "İstanbul", "Sadık Bey", "Hürriyet ve İtilaf", "Subaylardan Bir Mektup", "Halâskâr Zâbitan adlı bir grup, İttihatçı kabineyi muhtırayla düşürmek istiyor. Sizden siyasî bir ad bekliyorlar. Yıllardır ordunun siyasete karışmasına karşı yazıyorsunuz.", "Halâskâr Zâbitan’ın muhtırası Temmuz 1912’de Said Paşa kabinesinin düşmesinde etkili oldu.",
      ["Askerin desteğini geri çevir", "İlkeniz sağlam kalır, muhalefet sizi saf bulur.", "m6 o-7 d4", "sb_principle"], ["Adını kullanmalarına izin ver", "Kabine düşer. Bir sonraki muhtıranın da kime yazılacağını bilemezsiniz.", "m4 o7 d-6"]),
    K("sb_suikast", "1913-6", "İstanbul", "Satvet Lütfi Bey", "Yakın arkadaşı", "Aranan Prens", "Mahmud Şevket Paşa vuruldu. Cemal Bey muhalefeti topluyor, adınız listede. Yakınlarınız bir İtalyan gemisinde yer buldu.", "Sabahaddin suikastla ilişkilendirildi ve gıyabında idama mahkûm edildi. Yurt dışına kaçtı.",
      ["Saklanıp savunma hazırla", "Üç ev değiştirirsiniz. Savunmanız basılır ama mahkeme okumaz.", "m9 o-15 h-6"], ["Gemiye bin", "Boğaz’ın ışıkları ikinci kez geride kalır.", "o10 m-6 h-7"]),
    K("sb_cenevre", "1916-3", "Cenevre", "İngiliz bir ziyaretçi", "Resmî görevi belirsiz", "Göl Kıyısında Teklif", "Ziyaretçi, ayrı barış için İstanbul’da bir hükûmet değişikliğini destekleyebileceklerini söylüyor. Karşılığında Boğazlar hakkında bir söz istiyor.", "Sabahaddin savaş yıllarını Avrupa’da geçirdi, ayrı barış için girişimlerde bulundu. Bu görüşmenin içeriği kurgudur.",
      ["Boğazlar sözünü reddet", "Ziyaretçi şapkasını alır. Savaş siz olmadan sürer.", "m8 d-10", "sb_principle"], ["Görüşmeyi sürdür", "Yazışmalar uzar, hiçbir yere varmaz. Mektupların bir kopyası İstanbul’a ulaşır.", "d11 h7 m-10"]),
    K("sb_mutareke", "1919-10", "İstanbul", "Rauf Bey", "Heyet-i Temsiliye", "Anadolu’dan Soru", "İşgal altındaki şehre döndünüz. Ankara’ya geçecek heyetler sizden bir işaret bekliyor. Yerel kongreler, yıllardır anlattığınız yerinden örgütlenmenin ta kendisi.", "Sabahaddin Mütareke’de İstanbul’a döndü ve Millî Mücadele’yi destekleyen açıklamalar yaptı, Anadolu’ya geçmedi.",
      ["İstanbul’dan destek yaz", "Yazınız Ankara’da okunur ve arşivlenir.", "m5 o4"], ["Anadolu’ya geç", "Bir kongre salonunda ilk kez köylüler sizi dinler.", "m14 o-9 h-6", "sb_anatolia"]),
    K("sb_vilayet", "1921-1", "Ankara", "Mehmed Şükrü Bey", "Karahisar mebusu", "Vilayet Şûraları Maddesi", "Meclis Teşkilat-ı Esasiye’yi görüşüyor. Taslakta vilayetlere geniş yerel yetki veren maddeler var. Sizden görüş istendi.", "1921 Anayasası vilayet ve nahiyelere tüzel kişilik ve yerel yetkiler tanıyordu. Sabahaddin’in hazırlık çalışmasına katılması karşı-olgusaldır.",
      ["Maddeleri sade tut", "Metin kısa kalır ve uygulanabilir.", "m9 d3", "sb_law"], ["Mali özerkliği de ekle", "Maddeler geçer, bütçeyi soranlar çoğalır.", "m5 h-9 d5", "sb_law"], "+sb_anatolia"),
    K("sb_surgun", "1924-3", "Sirkeci", "Polis müdürü", "Sınır dışı memuru", "Yetmiş İki Saat", "Halifelik kaldırıldı, hanedan üyeleri ülkeden çıkarılıyor. Anneniz sultan olduğu için liste sizi de kapsıyor. Hayatınız boyunca o hanedana karşı yazdınız.", "3 Mart 1924 kanunu hanedan mensuplarını sınır dışı etti. Sabahaddin de bu kapsamda ülkeden ayrıldı ve bir daha dönmedi.",
      ["Meclise istisna dilekçesi ver", "Dilekçe okunur. Kanun istisna tanımaz ama cümleleriniz tutanağa geçer.", "m8 h-4"], ["Sessizce trene bin", "Vagon penceresinden bir şehir üçüncü kez uzaklaşır.", "o6 m-4"]),
    K("sb_son", "1947-9", "Neuchâtel yakını", "Kiracısı olduğu köylü", "Ev sahibi", "Dağ Evinde Bir Sandık", "Bir ahırın üstündeki odada yaşıyorsunuz. İstanbul’dan bir genç yazmış: Fikirlerinizi yeniden basmak istiyor. Sandıktaki notlar yarım yüzyıllık.", "Prens Sabahaddin 30 Haziran 1948’de İsviçre’de yoksulluk içinde öldü. Naaşı 1952’de İstanbul’a getirildi.",
      ["Notları gence gönder", "Sandık postayla yola çıkar.", "m12 h-4", "sb_legacy"], ["Notları düzeltmeye devam et", "Bir cümle daha, bir virgül daha.", "d5 m-2", "sb_unfinished"])
  ],
  endings: [
    O("sb_law_end", "+sb_law +sb_legacy", "Vilayetlerin Anayasası", "Karşı-olgusal yol · 1948", "⌬", "adınız bir dönemin suçlamasıyla değil, 1921 metninin iki maddesiyle anıldı. Maddeler sonra değişti. Hukuk fakültelerinde hâlâ “Sabahaddin maddeleri” diye soruluyor.", "Mütarekede Anadolu’ya geç, sonra notlarını paylaş."),
    O("sb_principle_end", "+sb_principle +sb_legacy", "Kimseye Borçlu Olmayan Adam", "Sürgün · 1948", "✦", "ne ordu, ne saray, ne yabancı elçilik sizi satın alabildi. İktidara hiç gelmediniz. Bir genç, notlarınızı yirmi yıl sonra yeniden bastı ve önsöze yalnız şunu yazdı: “Haklı çıkması için acele etmemişti.”", "Askerin ve yabancının yardımını geri çevir."),
    O("sb_legacy_end", "+sb_legacy", "Postaya Verilen Sandık", "Sürgün · 1948", "✧", "fikirleriniz sahibinden uzun yaşadı. Sandıktaki notlar İstanbul’da küçük bir çevrede elden ele dolaştı; kelimeniz bu kez kimseyi korkutmadı.", "Dağ evindeki sandığı kapatma."),
    O("sb_real_end", "", "Ahırın Üstündeki Oda", "Tarihte olduğu gibi · 1948", "†", "bir sultanın torunu, İsviçre’de bir köylünün evinde öldü. Son defteriniz yarım kalmış bir cümleyle bitiyordu.", "Notları düzeltmeyi hiç bitirme.")
  ],
  falls: {
    legitimacy: "salonda sizden başka kimse kalmadı. Haklı olup olmadığınızı soracak biri de yoktu.",
    army: "bir sabah kapı kırıldı. Dosyanızda fikirleriniz değil, adresleriniz yazıyordu.",
    treasury: "matbaacı son sayıyı veresiye basmadı. Gazetesi olmayan bir sürgün, yalnızca uzakta yaşayan biridir.",
    diplomacy: "Avrupa’daki kapılar sırayla kapandı. Oturma izniniz bir imzayla geri alındı."
  }
},
{
  id: "cavid", kind: "character", title: "Cavid Bey", years: "1908–1926", art: 2, portrait: "cavid-bey-art.jpg",
  tagline: "Maliyeci, hatip, savaşa itiraz eden nazır.",
  goal: "Bütçe açık veriyor, krediler şarta bağlı, cemiyet ise sabırsız. Rakamların doğru kalmasını sağlayın; mümkünse siz de hayatta kalın.",
  labels: { legitimacy: "İtibar", army: "Cemiyet", treasury: "Bütçe", diplomacy: "Kredi" },
  guide: { legitimacy: "Mecliste ve basında sözünüzün ağırlığı.", army: "İttihat ve Terakki içindeki yeriniz.", treasury: "Gelirle giderin birbirini tutması.", diplomacy: "Paris, Londra ve Berlin bankalarının güveni." },
  start: { legitimacy: 46, army: 44, treasury: 32, diplomacy: 44 },
  chapters: [[1912, "MEŞRUTİYET MALİYESİ"], [1915, "KREDİ VE HARP"], [1919, "SAVAŞ BÜTÇESİ"], [1999, "HESAP GÜNÜ"]],
  intro: [
    { date: "1905 · Selanik", title: "İktisat öğretmeni", text: "Mülkiye’den mezun, Selanik’te bir okul müdürüsünüz. İlm-i İktisat adlı ders kitabınız okunuyor; akşamları ise başka bir cemiyetin toplantılarına gidiyorsunuz.", art: 1 },
    { date: "Temmuz 1908 · Selanik", title: "Meydandaki hatip", text: "Hürriyet günlerinde kürsüye çıktınız. Kalabalık, bir maliyecinin de coşturabildiğini o gün öğrendi.", art: 1 }
  ],
  scenes: [
    K("cv_butce", "1909-7", "Maliye Nezareti", "Charles Laurent", "Fransız mali müşavir", "Gerçek Bütçe", "Otuz dört yaşında nazırsınız. İlk kez bütün gelir ve giderler tek deftere yazıldı ve açık, tahmin edilenin iki katı. Müşavir sayının mecliste yumuşatılmasını öneriyor.", "Meşrutiyet döneminin ilk çağdaş bütçeleri Laurent’ın da katkısıyla hazırlandı ve mecliste açıkça tartışıldı.",
      ["Açığı olduğu gibi oku", "Salon susar. Ertesi gün bankalar size güvenmeye başlar.", "m9 d6 o-6"], ["Rakamı yumuşat", "Alkış alırsınız. Gerçek sayı çekmecede kalır.", "o7 d-7 h-3"]),
    K("cv_paris", "1910-9", "Paris", "Fransız Maliye Bakanı", "Hazine", "Şartlı Kredi", "Paris borcu vermeye razı, fakat bütçenize bir Fransız denetçi oturtmak istiyor. Berlin aynı parayı şartsız öneriyor.", "1910 Paris kredisi denetim şartı yüzünden çöktü; Osmanlı parayı Alman bankalarından aldı.",
      ["Denetçiyi süreli kabul et", "Kredi gelir. Meclis size “Paris’in nazırı” der.", "h12 d8 m-10"], ["Berlin’in parasını al", "Gurur kurtulur. Yeni alacaklının da bir gün şartı olacaktır.", "h9 d-7 o6 m4"]),
    K("cv_istifa", "1911-5", "İstanbul", "Miralay Sadık Bey", "Hizb-i Cedid", "Partideki Fırtına", "Muhalif kanat sizi masonlukla, bankacılarla içli dışlı olmakla suçluyor. Merkez, ortalık yatışsın diye çekilmenizi istiyor.", "Cavid Bey 1911’de parti içi muhalefetin baskısıyla nazırlıktan çekildi, sonra yeniden kabineye girdi.",
      ["Kürsüden cevap ver", "İki saat konuşursunuz. Kazanır, düşman edinirsiniz.", "m11 o-9"], ["Bir süre geri çekil", "Fırtına diner. Bütçe başkasının eline geçer.", "o8 h-7"]),
    K("cv_1913", "1913-1", "İstanbul", "Talat Bey", "Cemiyet merkezi", "Baskından Sonra", "Bâbıâli basıldı, hazinede on günlük para var. Talat sizi hemen Avrupa’ya para bulmaya göndermek istiyor. Baskını onayladığınızı soran yok.", "Cavid Bey 1913’te Paris ve diğer başkentlerde kredi ve demiryolu görüşmeleri yürüttü.",
      ["Şart koş: seçim yapılsın", "Merkez kızar, sizi yine de gönderir. Bankacılar bunu iyi karşılar.", "o-10 d7 m7", "cv_principle"], ["Sormadan trene bin", "Paris’te maaşların bir ayını kurtarırsınız.", "o8 h7 m-5"]),
    K("cv_fransiz", "1914-4", "Paris", "Fransız elçilik müsteşarı", "Dışişleri", "Son Büyük Kredi", "Sekiz yüz milyon frank. Karşılığında demiryolu ve liman imtiyazları. İmzalarsanız hazine üç yıl nefes alır. İmtiyaz haritası Suriye’yi baştan başa kesiyor.", "Nisan 1914 Osmanlı–Fransız anlaşması büyük bir kredi ve demiryolu imtiyazları içeriyordu. Savaş çıkınca uygulanamadı.",
      ["İmtiyazları daralt", "Kredi küçülür, harita da öyle.", "h5 d-3 m7"], ["Anlaşmayı bütünüyle imzala", "Kasa ilk kez dolu. Savaş birkaç ay uzakta.", "h14 d8 m-7"]),
    K("cv_teklif", "1914-8", "Tarabya", "Said Halim Paşa", "Sadrazam", "Geç Öğrenilen İttifak", "Paşa size Almanya ile imzalanan metni gösterdi. İtilaf elçileri ise tarafsız kalmanız karşılığında toprak bütünlüğü ve kapitülasyon görüşmesi öneriyor.", "Cavid Bey ittifakı sonradan öğrendi ve karşı çıktı. Ağustos 1914’te İtilaf elçileriyle tarafsızlık şartlarını görüştü.",
      ["İtilaf’tan yazılı teminat iste", "Elçiler yazılı söz vermekten kaçınır. Yine de kapı açık kalır.", "d11 o-9", "cv_neutral"], ["Kabinede sessiz kal", "İttifak işlemeye başlar. Altın dolu bir tren Berlin’den yola çıkar.", "o9 h8 m-9"]),
    K("cv_harp", "1914-11", "İstanbul", "Talat Bey", "Dahiliye Nazırı", "İstifa Mektubu", "Alman amiral Rus limanlarını topa tuttu, savaş başladı. Üç nazır istifa etti. Talat, sizin kalmanızı rica ediyor: “Para işini senden başka bilen yok.”", "Cavid Bey Karadeniz baskını üzerine istifa etti ama mali konularda danışman olarak çalışmayı sürdürdü.",
      ["İstifa et ve sus", "Kapıyı kapatırsınız. İtirazınız günlüğünüzde kalır.", "m9 o-10 h-6", "cv_resigned"], ["İstifa et, rakamlara bak", "Nazır değilsiniz ama Berlin’e giden heyetin başındasınız.", "h8 o4 m-3"]),
    K("cv_berlin", "1916-2", "Berlin", "Karl Helfferich", "Alman hazinesi", "Kâğıda Çevrilen Altın", "Savaş avansları Alman hazine bonosu karşılığında kâğıt parayla ödenecek. Helfferich altın istemenizi “müttefikçe” bulmuyor. Halk kâğıdı görünce altını yastık altına saklıyor.", "Osmanlı evrak-ı nakdiyesi Alman hazine bonolarına karşılık çıkarıldı. Savaş içinde kâğıt para değerinin büyük bölümünü yitirdi.",
      ["Altın karşılığında ısrar et", "Para az gelir, değeri tutar.", "h6 d-9 m6"], ["Bonoyu karşılık say", "Matbaa gece gündüz çalışır. Ekmek ayda iki kez zamlanır.", "h-10 d9 o6"]),
    K("cv_iase", "1917-3", "İstanbul", "Kara Kemal", "Esnaf cemiyetleri", "Ekmeğin Defteri", "Yeniden nazırsınız. Kara Kemal’in şirketleri iaşeden büyük kâr ediyor, bu kârın “millî sermaye” olduğunu söylüyor. Şehirde ekmek kuyruğu bir sokak boyu.", "Savaş yıllarında iaşe işini yürüten İttihatçı şirketler harp zenginleri doğurdu. Cavid Bey müdahaleci politikaları eleştiriyordu.",
      ["Harp kazancına vergi koy", "Vergi çıkar, tahsildar cesaret edemez. Yine de adınız kuyrukta iyi anılır.", "m12 o-13 h5"], ["Şirketlere dokunma", "Cemiyet memnun. Kuyruk uzar.", "o9 m-11 h-4"]),
    K("cv_mutareke", "1918-10", "İstanbul", "Ahmed İzzet Paşa", "Sadrazam", "Mütareke Kabinesi", "Savaş kaybedildi. İzzet Paşa kabinesine sizi de çağırıyor. İttihatçı arkadaşlarınız ise ülkeden kaçmaya hazırlanıyor ve gitmeleri için sizden zaman istiyor.", "Cavid Bey İzzet Paşa kabinesinde Maliye Nazırı oldu. Kabine, İttihatçı önderlerin kaçışına göz yummakla suçlandı.",
      ["Kaçışı kabineye bildir", "Gemi yine de kalkar. En azından siz susmamış olursunuz.", "m10 o-14", "cv_principle"], ["Haberin yokmuş gibi davran", "Üç gün sonra bütün şehir öğrenir, sizin bildiğinizi de.", "o7 m-10"]),
    K("cv_kacak", "1919-7", "İstanbul", "Hüseyin Cahit Yalçın", "Tanin başyazarı", "Yan Odadaki Adam", "Divan-ı Harp sizi on beş yıl küreğe mahkûm etti. Dostlarınızın evlerinde saklanıyorsunuz. Hüseyin Cahit tutuklandı, sıra sizde.", "Cavid Bey 1919’da gıyabında mahkûm edildi, bir süre saklandıktan sonra İsviçre’ye geçti.",
      ["Teslim olup savun", "Rakamlarla savunma yaparsınız. Malta yolu açılır, mahkûmiyet hafifler.", "m9 h-3 o-4"], ["Sahte pasaportla çık", "Cenevre’de küçük bir oda, büyük bir borç dosyası.", "d8 m-5"]),
    K("cv_lozan", "1923-1", "Lozan", "İsmet Paşa", "Başdelege", "Borç Masasında İtiraz", "Lozan’da mali müşavirsiniz. Alacaklılar borcun altınla ödenmesini istiyor. Siz ödeme takvimiyle uzlaşma önerdiniz. İsmet Paşa ise size güvenmiyor.", "Cavid Bey Lozan’a müşavir olarak katıldı. Borçlar konusunda İsmet Paşa’yla anlaşamadı ve heyetten ayrı düştü.",
      ["Heyetin çizgisine uy", "Görüşünüzü nota ekler, susarsınız. Ankara bunu not eder.", "o6 d-5 h4", "cv_loyal"], ["Raporu basına ver", "Haklı çıktığınız satırlar yıllar sonra okunacak. Bugün yalnızsınız.", "m7 d6 o-11"]),
    K("cv_toplanti", "1923-4", "Şişli", "Kara Kemal", "Eski iaşe nazırı", "Evdeki Toplantı", "Eski arkadaşlarınız evinizde toplandı. Seçim yaklaşıyor. Kimi parti kurmak istiyor, kimi sadece konuşmak. Kapının önünde bir polis var ve saklanmıyor.", "Nisan 1923’te Cavid Bey’in evinde yapılan toplantıda dokuz maddelik bir program kabul edildi. Bu toplantı 1926’da iddianameye girdi.",
      ["Açıkça parti kur", "Program gazetede yayımlanır. Gizli olmayan şey suçlanması zor bir şeydir.", "m8 o4", "cv_party"], ["Toplantıyı dağıt", "Herkes teker teker çıkar. Polis yine de sayar.", "o-7 h3", "cv_quiet"]),
    K("cv_mahkeme", "1926-8", "Ankara", "Ali Bey", "İstiklal Mahkemesi reisi", "Günlüğün Son Sayfası", "İzmir’de cumhurbaşkanına suikast planı ortaya çıktı. Savcı, evinizdeki eski toplantıyı tertibin hazırlığı sayıyor; siz plandan haberiniz olmadığını söylüyorsunuz. Reis kısa cevap istiyor. Oğlunuz Şiar iki yaşında.", "Cavid Bey 26 Ağustos 1926’da Ankara’da idam edildi. Mahkeme onu tertibin siyasî hazırlığıyla ilişkilendirdi; bu bağ tarihçiler arasında tartışmalıdır. Oğluna yazdığı notlar sonradan yayımlandı.",
      ["Rakamlarla uzun savunma yap", "Dört saat konuşursunuz. Yabancı gazeteler cümle cümle yazar.", "m8 d6 o-6", "cv_defence"], ["Oğluna mektup yaz", "Mahkemeye kısa, deftere uzun konuşursunuz.", "m5 h2", "cv_letter"])
  ],
  endings: [
    O("cv_saved_end", "+cv_party +cv_defence", "Müebbet Sürgün", "Karşı-olgusal yol · 1926", "⚖", "açıkça kurulmuş bir parti, gizli bir tertip sayılamadı. Hüküm sürgüne çevrildi. Lozan borçlarının son taksiti ödendiğinde yaşlı bir iktisat profesörüydünüz ve hesabı virgülüne kadar biliyordunuz.", "Evdeki toplantıyı gizleme, mahkemede susma.", { minMetrics: { legitimacy: 45 } }),
    O("cv_professor_end", "+cv_quiet +cv_loyal", "İktisat Kürsüsü", "Karşı-olgusal yol · 1926", "✦", "adınız iddianameden çıktı. Siyasete dönmediniz; Dârülfünun’da para teorisi okuttunuz. Öğrencileriniz, kâğıt para konusunu anlatırken neden sesinizin kısıldığını hiç sormadı.", "Lozan’da uyum göster, toplantıyı dağıt."),
    O("cv_principle_end", "+cv_principle +cv_letter", "Şiar’ın Defteri", "Tarihe yakın · 1926", "†", "hüküm değişmedi. Oğlunuza bıraktığınız defterde siyasete dair az, dürüstlüğe dair çok cümle vardı. Defter, mahkeme tutanağından daha uzun yaşadı.", "Cemiyete en az bir kez hayır de, sonra oğluna yaz."),
    O("cv_real_end", "", "Ağustos Gecesi", "Tarihte olduğu gibi · 1926", "†", "savaşa itiraz eden nazır, barışta idam edildi. Dosyanızda ne kadar yabancı kredi bulduğunuz değil, evinize kimlerin geldiği yazıyordu.", "Hiçbir kapı açılmazsa yol buraya çıkar.")
  ],
  falls: {
    legitimacy: "mecliste konuşurken sıralar boşaldı. Doğru rakamı söyleyen adamı dinleyen kalmamıştı.",
    army: "cemiyet adınızı listeden sildi. Bir gün nazırdınız, ertesi gün aranan bir maliyeci.",
    treasury: "defterin son sayfasında yalnız borç vardı. Devlet iflasını sizin imzanızla ilan etti.",
    diplomacy: "bankaların hiçbiri mektubunuzu açmadı. Kredisiz bir maliyecinin elinde yalnız kalem kalır."
  }
},
  ABDULHAMID
];
