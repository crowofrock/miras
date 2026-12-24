// Ana Hikâye'nin kararlara göre değişen parçaları: tavır, yankı, final tablosu ve "Ardınızda kalanlar".
// Kararlar "kart.yön" biçiminde anılır (ör. "jurnals.right"); "@temkin" o anki baskın tavırdır.

// Bu dört huy Ana Hikâye'de ve Kendi Hayatınız'da ortaktır; yüzün ifadesi de buna göre çizilir.
export const TAVIR = {
  vicdan: { name: "Vicdanlı", title: "Milletin Vicdanı", light: true, about: "Önce insanı, sonra hesabı düşünürsünüz.",
    final: "Size “Milletin Vicdanı” dediler. Haritaya bakarken köyleri, orduya bakarken anneleri gördünüz. Bu yüzden bazı kararlarınız geç, bazıları pahalı oldu. Ama en karanlık gecede bile birileri şunu bildi: O masada kendilerini düşünen biri var." },
  cesaret: { name: "Cesur", title: "Fırtınanın Dümencisi", light: true, about: "Korktuğunuz hâlde ilk adımı siz atarsınız.",
    final: "Size “Fırtınanın Dümencisi” dediler. Herkes limanı ararken siz dümeni açığa kırdınız. Her dalgayı doğru okumadınız. Ama gemi hiç başıboş kalmadı. Korkanlar bile sonunda sizin baktığınız yöne baktı." },
  temkin: { name: "Temkinli", title: "Son Lambanın Bekçisi", light: false, about: "Adım atmadan önce her taşı yoklarsınız.",
    final: "Size “Son Lambanın Bekçisi” dediler. Geceleri herkes uyurken siz bir kez daha hesap yaptınız. Birçok felaketi daha kapıdayken gördünüz. Ama bekleyen insan bazen trenin sesini de duyar, gittiğini de. Birkaç treni siz de perondan izlediniz." },
  demir: { name: "Sert", title: "Demir El", light: false, about: "Düzeni sağlamak için bedel ödetirsiniz.",
    final: "Size “Demir El” dediler. Emirleriniz kısa, kapılarınız kalındı. Dağılan bir ülkede düzen kurmak kolay değildi, siz kurdunuz. Yalnız geceleri, avluda yürüyen nöbetçinin ayak sesinden başka ses duyulmaz oldu. Sessizliği huzur sandığınız günler de oldu." }
};
const LETTER = { v: "vicdan", c: "cesaret", t: "temkin", d: "demir" };

// Her kartın sol ve sağ seçeneğinin beslediği huy.
const MAP = `
hurriyet tc sabahaddin vt jurnals vt bulgaria_bosnia tc march_31 vd army_politics cd abdulhamid_offer tc march31_tribunal vd abdulhamid_charter ct public_debt tc
crete_crisis tc gokalp vd hizb_cedit vd cup_fourth_faction ct tripoli tc abdulhamid_tripoli tc egypt_policy tc tripoli_corridor tc turk_ocagi vd itilaf_opposition vd
abdulhamid_balkan vc balkan_league tc balkan_refugees dv aegean_fleet_1912 dt babiali vd babiali_nazim_case vd babiali_confidence tc abdulhamid_parliament vd kemal_cup_challenge ct
babiali_fedai_trial vd babiali_fedai_network td cavid_program_1913 tc kemal_role_choice ct shevket_assassination vd parliament_1913 vd kemal_shevket_government tc edirne tc kemal_edirne_policy ct
shevket_party td west_thrace vt thrace_border vd west_thrace_independence vd west_thrace_treaty tc kemal_thrace_settlement ct kemal_edirne_conference_result tc athens_after_edirne vc
special_org vd parliamentary_intelligence vd kemal_party_identity ct liman_mission ct kemal_liman_policy ct national_economy vd coalition_budget vt kemal_budget_1914 vc armenian_reform dv
kemal_republic_question ct shevket_enver_rivalry vt shevket_election td kemal_intelligence_charter tc iran_committee vc greek_prewar_choice vc british_battleships tc cavid_entente_mission ct
alliance_1914 tc war_cabinet vd goben tc abdulhamid_war tc special_org_reorganization td kemal_alignment_1914 tc fedai_list vd capitulations tc black_sea td sarıkamis_council tc shevket_war_control vd
neutral_balkans vt sarıkamis tc sarıkamis_execution td entente_balkan_front tc kemal_civil_balkan_front tc sinai tc three_pashas_council td russian_caucasus_response tc egypt_war_diplomacy vd
sar_disaster_report vd sar_defence_dividend tc greece_central_war_choice td greece_neutral_choice vt entente_greece_choice td neutral_straits vt dardanelles tc entente_straits tv gallipoli_land tc
van_civilians vd april24 dv italy_choice_1915 td sinai_caution_result tc sinai_rush_result td russian_straits_plan ct tehcir dv kars_pursuit_result tc gallipoli_wait_result ct gallipoli_resist_result cd
tripoli_war_link vt italian_naval_pressure ct neutral_trade_pressure vt neutral_fortress_pressure vd red_crescent vd emval dv bulgarian_alignment tc cemal_syria_power vt italy_neutral_effect vc
gallipoli_aftermath vd neutral_eastern_reform vt erzurum_winter_1916 ct kut tc sykes_picot vd neutral_reform vt arab_revolt dv kut_aftermath tc kemal_neutral_congress vc wartime_economy vd
yakup_cemil_plot vt galicia tc neutral_arab_provinces vd abdulhamid_succession vt caucasus_1917_ledger tc neutral_1917 vd baghdad tc russian_revolution tc entente_russia_revolution vc
baghdad_consequence ct us_entry vd neutral_wilson vd baghdad_retreat_result vt baghdad_hold_result vd peace_1917 dt greece_entente_entry ct shevket_1917_crisis ct mustafa_halep_report vd
kemal_assassination_order vd balfour vd war_reversal_council tc limited_victory_peace vd brest_litovsk tc brest_limited_result vd caucasus_expansion_result vd caucasus_victory_design tv
mesopotamia_victory_design cv german_collapse td damascus_fate tc levant_victory_design dv mudros tc shevket_armistice tc abdulhamid_legacy vd aleppo_after_damascus ct damascus_federal_test vt
mudros_caucasus_terms tc victory_order_congress vd neutral_postwar_debt tc leaders_escape tc occupation_istanbul tc property_return vd entente_victory vc karakol_network tc
armed_continuation_1919 tc kemal_entente_constitution cv shevket_postwar_election vd postwar_syria_map tc british_greek_plan ct italy_postwar_map vt damascus_afterwar cv italy_postwar_claim tc
italy_paris_rift td paris_izmir_decision tc izmir tc samsun tc postwar_commanders ct izmir_international_zone ct neutral_peace tc caucasus_veterans_1919 vd erzurum_sivas tc regional_resistance ct
kemal_neutral_settlement cv ali_galip_plot ct sivas_aftershock ct sivas_mandate ct amasya_protocol ct alternative_congress vd harbord_mandate tc misak tc italian_policy_payoff tc tbmm tc
regional_assembly vc alternative_assembly vd san_remo ct mandate_administration ct long_war_1920 vd sevres tc eastern_front vc east_protected_result vd east_military_result vd athens_election_1920 vt
southern_front vc soviet_ankara_terms vt no_greek_war_settlement cv regular_army vc inonu tc south_council_result vt south_command_result vc london_conference ct militia_model_result vd
regular_army_result ct talat_berlin tc soviet_gold tc kocgiri dv moscow_treaty_result vt soviet_distance_result tc france_cilicia_policy tc enver_return_bid dv greek_ankara_plan tc enver_at_border dc
enver_alt_return vt long_war_settlement vd enver_ankara_showdown cd sakarya vc alternative_front tc enver_sakarya tc allied_split tc enver_moscow tc greek_sakarya_result vt ankara_agreement tc
fethi_opposition vt enver_ismet_pact vd pasha_purge_plot vd french_dossier ct ismet_command ct cemal_tiflis tc regional_peace vt great_offensive tc enver_basmachi tc alternative_offensive cv
enver_offensive tc izmir_fire dv offensive_wait tv allied_final_strategy tc mudanya tc chanak_crisis vc enver_armistice tc ismet_peace_alt vd athens_collapse vt sultanate tc population_exchange tv
ittihad_revival vt lausanne dv alternative_peace vd lausanne_stalemate vc enver_peace vd mandate_end ct republic_1923 tc constitutional_kingdom vd alternative_regime vc enver_regime vd sheikh_said vd
`.trim().split(/\s+/);
const MOODS = new Map();
for (let index = 0; index < MAP.length; index += 2) MOODS.set(MAP[index], { left: LETTER[MAP[index + 1][0]], right: LETTER[MAP[index + 1][1]] });

// Kart açıldığında metnin altına gelen söz. İlk uyan satır gösterilir.
export const ECHOES = {
  march_31: [["jurnals.right", "Yaktığınız mektupların külü soğudu. İçlerinden biri bu geceyi haber veriyor olabilirdi."], ["jurnals.left", "Kurulun incelediği mektuplardan birinde kışladaki huzursuzluk yazıyordu. O gün önemsiz görünmüştü."]],
  march31_tribunal: [["march_31.left", "Görüştüğünüz çavuş da sanıkların arasında. Gözlerini sizden kaçırmıyor."], ["march_31.right", "Mahkeme binasının önünde Hareket Ordusu’nun çadırları hâlâ duruyor."]],
  public_debt: [["bulgaria_bosnia.right", "Sınıra giden ordunun masrafı daha ödenmedi. Defterin ilk sayfasında o yazıyor."], ["bulgaria_bosnia.left", "Avusturya’dan alınan tazminat defterde tek artı işareti olarak duruyor."]],
  crete_crisis: [["public_debt.right", "Hazine boş ama borcunuz da yok. Halk bu kez silahını değil, alışverişini kullanmak istiyor."]],
  gokalp: [["sabahaddin.left", "Söz verdiğiniz illerden mektuplar geldi. Her biri kendi dilinde bir ders istiyor."], ["sabahaddin.right", "Yetkiyi İstanbul’da topladınız. Şimdi öğretmenler ders programını da sizden bekliyor."]],
  hizb_cedit: [["army_politics.right", "İtiraz edenlerin yarısı üniformalı. Subaylar partide kaldıkça tartışma da kışlaya giriyor."], ["army_politics.left", "Bu kez salonda üniforma yok. Kavga yalnız sözle yapılıyor."]],
  tripoli: [["crete_crisis.left", "Büyük devletlere daha önce de başvurmuştunuz. O dosya hâlâ cevap bekliyor."], ["@cesaret", "Genç subaylar kapınızda. “Siz izin verirsiniz,” diye gelmişler."]],
  turk_ocagi: [["gokalp.right", "Tek programlı okulların ilk mezunları şimdi bu salonda şiir okuyor."], ["gokalp.left", "Çok dilli okullardan gelen gençler kapıda kararsız duruyor. İçeride onlara da yer var mı?"]],
  itilaf_opposition: [["hizb_cedit.right", "Partiden attıklarınız yeni partinin kurucuları oldu."], ["hizb_cedit.left", "Kurultayda dinlediğiniz isimler bu kez rakip sırada ama size selam veriyor."]],
  balkan_league: [["tripoli.right", "En iyi subaylarınız hâlâ çölde. Harita odasında boş sandalyeler var."], ["tripoli.left", "Çölden çekilen subaylar geri döndü. Harita odası bu kez dolu."]],
  balkan_refugees: [["balkan_league.left", "Terhis edilen askerlerden biri kafilenin içinde. Bu kez kendi ailesini taşıyor."], ["balkan_league.right", "Güçlendirdiğiniz hat iki gün fazla dayandı. Bu kafile o iki gün sayesinde yola çıkabildi."]],
  aegean_fleet_1912: [["crete_crisis.right", "Girit boykotunu başlatan liman işçileri yine rıhtımda. Bu kez gemi bekliyorlar."]],
  edirne: [["balkan_refugees.right", "Yardım ettiğiniz göçmenlerin çoğu Edirneli. Evlerinin anahtarları hâlâ ceplerinde."], ["balkan_refugees.left", "Bir göçmen kadın yolunuzu kesti: “Bize ekmek vermediniz. Bari evimizi verin.”"]],
  athens_after_edirne: [["edirne.right", "Edirne’den gelen telgrafı Atina da okudu. Bu kez sizi ciddiye alıyorlar."], ["edirne.left", "Edirne’yi beklediniz. Atina da bunu not etti."]],
  thrace_border: [["edirne.right", "Şehre dönen aileler kapılarını kendi anahtarlarıyla açtı."]],
  greek_prewar_choice: [["athens_after_edirne.left", "Atina’daki elçiniz yazıyor: “Geçen yılki teklifimizi unutmamışlar.”"], ["athens_after_edirne.right", "Sipariş ettiğiniz gemiler yüzünden Atina da gemi sipariş etti."]],
  british_battleships: [["athens_after_edirne.right", "Halk bu gemiler için yüzüğünü, bileziğini vermişti. Şimdi hepsi Britanya’nın limanında."], ["public_debt.left", "Gemilerin parasının bir kısmı borçtu. Borç duruyor, gemi yok."]],
  capitulations: [["public_debt.left", "Borç veren bankaların müdürleri bugün ilk kez bekleme odasında oturuyor."], ["public_debt.right", "“Zaten borç istemiyordunuz,” diyor elçi. “Şimdi bizi de istemiyorsunuz.”"]],
  goben: [["british_battleships.right", "Almanya’ya bir adım atmıştınız. Almanya iki gemiyle geldi."], ["british_battleships.left", "Britanya’ya yazdığınız protesto cevapsız kaldı. Cevap, iki Alman gemisi oldu."]],
  sarıkamis: [["liman_mission.right", "Alman subaylar haritaya bakıyor. Kar onların cetvelinde görünmüyor."], ["@vicdan", "Masadaki raporda asker sayısı var. Kaç çift kışlık bot olduğu yazmıyor. Onu siz sordunuz."]],
  sar_disaster_report: [["sarıkamis.right", "Dağa gönderdiğiniz genç teğmenin son mektubu da bu dosyada."]],
  dardanelles: [["goben.right", "Kattığınız iki gemi Boğaz’ın içinde bekliyor. Topları karaya dönük."]],
  gallipoli_aftermath: [["gallipoli_land.right", "Conkbayırı’nda emir beklemeyen albayın adını bütün siperler biliyor."], ["gallipoli_land.left", "Emir geç geldi. Tepede kalanların adları bir deftere yazıldı."]],
  tehcir: [["van_civilians.left", "“Yalnız suçlu yargılanır” demiştiniz. Bu cümleyi hatırlayan bir vali, sizden telgraf bekliyor."], ["april24.right", "Delil istediğiniz dosyaların çoğu boş çıkmıştı."]],
  emval: [["tehcir.left", "Listedeki evlerden birinin sofrası toplanmamış. Memur bunu da yazmış."], ["tehcir.right", "Emri durdurdunuz. Yine de kapısı kapalı kalan evler var."]],
  red_crescent: [["balkan_refugees.right", "Balkan göçünde kurduğunuz aşevlerinin kazanları yeniden ortaya çıktı."]],
  wartime_economy: [["national_economy.left", "Kurduğunuz kooperatifler hâlâ defterini herkese açık tutuyor."], ["national_economy.right", "Desteklediğiniz tüccarların depoları dolu. Fırınların önü de dolu."]],
  arab_revolt: [["sykes_picot.left", "Görüştüğünüz temsilcilerden biri son bir mektup yolladı: “Keşke daha erken konuşsaydık.”"], ["cemal_syria_power.right", "Şam’dan gelen mektuplarda hep aynı ad var: Cemal Paşa."]],
  baghdad: [["kut.left", "Kut’ta beklemeyi bilmiştiniz. Bu kez bekleyen karşı taraf."], ["kut.right", "Kut’ta acele etmiştiniz. O gün düşen taburların yeri boş."]],
  mudros: [["alliance_1914.right", "Dört yıl önce aynı masada başka bir kâğıt imzalanmıştı. Mürekkep lekesi hâlâ duruyor."]],
  occupation_istanbul: [["mudros.left", "İmzaladığınız kâğıdın yedinci maddesi şimdi pencerenizin önünde demirliyor."], ["mudros.right", "İmzalamadınız. Gemiler yine geldi ama kimse “siz çağırdınız” diyemiyor."]],
  samsun: [["edirne.right", "Edirne’ye yürüdüğünüz günkü ses geri geldi: “Beklersek kimse vermez.”"], ["@temkin", "Bandırma Vapuru küçük, pusulası bozuk. Bütün riskleri yazdınız. Kâğıt bitti."]],
  erzurum_sivas: [["izmir.right", "İzmir’den gelen haberler her kongre salonunda ayakta dinleniyor."], ["izmir.left", "Topladığınız deliller Paris’te bir çekmeceye girdi. Delegeler artık çekmece beklemiyor."]],
  sivas_mandate: [["public_debt.left", "Bir delege ayağa kalktı: “Borcun ucunu tutan, ipin ucunu da tutar.”"], ["@cesaret", "Salon size bakıyor. Cevabı sizden önce tahmin edenler var."]],
  misak: [["tripoli.right", "Trablus’ta çarpışan subaylar şimdi mecliste. Haritaya parmaklarıyla dokunuyorlar."]],
  sevres: [["mudros.left", "Mondros’ta “bu son taviz” demiştiniz. Önünüzdeki kâğıt çok daha kalın."], ["misak.right", "Masada iki harita var. Biri onların, biri sizin ilan ettiğiniz."]],
  regular_army: [["izmir.right", "İzmir’den beri dağda olan efeler geldi. Yorgunlar ama silahları temiz."]],
  great_offensive: [["sarıkamis.right", "Sarıkamış’ı kimse unutmadı. Bu kez her taburun botu, mermisi ve ekmeği sayıldı."], ["sarıkamis.left", "Sarıkamış’ta beklemeyi seçmiştiniz. Komutan soruyor: “Artık hazır mıyız?”"], ["@cesaret", "Çadırdaki lamba söndü. Herkes sizin ayağa kalkmanızı bekliyor."]],
  izmir_fire: [["red_crescent.left", "Yıllar önce “herkese yardım edin” demiştiniz. Kızılaycılar yine sizden aynı sözü bekliyor."], ["izmir.right", "İlk kurşunun atıldığı rıhtımda bu kez duman var."]],
  sultanate: [["hurriyet.left", "1908’de padişahla uzlaşmıştınız. On dört yıl sonra aynı kapının önündesiniz."], ["hurriyet.right", "1908’de tüm yetkiyi meclise vermiştiniz. O cümle bugün tamamlanıyor."]],
  population_exchange: [["balkan_refugees.right", "Balkan göçünde yardım ettiğiniz çocuklardan biri şimdi memur. Listeleri o tutuyor."], ["izmir_fire.right", "İzmir rıhtımında kurtardığınız aileler de bu listede."]],
  republic_1923: [["hurriyet.right", "Meydanda yaşlı bir adam bağırıyor: “1908’de de buradaydım!”"], ["samsun.right", "Bandırma Vapuru’nun yolcularından biri salonda. Gözleri dolu."]]
};

// Finaldeki "Ardınızda kalanlar": [resimler, kart, sol sonuç, sağ sonuç]. Resim yolu assets altındadır.
const pair = name => [`miras/${name}-left`, `miras/${name}-right`];
export const LEGACY = [
  [pair("mektup"), "jurnals", "Mektupları üç kişi okudu. İftira edenin de adı yazıldı.", "Mektuplar yandı. Kimin kimi ihbar ettiği hiç öğrenilmedi."],
  [pair("iller"), "sabahaddin", "Taşradaki masada bir köylü ilk kez söz aldı.", "Her köprü, her okul için İstanbul’dan imza beklendi."],
  [pair("mahkeme"), "march31_tribunal", "Mahkemenin kapısı açıktı. Kararı herkes duydu.", "Karar bir gecede çıktı. Kimin suçlu olduğu hep tartışıldı."],
  [pair("hazine"), "public_debt", "Borç defterini meclis birlikte okudu.", "Kasa boştu ama anahtarı kimseye verilmedi."],
  [pair("dil"), "gokalp", "Aynı sırada farklı ninniler bilen çocuklar oturdu.", "Bütün çocuklar aynı kitabı ezberledi."],
  [pair("sandik"), "itilaf_opposition", "Oy sandığının başında bir gözlemci vardı.", "Sandığı silahlı adamlar bekledi. Sonuca az kişi inandı."],
  [["miras/gocmen-right", "miras/gocmen-left"], "balkan_refugees", "Göçmenler kendi başlarına toprak buldu. İlk kış çok ağır geçti.", "Rumeli’den gelen çocuklar sıcak bir odada uyudu."],
  [pair("edirne"), "edirne", "Edirne’nin minareleri sisin ardında kaldı.", "Edirne’ye girildiği sabah şehir sokağa döküldü."],
  [["miras/kizilay-left", "sahne/29"], "red_crescent", "Çadırda sıra vardı ama kimseye adı sorulmadı.", "Hastaneler askerlere yetişti. Siviller sırada bekledi."],
  [["miras/bos-ev", "miras/dogu-right"], "tehcir", "Yola çıkarılanların çoğu dönemedi. Bu kapı açık kaldı.", "Emri durdurdunuz. Birçok aile kendi evinde kaldı."],
  [["sahne/16", "miras/rihtim"], "izmir_fire", "Düzen sağlandı. Rıhtım için geç kalındı.", "Rıhtımdan yüzlerce kişi sizin emrinizle kurtarıldı."],
  [["miras/iki-ev", "sahne/18"], "population_exchange", "Denizin iki yanında iki anahtar pencerede kaldı.", "Kalmak isteyenler kaldı. Komşular yine mektuplaştı."]
];

// 46 finalin her biri dokuz tablodan birine bağlıdır; her tablonun aydınlık ve gölgeli hâli vardır.
const FAMILY = {
  cumhuriyet: ["early_republic_no_greek_war", "kemal_neutral_republic_end", "mandate_republic", "republic_declared", "alt_assembly_republic", "east_legal_response", "lausanne_failed", "republic_deferred"],
  federasyon: ["osmanli_federation_no_greek_war", "kemal_neutral_federation_end", "kemal_entente_federation_end", "victory_commonwealth_end", "entente_federal_victory"],
  taht: ["hamid_constitutional_legacy", "symbolic_throne", "palace_restored", "long_war_monarchy", "limited_victory_end"],
  asker: ["limited_military_victory_end", "hamid_military_legacy", "ismet_military_peace", "enver_unionist_state", "shevket_presidential_state", "karabekir_presidency", "east_emergency", "ittihad_underground"],
  savas: ["enver_ankara_lost", "enver_three_front_war", "long_war_total", "inspector_loyal", "offensive_delayed", "mudanya_crisis"],
  baris: ["ismet_parliamentary_peace", "neutral_settled", "neutral_fragile"],
  zafer: ["kemal_entente_republic_end", "victory_empire_end", "entente_victory_crisis", "long_war_republic"],
  manda: ["mandate_associated_state", "mandate_indefinite"],
  sandik: ["enver_electoral_state", "shevket_parliamentary_state", "fethi_opposition", "enver_returns_alt", "enver_returns_anatolia"]
};
const PICTURE = {
  cumhuriyet: ["Meclisin ışıkları sabaha kadar yandı. Kalabalıkta bir çocuk babasına sordu: “Artık kimin sözü geçecek?” Babası onu omzuna aldı: “Bizimki.” Siz arka sırada duruyordunuz. Kimse sizi fark etmedi. Bu size çok yakıştı.",
    "Törenden sonra meydan boşaldı. Karda yalnız nöbetçilerin izi vardı. Yukarıda tek bir pencere aydınlıktı. İçeride siz, yeni devletin ilk gecesinde eski korkularınızla oturuyordunuz."],
  federasyon: ["Yuvarlak masada kimse baş köşede oturmuyordu. Farklı dillerde aynı cümle söylendi: “Birlikte.” Kolay bir söz değildi. Kaç ülkeyi yıkan kavgadan sonra o masanın ayakta durması, imzadan daha büyük bir haberdi.",
    "İmzalar atıldı ama akşam sandalyelerin yarısı boştu. Harita masada yırtık duruyordu. İnsanları aynı masaya oturtmayı başarmıştınız. Birbirlerine inandırmayı ise sonraya bırakmıştınız."],
  taht: ["Sarayın kapısı o sabah ilk kez kilitlenmedi. Çocuklar bahçede koştu, yaşlılar “içerisi böyleymiş” diye fısıldadı. Taht yerinde duruyordu. Ama artık herkes biliyordu: O bir koltuktu, yazgı değil.",
    "Salonda yalnız taht ve ay ışığı vardı. Bir de duvara vuran bir subayın gölgesi. Taht ayaktaydı. Onu kimin ayakta tuttuğunu sormak ise yasaktı."],
  asker: ["Askerler tüfeklerini çattı ve ekin biçen köylülerin yanına yürüdü. Bir çavuş gülerek “Bu emir hepsinden zor,” dedi. Ülkeyi üniformalılar yönetiyordu. O gün orak tutmayı da öğrendiler.",
    "Gece boyunca ayak sesleri dinmedi. Şehir düzgündü, sokaklar temizdi, pencereler kapalıydı. Duvardaki gölge büyüdükçe insanlar daha alçak sesle konuştu."],
  savas: ["Siperlerin arasına ilk tohumu bir asker attı. Karşı tepeden biri tüfeğini indirdi ve izledi. Savaş kâğıt üstünde sürüyordu. Ama o tarlada bir şey bitmişti: İnsanların savaşa olan inancı.",
    "Çamurda bir çift bot kaldı. Sahibini kimse bilmedi. Raporda “kayıp yok” yazıyordu, çünkü o hafta kimse saymamıştı. Kargalar tepede dönüyor, telgraf hâlâ yeni asker istiyordu."],
  baris: ["Akşam kandilleri suya vurdu. Limanda balıkçılar bağrıştı, bir satıcı son simidini bir çocuğa verdi. Tarih kitapları böyle akşamları yazmaz. Siz o yazılmayan akşamı kazandınız.",
    "Liman sağlamdı, gemi yoktu. Dükkânlar yerindeydi, müşteri yoktu. Bekçi fenerini kaldırıp sise baktı. Fırtınadan kurtulmuştunuz. Sis ise daha uzun kalacaktı."],
  zafer: ["Tren durmadan kapılar açıldı. Analar isim bağırdı, isimler cevap verdi. Bir asker torbasından çocuğuna tahta bir at çıkardı. Zafer o gün, peronda sarılan insanların boyundaydı.",
    "Bando sustu, çiçekler ezildi. Peronda bir anne kaldı. “Bir tren daha gelir,” dedi. Memur ona son trenin çoktan geçtiğini söyleyemedi. Siz de söyleyemediniz."],
  manda: ["Demir anahtar ağırdı. Onu önce bir çiftçi tuttu, sonra bir öğretmen, sonra bir çocuk. Kapı bir süre daha yabancı bir dille açılacaktı. Ama anahtarın hangi cepte duracağını artık herkes biliyordu.",
    "Yağmur altında uzun bir kuyruk vardı. Parmaklığın arkasında bir el durmadan mühür basıyordu. Sıradakiler kendi ülkelerinde, kendi adlarını yabancı harflerle hecelemeyi öğrendi."],
  sandik: ["Çınarın altına bir masa, masanın üstüne tahta bir sandık kondu. Bu kez sırada kadınlar da vardı. Biri kâğıdını atarken gülümsedi: “Demek bu kadar hafifmiş.” Değildi. Oraya gelene kadar neler taşıdığını en iyi siz biliyordunuz.",
    "Sandık oradaydı, lamba yanıyordu. Ama kâğıdın gireceği yerde eldivenli bir el duruyordu. Duvardaki gölgeler kimin ne attığını merak ediyordu. Seçim yapıldı. Seçmek ise ertelendi."]
};
const CLOSINGS = {}, IMAGES = {};
for (const [family, ids] of Object.entries(FAMILY)) for (const id of ids) { CLOSINGS[id] = PICTURE[family]; IMAGES[id] = `ana-${family}`; }

export const MAIN_STYLE = {
  moods: TAVIR, faceless: true, echoes: ECHOES, legacy: LEGACY, closings: CLOSINGS, images: IMAGES,
  moodAt: (id, side) => MOODS.get(id)?.[side]
};
