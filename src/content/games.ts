import { languages, type Language } from "./site";

export type PolicySection = { heading: string; paragraphs: readonly string[] };

export type PrivacyPolicy = {
  title: string;
  /** The day this text last changed, written out for readers (stores ask for a stable, dated page). */
  updated: string;
  intro: string;
  sections: readonly PolicySection[];
};

/** How a game's panels are coloured on the site. */
export type GameLook = "sea" | "lot" | "rows" | "museum";

export type Game = {
  /** The game's address on the site: /games/<slug>/. Store listings link to it, so it never changes. */
  slug: string;
  name: Record<Language, string>;
  /** True while the game's name is not final; the pages then say so. */
  workingTitle: boolean;
  summary: Record<Language, string>;
  look: GameLook;
  androidPackage: string;
  /** The store page, once the game is public there. A game with one is listed on the front page; the others are not. */
  storeUrl?: string;
  /** What the game's own page tells players about it, a line each. */
  features?: readonly string[];
  /** The policy in the languages it is published in. English is always one of them and stands in for the others. */
  privacy: Partial<Record<Language, PrivacyPolicy>> & { en: PrivacyPolicy };
};

const museumPuzzle: Game = {
  slug: "museum-puzzle",
  look: "museum",
  name: { en: "Museum Puzzle", tr: "Müze Yapbozu" },
  workingTitle: false,
  summary: {
    en: "A match-3 puzzle game: a young painter restores a museum, one jigsaw piece of a public-domain painting at a time.",
    tr: "Bir eşleştirme bulmacası: genç bir ressam, kamu malı tabloların yapboz parçalarıyla bir müzeyi onarır.",
  },
  androidPackage: "com.saturnwave.museumpuzzle",
  storeUrl: "https://play.google.com/store/apps/details?id=com.saturnwave.museumpuzzle",
  features: [
    "100 public-domain paintings in 20 rooms, from the Impressionists back to the fifteenth century.",
    "1,000 levels, and every one can be won without boosters.",
    "A world map of art, with a pin where each painting was made or the place it shows.",
    "Plays without a connection; your cloud save catches up once you are back online.",
    "In 13 languages.",
  ],
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "1 January 2027",
      intro:
        "This policy explains what the game Museum Puzzle, made by SaturnWave, does with your data. It applies to the current version of the game on Android and, when it is released there, on iPhone and iPad.",
      sections: [
        {
          heading: "In short",
          paragraphs: [
            "The game keeps your game on your phone and, while Cloud save is on, a copy of your progress and wallet in an account on the servers of Unity Gaming Services. Purchases are made through Google Play or the App Store and are checked by our server code at Unity. On Android, ads are brought by Google's AdMob service and open only when you ask for one; to have an ad ready, Google receives, among other things, your IP address and your phone's advertising ID. If you allow it, the game sends short statistics without any ID to Aptabase. The game never asks for your name, e-mail address or password.",
          ],
        },
        {
          heading: "Who is responsible",
          paragraphs: [
            "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canada, is responsible for the data described here. You can reach us at saturnwave.apps@gmail.com.",
          ],
        },
        {
          heading: "What stays on your phone",
          paragraphs: [
            "The game keeps your progress, your wallet (coins, lives and boosters, including coins you bought), your settings and the records of the level attempts you play on your phone.",
            "An attempt record holds the level's number, the moves, the result and the boosters used. It holds no name and nothing about your phone, only a random identifier the game gave this phone. Attempt records never leave the phone.",
          ],
        },
        {
          heading: "Cloud save and your player account",
          paragraphs: [
            "The game opens an invisible player account for you. It asks for no name, e-mail address or password; a random player ID identifies the account. Your progress, your wallet and the list of your purchases are kept in this account on the servers of Unity Gaming Services, which Unity Technologies runs on our behalf.",
            "Without internet the game plays just the same; your save syncs once you are back online. Your settings, your statistics choice and your attempt records are not part of the cloud save. You can turn the cloud save off with the Cloud save switch in Settings > Account and cloud save; the game then connects to no account and syncs nothing.",
          ],
        },
        {
          heading: "Google Play Games and Game Center",
          paragraphs: [
            "If Google Play Games (Game Center on iPhone and iPad) is on on your phone, your account can be linked to it, so that your save comes back on a new phone. For this, Google or Apple confirms your player ID in this game to Unity; your name, e-mail address and friends list never reach the game.",
          ],
        },
        {
          heading: "Purchases",
          paragraphs: [
            "Purchases are made by Google Play or the App Store; your card and payment details never reach the game or us.",
            "To tell that a purchase is real, the game sends the purchase record the store gave (the product, the order ID and the store's signed record) to our server code at Unity. The server asks Google Play or Apple about it and keeps the result in your account. Refunded purchases are marked in this list. To prevent fraud, an anonymous trace of your purchases is kept for 36 months, also after you delete your data.",
          ],
        },
        {
          heading: "Ads",
          paragraphs: [
            "On Android the game shows ads from Google's AdMob service; versions released before 2027 show none. An ad opens only when you ask for one, for extra moves or for coins, and the game plays just the same if you never watch one. The game shows no ads on iPhone and iPad.",
            "So that an ad is ready when you ask, the game asks Google for one when you start a level and when you open the shop. Google then receives your IP address (which can tell your approximate location), your phone's advertising ID, the ID Google gives our games on this phone, details of your phone and of the game, the opening of the game, your taps and the ads you watch, and diagnostics on how the app runs. Google uses these to show and measure ads, to prevent fraud and, where that is allowed, to choose ads by your interests. How Google uses data from apps like this one: https://policies.google.com/technologies/partner-sites",
            "You decide whether ads are chosen by your interests. In the European Economic Area, the United Kingdom and Switzerland, Google's form asks you before any ad is loaded; Settings > Ad choices opens it again. In US states whose law gives you the right to opt out of personalised ads, Settings > Ad choices opens Google's form for that. At every start the game asks Google whether the form is needed where you are; with that question Google receives your IP address and details of your phone and of the game, but not the advertising ID. In Türkiye and Canada, and when your country is not known, personalised ads are off until you turn them on in Settings; in other countries they start on, and you can turn them off there at any time. Google Play tells the game the country of your account; the game sends it nowhere. You can reset or delete the advertising ID in your phone's settings.",
          ],
        },
        {
          heading: "What Unity receives",
          paragraphs: [
            "The game's purchase library is Unity's. On every purchase attempt, Unity receives the product, the price, the store's receipt, your phone's model and language, and on iPhone and iPad the app identifier Apple gives your device; Unity uses them for its financial records, its legal obligations and to prevent fraud.",
            "While Cloud save is on, the same library asks Unity for its settings when the game connects to Unity (with the ID Unity gives this installation and the game's version), and at every sign-in to your account it sends Unity a sign-in notice: your player code, the IDs Unity gives this installation, your phone's model, system version, language and region settings, storage size and the time it was switched on, the game's version, when it was installed and whether it came from a store. No advertising ID is sent. These cannot be turned off; while Cloud save is off, only what goes with purchase attempts is sent. Unity's own privacy policy applies to what Unity does with this data: https://unity.com/legal/privacy-policy",
          ],
        },
        {
          heading: "Game statistics (only if you allow them)",
          paragraphs: [
            "The game asks you once whether it may count how it is played. If you allow it, it sends Aptabase, an analytics service, short notes: the game opening, the level you play, whether you won and how many moves were left, the painting and room you completed, the shop opening and what you bought there (without payment details). Each note holds its time and a random number for that session only, with the game's version and your phone's operating system and language. Aptabase counts them in the European Union; from your connection's IP address it works out your approximate location (country and region), and it does not store your IP address.",
            "The notes hold no name, e-mail address, advertising ID or ID that recognises your phone, and they are never used for advertising. If you say no, the game works just the same. You can change your choice at any time with the Game statistics switch in Settings.",
          ],
        },
        {
          heading: "Backups, reinstalling and new phones",
          paragraphs: [
            "If your phone's backup is turned on, Android may add the game's files and your game account's session to its own backup in your Google account. That backup follows Google's terms.",
            "If you uninstall and reinstall the game or change phones, your progress and coins come back in only two ways: from your cloud save if your account is linked to Google Play Games or Game Center, otherwise from your phone's backup (if backup is on and a backup was made). Without either, the game starts over and the old save cannot be found. Refunds are asked for from Google Play or Apple.",
          ],
        },
        {
          heading: "Deleting your data",
          paragraphs: [
            "In the game: Settings > Account and cloud save > Delete my data deletes your account and your save in the cloud at once; you choose whether to delete the progress on the phone too. The attempt records can be deleted in Settings > Privacy and data. Uninstalling the game deletes all of its data from the phone.",
            "If you no longer have the game, write to saturnwave.apps@gmail.com with your player code (shown in Settings > Account and cloud save) and we will delete your account and cloud save. Only the anonymous purchase trace described above is kept, for 36 months.",
            "What Google received for ads is kept by Google under its own policy. You can reset or delete your phone's advertising ID in the phone's settings.",
          ],
        },
        {
          heading: "Services we use",
          paragraphs: [
            "Unity Technologies (Unity Gaming Services: the player account, cloud save, settings and our server code; the purchase library), Google (Google Play, Google Play Games, AdMob for ads on Android), Apple (App Store, Game Center) and Aptabase (game statistics, only with your permission). Unity, Google and the stores may process data outside your country, including in the United States; Aptabase processes the statistics in the European Union. We do not sell your data for money. Some laws, such as those of some US states, also call it a sale or sharing when an advertising ID is passed on for personalised ads; you can turn personalised ads off as described under Ads. We share your data with no one else.",
          ],
        },
        {
          heading: "Legal basis and your rights",
          paragraphs: [
            "Where the GDPR or a similar law applies: the player account, cloud save and purchase checks are needed to provide the game you asked for; the anonymous purchase trace serves fraud prevention and our legal obligations; game statistics are sent only with your consent, which you can withdraw at any time.",
            "Ads: in the European Economic Area, the United Kingdom and Switzerland ads are asked for only after your choice on Google's form. Personalised ads are shown there, in Türkiye and in Canada only with your consent, which you can withdraw at any time. Other ads rest on our legitimate interest in keeping the game free.",
            "You can ask us for a copy of your data, to correct or delete it, or object to its use, by writing to saturnwave.apps@gmail.com. You can also complain to your data protection authority.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "The game is not directed at children under 13 and we do not knowingly collect personal data from them. If you believe a child under 13 has given us data, write to us and we will delete it. The game asks Google only for ads rated no higher than PG (parental guidance).",
          ],
        },
        {
          heading: "Changes",
          paragraphs: [
            "If other services are added to the game, this policy will be updated before they arrive, and the game will ask for any consent they need. The date at the top shows the latest change.",
          ],
        },
      ],
    },
    tr: {
      title: "Gizlilik Politikası",
      updated: "1 Ocak 2027",
      intro:
        "Bu politika, SaturnWave'in geliştirdiği Müze Yapbozu oyununun verilerinizle ne yaptığını anlatır. Oyunun Android'deki ve yayımlandığında iPhone ve iPad'deki şu anki sürümü için geçerlidir.",
      sections: [
        {
          heading: "Kısaca",
          paragraphs: [
            "Oyun oyununuzu telefonunuzda tutar; Bulut kaydı açıkken ilerlemenizin ve cüzdanınızın bir kopyasını da Unity Gaming Services'in sunucularındaki bir hesapta saklar. Satın almalar Google Play ya da App Store üzerinden yapılır ve Unity'deki sunucu kodumuzca doğrulanır. Android'de reklamları Google'ın AdMob hizmeti getirir; bir reklam yalnız siz isteyince açılır. Reklamın hazır olması için Google'a, başka bilgilerin yanında, IP adresiniz ve telefonunuzun reklam kimliği gider. İzin verirseniz oyun Aptabase'e kimlik içermeyen kısa istatistikler gönderir. Oyun adınızı, e-posta adresinizi ya da bir parola sormaz.",
          ],
        },
        {
          heading: "Veri sorumlusu",
          paragraphs: [
            "Burada anlatılan verilerden SaturnWave (Arcan Caglayan), Edmonton, Alberta, Kanada sorumludur. Bize saturnwave.apps@gmail.com adresinden ulaşabilirsiniz.",
          ],
        },
        {
          heading: "Telefonunuzda kalanlar",
          paragraphs: [
            "Oyun ilerlemenizi, cüzdanınızı (satın aldığınız altın dahil altın, can ve güçlendiriciler), ayarlarınızı ve oynadığınız bölüm denemelerinin kayıtlarını telefonunuzda tutar.",
            "Bir deneme kaydı bölümün numarasını, hamleleri, sonucu ve kullanılan güçlendiricileri içerir. Kayıtta adınız ya da telefonunuzun bilgisi yoktur, yalnızca oyunun bu telefona verdiği rastgele bir kimlik vardır. Deneme kayıtları telefondan çıkmaz.",
          ],
        },
        {
          heading: "Bulut kaydı ve oyuncu hesabınız",
          paragraphs: [
            "Oyun sizin için görünmez bir oyuncu hesabı açar. Adınızı, e-postanızı ya da bir parola sormaz; hesabı rastgele bir oyuncu kimliği tanır. İlerlemeniz, cüzdanınız ve satın almalarınızın listesi bu hesapta, Unity Technologies'in bizim adımıza işlettiği Unity Gaming Services sunucularında saklanır.",
            "İnternet yokken oyun aynen oynanır; kayıt bağlantı gelince eşitlenir. Ayarlarınız, istatistik izniniz ve deneme kayıtlarınız bulut kaydına girmez. Bulut kaydını Ayarlar > Hesap ve bulut kaydı'ndaki Bulut kaydı anahtarıyla kapatabilirsiniz; o zaman oyun hesaba bağlanmaz ve hiçbir şey eşitlenmez.",
          ],
        },
        {
          heading: "Google Play Games ve Game Center",
          paragraphs: [
            "Telefonunuzda Google Play Games (iPhone ve iPad'de Game Center) açıksa hesabınız ona bağlanabilir; böylece kaydınız yeni bir telefonda geri gelir. Bunun için Google ya da Apple, bu oyundaki oyuncu kimliğinizi Unity'ye doğrular; adınız, e-postanız ve arkadaş listeniz oyuna gelmez.",
          ],
        },
        {
          heading: "Satın almalar",
          paragraphs: [
            "Satın almaları Google Play ya da App Store yapar; kart ve ödeme bilgileriniz oyuna da bize de gelmez.",
            "Bir satın almanın gerçek olduğunu anlamak için oyun, mağazanın verdiği satın alma kaydını (ürün, sipariş kimliği, mağazanın imzalı kaydı) Unity'deki sunucu kodumuza gönderir. Sunucu bunu Google Play'e ya da Apple'a sorar ve sonucu hesabınızda saklar. İade edilen satın almalar bu listede işaretlenir. Sahtekârlığı önlemek için satın almalarınızın kimliksiz bir izi, verilerinizi sildikten sonra da 36 ay saklanır.",
          ],
        },
        {
          heading: "Reklamlar",
          paragraphs: [
            "Oyun Android'de Google'ın AdMob hizmetinin reklamlarını gösterir; 2027'den önce çıkan sürümlerde reklam yoktur. Bir reklam yalnız siz isteyince açılır: fazladan hamle ya da altın için. Hiç reklam izlemezseniz de oyun aynen oynanır. iPhone ve iPad'de reklam yoktur.",
            "İstediğinizde bir reklam hazır olsun diye oyun, bir bölüme başladığınızda ve mağazayı açtığınızda Google'dan bir reklam ister. O sırada Google'a IP adresiniz (yaklaşık konumunuz bundan anlaşılabilir), telefonunuzun reklam kimliği, Google'ın bu telefondaki oyunlarımıza verdiği kimlik, telefonunuzun ve oyunun bilgileri, oyunun açılması, dokunuşlarınız ve izlediğiniz reklamlar, bir de uygulamanın nasıl çalıştığını gösteren teşhis bilgileri gider. Google bunları reklam göstermek, ölçmek, sahtekârlığı önlemek ve izin verilen yerlerde reklamları ilgi alanlarınıza göre seçmek için kullanır. Google'ın bizimki gibi uygulamalardan aldığı verileri nasıl kullandığı: https://policies.google.com/technologies/partner-sites",
            "Reklamların ilgi alanlarınıza göre seçilmesine siz karar verirsiniz. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de, reklam yüklenmeden önce Google'ın formu sorar; Ayarlar > Reklam tercihleri formu yeniden açar. Yasası size kişiselleştirilmiş reklamdan çıkma hakkı veren ABD eyaletlerinde Ayarlar > Reklam tercihleri, Google'ın bunun için hazırladığı formu açar. Oyun her açılışta Google'a, bulunduğunuz yerde formun gerekip gerekmediğini sorar; bu soruyla Google'a IP adresiniz ile telefonunuzun ve oyunun bilgileri gider, reklam kimliğiniz gitmez. Türkiye'de ve Kanada'da, bir de ülkeniz bilinmediğinde, kişiselleştirilmiş reklam siz Ayarlar'dan açana kadar kapalıdır; öteki ülkelerde açık başlar, oradan istediğiniz zaman kapatabilirsiniz. Hesabınızın ülkesini oyuna Google Play söyler; oyun bunu hiçbir yere göndermez. Reklam kimliğinizi telefonunuzun ayarlarından yenileyebilir ya da silebilirsiniz.",
          ],
        },
        {
          heading: "Unity'ye gidenler",
          paragraphs: [
            "Oyunun satın alma altyapısı Unity'nindir. Her satın alma denemesinde Unity'ye ürün, fiyat, mağazanın fişi, telefonunuzun modeli ve dili, iPhone ve iPad'de de Apple'ın cihaza verdiği uygulama kimliği gider; Unity bunları kendi mali kayıtları, yasal yükümlülükleri ve sahtekârlığı önlemek için kullanır.",
            "Bulut kaydı açıkken aynı altyapı, oyun Unity'ye bağlandığında Unity'den kendi ayarlarını ister (Unity'nin bu kuruluma verdiği kimlikle ve oyunun sürümüyle) ve hesabınıza her girişte Unity'ye bir giriş bildirimi gönderir: oyuncu kodunuz, Unity'nin bu kuruluma verdiği kimlikler, telefonunuzun modeli, işletim sisteminin sürümü, dili ve bölge ayarları, depolama alanının büyüklüğü ve açıldığı an, oyunun sürümü, kurulduğu an ve bir mağazadan kurulup kurulmadığı. Reklam kimliği gitmez. Bu gönderimler kapatılamaz; Bulut kaydı kapalıyken yalnız satın alma denemelerindekiler gider. Unity'nin bu verilerle yaptıklarına Unity'nin kendi gizlilik politikası uygulanır: https://unity.com/legal/privacy-policy",
          ],
        },
        {
          heading: "Oyun istatistikleri (yalnız izin verirseniz)",
          paragraphs: [
            "Oyun, nasıl oynandığını sayıp sayamayacağını size bir kez sorar. İzin verirseniz Aptabase adlı ölçüm hizmetine kısa notlar gönderir: oyunun açılması, oynadığınız bölüm, kazanıp kazanmadığınız ve kaç hamle kaldığı, tamamladığınız tablo ve oda, mağazanın açılması ve mağazada ne aldığınız (ödeme bilgisi olmadan). Her notta zamanı ve yalnızca o oturuma ait rastgele bir numara olur; oyunun sürümü, telefonunuzun işletim sistemi ve dili de gider. Aptabase notları Avrupa Birliği'nde sayar; bağlantınızın IP adresinden yaklaşık konumunuzu (ülke ve bölge) çıkarır ve IP adresini saklamaz.",
            "Notlarda adınız, e-postanız, reklam kimliğiniz ya da telefonunuzu tanıyan bir kimlik yoktur; notlar reklam için kullanılmaz. İzin vermezseniz oyun aynen çalışır. Kararınızı Ayarlar'daki Oyun istatistikleri anahtarıyla istediğiniz zaman değiştirebilirsiniz.",
          ],
        },
        {
          heading: "Yedekleme, yeniden kurulum ve yeni telefon",
          paragraphs: [
            "Telefonunuzun yedeklemesi açıksa Android oyunun dosyalarını ve oyun hesabınızın oturumunu Google hesabınızdaki kendi yedeğine katabilir. Bu yedek Google'ın kurallarına tabidir.",
            "Oyunu silip yeniden kurarsanız ya da telefon değiştirirseniz ilerlemeniz ve altınınız yalnız iki yoldan geri gelir: hesabınız Google Play Games'e ya da Game Center'a bağlıysa bulut kaydından, değilse telefonunuzun yedeğinden (yedekleme açıksa ve yedek alınmışsa). İkisi de yoksa oyun baştan başlar ve eski kayıt bulunamaz. Satın alma iadesini Google Play'den ya da Apple'dan istersiniz.",
          ],
        },
        {
          heading: "Verilerinizi silmek",
          paragraphs: [
            "Oyunun içinden: Ayarlar > Hesap ve bulut kaydı > Verilerimi sil, buluttaki hesabınızı ve kaydınızı hemen siler; telefondaki ilerlemeyi de silip silmeyeceğinizi siz seçersiniz. Deneme kayıtları Ayarlar > Gizlilik ve veri'den silinebilir. Oyunu kaldırmak bütün verilerini telefondan siler.",
            "Oyun artık telefonunuzda değilse saturnwave.apps@gmail.com adresine oyuncu kodunuzla (Ayarlar > Hesap ve bulut kaydı'nda yazar) yazın; hesabınızı ve bulut kaydınızı sileriz. Yalnız yukarıda anlatılan kimliksiz satın alma izi 36 ay saklanır.",
            "Google'ın reklamlar için aldıklarını Google kendi politikasına göre saklar. Telefonunuzun reklam kimliğini telefonun ayarlarından yenileyebilir ya da silebilirsiniz.",
          ],
        },
        {
          heading: "Kullandığımız hizmetler",
          paragraphs: [
            "Unity Technologies (Unity Gaming Services: oyuncu hesabı, bulut kaydı, ayarlar ve sunucu kodumuz; satın alma altyapısı), Google (Google Play, Google Play Games, Android'deki reklamlar için AdMob), Apple (App Store, Game Center) ve Aptabase (oyun istatistikleri, yalnız izninizle). Unity, Google ve mağazalar verileri ülkenizin dışında, Amerika Birleşik Devletleri dahil, işleyebilir; Aptabase istatistikleri Avrupa Birliği'nde işler. Verilerinizi para karşılığı satmayız. Bazı yasalar, örneğin bazı ABD eyaletlerininkiler, reklam kimliğinin kişiselleştirilmiş reklam için iletilmesini de satış ya da paylaşma sayar; kişiselleştirilmiş reklamı yukarıdaki Reklamlar bölümünde anlatıldığı gibi kapatabilirsiniz. Verilerinizi başka kimseyle paylaşmayız.",
          ],
        },
        {
          heading: "Hukuki dayanak ve haklarınız",
          paragraphs: [
            "GDPR, KVKK ya da benzeri bir yasanın uygulandığı yerlerde: oyuncu hesabı, bulut kaydı ve satın alma doğrulaması, istediğiniz oyunu sunabilmek için gereklidir; kimliksiz satın alma izi sahtekârlığı önlemeye ve yasal yükümlülüklerimize hizmet eder; oyun istatistikleri yalnızca açık rızanızla gönderilir ve rızanızı istediğiniz zaman geri alabilirsiniz.",
            "Reklamlar: Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de reklam ancak Google'ın formundaki seçiminizden sonra istenir. Kişiselleştirilmiş reklam orada, Türkiye'de ve Kanada'da yalnızca açık rızanızla gösterilir; rızanızı istediğiniz zaman geri alabilirsiniz. Öteki reklamlar, oyunu ücretsiz tutmaktaki meşru menfaatimize dayanır.",
            "Verilerinizin bir kopyasını isteme, düzeltilmesini ya da silinmesini isteme ve kullanımına itiraz etme haklarınızı saturnwave.apps@gmail.com adresine yazarak kullanabilirsiniz. Ayrıca ülkenizin veri koruma kurumuna şikâyette bulunabilirsiniz.",
          ],
        },
        {
          heading: "Çocuklar",
          paragraphs: [
            "Oyun 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. 13 yaşından küçük bir çocuğun bize veri verdiğini düşünüyorsanız bize yazın, sileriz. Oyun Google'dan yalnız derecesi en çok PG (ebeveyn gözetimi önerilir) olan reklamları ister.",
          ],
        },
        {
          heading: "Değişiklikler",
          paragraphs: [
            "Oyuna başka hizmetler eklenirse bu politika onlar gelmeden önce güncellenir ve oyun gereken izni sorar. En son değişikliğin tarihi sayfanın başında yazar.",
          ],
        },
      ],
    },
  },
};

const pastelRows: Game = {
  slug: "pastel-rows",
  look: "rows",
  name: { en: "Pastel Rows", tr: "Pastel Rows" },
  workingTitle: false,
  summary: {
    en: "A calm block puzzle: place pieces on a square grid and clear full rows and columns, in Classic, Adventure, a Daily puzzle and a weekly League.",
    tr: "Sakin bir blok bulmacası: parçaları kare bir ızgaraya yerleştirip dolu satır ve sütunları temizlersin; Klasik, Macera, Günlük bulmaca ve haftalık Lig.",
  },
  androidPackage: "com.saturnwave.pastelrows",
  storeUrl: "https://play.google.com/store/apps/details?id=com.saturnwave.pastelrows",
  features: [
    "No timer: a game ends only when no piece fits.",
    "Adventure has 200 levels: collect gems, break ice, clear lines or reach a score.",
    "The Daily puzzle deals everyone the same pieces in the same order.",
    "No boosters and no continues in the Daily, the weekend tournament and the League.",
    "In ten languages, with reduced motion and large text in Settings.",
  ],
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "31 December 2026",
      intro:
        "This policy explains what the game Pastel Rows, made by SaturnWave, does with your data. It applies to the game on Android. Purchases and ads come with version 1.3; earlier versions have neither.",
      sections: [
        {
          heading: "In short",
          paragraphs: [
            "Classic and Adventure play on your phone without an account. The first time you open the Daily puzzle or the League, collect a reward that is kept on the server or buy something, the game opens an anonymous player account on the servers of Unity Gaming Services, so that scores and purchases can be checked. The game never asks for your name, e-mail address or password. Purchases are made through Google Play. The ads come from Google, which receives your phone's advertising ID for them; you choose whether they may be personalised. We run no analytics of our own.",
          ],
        },
        {
          heading: "Who is responsible",
          paragraphs: [
            "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canada, is responsible for the data described here. You can reach us at saturnwave.apps@gmail.com.",
          ],
        },
        {
          heading: "What stays on your phone",
          paragraphs: [
            "The game keeps your progress, your records, your wallet (gold, lives and boosters), your settings, your choice about ads and your unfinished Daily and League attempts on your phone.",
            "It also asks Google Play which country your Google Play account belongs to, because the rules for the daily chest and for ads differ by country. The answer stays on your phone.",
            "The reminders you can turn on (lives refilled, a new Daily puzzle) are planned on the phone itself; nothing is sent for them.",
          ],
        },
        {
          heading: "Your player account",
          paragraphs: [
            "The account has a random player ID and a display name the game makes from two words and a number, for example \"Amber Fox 4821\". You cannot type a name, and no text you write is sent.",
            "The account holds your gold balance, the rewards you claimed, the purchases you made and your Daily, Tournament and League attempts: the moves you made and your score. Our server code at Unity replays every attempt to check its score, so a changed game cannot send a false one. The account is kept until you delete it.",
          ],
        },
        {
          heading: "What other players see",
          paragraphs: [
            "Your display name and your scores appear on the Daily and Tournament boards and in your League group. League groups may include computer players; they are always marked as bots. Boards are deleted after 35 days and League groups after 5 weeks.",
          ],
        },
        {
          heading: "Purchases",
          paragraphs: [
            "Purchases are made by Google Play; your card and payment details never reach the game or us. With each purchase the game gives Google Play a tag of your player account, a code that does not show your player ID, so that nobody else can use the purchase.",
            "To tell that a purchase is real, the game sends the product and the purchase record Google Play gave to our server code at Unity. The server asks Google Play about it and keeps the result in your account: the product, the date, the transaction number and whether it was refunded. Gold from a refunded purchase is taken back. Google Play also shows us its list of orders (for example the order number, the product, the price and the country) for bookkeeping. Refunds are asked for from Google Play.",
          ],
        },
        {
          heading: "Ads",
          paragraphs: [
            "The game shows ads from Google AdMob: now and then between two games, and when you choose to watch one to continue a game. There are none during the Daily puzzle, the tournament and the League. Buying No Ads turns off the ads between games.",
            "Google chooses the ads, not us. Google's ad library in the game collects your phone's advertising ID and app set ID, your connection's IP address (which shows roughly where you are), how you use the game and its ads (for example starts, taps and watched videos) and technical data about how the game runs, including error reports with your phone's model and system version. Google uses this data to show and measure ads, to limit how often you see the same one, for analytics and against fraud. We do not give Google your player ID, your scores or your purchases for ads, and Google shows us only totals.",
            "Google is itself responsible for what it does with this data. It explains this here: https://policies.google.com/technologies/partner-sites",
          ],
        },
        {
          heading: "Personalised ads: your choice",
          paragraphs: [
            "Personalised ads are chosen by the interests Google sees in your use of apps and websites. The game works the same whether they are on or off.",
            "In the European Economic Area, the United Kingdom and Switzerland, Google's form asks for your choice before the first ad is loaded. In the United States, Google's form lets you opt out where the law of your state gives you that right. You can change your choice at any time in Settings > Manage ad choices.",
            "In Türkiye, and while the game does not know your country, personalised ads are off. They are used only if you turn on Settings > Personalized ads yourself, and you can turn it off again at any time.",
            "In all other countries personalised ads are on at first, and you can turn them off at any time in Settings > Personalized ads.",
            "Ads that are not personalised may still use the advertising ID to limit how often you see an ad, to measure ads and against fraud. You can reset or delete the advertising ID in your phone's settings, under Google > Ads or Privacy > Ads, depending on the phone.",
          ],
        },
        {
          heading: "What Unity receives",
          paragraphs: [
            "Unity Technologies runs the player account, its storage, our server code and the boards for us (Unity Gaming Services). When the game connects, Unity's libraries also send Unity the technical data these services need, such as an ID Unity gives this installation, your phone's model and system version, the game's version and your connection's IP address. Unity does not get your advertising ID. Unity keeps our server code's logs for 7 days; they never hold your player ID. Unity's own privacy policy applies to what Unity does with this data: https://unity.com/legal/privacy-policy",
          ],
        },
        {
          heading: "Backups, reinstalling and new phones",
          paragraphs: [
            "The game turns Android's automatic backup off. If you move to a new phone with Android's phone-to-phone transfer, the game's files and its sign-in may come along, and your account with them.",
            "If you uninstall the game or change phones without such a transfer, the game starts over with a new account. The old account stays on the server until you ask us to delete it.",
          ],
        },
        {
          heading: "Deleting your data",
          paragraphs: [
            "In the game: Settings > Account > Delete account deletes your account and its gold, rewards, purchases, attempts and scores from the server; you choose whether the save on the phone is deleted too. Uninstalling the game deletes all of its data from the phone.",
            "If you no longer have the game, write to saturnwave.apps@gmail.com with your player code (shown in Settings > Account) and we will delete your account within a few days.",
            "After a deletion, scores already counted in a League group stay there without your name or ID until the group is deleted (at most 5 weeks), the anti-cheat checks keep an anonymous tag for 3 days, and the server logs are gone within 7 days. We keep an e-mail request with its player code for 30 days as the record of our reply. To prevent fraud, a record of each purchase (the store, the product, the date, the transaction number and whether it was refunded) is kept for 36 months, without your player ID or name. Nothing else stays with us.",
            "What Google collected for ads is with Google; it cannot be deleted from the game. Deleting the advertising ID in your phone's settings ends its use for you.",
          ],
        },
        {
          heading: "Services we use",
          paragraphs: [
            "Unity Technologies (Unity Gaming Services: the player account, its storage, our server code and the boards) and Google (Google Play, which installs and updates the game and handles purchases; Google AdMob and Google's consent form for the ads). Unity and Google may process data outside your country, including in the United States. We do not sell your data for money and share it with nobody else. Some laws count personalised ads as selling or sharing data; Settings > Manage ad choices is where you opt out of that.",
          ],
        },
        {
          heading: "Legal basis and your rights",
          paragraphs: [
            "Where the GDPR or a similar law applies: the player account and its data are needed to provide the Daily puzzle, the Tournament and the League you open; the purchase checks are needed to deliver what you bought; the anti-cheat checks and the purchase records kept after a deletion serve fair play and fraud prevention; ads pay for a free game. Where the law asks for consent to personalised ads or to the use of the advertising ID, that happens only with your consent, which you can withdraw at any time.",
            "You can ask us whether and how we use your data and who received it, ask for a copy, have it corrected or deleted, or object to its use, by writing to saturnwave.apps@gmail.com. You can also complain to your data protection authority.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "The game is not directed at children under 13 and we do not knowingly collect personal data from them. If you believe a child under 13 has given us data, write to us and we will delete it. The game asks Google only for ads rated for a general audience or PG (parental guidance).",
          ],
        },
        {
          heading: "Changes",
          paragraphs: [
            "If other services are added to the game, this policy will be updated before they arrive, and the game will ask for any consent they need. The date at the top shows the latest change.",
          ],
        },
      ],
    },
    tr: {
      title: "Gizlilik Politikası",
      updated: "31 Aralık 2026",
      intro:
        "Bu politika, SaturnWave'in geliştirdiği Pastel Rows oyununun verilerinizle ne yaptığını anlatır. Oyunun Android sürümü için geçerlidir. Satın alma ve reklam 1.3 sürümüyle gelir; önceki sürümlerde ikisi de yoktur.",
      sections: [
        {
          heading: "Kısaca",
          paragraphs: [
            "Klasik ve Macera, telefonunuzda hesapsız oynanır. Günlük bulmacayı ya da Lig'i ilk açtığınızda, sunucuda tutulan bir ödülü ilk topladığınızda ya da ilk satın almanızda oyun, skorlar ve satın almalar doğrulanabilsin diye Unity Gaming Services'in sunucularında anonim bir oyuncu hesabı açar. Oyun adınızı, e-posta adresinizi ya da bir parola sormaz. Satın almalar Google Play üzerinden yapılır. Reklamlar Google'dan gelir; Google bunun için telefonunuzun reklam kimliğini alır. Reklamların kişiselleştirilip kişiselleştirilmeyeceğini siz seçersiniz. Kendi ölçüm aracımız yoktur.",
          ],
        },
        {
          heading: "Veri sorumlusu",
          paragraphs: [
            "Burada anlatılan verilerden SaturnWave (Arcan Caglayan), Edmonton, Alberta, Kanada sorumludur. Bize saturnwave.apps@gmail.com adresinden ulaşabilirsiniz.",
          ],
        },
        {
          heading: "Telefonunuzda kalanlar",
          paragraphs: [
            "Oyun ilerlemenizi, rekorlarınızı, cüzdanınızı (altın, can ve güçlendiriciler), ayarlarınızı, reklamlarla ilgili seçiminizi ve bitmemiş Günlük ve Lig denemelerinizi telefonunuzda tutar.",
            "Günlük sandığın ve reklamların kuralları ülkeye göre değiştiği için oyun, Google Play hesabınızın hangi ülkeye ait olduğunu Google Play'e sorar. Cevap telefonunuzda kalır.",
            "Açabileceğiniz hatırlatmalar (canların doldu, yeni Günlük bulmaca) telefonun kendisinde planlanır; bunlar için hiçbir şey gönderilmez.",
          ],
        },
        {
          heading: "Oyuncu hesabınız",
          paragraphs: [
            "Hesabın rastgele bir oyuncu kimliği ve oyunun iki kelime ile bir sayıdan ürettiği bir görünen adı vardır, örneğin \"Kehribar Tilki 4821\". Ad yazamazsınız; yazdığınız hiçbir metin gönderilmez.",
            "Hesap altın bakiyenizi, aldığınız ödülleri, satın almalarınızı ve Günlük, Turnuva ve Lig denemelerinizi (yaptığınız hamleler ve skorunuz) tutar. Unity'deki sunucu kodumuz her denemeyi baştan oynatıp skorunu doğrular; böylece değiştirilmiş bir oyun yanlış skor gönderemez. Hesap, siz silene kadar saklanır.",
          ],
        },
        {
          heading: "Öteki oyuncuların gördükleri",
          paragraphs: [
            "Görünen adınız ve skorlarınız Günlük ve Turnuva tablolarında ve Lig grubunuzda görünür. Lig gruplarında bilgisayar oyuncuları olabilir; bunlar her zaman bot olarak işaretlenir. Tablolar 35 gün, Lig grupları 5 hafta sonra silinir.",
          ],
        },
        {
          heading: "Satın almalar",
          paragraphs: [
            "Satın almaları Google Play yapar; kart ve ödeme bilgileriniz oyuna da bize de hiç gelmez. Oyun her satın almada Google Play'e oyuncu hesabınızın bir işaretini verir: oyuncu kimliğinizi göstermeyen bir kod. Böylece satın almayı başkası kullanamaz.",
            "Satın almanın gerçek olduğunu anlamak için oyun, ürünü ve Google Play'in verdiği satın alma kaydını Unity'deki sunucu kodumuza gönderir. Sunucu bunu Google Play'e sorar ve sonucu hesabınızda tutar: ürün, tarih, işlem numarası ve iade edilip edilmediği. İade edilen satın almanın altını geri alınır. Google Play, muhasebe için bize sipariş listesini de gösterir (örneğin sipariş numarası, ürün, fiyat ve ülke). İade Google Play'den istenir.",
          ],
        },
        {
          heading: "Reklamlar",
          paragraphs: [
            "Oyun Google AdMob'un reklamlarını gösterir: arada bir iki oyun arasında ve oyuna devam etmek için reklam izlemeyi siz seçtiğinizde. Günlük bulmacada, turnuvada ve Lig'de oyun sırasında reklam yoktur. Reklamsız'ı satın almak oyun arası reklamları kapatır.",
            "Reklamı biz değil, Google seçer. Google'ın oyundaki reklam kitaplığı telefonunuzun reklam kimliğini ve uygulama grubu kimliğini (app set ID), bağlantınızın IP adresini (yaklaşık yerinizi gösterir), oyunu ve reklamları nasıl kullandığınızı (örneğin açılışlar, dokunuşlar, izlenen videolar) ve oyunun nasıl çalıştığına dair teknik verileri toplar; telefonunuzun modelini ve sistem sürümünü içeren hata raporları da bunlara dahildir. Google bu verileri reklam göstermek ve ölçmek, aynı reklamı ne sıklıkla göreceğinizi sınırlamak, ölçüm yapmak ve sahteciliği önlemek için kullanır. Reklam için Google'a oyuncu kimliğinizi, skorlarınızı ya da satın almalarınızı vermeyiz; Google da bize yalnız toplam sayıları gösterir.",
            "Bu verilerle yaptıklarından Google kendisi sorumludur. Bunu şu sayfada anlatır: https://policies.google.com/technologies/partner-sites?hl=tr",
          ],
        },
        {
          heading: "Kişiselleştirilmiş reklam: seçim sizin",
          paragraphs: [
            "Kişiselleştirilmiş reklamlar, Google'ın uygulama ve web sitesi kullanımınızda gördüğü ilgi alanlarına göre seçilir. Açık da olsa kapalı da olsa oyun aynı çalışır.",
            "Türkiye'de ve oyun ülkenizi bilmediği sürece kişiselleştirilmiş reklam kapalıdır. Yalnız Ayarlar > Kişiselleştirilmiş reklam anahtarını kendiniz açarsanız kullanılır; istediğiniz an yeniden kapatabilirsiniz.",
            "Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de ilk reklam yüklenmeden önce Google'ın formu seçiminizi sorar. Amerika Birleşik Devletleri'nde Google'ın formu, eyaletinizin yasası bu hakkı veriyorsa kişiselleştirmeden çıkmanızı sağlar. Seçiminizi istediğiniz an Ayarlar > Reklam tercihlerini yönet'ten değiştirebilirsiniz.",
            "Öteki bütün ülkelerde kişiselleştirilmiş reklam başta açıktır; istediğiniz an Ayarlar > Kişiselleştirilmiş reklam'dan kapatabilirsiniz.",
            "Kişiselleştirilmemiş reklamlar da reklam kimliğini, bir reklamı ne sıklıkla göreceğinizi sınırlamak, reklamları ölçmek ve sahteciliği önlemek için kullanabilir. Reklam kimliğini telefonunuzun ayarlarında, telefona göre Google > Reklamlar ya da Gizlilik > Reklamlar altında sıfırlayabilir ya da silebilirsiniz.",
          ],
        },
        {
          heading: "Unity'ye gidenler",
          paragraphs: [
            "Oyuncu hesabını, saklama alanını, sunucu kodumuzu ve tabloları bizim adımıza Unity Technologies işletir (Unity Gaming Services). Oyun bağlandığında Unity'nin kütüphaneleri bu hizmetlerin gerektirdiği teknik verileri de Unity'ye gönderir: Unity'nin bu kuruluma verdiği bir kimlik, telefonunuzun modeli ve sistem sürümü, oyunun sürümü ve bağlantınızın IP adresi gibi. Unity reklam kimliğinizi almaz. Unity sunucu kodumuzun kayıtlarını 7 gün tutar; bu kayıtlarda oyuncu kimliğiniz yoktur. Unity'nin bu verilerle yaptıklarına Unity'nin kendi gizlilik politikası uygulanır: https://unity.com/legal/privacy-policy",
          ],
        },
        {
          heading: "Yedekleme, yeniden kurulum ve yeni telefon",
          paragraphs: [
            "Oyun Android'in otomatik yedeklemesini kapatır. Yeni telefona Android'in telefondan telefona aktarımıyla geçerseniz oyunun dosyaları ve oturumu, onlarla birlikte de hesabınız gelebilir.",
            "Oyunu silerseniz ya da böyle bir aktarım olmadan telefon değiştirirseniz oyun yeni bir hesapla baştan başlar. Eski hesap, silmemizi isteyene kadar sunucuda kalır.",
          ],
        },
        {
          heading: "Verilerinizi silmek",
          paragraphs: [
            "Oyunun içinden: Ayarlar > Hesap > Hesabı sil, hesabınızı ve onunla birlikte altınınızı, ödüllerinizi, satın alma listenizi, denemelerinizi ve skorlarınızı sunucudan siler; telefondaki kaydın da silinip silinmeyeceğini siz seçersiniz. Oyunu kaldırmak bütün verilerini telefondan siler.",
            "Oyun artık telefonunuzda değilse saturnwave.apps@gmail.com adresine oyuncu kodunuzla (Ayarlar > Hesap'ta yazar) yazın; hesabınızı birkaç gün içinde sileriz.",
            "Silmeden sonra bir Lig grubunda sayılmış skorlar, grup silinene kadar (en çok 5 hafta) adınız ve kimliğiniz olmadan orada kalır; hile denetimi 3 gün boyunca kimliksiz bir işaret tutar; sunucu kayıtları 7 gün içinde silinir. E-postayla gelen isteği, oyuncu koduyla birlikte, yanıtımızın kaydı olarak 30 gün saklarız. Sahteciliği önlemek için her satın almanın bir kaydı (mağaza, ürün, tarih, işlem numarası, iade edilip edilmediği) oyuncu kimliğiniz ve adınız olmadan 36 ay saklanır. Bizde başka hiçbir şey kalmaz.",
            "Google'ın reklam için topladıkları Google'dadır; oyundan silinemez. Telefonunuzun ayarlarında reklam kimliğini silmek, onun sizin için kullanılmasını bitirir.",
          ],
        },
        {
          heading: "Kullandığımız hizmetler",
          paragraphs: [
            "Unity Technologies (Unity Gaming Services: oyuncu hesabı, saklama alanı, sunucu kodumuz ve tablolar) ve Google (oyunu kuran, güncelleyen ve satın almaları yürüten Google Play; reklamlar için Google AdMob ve Google'ın onay formu). Unity ve Google verileri ülkenizin dışında, Amerika Birleşik Devletleri dahil, işleyebilir. Verilerinizi para karşılığı satmayız ve başka kimseyle paylaşmayız. Bazı yasalar kişiselleştirilmiş reklamı veri satışı ya da paylaşımı sayar; bundan Ayarlar > Reklam tercihlerini yönet'ten çıkabilirsiniz.",
          ],
        },
        {
          heading: "Hukuki dayanak ve haklarınız",
          paragraphs: [
            "GDPR ya da benzeri bir yasanın uygulandığı yerlerde: oyuncu hesabı ve verileri, açtığınız Günlük bulmacayı, Turnuvayı ve Lig'i sunabilmek için gereklidir; satın alma denetimi, aldığınızı size verebilmek için gereklidir; hile denetimi ve silmeden sonra saklanan satın alma kayıtları adil oyuna ve sahteciliğin önlenmesine hizmet eder; reklamlar ücretsiz oyunun gelirini sağlar. Yasanın kişiselleştirilmiş reklam ya da reklam kimliğinin kullanımı için onay istediği yerlerde bu yalnız onayınızla olur; onayınızı istediğiniz an geri alabilirsiniz.",
            "Verilerinizi kullanıp kullanmadığımızı, nasıl kullandığımızı ve kime gittiğini öğrenme, bir kopyasını isteme, düzeltilmesini ya da silinmesini isteme ve kullanımına itiraz etme haklarınızı saturnwave.apps@gmail.com adresine yazarak kullanabilirsiniz. Ayrıca ülkenizin veri koruma kurumuna şikâyette bulunabilirsiniz.",
          ],
        },
        {
          heading: "Çocuklar",
          paragraphs: [
            "Oyun 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplamayız. 13 yaşından küçük bir çocuğun bize veri verdiğini düşünüyorsanız bize yazın, sileriz. Oyun Google'dan yalnız genel izleyiciye ya da ebeveyn gözetimiyle (PG) uygun reklam ister.",
          ],
        },
        {
          heading: "Değişiklikler",
          paragraphs: [
            "Oyuna başka hizmetler eklenirse bu politika onlar gelmeden önce güncellenir ve oyun gereken izni sorar. En son değişikliğin tarihi sayfanın başında yazar.",
          ],
        },
      ],
    },
  },
};

const coveredLot: Game = {
  slug: "covered-lot",
  look: "lot",
  name: { en: "Covered Lot", tr: "Covered Lot" },
  workingTitle: false,
  summary: {
    en: "A calm logic puzzle about emptying a packed lot: slide each piece out the way its nose points, and work out the colours hidden under tarps from their clues.",
    tr: "Sıkışık bir otoparkı boşaltma üzerine sakin bir mantık bulmacası: her parçayı burnunun gösterdiği yöne kaydırırsın, brandaların altında saklanan renkleri ipuçlarından çıkarırsın.",
  },
  androidPackage: "com.saturnwave.deduce",
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "21 December 2026",
      intro:
        "This policy explains what the game Covered Lot, made by SaturnWave, does with your data. It applies to the current version of the game on Android.",
      sections: [
        {
          heading: "In short",
          paragraphs: [
            "Covered Lot plays entirely on your phone. It has no account and no sign-in, no purchases, no advertising and no analytics, and it does not ask Android for permission to use the internet, so it cannot send anything anywhere. We collect no data about you.",
          ],
        },
        {
          heading: "Who is responsible",
          paragraphs: [
            "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canada, makes the game and is responsible for this policy. You can reach us at saturnwave.apps@gmail.com.",
          ],
        },
        {
          heading: "What stays on your phone",
          paragraphs: [
            "The game keeps your progress (the levels you cleared, your stars and your gold) and your settings in its own storage on your phone.",
            "It also keeps a random player code it makes the first time it starts, which picks which of the game's two level sets you play and identifies no one; counts of your plays and of the help offers shown after a lost level, which it uses to limit those offers; and a note of when it first started.",
            "None of this leaves your phone: it is sent neither to us nor to anyone else.",
          ],
        },
        {
          heading: "Backups, reinstalling and new phones",
          paragraphs: [
            "The game asks Android not to back up its data and not to move it to a new phone. If you uninstall the game or change phones, the game starts over.",
          ],
        },
        {
          heading: "Deleting your data",
          paragraphs: [
            "Everything the game keeps is on your phone, so it is in your hands: uninstalling the game deletes all of it, and so does clearing its storage from the game's page in your phone's settings (Settings > Apps > Covered Lot). We hold no data about you, so there is nothing for us to delete.",
          ],
        },
        {
          heading: "Services we use",
          paragraphs: [
            "Google Play installs and updates the game. The game contains no advertising, analytics or tracking services and shares nothing with anyone. We do not sell data.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "The game is not directed at children under 13. It collects no personal data from anyone, children included.",
          ],
        },
        {
          heading: "Changes",
          paragraphs: [
            "If online play, purchases, advertising or other services are added to the game, this policy will be updated before they arrive, and the game will ask for any consent they need. The date at the top shows the latest change.",
          ],
        },
      ],
    },
    tr: {
      title: "Gizlilik Politikası",
      updated: "21 Aralık 2026",
      intro:
        "Bu politika, SaturnWave'in geliştirdiği Covered Lot oyununun verilerinizle ne yaptığını anlatır. Oyunun Android'deki şu anki sürümü için geçerlidir.",
      sections: [
        {
          heading: "Kısaca",
          paragraphs: [
            "Covered Lot tamamen telefonunuzda oynanır. Hesap ve oturum açma, satın alma, reklam ve ölçüm yoktur; oyun Android'den internet izni istemez, bu yüzden hiçbir yere hiçbir şey gönderemez. Hakkınızda hiçbir veri toplamayız.",
          ],
        },
        {
          heading: "Veri sorumlusu",
          paragraphs: [
            "Oyunu SaturnWave (Arcan Caglayan), Edmonton, Alberta, Kanada geliştirir; bu politikadan o sorumludur. Bize saturnwave.apps@gmail.com adresinden ulaşabilirsiniz.",
          ],
        },
        {
          heading: "Telefonunuzda kalanlar",
          paragraphs: [
            "Oyun ilerlemenizi (geçtiğiniz bölümler, yıldızlarınız ve altınınız) ve ayarlarınızı telefonunuzda, kendi depolama alanında tutar.",
            "Bunların yanında ilk açılışta ürettiği rastgele bir oyuncu kodunu (oyunun iki bölüm setinden hangisini oynadığınızı seçer, kimseyi tanımlamaz), oyun sayınızı ve kaybedilen bir bölümden sonra gösterilen yardım tekliflerinin sayısını (bu teklifleri sınırlamak için kullanır) ve ilk açıldığı zamanın bir notunu da tutar.",
            "Bunların hiçbiri telefonunuzdan çıkmaz: ne bize ne de başka birine gönderilir.",
          ],
        },
        {
          heading: "Yedekleme, yeniden kurulum ve yeni telefon",
          paragraphs: [
            "Oyun, Android'den verilerini yedeklememesini ve yeni bir telefona taşımamasını ister. Oyunu silerseniz ya da telefon değiştirirseniz oyun baştan başlar.",
          ],
        },
        {
          heading: "Verilerinizi silmek",
          paragraphs: [
            "Oyunun tuttuğu her şey telefonunuzdadır, yani sizin elinizdedir: oyunu kaldırmak hepsini siler; telefonunuzun ayarlarında oyunun sayfasından (Ayarlar > Uygulamalar > Covered Lot) depolama alanını temizlemek de siler. Sizinle ilgili hiçbir veri tutmadığımız için bizim silecek bir şeyimiz yoktur.",
          ],
        },
        {
          heading: "Kullandığımız hizmetler",
          paragraphs: [
            "Oyunu Google Play kurar ve günceller. Oyunda reklam, ölçüm ya da izleme hizmeti yoktur ve oyun kimseyle hiçbir şey paylaşmaz. Veri satmayız.",
          ],
        },
        {
          heading: "Çocuklar",
          paragraphs: [
            "Oyun 13 yaşından küçük çocuklara yönelik değildir. Çocuklar dahil hiç kimseden kişisel veri toplamaz.",
          ],
        },
        {
          heading: "Değişiklikler",
          paragraphs: [
            "Oyuna çevrimiçi oyun, satın alma, reklam ya da başka hizmetler eklenirse bu politika onlar gelmeden önce güncellenir ve oyun gereken izni sorar. En son değişikliğin tarihi sayfanın başında yazar.",
          ],
        },
      ],
    },
  },
};

const tides: Game = {
  slug: "tides",
  look: "sea",
  name: { en: "Rising Sea", tr: "Rising Sea" },
  workingTitle: true,
  summary: {
    en: "A two-minute strategy match against bots: take land while the sea rises, and hold the most of it at the end.",
    tr: "Botlara karşı iki dakikalık strateji maçı: deniz yükselirken toprak al, sonunda en çoğunu sen tut.",
  },
  androidPackage: "com.saturnwave.tides",
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "29 December 2026",
      intro:
        "This page is about the Android game Rising Sea by SaturnWave, in the version without online play.",
      sections: [
        {
          heading: "In short",
          paragraphs: [
            "The game collects nothing about you and sends nothing from your device. No account, no ads, no purchases, no online play.",
          ],
        },
        {
          heading: "What the game keeps on your device",
          paragraphs: [
            "Your choices and your progress: language, commander, kind of map, number and strength of rivals, sound volumes, vibration, larger emblems, number of finished matches, how many of the last ones went badly, whether you have looked at the commanders, whether you have seen the introduction, your stars in the voyage, and how often you finished a chapter without one.",
            "Your islands: for each one the date and time, the map, your commander, your place, the number and strength of your rivals, your land, the island's shape, its spot in your sea, and its chapter if it comes from the voyage.",
            "Unity, the engine behind the game, may add technical values, such as the screen size or a random number for this installation.",
            "All of this stays in the game's own storage. Other apps cannot read it, and the game sends it to nobody.",
          ],
        },
        {
          heading: "Your own backup",
          paragraphs: [
            "If your device makes backups, or you change to a new one, Android may copy all this to your Google account or to your new device. We never see that copy.",
          ],
        },
        {
          heading: "How to delete it",
          paragraphs: [
            "Uninstall the game, or clear its data in Android's settings. Everything above is then gone from your device, your islands too. If Android has a backup, it may come back when you install the game again.",
          ],
        },
        {
          heading: "What the game does not do",
          paragraphs: [
            "It never asks for your name, e-mail address, age, location, contacts, photos, camera or microphone, and it does not track you. We receive nothing from the game, so we have nothing to sell or pass on.",
          ],
        },
        {
          heading: "If you write to us",
          paragraphs: [
            "The button \"Write to the maker\" opens your own mail app. Our address and a subject (the game's name and version) are filled in, the rest is empty. Nothing is sent unless you send it.",
            "We use your e-mail address only to answer you, and delete the address and your mail when the matter is settled. What you write about the game we may note down without your name, to make it better.",
          ],
        },
        {
          heading: "What we learn from Google Play",
          paragraphs: [
            "You get the game from Google Play, where Google's own privacy policy applies. Google shows us how often the game was installed, on which kinds of device, how it is used and whether it crashed, but not who you are. Feedback you write in the store reaches us with the name the store shows, and sometimes with details of your device, such as its maker, screen size, Android version and language.",
          ],
        },
        {
          heading: "If you take part in the test",
          paragraphs: [
            "We use the e-mail address you gave us only for the list of testers in Google Play and to write to you about the test. It stands in our protected developer account, which only we and Google can see, and in our own private notes. We delete it from both when you ask, and at the latest when the testing of the game has ended. If you also test another of our games, it stays on that game's list until that test has ended. We write down, without your name, what you tell us about the game and which phone you use.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "The game is for people aged 13 and over. It collects no data from anyone, children included.",
          ],
        },
        {
          heading: "If this page changes",
          paragraphs: [
            "If a later version needs data, for example for online play, this page and its date will change before that version comes out.",
          ],
        },
        {
          heading: "Who we are, and your rights",
          paragraphs: [
            "Rising Sea is made by SaturnWave. You can ask us at any time what we hold about you, and have it corrected or deleted: saturnwave.apps@gmail.com. We answer within 30 days.",
          ],
        },
      ],
    },
  },
};

export const games: readonly Game[] = [museumPuzzle, pastelRows, coveredLot, tides];

/** The games anybody can download today. The others keep their pages, which their store tests link to. */
export const availableGames: readonly Game[] = games.filter((game) => game.storeUrl !== undefined);

export function gameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

/** The languages a game's policy is published in. */
export function policyLanguages(game: Game): readonly Language[] {
  return languages.filter((language) => game.privacy[language] !== undefined);
}

/** What somebody reads who asks for the policy in this language: the English text when the game does not have it in theirs. */
export function policyFor(game: Game, asked: Language): { language: Language; policy: PrivacyPolicy } {
  const policy = game.privacy[asked];
  return policy ? { language: asked, policy } : { language: "en", policy: game.privacy.en };
}
