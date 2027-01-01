import type { PrivacyPolicy } from "../../policy";

export const en: PrivacyPolicy = {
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
};
