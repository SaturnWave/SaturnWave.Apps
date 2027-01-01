import type { PrivacyPolicy } from "./policy";
import { museumPuzzlePrivacy } from "./privacy/museum-puzzle";
import { pastelRowsPrivacy } from "./privacy/pastel-rows";
import { languages, type Language, type PageLanguage } from "./site";

/** How a game's panels are coloured on the site. */
export type GameLook = "sea" | "lot" | "rows" | "museum";

export type Game = {
  /** The game's address on the site: /games/<slug>/. Store listings link to it, so it never changes. */
  slug: string;
  /** In the languages of the game's own page, and in any other its policy is published in and the game has a name of its own in. */
  name: Record<PageLanguage, string> & Partial<Record<Language, string>>;
  /** True while the game's name is not final; the pages then say so. */
  workingTitle: boolean;
  summary: Record<PageLanguage, string>;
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
  name: {
    en: "Museum Puzzle",
    id: "Puzzle Museum",
    de: "Museumspuzzle",
    es: "Puzle del Museo",
    fr: "Puzzle du Musée",
    it: "Puzzle del Museo",
    "pt-BR": "Quebra-Cabeça do Museu",
    ru: "Музейный пазл",
    tr: "Müze Yapbozu",
    ja: "美術館パズル",
    ko: "미술관 퍼즐",
    "zh-Hans": "美术馆拼图",
    "zh-Hant": "美術館拼圖",
  },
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
  privacy: museumPuzzlePrivacy,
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
  privacy: pastelRowsPrivacy,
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

/** The game's name as somebody reading this language knows it: the English one where it has no other. */
export function nameIn(game: Game, language: Language): string {
  return game.name[language] ?? game.name.en;
}

/** Where a game's policy stands in one language. The stores and the games themselves link there, so it never changes. */
export function policyAddress(game: Game, language: Language): string {
  return `/games/${game.slug}/privacy/${language}/`;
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
