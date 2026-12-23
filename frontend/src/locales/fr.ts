import { Translations } from './en';

// Written in the second person singular, warm and calm, and without gendered forms for the people who play: a
// sentence says "tout le monde", "chaque personne", or rephrases. No form with a middle dot is needed.
export const fr: Translations = {
  sudoku: {
    cell: "Ligne {row}, colonne {column} : {value}",
    cellGiven: "Ligne {row}, colonne {column} : {value}, donné",
    cellEmpty: "Ligne {row}, colonne {column} : vide",
    keyHint: "Au clavier : les flèches pour se déplacer, les chiffres pour écrire, N pour les notes, Suppr pour effacer.",
    title: "(NON) Binary Games",
    subtitle: "Moteur de Sudoku",
    loading: "Préparation de la grille…",
    cleared: "Grille terminée !",
    compliment: "Un excellent sens de la logique.",
    playAgain: "Rejouer",
    mode: "Mode",
    settings: "Réglages",
    rules: "Comment ça marche",
    ruleNumbers: "Chaque ligne, chaque colonne et chaque carré de 3×3 contient les chiffres de 1 à 9, sans répétition.",
    ruleNotes: "Les notes sont partagées, et colorées selon la personne qui les a écrites.",
    tapHint: "Touche une case, puis un chiffre. Avec les notes activées, le chiffre devient une note.",
    closeSettings: "Fermer les réglages",
    newGame: "Nouvelle partie",
    beginner: "Débutant",
    easy: "Facile",
    medium: "Moyen",
    hard: "Difficile",
    expert: "Expert",
    visualHelpers: "Aides visuelles",
    highlightCrosshairs: "Surligner la ligne, la colonne et le carré",
    highlightSame: "Surligner les chiffres identiques",
    showErrors: "Montrer les conflits (en rouge)",
    godMode: "Mode dieu : marquer les chiffres faux (en rouge)",
    notesMode: "Notes",
    copied: "Copié",
    copyLink: "Copier le lien",
    room: "Salon",
    roomFull: "Ce salon est complet.",
    invalidRoom: "Ce lien ne mène à aucune partie. Commence-en une nouvelle depuis la page d'accueil.",
    serverFull: "Le serveur a trop de parties en cours pour le moment. Réessaie dans quelques minutes.",
    tooFast: "Trop de parties ont été lancées en peu de temps. Attends un instant et réessaie.",
    backHome: "Retour à la page d'accueil"
  },
  flowerField: {
    keyHint: "Au clavier : les flèches pour se déplacer, Entrée pour ouvrir une case, F pour poser ou retirer un drapeau.",
    cleared: "Tout est en fleurs !",
    compliment: "Beau travail !",
    lost: "Une abeille !",
    lostHint: "Tu as choisi de perdre quand on réveille une abeille. On réessaie ?",
    rules: "Comment ça marche",
    ruleNumbers: "Un chiffre dit combien d'abeilles touchent cette case, celles des coins comprises.",
    ruleSafe: "Ouvre toutes les cases sans abeille. La première est toujours sûre, et il n'y a jamais besoin de deviner.",
    ruleFlags: "Pose un drapeau là où tu sais qu'une abeille dort : active le mode drapeau, puis touche la case.",
    ruleMineMarks: "Si tu réveilles une abeille, elle est seulement marquée pour tout le monde et la partie continue.",
    ruleMineLoses: "Si tu réveilles une abeille, la partie est perdue pour tout le monde.",
    flagMode: "Drapeaux",
    explosive: "Perdre quand on réveille une abeille",
    bloom: "Fleurs qui poussent à la fin",
    bloomHint: "Désactivé, les fleurs apparaissent immobiles : plus léger pour les téléphones plus lents.",
    explosiveLocked: "Ça peut changer avant l'ouverture de la première case, ou avec une nouvelle partie.",
    cell: "Ligne {row}, colonne {column} : {state}",
    closed: "fermée",
    flagged: "drapeau",
    mine: "abeille",
    empty: "pas d'abeille autour"
  },
  wordSearch: {
    cleared: "Tous les mots sont trouvés !",
    compliment: "Chaque mot se cachait quelque part, et vous les avez trouvés ensemble.",
    rules: "Comment ça marche",
    ruleFind: "Trouve les mots de la liste dans la grille. Ils suivent une ligne droite, dans l'une des huit directions, même à l'envers.",
    ruleDrag: "Fais glisser de la première à la dernière lettre, ou touche la première lettre puis la dernière. Touche à nouveau la première pour annuler.",
    ruleKeyboard: "Au clavier : les flèches pour se déplacer, Entrée ou Espace pour marquer la première et la dernière lettre, Échap pour annuler.",
    words: "Mots à trouver",
    counter: "{found}/{total}",
    counterLabel: "{found} mots trouvés sur {total}",
    hiddenTitle: "Mot caché",
    revealed: "Le mot caché était {word}",
    language: "Langue des mots",
    languageHint: "C'est la langue des mots de la grille, pas celle de la page. La changer lance une nouvelle grille pour tout le monde.",
    requestRestart: "Nouvelle grille, {level}, demandée par {name}. Les mots trouvés jusqu'ici seraient perdus.",
    requestLanguage: "Nouvelle grille en {language}, demandée par {name}. Les mots trouvés jusqu'ici seraient perdus.",
    requestYou: "toi",
    requestAgree: "D'accord",
    requestProgress: "{count} sur {total} sont d'accord",
    requestWaiting: "On attend les autres.",
    cell: "{letter}, ligne {row}, colonne {column}",
    cellStart: "{letter}, ligne {row}, colonne {column}, première lettre sélectionnée",
    cellFound: "{letter}, ligne {row}, colonne {column}, fait partie d'un mot trouvé",
    cellHidden: "{letter}, ligne {row}, colonne {column}, fait partie du mot caché",
    grid: "Grille de mots mêlés"
  },
  takuzu: {
    keyHint: "Au clavier : les flèches pour se déplacer, 0 et 1 pour écrire, Suppr pour effacer.",
    cleared: "Grille terminée !",
    compliment: "Chaque ligne et chaque colonne est en équilibre.",
    rules: "Comment ça marche",
    ruleBalance: "Chaque ligne et chaque colonne contient autant de 0 que de 1.",
    rulePairs: "Pas plus de deux chiffres identiques côte à côte.",
    ruleUnique: "Deux lignes ne sont jamais identiques, ni deux colonnes.",
    tapHint: "Touche une case pour passer de vide à 0, puis à 1, puis à vide.",
    showErrors: "Montrer les conflits (en rouge)",
    cell: "Ligne {row}, colonne {column} : {value}",
    empty: "vide"
  },
  memory: {
    cleared: "Toutes les paires sont trouvées !",
    compliment: "Vous avez retourné tout le jeu ensemble.",
    rules: "Comment ça marche",
    ruleFind: "Trouve les cartes identiques : retourne-en une, puis une autre. Si elles vont ensemble, elles restent visibles.",
    ruleTogether: "Tout le monde joue en même temps, sans tour de rôle. Chaque personne tient une carte à la fois.",
    ruleMismatch: "Si elles ne vont pas ensemble, elles restent visibles un instant puis se retournent. Une carte que tu laisses visible se retourne seule après quelques secondes.",
    counter: "{found}/{total} paires",
    pairs: "{n} paires",
    card: "Carte {n}",
    board: "Cartes du Memory",
    // One entry per card, under the id of its drawing (see art/src/memory/drawings.tsx).
    cards: {
      "fool": {
        name: "Le Fou",
        alt: "Une tuile turquoise toute contente, avec une petite fleur, se tient au bord d'une falaise sous le soleil, tandis qu'un chiot saute à côté"
      },
      "magician": {
        name: "Le Magicien",
        alt: "Une tuile jaune avec un chapeau en forme d'infini et une baguette magique, au-dessus d'une table avec une coupe, une pièce, un dé et une épée"
      },
      "high-priestess": {
        name: "La Papesse",
        alt: "Une tuile violette sereine, avec une tiare et un croissant de lune, enveloppée d'un voile, tient un livre ouvert entre deux colonnes"
      },
      "empress": {
        name: "L'Impératrice",
        alt: "Une tuile orange souriante, avec une couronne, sur un trône, avec un sceptre, un bouclier au signe de Vénus et des épis de blé"
      },
      "emperor": {
        name: "L'Empereur",
        alt: "Une tuile bleue sévère, avec une couronne, sur un trône orné de têtes de bélier, tenant un sceptre"
      },
      "hierophant": {
        name: "Le Pape",
        alt: "Une tuile jaune paisible, avec une tiare blanche et un bâton à croix, devant deux petites tuiles"
      },
      "lovers": {
        name: "Les Amoureux",
        alt: "Deux tuiles, l'une turquoise et l'autre orange, serrées l'une contre l'autre et amoureuses, sous un cœur ailé qui tire une flèche"
      },
      "chariot": {
        name: "Le Chariot",
        alt: "Une tuile violette fière, avec une couronne, conduit un chariot sous un dais étoilé, tiré par une tuile claire et une tuile sombre"
      },
      "justice": {
        name: "La Justice",
        alt: "Une tuile jaune calme, avec une couronne, sur un trône, avec la balance et une épée"
      },
      "hermit": {
        name: "L'Ermite",
        alt: "Une tuile bleue pensive, en capuche, marche de nuit avec une lanterne et un bâton"
      },
      "wheel-of-fortune": {
        name: "La Roue de Fortune",
        alt: "Une grande roue orange avec trois tuiles : une en haut avec une couronne, une qui monte en souriant, une qui descend, surprise"
      },
      "strength": {
        name: "La Force",
        alt: "Une tuile violette avec un chapeau en forme d'infini se repose tranquillement au-dessus d'un lion serein à la grande crinière"
      },
      "hanged-man": {
        name: "Le Pendu",
        alt: "Une tuile turquoise calme est suspendue à l'envers à une poutre, avec une auréole dorée"
      },
      "death": {
        name: "La Mort",
        alt: "Une tuile lilas endormie, en capuche, avec une faux, tandis qu'une pousse sort de terre : une fin qui fait de la place à quelque chose de nouveau"
      },
      "temperance": {
        name: "La Tempérance",
        alt: "Une tuile bleue ailée verse calmement de l'eau d'une coupe dans l'autre"
      },
      "devil": {
        name: "Le Diable",
        alt: "Une tuile violette espiègle, avec des cornes et des ailes de chauve-souris, et deux petites tuiles liées par une corde lâche qu'elles pourraient défaire quand elles veulent"
      },
      "tower": {
        name: "La Tour",
        alt: "Une tour frappée par la foudre perd sa couronne tandis que deux tuiles surprises sautent dans le vide"
      },
      "star": {
        name: "L'Étoile",
        alt: "Sous une grande étoile et sept petites, une tuile turquoise verse l'eau de deux cruches dans un étang"
      },
      "moon": {
        name: "La Lune",
        alt: "Un croissant de lune jaune et ensommeillé entre deux tours ; en dessous, deux tuiles lui chantent une chanson devant un étang"
      },
      "sun": {
        name: "Le Soleil",
        alt: "Un grand soleil jaune souriant avec ses rayons ; en dessous, deux tuiles devant un mur de briques"
      },
      "judgement": {
        name: "Le Jugement",
        alt: "Une tuile bleue ailée, sur un nuage, souffle dans une longue trompette dorée, et trois tuiles sortent joyeusement de leurs boîtes"
      },
      "world": {
        name: "Le Monde",
        alt: "Une tuile violette danse dans une couronne verte, avec quatre tuiles dans les coins"
      }
    }
  },
  players: {
    title: "Personnes dans ce salon",
    you: "toi",
    chooseColor: "Choisis ta couleur",
    colorTaken: "Prise par {name}",
    highlight: "Montrer où {name} joue",
    someone: "Quelqu'un",
    nameFormat: "{animal} {color}",
    colors: {
      red: { m: "Rouge", f: "Rouge" },
      orange: { m: "Orange", f: "Orange" },
      green: { m: "Vert", f: "Verte" },
      teal: { m: "Turquoise", f: "Turquoise" },
      blue: { m: "Bleu", f: "Bleue" },
      purple: { m: "Violet", f: "Violette" },
      pink: { m: "Rose", f: "Rose" }
    },
    animals: {
      fox: { name: "Renard", gender: "m" },
      owl: { name: "Hibou", gender: "m" },
      koala: { name: "Koala", gender: "m" },
      hedgehog: { name: "Hérisson", gender: "m" },
      penguin: { name: "Pingouin", gender: "m" },
      octopus: { name: "Poulpe", gender: "m" }
    }
  },
  roomIcons: {
    lemon: "citron",
    cherries: "cerises",
    mushroom: "champignon",
    moon: "lune",
    star: "étoile",
    leaf: "feuille",
    teacup: "tasse de thé",
    house: "maison",
    cloud: "nuage",
    umbrella: "parapluie",
    icecream: "glace",
    acorn: "gland",
    sailboat: "voilier",
    donut: "beignet",
    balloon: "ballon",
    gem: "gemme"
  },
  lobby: {
    yourRoom: "Ton salon",
    invite: "Envoie le lien à qui tu veux avoir à table.",
    aloneTitle: "Il n’y a encore personne d’autre.",
    aloneBefore: "Si quelqu’un t’a envoyé ce lien, il ne fonctionne peut-être plus : demande-en un nouveau, ou",
    aloneNew: "ouvre un salon à toi",
    aloneAfter: ".",
    title: "Choisis une boîte",
    hint: "Chaque personne en choisit une. Une boîte s'ouvre quand plus de la moitié du salon la veut.",
    games: "Jeux",
    open: "Ouvrir {game}",
    takeBack: "Retirer mon vote",
    reconnecting: "Connexion perdue, reconnexion en cours… Ta place dans le salon est gardée un petit moment.",
    connectionLost: "Le serveur est injoignable.",
    retry: "Réessayer",
    boardFailed: "La grille n'a pas pu être créée. Rien n'a changé : réessaie.",
    backToTable: "Retour à la table",
    stayHere: "Je préfère rester",
    backAsk: "{names} aimerait retourner à la table",
    goBack: "Retourner",
    keepPlaying: "Continuer à jouer",
    backProgress: "{count} sur {total} veulent retourner à la table",
    wants: "{names} veut {game}",
    wantsPlural: "{names} veulent {game}",
    and: "et",
    split: "Les votes sont partagés : une boîte s'ouvre quand plus de la moitié du salon la choisit.",
    players: "{min}–{max} personnes",
    playersExact: "{count} personnes",
    connecting: "On met la table…",
    soon: "Bientôt",
    unknownGame: "Ce salon joue à un jeu que cette page ne connaît pas encore. Recharge la page pour obtenir la dernière version."
  },
  games: {
    sudoku: {
      title: "Sudoku"
    },
    takuzu: {
      title: "Takuzu"
    },
    flowerField: {
      title: "Champ fleuri"
    },
    wordSearch: {
      title: "Mots mêlés"
    },
    memory: {
      title: "Memory"
    },
    mystery: {
      title: "Boîte mystère"
    }
  },
  loader: {
    waking: "Le serveur se réveille",
    wakingDetails: "Pour que ce jeu reste gratuit et sans publicité, il tourne sur un hébergement gratuit. Le serveur s'endort après 15 minutes sans visite et met environ une minute à redémarrer. Merci de patienter !",
    failed: "Impossible de joindre le serveur",
    failedDetails: "Ça prend plus de temps que d'habitude. On continue d'essayer en arrière-plan.",
    retry: "Réessayer"
  },
  settings: {
    label: "Thème et langue",
    theme: "Thème",
    language: "Langue"
  },
  themes: {
    system: "Système",
    light: "Clair",
    dark: "Sombre",
    retro: "Rétro",
    oled: "OLED",
    "non-binary": "Non-binaire"
  },
  emotes: {
    title: "Réactions",
    more: "Plus de réactions",
    names: {
      "💜": "Cœur violet",
      "🔥": "Feu",
      "😂": "Rire",
      "😤": "Soupir agacé",
      "👏": "Applaudissements",
      "😎": "Cool",
      "🤔": "Réflexion",
      "😢": "Triste",
      "😴": "Sommeil",
      "❤️": "Cœur rouge",
      "🎉": "Fête",
      "🦆": "Canard",
      "🫪": "Visage déformé",
      "🙏": "Merci",
      "😓": "Ouf",
      "😶‍🌫️": "Tête dans les nuages",
      "🤯": "Tête qui explose",
      "🫰": "Cœur avec les doigts"
    }
  },
  nav: {
    label: "Principal",
    home: "(non)BinaryGames, accueil",
    rooms: "Salons",
    diary: "Journal",
    feedback: "Avis"
  },
  footer: {
    tagline: "Un projet queer, fait pour jouer ensemble.",
    privacy: "Confidentialité",
    github: "GitHub"
  },
  home: {
    titleStart: "Fais une pause : joue en solo ou",
    titleAccent: "ensemble",
    lead: "Détends-toi ou mets ta logique à l'épreuve, en solo ou en collaborant avec d'autres. Et n'oublie pas : ce qui compte, c'est d'être ensemble, pas de gagner.",
    create: "Créer un salon",
    gotLink: "Quelqu'un t'a envoyé un lien ? Ouvre-le et tu es déjà à table.",
    howTitle: "Comment ça marche",
    step1Title: "Crée un salon",
    step1Text: "Un clic et tu es à table. Pas de compte, rien à installer.",
    step2Title: "Envoie le lien",
    step2Text: "Copie l'adresse du salon et envoie-la à qui tu veux : celles et ceux qui l'ouvrent s'assoient avec toi.",
    step3Title: "Choisis la boîte",
    step3Text: "Chaque jeu est une boîte. Elle s'ouvre quand plus de la moitié du salon la veut.",
    emotesTitle: "Dis-le avec un visage",
    emotesText: "Des réactions rapides qui flottent au-dessus de la table, pour dire quelque chose sans écrire. Touches-en une pour essayer.",
    gamesTitle: "Les jeux sur la table",
    gamesHint: "Choisis un jeu pour voir à quoi il ressemble et comment y jouer."
  },
  gamesPage: {
    preview: "Aperçu",
    howToPlay: "Comment jouer",
    soonText: "D'autres jeux arrivent",
    sudoku: {
      tagline: "Le classique, en bonne compagnie",
      description: "Remplissez la grille ensemble : chaque ligne, colonne et carré contient une fois les chiffres de 1 à 9.",
      rule2: "Cinq niveaux de difficulté, tous solubles par la seule logique : il n'y a jamais besoin de deviner.",
      rule4: "Quand tout le monde est prêt, le salon peut lancer une nouvelle partie."
    },
    takuzu: {
      tagline: "Des zéros et des uns en équilibre",
      description: "Une grille à remplir avec des 0 et des 1, en suivant trois règles simples.",
      rule5: "Cinq niveaux, de 6×6 à 12×12, toujours solubles sans deviner."
    },
    flowerField: {
      tagline: "Une prairie à explorer ensemble",
      description: "Ouvre toutes les cases qui ne cachent pas d'abeille, en te servant des chiffres pour deviner où dorment les abeilles."
    },
    wordSearch: {
      tagline: "Des mots cachés, trouvés ensemble",
      description: "Trouve les mots cachés dans la grille. Chaque mot que tu trouves est marqué à ta couleur.",
      rule3: "Cinq niveaux, de 6×6 à 12×12, avec plus de directions à mesure qu'ils grandissent.",
      rule4: "Des mots en anglais, en italien ou en français : le salon peut passer de l'une à l'autre."
    },
    memory: {
      tagline: "Des paires à retrouver ensemble",
      description: "Retourne les cartes et trouve les paires, tous en même temps. Pas de tour de rôle, pas de hâte.",
      rule4: "Cinq niveaux, de 6 à 22 paires."
    }
  },
  rooms: {
    title: "Salons",
    lead: "Aujourd'hui, chaque salon est privé et se partage avec un lien. Les salons publics sont en préparation.",
    todayTitle: "Comment ils fonctionnent aujourd'hui",
    privateTitle: "Privé, toujours",
    privateText: "Un salon n'existe que pour celles et ceux qui ont le lien. Son code n'est pas affiché dans la page.",
    noAccountTitle: "Pas de compte",
    noAccountText: "Tu reçois un nom inventé, comme Renard Rouge, et une couleur à toi.",
    togetherTitle: "Décidé ensemble",
    togetherText: "Les boîtes se votent : un jeu s'ouvre quand plus de la moitié du salon le veut.",
    wip: "En construction",
    publicTitle: "Salons publics",
    publicText: "L'idée : des tables ouvertes où s'asseoir sans invitation, pour les moments où l'on a envie de jouer et où personne n'est à un lien de distance. Il n'y a pas encore de date : des salons stables et des reconnexions plus fluides passent avant.",
    publicAsk: "Tu en aurais envie ? Des doutes sur la sécurité ou la modération ?",
    publicAskLink: "Dis-le-moi dans l'avis"
  },
  privacy: {
    title: "Confidentialité",
    lead: "Ce que le site conserve, où et pour combien de temps. En bref : très peu.",
    browserTitle: "Dans ton navigateur",
    browserText: "Le site enregistre jusqu'à trois choses dans le localStorage de ton navigateur : un code anonyme, inventé au hasard, qui te permet de garder ton nom et ta couleur quand tu reviens dans un salon, le thème que tu as choisi, et si les fleurs du Champ fleuri poussent à la fin. Pas de cookies, pas de publicité : même les polices viennent du site lui-même. Pour savoir combien de personnes passent par ici et évaluer quand une offre payante devient nécessaire, le site compte les visites avec Vercel Web Analytics, sans cookies : page visitée (sans le code du salon), provenance, pays, appareil et navigateur. Tu peux tout effacer à tout moment depuis les réglages de ton navigateur.",
    serverTitle: "Sur le serveur",
    serverText: "Les salons ne vivent que dans la mémoire du serveur : la grille, les coups, les notes, les noms d'animaux et les couleurs. Un salon vide disparaît au bout de dix minutes, et tous disparaissent quand le serveur redémarre. Ton adresse IP sert uniquement à compter les connexions ouvertes, pour écarter celles et ceux qui voudraient surcharger le jeu : elle reste en mémoire et n'apparaît pas dans les journaux du jeu.",
    hostingTitle: "Qui héberge le site",
    hostingText: "Le site est hébergé par Vercel, le serveur par Render, et les réponses du formulaire d'avis sont conservées sur GitHub. Pour savoir comment ils traitent les données, lis leurs politiques de confidentialité :",
    feedbackTitle: "Le formulaire d'avis",
    feedbackText: "Le formulaire n'envoie que les réponses que tu choisis dans les listes : pas de texte libre, pas de contact, rien sur toi. Elles sont enregistrées sous forme de tickets dans un dépôt GitHub privé que seule la personne qui développe le jeu peut ouvrir, et elles y restent pour aider à améliorer le jeu : elles ne disent rien de qui les a envoyées. Ton adresse IP n'est utilisée que dans la mémoire du serveur pour limiter le nombre de signalements envoyés, et elle n'est jamais enregistrée, écrite dans les journaux ni envoyée à GitHub.",
    updated: "Dernière mise à jour : 23 décembre 2026"
  },
  diary: {
    title: "Journal",
    lead: "Ce qui arrive, ce qui vient de sortir, et quelques pages des coulisses.",
    filter: "Afficher",
    all: "Tout",
    upcoming: "À venir",
    released: "Sorti",
    behindTheScenes: "Coulisses",
    aboutTitle: "Qui est derrière tout ça",
    about1: "Salut, moi c'est Aidhen.",
    about2: "(non)BinaryGames est né d'une envie de trouver une façon légère de passer du temps avec quelqu'un qui est loin. On n'a pas toujours l'énergie pour quelque chose d'exigeant : un sudoku résolu ensemble suffisait.",
    about3: "De là est venue l'idée : des jeux simples à jouer ensemble, même de loin, où ce qui compte, c'est le lien et non la compétition."
  },
  feedback: {
    title: "Avis",
    lead: "Le site est en alpha : dis-moi ce qui ne marche pas, ce qui manque ou ce que tu en penses. Quelques gestes, rien à écrire.",
    kind: "De quoi s'agit-il ?",
    kindBug: "Quelque chose ne va pas",
    kindOpinion: "Dis-moi ce que tu en penses",
    where: "Où ?",
    wherePlaceholder: "Choisis un endroit",
    what: "Que s'est-il passé ?",
    device: "Sur quel appareil ?",
    frequency: "À quelle fréquence ?",
    rating: "Qu'en penses-tu ?",
    wishes: "Qu'aimerais-tu voir ? Choisis-en autant que tu veux.",
    emote: "Une émote pour accompagner",
    optional: "facultatif",
    send: "Envoyer l'avis",
    sending: "Envoi en cours...",
    waking: "Le serveur se réveille",
    wakingDetails: "Il tourne sur un hébergement gratuit et met environ une minute à se réveiller. Garde cette page ouverte : tes réponses partent dès qu'il est prêt.",
    sentTitle: "Merci !",
    sentText: "Tes réponses sont bien arrivées et seront lues. Il n'y a pas de réponse privée : on ne t'écrira pas en retour.",
    sendAnother: "En envoyer un autre",
    tooMany: "Tu as déjà envoyé plusieurs signalements. Réessaie dans quelques minutes.",
    dayFull: "Il y a eu beaucoup de signalements aujourd'hui et le formulaire s'est arrêté. Réessaie demain.",
    unavailable: "L'avis n'a pas pu être envoyé pour le moment. Tes réponses sont toujours là : réessaie dans un instant.",
    diaryNote: "Certaines demandes peuvent être réalisées ou recevoir une réponse dans le Journal, parmi les nouveautés. Il n'y a pas de réponse privée : le formulaire ne garde aucun contact.",
    afterTitle: "Ce qui se passe ensuite",
    after1Title: "Il arrive dans un endroit privé",
    after1Text: "Tes réponses deviennent une note dans un outil de suivi privé que seule la personne qui développe le jeu peut ouvrir. Elles ne contiennent que les choix que tu as faits.",
    after2Title: "Il est lu",
    after2Text: "Chaque signalement est lu. Il n'y a pas de réponse privée.",
    after3Title: "Il peut finir dans le Journal",
    after3Text: "S'il devient un changement, ou reçoit une réponse, tu le retrouves parmi les nouveautés.",
    options: {
      where: {
        "sudoku": "Sudoku",
        "takuzu": "Takuzu",
        "flower-field": "Champ fleuri",
        "word-search": "Mots mêlés",
        "memory": "Memory",
        "table": "La table, où l'on choisit un jeu",
        "room-and-invite": "Salons et invitations",
        "rest-of-site": "Le reste du site",
        "whole-site": "Tout le site"
      },
      what: {
        "not-loading": "Ça ne se charge pas",
        "moves-not-shared": "Les coups n'arrivent pas aux autres",
        "connection-drops": "La connexion se coupe",
        "looks-wrong": "L'affichage est bizarre",
        "controls-not-responding": "Les commandes ne répondent pas",
        "rules-or-win-wrong": "Les règles ou la victoire sont fausses",
        "text-or-translation": "Un texte ou une traduction",
        "other": "Autre chose"
      },
      device: {
        "phone": "Téléphone",
        "tablet": "Tablette",
        "computer": "Ordinateur"
      },
      frequency: {
        "once": "Une fois",
        "sometimes": "Parfois",
        "always": "À chaque fois"
      },
      rating: {
        "1": "Je n'aime pas",
        "2": "Bof",
        "3": "J'aime bien",
        "4": "J'adore"
      },
      wish: {
        "more-games": "Plus de jeux",
        "more-levels": "Plus de niveaux",
        "more-languages": "Plus de langues",
        "themes-and-colors": "Des thèmes et des couleurs",
        "public-rooms": "Des salons publics",
        "fine-as-is": "C'est bien comme ça"
      }
    }
  }
};
