import type { PrivacyPolicy } from "../../policy";

// The spaces before the semicolons and colons are no-break ones, as French typography has them.
export const fr: PrivacyPolicy = {
  title: "Politique de confidentialité",
  updated: "1er janvier 2027",
  intro:
    "Cette politique explique ce que le jeu Puzzle du Musée, créé par SaturnWave, fait de vos données. Elle s'applique à la version actuelle du jeu sur Android et, lorsqu'il y sera publié, sur iPhone et iPad.",
  sections: [
    {
      heading: "En bref",
      paragraphs: [
        "Le jeu garde votre partie sur votre téléphone et, tant que la sauvegarde cloud est activée, une copie de votre progression et de votre portefeuille dans un compte sur les serveurs d'Unity Gaming Services. Les achats passent par Google Play ou l'App Store et sont vérifiés par notre code serveur chez Unity. Sur Android, les publicités viennent d'AdMob, un service de Google, et ne s'ouvrent que si vous en demandez une ; pour tenir une publicité prête, Google reçoit, entre autres, votre adresse IP et l'identifiant publicitaire de votre téléphone. Si vous l'autorisez, le jeu envoie à Aptabase de courtes statistiques sans aucun identifiant. Le jeu ne vous demande jamais votre nom, votre adresse e-mail ni un mot de passe.",
      ],
    },
    {
      heading: "Qui est responsable",
      paragraphs: [
        "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canada, est responsable des données décrites ici. Vous pouvez nous écrire à saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Ce qui reste sur votre téléphone",
      paragraphs: [
        "Le jeu garde sur votre téléphone votre progression, votre portefeuille (pièces, vies et bonus, y compris les pièces achetées), vos paramètres et les relevés des essais de niveau que vous jouez.",
        "Le relevé d'un essai contient le numéro du niveau, les coups, le résultat et les bonus utilisés. Il ne contient ni nom ni rien sur votre téléphone, seulement un identifiant aléatoire que le jeu a attribué à ce téléphone. Les relevés d'essais ne quittent jamais le téléphone.",
      ],
    },
    {
      heading: "La sauvegarde cloud et votre compte de joueur",
      paragraphs: [
        "Le jeu vous ouvre un compte de joueur invisible. Il ne demande ni nom, ni adresse e-mail, ni mot de passe ; un identifiant de joueur aléatoire désigne le compte. Votre progression, votre portefeuille et la liste de vos achats sont gardés dans ce compte, sur les serveurs d'Unity Gaming Services, qu'Unity Technologies exploite pour notre compte.",
        "Sans Internet, le jeu fonctionne de la même façon ; la partie se synchronise dès que vous êtes de nouveau en ligne. Vos paramètres, votre choix sur les statistiques et les relevés de vos essais ne font pas partie de la sauvegarde cloud. Vous pouvez la désactiver avec l'interrupteur Sauvegarde cloud dans Paramètres > Compte et sauvegarde cloud ; le jeu ne se connecte alors à aucun compte et ne synchronise rien.",
      ],
    },
    {
      heading: "Google Play Games et Game Center",
      paragraphs: [
        "Si Google Play Games (Game Center sur iPhone et iPad) est activé sur votre téléphone, votre compte peut y être lié, pour que votre partie revienne sur un nouveau téléphone. Pour cela, Google ou Apple confirme à Unity votre identifiant de joueur dans ce jeu ; votre nom, votre adresse e-mail et votre liste d'amis n'arrivent jamais au jeu.",
      ],
    },
    {
      heading: "Achats",
      paragraphs: [
        "Les achats sont effectués par Google Play ou l'App Store ; vos données de carte et de paiement n'arrivent jamais ni au jeu ni à nous.",
        "Pour savoir si un achat est réel, le jeu envoie l'enregistrement d'achat fourni par la boutique d'applications (le produit, le numéro de commande et l'enregistrement signé de cette boutique) à notre code serveur chez Unity. Le serveur interroge Google Play ou Apple et garde le résultat dans votre compte. Les achats remboursés sont marqués dans cette liste. Pour prévenir la fraude, une trace anonyme de vos achats est gardée 36 mois, même après l'effacement de vos données.",
      ],
    },
    {
      heading: "Publicités",
      paragraphs: [
        "Sur Android, le jeu affiche des publicités d'AdMob, un service de Google ; les versions publiées avant 2027 n'en affichent aucune. Une publicité ne s'ouvre que si vous la demandez, pour des coups en plus ou pour des pièces, et le jeu reste le même si vous n'en regardez jamais. Sur iPhone et iPad, le jeu n'affiche pas de publicités.",
        "Pour qu'une publicité soit prête quand vous la demandez, le jeu en demande une à Google quand vous commencez un niveau et quand vous ouvrez la boutique du jeu. Google reçoit alors votre adresse IP (qui peut indiquer votre position approximative), l'identifiant publicitaire de votre téléphone, l'identifiant que Google donne à nos jeux sur ce téléphone, des informations sur votre téléphone et sur le jeu, l'ouverture du jeu, vos appuis et les publicités regardées, ainsi que des données de diagnostic sur le fonctionnement de l'app. Google les utilise pour afficher et mesurer les publicités, pour éviter la fraude et, là où c'est permis, pour choisir les publicités selon vos centres d'intérêt. Comment Google utilise les données d'apps comme celle-ci : https://policies.google.com/technologies/partner-sites",
        "C'est vous qui décidez si les publicités sont choisies selon vos centres d'intérêt. Dans l'Espace économique européen, au Royaume-Uni et en Suisse, le formulaire de Google vous le demande avant tout chargement de publicité ; Paramètres > Choix publicitaires l'ouvre à nouveau. Dans les États américains dont la loi vous donne le droit de refuser les publicités personnalisées, Paramètres > Choix publicitaires ouvre le formulaire de Google prévu pour cela. À chaque démarrage, le jeu demande à Google si le formulaire est nécessaire là où vous êtes ; avec cette question, Google reçoit votre adresse IP et des informations sur votre téléphone et sur le jeu, mais pas l'identifiant publicitaire. En Turquie et au Canada, et quand votre pays n'est pas connu, les publicités personnalisées sont désactivées tant que vous ne les activez pas dans les Paramètres ; dans les autres pays, elles sont activées au départ, et vous pouvez les désactiver à tout moment dans les Paramètres. Google Play indique au jeu le pays de votre compte ; le jeu ne l'envoie nulle part. Vous pouvez réinitialiser ou supprimer l'identifiant publicitaire dans les réglages de votre téléphone.",
      ],
    },
    {
      heading: "Ce que reçoit Unity",
      paragraphs: [
        "La bibliothèque d'achat du jeu est celle d'Unity. À chaque tentative d'achat, Unity reçoit le produit, le prix, le reçu de la boutique d'applications, le modèle et la langue de votre téléphone et, sur iPhone et iPad, l'identifiant d'app qu'Apple donne à votre appareil ; Unity les utilise pour sa comptabilité, ses obligations légales et contre la fraude.",
        "Tant que la sauvegarde cloud est activée, la même bibliothèque demande ses réglages à Unity quand le jeu se connecte à Unity (avec l'identifiant qu'Unity donne à cette installation et la version du jeu) et, à chaque connexion à votre compte, elle envoie à Unity un avis de connexion : votre code joueur, les identifiants qu'Unity donne à cette installation, le modèle de votre téléphone, la version du système, la langue et les réglages régionaux, la taille du stockage et l'heure à laquelle le téléphone a été allumé, la version du jeu, sa date d'installation et s'il vient d'une boutique d'applications. Aucun identifiant publicitaire n'est envoyé. Ces envois ne peuvent pas être désactivés ; quand la sauvegarde cloud est désactivée, seul ce qui accompagne les tentatives d'achat est envoyé. La politique de confidentialité d'Unity s'applique à ce qu'Unity fait de ces données : https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Statistiques du jeu (seulement si vous les autorisez)",
      paragraphs: [
        "Le jeu vous demande une fois s'il peut compter la façon dont on y joue. Si vous l'autorisez, il envoie à Aptabase, un service de mesure d'audience, de courtes notes : l'ouverture du jeu, le niveau que vous jouez, si vous avez gagné et combien de coups restaient, le tableau et la salle terminés, l'ouverture de la boutique du jeu et ce que vous y avez acheté (sans données de paiement). Chaque note porte son heure et un numéro aléatoire propre à cette session, avec la version du jeu, le système d'exploitation et la langue de votre téléphone. Aptabase les compte dans l'Union européenne ; de l'adresse IP de votre connexion, il déduit votre position approximative (pays et région), et il ne conserve pas votre adresse IP.",
        "Les notes ne contiennent ni nom, ni adresse e-mail, ni identifiant publicitaire, ni identifiant qui reconnaisse votre téléphone, et elles ne servent jamais à la publicité. Si vous refusez, le jeu fonctionne de la même façon. Vous pouvez changer d'avis à tout moment avec l'interrupteur Statistiques du jeu dans les Paramètres.",
      ],
    },
    {
      heading: "Sauvegarde du téléphone, réinstallation et nouveau téléphone",
      paragraphs: [
        "Si la sauvegarde de votre téléphone est activée, Android peut ajouter les fichiers du jeu et la session de votre compte de jeu à sa propre sauvegarde, dans votre compte Google. Cette sauvegarde suit les conditions de Google.",
        "Si vous désinstallez puis réinstallez le jeu ou changez de téléphone, votre progression et vos pièces ne reviennent que de deux façons : depuis votre sauvegarde cloud si votre compte est lié à Google Play Games ou Game Center, sinon depuis la sauvegarde de votre téléphone (si elle est activée et qu'une sauvegarde a été faite). Sans l'une ni l'autre, le jeu recommence et l'ancienne partie est introuvable. Les remboursements se demandent à Google Play ou à Apple.",
      ],
    },
    {
      heading: "Effacer vos données",
      paragraphs: [
        "Dans le jeu : Paramètres > Compte et sauvegarde cloud > Effacer mes données supprime aussitôt votre compte et votre partie dans le cloud ; vous choisissez d'effacer ou non la progression du téléphone. Les relevés d'essais peuvent être effacés dans Paramètres > Confidentialité. Désinstaller le jeu efface toutes ses données du téléphone.",
        "Si vous n'avez plus le jeu, écrivez à saturnwave.apps@gmail.com avec votre code joueur (affiché dans Paramètres > Compte et sauvegarde cloud) et nous effacerons votre compte et votre sauvegarde cloud. Seule la trace anonyme des achats décrite plus haut est gardée, pendant 36 mois.",
        "Ce que Google a reçu pour les publicités est conservé par Google selon ses propres règles. Vous pouvez réinitialiser ou supprimer l'identifiant publicitaire de votre téléphone dans les réglages du téléphone.",
      ],
    },
    {
      heading: "Services que nous utilisons",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services : le compte de joueur, la sauvegarde cloud, les réglages et notre code serveur ; la bibliothèque d'achat), Google (Google Play, Google Play Games, AdMob pour les publicités sur Android), Apple (App Store, Game Center) et Aptabase (statistiques du jeu, seulement avec votre autorisation). Unity, Google et les boutiques d'applications peuvent traiter des données hors de votre pays, y compris aux États-Unis ; Aptabase traite les statistiques dans l'Union européenne. Nous ne vendons pas vos données contre de l'argent. Certaines lois, comme celles de certains États américains, considèrent aussi que transmettre un identifiant publicitaire pour des publicités personnalisées, c'est vendre ou partager des données ; vous pouvez désactiver les publicités personnalisées comme indiqué dans la partie Publicités. Nous ne partageons vos données avec personne d'autre.",
      ],
    },
    {
      heading: "Base légale et vos droits",
      paragraphs: [
        "Là où s'applique le RGPD ou une loi semblable : le compte de joueur, la sauvegarde cloud et la vérification des achats sont nécessaires pour fournir le jeu que vous avez demandé ; la trace anonyme des achats sert à prévenir la fraude et à respecter nos obligations légales ; les statistiques du jeu ne sont envoyées qu'avec votre consentement, que vous pouvez retirer à tout moment.",
        "Publicités : dans l'Espace économique européen, au Royaume-Uni et en Suisse, les publicités ne sont demandées qu'après votre choix dans le formulaire de Google. Là, ainsi qu'en Turquie et au Canada, les publicités personnalisées ne sont affichées qu'avec votre consentement, que vous pouvez retirer à tout moment. Les autres publicités reposent sur notre intérêt légitime à garder le jeu gratuit.",
        "Vous pouvez nous demander une copie de vos données, leur rectification ou leur effacement, ou vous opposer à leur utilisation, en écrivant à saturnwave.apps@gmail.com. Vous pouvez aussi déposer une plainte auprès de votre autorité de protection des données.",
      ],
    },
    {
      heading: "Enfants",
      paragraphs: [
        "Le jeu ne s'adresse pas aux enfants de moins de 13 ans et nous ne collectons pas sciemment leurs données personnelles. Si vous pensez qu'un enfant de moins de 13 ans nous a transmis des données, écrivez-nous et nous les effacerons. Le jeu ne demande à Google que des publicités classées au plus PG (accord parental souhaitable).",
      ],
    },
    {
      heading: "Modifications",
      paragraphs: [
        "Si d'autres services sont ajoutés au jeu, cette politique sera mise à jour avant leur arrivée, et le jeu demandera tout consentement qu'ils exigent. La date en haut de la page indique la dernière modification.",
      ],
    },
  ],
};
