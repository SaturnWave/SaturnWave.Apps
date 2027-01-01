import type { PrivacyPolicy } from "../../policy";

export const fr: PrivacyPolicy = {
  title: "Politique de confidentialité",
  updated: "31 décembre 2026",
  intro:
    "Cette politique explique ce que le jeu Pastel Rows, créé par SaturnWave, fait de vos données. Elle s'applique au jeu sur Android. Les achats et les pubs arrivent avec la version 1.3 ; les versions précédentes n'ont ni les uns ni les autres.",
  sections: [
    {
      heading: "En bref",
      paragraphs: [
        "Classique et Aventure se jouent sur votre téléphone, sans compte. La première fois que vous ouvrez le Défi du jour ou la Ligue, récupérez une récompense conservée sur le serveur ou achetez quelque chose, le jeu crée un compte joueur anonyme sur les serveurs d'Unity Gaming Services, afin que les scores et les achats puissent être vérifiés. Le jeu ne demande jamais votre nom, votre adresse e-mail ni un mot de passe. Les achats passent par Google Play. Les pubs viennent de Google, qui reçoit pour cela l'identifiant publicitaire de votre téléphone ; c'est vous qui choisissez si elles peuvent être personnalisées. Nous n'utilisons aucun outil d'analyse à nous.",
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
        "Le jeu garde sur votre téléphone votre progression, vos records, votre portefeuille (or, vies et boosters), vos réglages, votre choix concernant les pubs et vos essais non terminés du Défi du jour et de la Ligue.",
        "Il demande aussi à Google Play à quel pays appartient votre compte Google Play, car les règles du coffre quotidien et des pubs changent selon le pays. La réponse reste sur votre téléphone.",
        "Les rappels que vous pouvez activer (vies rechargées, nouveau Défi du jour) sont programmés sur le téléphone lui-même ; rien n'est envoyé pour eux.",
      ],
    },
    {
      heading: "Votre compte joueur",
      paragraphs: [
        "Le compte a un identifiant de joueur aléatoire et un nom affiché que le jeu compose de deux mots et d'un nombre, par exemple « Renard ambré 4821 ». Vous ne pouvez pas saisir de nom, et aucun texte que vous écrivez n'est envoyé.",
        "Le compte contient votre solde d'or, les récompenses récupérées, vos achats et vos essais du Défi du jour, du Tournoi et de la Ligue : les coups que vous avez joués et votre score. Notre code serveur, chez Unity, rejoue chaque essai pour vérifier son score ; un jeu modifié ne peut donc pas en envoyer un faux. Le compte est conservé jusqu'à ce que vous le supprimiez.",
      ],
    },
    {
      heading: "Ce que voient les autres joueurs",
      paragraphs: [
        "Votre nom affiché et vos scores apparaissent dans les classements du Défi du jour et du Tournoi et dans votre groupe de Ligue. Les groupes de Ligue peuvent comprendre des joueurs gérés par l'ordinateur ; ils sont toujours signalés comme bots. Les classements sont supprimés au bout de 35 jours et les groupes de Ligue au bout de 5 semaines.",
      ],
    },
    {
      heading: "Achats",
      paragraphs: [
        "Les achats sont effectués par Google Play ; vos données de carte et de paiement ne parviennent ni au jeu ni à nous. À chaque achat, le jeu transmet à Google Play une marque de votre compte joueur, un code qui ne révèle pas votre identifiant de joueur, afin que personne d'autre ne puisse utiliser l'achat.",
        "Pour savoir si un achat est réel, le jeu envoie le produit et la preuve d'achat donnée par Google Play à notre code serveur chez Unity. Le serveur interroge Google Play et garde le résultat dans votre compte : le produit, la date, le numéro de transaction et si l'achat a été remboursé. L'or d'un achat remboursé est repris. Google Play nous montre aussi sa liste de commandes (par exemple le numéro de commande, le produit, le prix et le pays) pour la comptabilité. Les remboursements se demandent à Google Play.",
      ],
    },
    {
      heading: "Pubs",
      paragraphs: [
        "Le jeu affiche des pubs de Google AdMob : de temps en temps entre deux parties, et quand vous choisissez d'en regarder une pour continuer une partie. Il n'y en a pas pendant le Défi du jour, le tournoi et la Ligue. L'achat « Sans pub » supprime les pubs entre les parties.",
        "C'est Google qui choisit les pubs, pas nous. La bibliothèque publicitaire de Google intégrée au jeu recueille l'identifiant publicitaire de votre téléphone et l'identifiant de groupe d'applications (app set ID), l'adresse IP de votre connexion (qui indique à peu près où vous êtes), la façon dont vous utilisez le jeu et ses pubs (par exemple les lancements, les touches et les vidéos regardées) et des données techniques sur le fonctionnement du jeu, y compris des rapports d'erreur avec le modèle et la version du système de votre téléphone. Google utilise ces données pour afficher et mesurer les pubs, limiter le nombre de fois où vous voyez la même, à des fins d'analyse et contre la fraude. Nous ne donnons à Google, pour les pubs, ni votre identifiant de joueur, ni vos scores, ni vos achats, et Google ne nous montre que des totaux.",
        "Google est lui-même responsable de ce qu'il fait de ces données. Il l'explique ici : https://policies.google.com/technologies/partner-sites?hl=fr",
      ],
    },
    {
      heading: "Pubs personnalisées : votre choix",
      paragraphs: [
        "Les pubs personnalisées sont choisies selon les centres d'intérêt que Google déduit de votre utilisation d'applications et de sites web. Le jeu fonctionne de la même façon, qu'elles soient activées ou non.",
        "Dans l'Espace économique européen, au Royaume-Uni et en Suisse, le formulaire de Google vous demande votre choix avant le chargement de la première pub. Aux États-Unis, le formulaire de Google vous permet de refuser là où la loi de votre État vous en donne le droit. Vous pouvez changer d'avis à tout moment dans Réglages > Gérer mes choix de pub.",
        "En Turquie, et tant que le jeu ne connaît pas votre pays, les pubs personnalisées sont désactivées. Elles ne sont utilisées que si vous activez vous-même Réglages > Pubs personnalisées, et vous pouvez les désactiver de nouveau à tout moment.",
        "Dans tous les autres pays, les pubs personnalisées sont activées au départ, et vous pouvez les désactiver à tout moment dans Réglages > Pubs personnalisées.",
        "Les pubs non personnalisées peuvent elles aussi utiliser l'identifiant publicitaire pour limiter le nombre de fois où vous voyez une pub, mesurer les pubs et lutter contre la fraude. Vous pouvez réinitialiser ou supprimer l'identifiant publicitaire dans les paramètres de votre téléphone, sous Google > Annonces ou Confidentialité > Annonces selon le téléphone.",
      ],
    },
    {
      heading: "Ce que reçoit Unity",
      paragraphs: [
        "Unity Technologies gère pour nous le compte joueur, son stockage, notre code serveur et les classements (Unity Gaming Services). Quand le jeu se connecte, les bibliothèques d'Unity lui envoient aussi les données techniques dont ces services ont besoin, comme un identifiant qu'Unity attribue à cette installation, le modèle et la version du système de votre téléphone, la version du jeu et l'adresse IP de votre connexion. Unity ne reçoit pas votre identifiant publicitaire. Unity garde les journaux de notre code serveur pendant 7 jours ; ils ne contiennent jamais votre identifiant de joueur. La politique de confidentialité d'Unity s'applique à ce qu'Unity fait de ces données : https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Sauvegardes, réinstallation et nouveau téléphone",
      paragraphs: [
        "Le jeu désactive la sauvegarde automatique d'Android. Si vous passez à un nouveau téléphone avec le transfert de téléphone à téléphone d'Android, les fichiers du jeu et sa connexion peuvent suivre, et votre compte avec eux.",
        "Si vous désinstallez le jeu ou changez de téléphone sans ce transfert, le jeu repart de zéro avec un nouveau compte. L'ancien compte reste sur le serveur jusqu'à ce que vous nous demandiez de le supprimer.",
      ],
    },
    {
      heading: "Supprimer vos données",
      paragraphs: [
        "Dans le jeu : Réglages > Compte > Supprimer le compte efface du serveur votre compte avec son or, ses récompenses, ses achats, ses essais et ses scores ; vous choisissez si la sauvegarde du téléphone est supprimée aussi. Désinstaller le jeu efface toutes ses données du téléphone.",
        "Si vous n'avez plus le jeu, écrivez à saturnwave.apps@gmail.com en indiquant votre code joueur (affiché dans Réglages > Compte) et nous supprimerons votre compte en quelques jours.",
        "Après une suppression, les scores déjà comptés dans un groupe de Ligue y restent sans votre nom ni votre identifiant jusqu'à la suppression du groupe (5 semaines au plus), le contrôle antitriche garde une marque anonyme pendant 3 jours, et les journaux du serveur disparaissent en 7 jours. Nous gardons une demande reçue par e-mail, avec son code joueur, pendant 30 jours comme trace de notre réponse. Pour prévenir la fraude, une trace de chaque achat (la boutique, le produit, la date, le numéro de transaction et s'il a été remboursé) est conservée 36 mois, sans votre identifiant de joueur ni votre nom. Rien d'autre ne reste chez nous.",
        "Ce que Google a recueilli pour les pubs se trouve chez Google ; cela ne peut pas être supprimé depuis le jeu. Supprimer l'identifiant publicitaire dans les paramètres de votre téléphone met fin à son utilisation pour vous.",
      ],
    },
    {
      heading: "Services que nous utilisons",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services : le compte joueur, son stockage, notre code serveur et les classements) et Google (Google Play, qui installe et met à jour le jeu et gère les achats ; Google AdMob et le formulaire de consentement de Google pour les pubs). Unity et Google peuvent traiter des données hors de votre pays, y compris aux États-Unis. Nous ne vendons pas vos données contre de l'argent et ne les partageons avec personne d'autre. Certaines lois considèrent les pubs personnalisées comme une vente ou un partage de données ; c'est dans Réglages > Gérer mes choix de pub que vous pouvez le refuser.",
      ],
    },
    {
      heading: "Base juridique et vos droits",
      paragraphs: [
        "Là où le RGPD ou une loi semblable s'applique : le compte joueur et ses données sont nécessaires pour fournir le Défi du jour, le Tournoi et la Ligue que vous ouvrez ; la vérification des achats est nécessaire pour vous livrer ce que vous avez acheté ; le contrôle antitriche et les traces d'achat conservées après une suppression servent l'équité du jeu et la prévention de la fraude ; les pubs financent un jeu gratuit. Là où la loi exige un consentement pour les pubs personnalisées ou pour l'utilisation de l'identifiant publicitaire, cela ne se fait qu'avec votre consentement, que vous pouvez retirer à tout moment.",
        "Vous pouvez nous demander si et comment nous utilisons vos données et qui les a reçues, en demander une copie, les faire corriger ou supprimer, ou vous opposer à leur utilisation, en écrivant à saturnwave.apps@gmail.com. Vous pouvez aussi déposer une plainte auprès de votre autorité de protection des données.",
      ],
    },
    {
      heading: "Enfants",
      paragraphs: [
        "Le jeu ne s'adresse pas aux enfants de moins de 13 ans et nous ne recueillons pas sciemment leurs données personnelles. Si vous pensez qu'un enfant de moins de 13 ans nous a donné des données, écrivez-nous et nous les supprimerons. Le jeu ne demande à Google que des pubs classées pour un public général ou PG (accord parental souhaité).",
      ],
    },
    {
      heading: "Modifications",
      paragraphs: [
        "Si d'autres services sont ajoutés au jeu, cette politique sera mise à jour avant leur arrivée, et le jeu demandera le consentement nécessaire. La date en haut indique la dernière modification.",
      ],
    },
  ],
};
