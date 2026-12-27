/* =====================================================================
   CONTENU DU JEU : c'est LE fichier à modifier.
   Dialogues, fiches, instruments, manipulations, questions, barème.
   (Les couleurs se changent dans css/theme.css.)
   ===================================================================== */
const CONTENU = {

  atelier: {
    projet: "FIL & AIGUILLES",
    titre: "L'Atelier de dissection",
    sujetDuJour: "Atelier ouvert du projet « Le Fil et l'Aiguille » : avant de recoudre, comprendre ce qu'on recoud",
    village: "Konoha",
    villageKanji: "木ノ葉",
    professeur: "Ja Sôken",
    fonctionProf: "Chercheur, projet « Le Fil et l'Aiguille »",
    grenouille: "Kinchaku"
  },

  /* Points : 1er essai, 2e, 3e, puis tous les suivants (part du maximum). */
  bareme: [1, 0.6, 0.3, 0.1],

  /* De la meilleure à la moins bonne ; "min" est le pourcentage requis. */
  appreciations: [
    { min: 90, titre: "Excellent", detail: "Précision chirurgicale.", sceau: "秀", mot: "Votre main n'a pas tremblé. Je le dis rarement : je n'ai rien à redire." },
    { min: 75, titre: "Très bien", detail: "Bon sens de l'observation.", sceau: "優", mot: "Un travail solide. Reprenez vos quelques hésitations et vous serez redoutable." },
    { min: 50, titre: "Passable", detail: "Des connaissances à approfondir.", sceau: "可", mot: "Les bases sont là, la rigueur pas encore. Relisez vos fiches, puis revenez." },
    { min: 0,  titre: "Insuffisant", detail: "Un nouvel entraînement est nécessaire.", sceau: "再", mot: "Personne ne naît avec le geste juste. Recommencez, plus lentement." }
  ],

  competences: {
    instruments: "Choix des instruments",
    observation: "Observation externe",
    geste: "Précision du geste",
    anatomie: "Connaissance des organes",
    raisonnement: "Raisonnement scientifique"
  },

  etapes: [
    { numeral: "壱", court: "Accueil",      titre: "L'accueil au laboratoire" },
    { numeral: "弐", court: "Matériel",     titre: "Préparation du matériel" },
    { numeral: "参", court: "Observation",  titre: "Observation externe" },
    { numeral: "肆", court: "Dissection",   titre: "La dissection" },
    { numeral: "伍", court: "Organes",      titre: "Identification des organes" },
    { numeral: "陸", court: "Évaluation",   titre: "Évaluation scientifique" }
  ],

  /* ---------------------------------------------------------- ÉTAPE 1 */
  accueil: {
    dialogues: [
      "Entrez. Fermez derrière vous : la poussière salit les fils. Je suis Ja Sôken, et ceci est l'atelier du projet « Le Fil et l'Aiguille ».",
      "Ce mois-ci, j'ai trouvé un fil ancien dans mes propres cicatrices, j'ai lié deux tissus avec un fil de chakra, puis j'ai lu la peau qui se répare. Avant d'aller plus loin, je veux que d'autres mains connaissent le chemin.",
      "Voici le spécimen n° 7, que j'appelle Kinchaku. Il a été ouvert et recousu plus d'une fois. C'est sur lui qu'on s'exerce : jamais sur un shinobi, jamais sur vous.",
      "Ouvrez-le avec méthode, nommez ce que vous voyez, puis refermez-le proprement. On n'ouvre jamais un corps par simple curiosité.",
      "Inscrivez votre nom au registre. Chaque dossier terminé rejoint les archives du projet."
    ],
    panneaux: [
      { titre: "Objectifs", points: [
        "Reconnaître les instruments et leur usage",
        "Décrire l'anatomie externe d'une grenouille",
        "Réaliser une dissection dans le bon ordre",
        "Identifier sept organes et leur fonction" ] },
      { titre: "Matériel nécessaire", points: [
        "Gants, plateau et épingles de fixation",
        "Scalpel, ciseaux et pince anatomique",
        "Aiguille et fil, pour refermer le sujet" ] },
      { titre: "Notation", points: [
        "Une réussite au premier essai rapporte tous les points",
        "Chaque erreur ou indice réduit le gain de la tâche",
        "Le chronomètre est indicatif : prenez votre temps" ] }
    ],
    curiosites: {
      lanterne: "La lampe à huile. Baissez-la si vos yeux fatiguent, jamais pendant une incision.",
      bocaux: "Le bocal du premier jour. Le tissu qu'il contient ne s'est pas décomposé. Je ne l'explique toujours pas.",
      planche: "Mon croquis du spécimen n° 7. Regardez les coutures : certaines ne sont pas de ma main.",
      lune: "Cette lueur verte, c'est du chakra gardé en solution. Ne la touchez pas."
    }
  },

  /* -------------------------------------------------- INSTRUMENTS (2 et 4) */
  outils: {
    scalpel:  { nom: "Scalpel", role: "inciser finement une surface" },
    pince:    { nom: "Pince anatomique", role: "saisir et soulever un tissu sans l'abîmer" },
    ciseaux:  { nom: "Ciseaux de dissection", role: "prolonger une ouverture déjà commencée" },
    aiguille: { nom: "Aiguille", role: "recoudre et refermer les tissus" },
    plateau:  { nom: "Plateau de dissection", role: "accueillir le sujet sur une surface stable" },
    gants:    { nom: "Gants", role: "protéger l'élève et garder le sujet propre" },
    epingles: { nom: "Épingles de fixation", role: "immobiliser le sujet et maintenir les tissus écartés" },
    /* intrus */
    etoile:   { nom: "Étoile de lancer", intrus: true, indice: "Une étoile de lancer ? Nous étudions, nous ne combattons pas. Laissez-la au vestiaire." },
    pinceau:  { nom: "Pinceau d'encre", intrus: true, indice: "Le pinceau servira à rédiger votre rapport. Ici, il me faut un instrument qui agit sur le sujet." },
    eventail: { nom: "Éventail", intrus: true, indice: "Un courant d'air ferait voler les fibres. Rangez cet éventail et relisez la fonction demandée." }
  },

  materiel: {
    intro: "Chaque ligne du plateau décrit une fonction. Trouvez l'instrument qui la remplit. Attention : tout ce qui traîne sur ma table n'a pas sa place ici.",
    emplacements: [
      { outil: "gants",    fonction: "Protéger vos mains et le sujet", indice: "On s'en occupe avant de toucher quoi que ce soit, et cela s'enfile.", bravo: "Les gants d'abord. L'hygiène n'est pas une option." },
      { outil: "plateau",  fonction: "Offrir une surface de travail stable", indice: "Cherchez l'objet le plus large et le plus plat.", bravo: "Son fond de cire souple accepte les épingles sans les tordre." },
      { outil: "epingles", fonction: "Immobiliser et garder les tissus écartés", indice: "Il en faut plusieurs, avec une tête ronde pour les retrouver.", bravo: "Piquées en biais, elles tiennent mieux et ne gênent pas la main." },
      { outil: "pince",    fonction: "Saisir et soulever délicatement un tissu", indice: "Deux branches souples, aucune lame.", bravo: "Tenue comme un pinceau, la pince prolonge vos doigts." },
      { outil: "scalpel",  fonction: "Pratiquer la première incision, fine et nette", indice: "Un manche, une seule petite lame.", bravo: "Un scalpel se guide. Si vous devez appuyer, c'est que la lame est usée." },
      { outil: "ciseaux",  fonction: "Prolonger une ouverture déjà commencée", indice: "Deux lames qui se croisent autour d'un pivot.", bravo: "Bout arrondi vers l'intérieur : on protège ainsi les organes." },
      { outil: "aiguille", fonction: "Refermer le sujet à la fin de la séance", indice: "Regardez le nom de notre atelier…", bravo: "Ce qu'on ouvre, on le referme. C'est la règle de FIL & AIGUILLES." }
    ],
    fin: "Plateau complet. Vous savez maintenant pourquoi chaque instrument est là : c'est ce qui distingue un médecin d'un bricoleur."
  },

  /* ---------------------------------------------------------- ÉTAPE 3 */
  observation: {
    intro: "Avant d'ouvrir, on regarde. Cliquez sur les sept régions de Kinchaku pour les examiner.",
    transition: "Bien. J'efface vos annotations. Voyons ce que vous avez retenu.",
    fin: "Vos yeux ont travaillé avant vos mains. C'est exactement ce que j'attends.",
    zones: {
      tete:     { nom: "Tête", lignes: ["Tête"], texte: "Large et plate, elle s'attache directement au tronc : la grenouille n'a pas de cou marqué.", note: "Derrière chaque œil, un disque rond, le tympan, capte les sons.", point: [548, 165], label: [790, 70] },
      yeux:     { nom: "Yeux", lignes: ["Yeux"], texte: "Saillants, ils offrent un champ de vision très étendu, même quand le corps reste immergé.", note: "Ils s'enfoncent dans le crâne pendant la déglutition et aident à pousser la proie.", point: [285, 85], label: [30, 60] },
      bouche:   { nom: "Bouche", lignes: ["Bouche"], texte: "Très large. Celle de Kinchaku est cousue d'un grand sourire, et pourtant elle s'ouvre.", note: "Chez la vraie grenouille, la langue est fixée à l'avant de la bouche et se projette vers la proie.", point: [545, 212], label: [860, 165] },
      bras:     { nom: "Membres antérieurs", lignes: ["Membres", "antérieurs"], texte: "Courts et robustes, terminés par quatre doigts. Ils soutiennent l'avant du corps.", note: "Ils amortissent la réception après un saut.", point: [118, 250], label: [-55, 215] },
      jambes:   { nom: "Membres postérieurs", lignes: ["Membres", "postérieurs"], texte: "Longs et très musclés, avec cinq orteils reliés par une palmure.", note: "Ils servent à la fois de ressorts pour sauter et de rames pour nager.", point: [100, 640], label: [-60, 560] },
      abdomen:  { nom: "Abdomen", lignes: ["Abdomen"], texte: "Face ventrale, claire et souple. Elle recouvre la cavité où se logent les principaux organes.", note: "La grenouille n'a pas de cage thoracique complète : ses organes sont peu protégés de ce côté.", point: [505, 460], label: [860, 420] },
      peau:     { nom: "Peau", lignes: ["Peau"], texte: "Fine, humide et riche en vaisseaux sanguins. Ici, une polaire verte toute douce.", note: "Elle laisse passer l'oxygène : la grenouille respire aussi par la peau.", point: [232, 440], label: [-45, 400] }
    },
    enigmes: [
      { zone: "peau",    question: "Montrez-moi la structure qui permet de respirer sans les poumons.", indice: "Elle enveloppe tout le corps. Visez la polaire verte, sur les flancs.", bravo: "La peau, oui. C'est pourquoi elle doit toujours rester humide." },
      { zone: "jambes",  question: "Où se trouve la palmure qui propulse la grenouille dans l'eau ?", indice: "Cherchez les membres les plus longs, ceux qui servent aussi à sauter.", bravo: "Exact : cinq orteils palmés à l'arrière." },
      { zone: "yeux",    question: "Quelle partie s'enfonce dans le crâne pour aider à avaler une proie ?", indice: "Vous vous en servez en ce moment même pour lire.", bravo: "Étonnant, n'est-ce pas ? Voir et avaler, deux rôles pour un même organe." },
      { zone: "bras",    question: "Quels membres amortissent la réception d'un saut ?", indice: "On y compte quatre doigts seulement.", bravo: "Les membres antérieurs. Courts, mais solides." },
      { zone: "abdomen", question: "Dernière question : quelle région devrons-nous ouvrir pour atteindre les organes ?", indice: "C'est la face claire et souple, au centre du corps.", bravo: "L'abdomen. Vous êtes prêt à passer à la suite." }
    ]
  },

  /* ---------------------------------------------------------- ÉTAPE 4
     geste : gants | poser | epingler | soulever | tracer | couper | ouvrir | loupe
     zone  : (facultatif) zone que le joueur doit d'abord désigner            */
  dissection: {
    zones: { tete: "la tête", bras: "les membres antérieurs", poitrine: "la gorge", mediane: "la ligne médiane du ventre", basventre: "le bas de l'abdomen", jambes: "les membres postérieurs" },
    manipulations: [
      { nom: "Se protéger", but: "Vos mains sont nues. Que prenez-vous avant tout contact avec le sujet ?", outil: "gants", geste: "gants",
        consigne: "Cliquez sur chaque main pour enfiler les gants.",
        indiceOutil: "Protection avant action.", indiceGeste: "Il y a deux mains à couvrir.",
        explication: "Les gants évitent les échanges de microbes entre l'élève et le sujet, dans les deux sens." },
      { nom: "Installer le sujet", but: "Kinchaku ne peut pas rester à même la table. Sur quoi l'installer ?", outil: "plateau", geste: "poser",
        consigne: "Faites glisser Kinchaku sur la silhouette dessinée au fond du plateau.",
        indiceOutil: "Une surface stable, large, au fond de cire.", indiceGeste: "Attrapez la grenouille et alignez-la avec le tracé en pointillé.",
        explication: "On place le sujet sur le dos : la face ventrale donne l'accès le plus direct aux organes." },
      { nom: "Fixer les membres", but: "Le sujet glisse au moindre contact. Aucune lame tant qu'il bouge. Que faut-il ?", outil: "epingles", geste: "epingler", cibles: "membres",
        consigne: "Piquez une épingle à l'extrémité de chacun des quatre membres.",
        indiceOutil: "De petites pointes à tête ronde.", indiceGeste: "Visez les cercles, au bout des quatre membres.",
        explication: "Un sujet immobile permet une incision nette. S'il bougeait, la lame pourrait dévier et abîmer un organe." },
      { nom: "Soulever le tissu", but: "Il faut décoller la paroi des organes avant d'inciser. Quel instrument la saisit sans la couper ?", outil: "pince", zone: "basventre", geste: "soulever",
        questionZone: "Où saisir la paroi pour commencer l'ouverture ?",
        consigne: "Maintenez le clic sur le point, puis relâchez quand la jauge est dans la zone dorée.",
        indiceOutil: "Deux branches, aucune lame.", indiceZone: "On commence en bas de la face claire, puis on remontera.", indiceGeste: "Relâchez un peu après la moitié de la jauge.",
        tropPeu: "Trop timide : la paroi touche encore les organes. Tirez davantage.", tropFort: "Doucement ! Vous allez déchirer la paroi. Relâchez plus tôt.",
        explication: "En soulevant la paroi, on crée un espace vide sous elle. La lame ne risque plus de toucher les organes." },
      { nom: "Inciser", but: "La paroi est soulevée. Quel instrument pour une première ouverture, fine et contrôlée ?", outil: "scalpel", zone: "mediane", geste: "tracer",
        questionZone: "Quelle ligne l'incision doit-elle suivre ?",
        consigne: "Partez du point rouge et suivez la ligne vers le haut, sans relâcher ni dévier.",
        indiceOutil: "Une seule lame, au bout d'un manche.", indiceZone: "Elle partage le ventre en deux moitiés égales.", indiceGeste: "Allez lentement. Si vous déviez, reprenez là où la coupe s'est arrêtée.",
        devie: "Vous avez dévié. Respirez, et reprenez au bout de la coupe.",
        explication: "L'incision médiane ouvre les deux côtés de façon égale. On reste en surface pour ne pas atteindre les organes." },
      { nom: "Prolonger l'ouverture", but: "L'incision est faite. Avec quoi l'élargir vers les côtés, en suivant la couture ?", outil: "ciseaux", geste: "couper",
        consigne: "Coupez les huit points dans l'ordre des numéros.",
        indiceOutil: "Deux lames et un pivot.", indiceGeste: "Suivez les numéros : d'abord le haut, puis le bas.",
        horsOrdre: "Pas celui-ci. Un médecin suit son tracé, point après point.",
        explication: "Ces coupes latérales libèrent deux volets. La pointe arrondie des ciseaux reste tournée vers l'extérieur." },
      { nom: "Écarter les volets", but: "Deux volets sont libres. Quel instrument pour les écarter sans les froisser ?", outil: "pince", geste: "ouvrir",
        consigne: "Faites glisser chaque volet vers l'extérieur.",
        indiceOutil: "Vous l'avez déjà utilisée pour soulever la paroi.", indiceGeste: "Saisissez un volet près du centre et tirez vers le bord du plateau.",
        explication: "On écarte lentement, car de fines membranes relient parfois la paroi aux organes." },
      { nom: "Fixer les volets", but: "Les volets veulent se refermer. Comment garder la cavité ouverte ?", outil: "epingles", geste: "epingler", cibles: "volets",
        consigne: "Fixez les deux volets avec quatre épingles.",
        indiceOutil: "Le même instrument que pour les membres.", indiceGeste: "Deux épingles par volet, sur les cercles.",
        explication: "Les épingles libèrent vos mains et dégagent la vue sur toute la cavité." },
      { nom: "Observer", geste: "loupe",
        but: "Plus d'instrument tranchant. Prenez la loupe et regardez avant de nommer.",
        consigne: "Déplacez la loupe et cliquez sur ce que je décris.",
        indiceGeste: "Promenez la loupe sur toute la cavité et comparez les formes.",
        recherches: [
          { organe: "coeur", texte: "Trouvez l'organe qui bat encore, animé par le fil enchanté.", non: "Regardez mieux : celui que je cherche bouge en rythme." },
          { organe: "foie", texte: "Trouvez la grande masse sombre, divisée en lobes.", non: "Plus grand, plus sombre, juste sous l'organe qui bat." },
          { organe: "intestins", texte: "Trouvez le long tube replié sur lui-même.", non: "Suivez des yeux un tube qui serpente." }
        ],
        explication: "Observer d'abord, nommer ensuite. Forme, couleur, position : ces trois indices suffisent souvent à reconnaître un organe." }
    ],
    fin: "Ouverture propre, organes intacts. Vous pouvez poser vos instruments."
  },

  /* ---------------------------------------------------------- ÉTAPE 5 */
  organes: {
    intro: "Sept organes à connaître. Cliquez sur chacun et lisez sa fiche : je vous interrogerai ensuite.",
    associer: "Rangez vos fiches. Placez maintenant chaque étiquette sur l'organe qui lui correspond.",
    diagnostic: "Un bon médecin relie un signe à un organe. Trois cas, désignez l'organe à examiner.",
    epingles: "Le sujet nous a tout appris. Retirez les quatre épingles des volets : nous allons le refermer.",
    couture: "À vous de coudre. Piquez les points dans l'ordre, de bas en haut.",
    coutureErreur: "Vous sautez un point. La couture ne tiendra pas : suivez les numéros.",
    fin: "Couture régulière. Kinchaku vous remercie, à sa façon. Passons à l'évaluation.",
    liste: {
      coeur:     { nom: "Cœur", fonction: "Il pompe le sang et le fait circuler dans tout le corps.", lieu: "En haut de la cavité, au centre, juste au-dessus du foie.", importance: "Sans lui, ni oxygène ni nutriments n'atteignent les organes. Celui de la grenouille a trois cavités, contre quatre chez l'humain.", point: [410, 335], label: [716, 345], indice: "Il bat, tout en haut et au centre." },
      poumons:   { nom: "Poumons", fonction: "Ils font passer l'oxygène de l'air vers le sang et rejettent le dioxyde de carbone.", lieu: "De chaque côté du cœur, en haut de la cavité.", importance: "Ils travaillent avec la peau, qui assure une partie de la respiration.", point: [302, 396], label: [84, 345], indice: "Il y en a deux, comme des petits sacs, de part et d'autre du cœur." },
      foie:      { nom: "Foie", fonction: "Il produit la bile, stocke des réserves d'énergie et neutralise des substances toxiques.", lieu: "Au centre de la cavité, sous le cœur.", importance: "C'est l'un des plus gros organes : il participe à la digestion et protège l'organisme.", point: [350, 405], label: [84, 425], indice: "C'est la grande masse brun-rouge à plusieurs lobes." },
      estomac:   { nom: "Estomac", fonction: "Il brasse les aliments et commence à les digérer grâce à ses sucs acides.", lieu: "À gauche du sujet (à droite pour vous), sous le foie.", importance: "Il transforme une proie avalée entière en une bouillie que l'intestin peut absorber.", point: [482, 445], label: [716, 425], indice: "Une poche courbe et ocre, à droite de l'image." },
      intestins: { nom: "Intestins", fonction: "Ils terminent la digestion et absorbent les nutriments.", lieu: "Dans la partie basse, repliés sous l'estomac.", importance: "Leur grande longueur augmente la surface d'absorption : c'est là que la nourriture devient utile.", point: [380, 512], label: [716, 505], indice: "Un long tube rose replié." },
      reins:     { nom: "Reins", fonction: "Ils filtrent le sang et produisent l'urine.", lieu: "Contre le dos, de chaque côté de la colonne vertébrale.", importance: "Ils éliminent les déchets et règlent la quantité d'eau du corps.", point: [314, 528], label: [84, 505], indice: "Deux formes allongées, sombres, sur les bords." },
      vessie:    { nom: "Vessie", fonction: "Elle stocke l'urine avant son évacuation.", lieu: "Tout en bas de la cavité, au centre.", importance: "Chez beaucoup de grenouilles, elle sert aussi de réserve d'eau en période sèche.", point: [408, 566], label: [716, 585], indice: "Une petite poche pâle, tout en bas." }
    },
    notesJa: {
      coeur: "Il bat encore sous la lampe. Trois chambres seulement. Je n'arrive pas à m'y habituer.",
      poumons: "Deux petits sacs, presque rien. La peau respire plus qu'eux. Retenir cela.",
      foie: "Trois lobes, une vésicule verte nichée dessous. Le plus lourd des organes, le plus patient.",
      estomac: "Vide. Il n'a rien avalé depuis longtemps. Qui l'a nourri en dernier ?",
      intestins: "Repliés serré, comme une couture qu'on aurait trop tirée.",
      reins: "Cachés contre le dos. Il faut écarter le reste pour les voir. Comme toujours.",
      vessie: "Une réserve d'eau, pas seulement un déchet. Le spécimen a été préparé pour durer."
    },
    cas: [
      { organe: "reins", texte: "Cas n° 1 : les déchets s'accumulent dans le sang, il n'est plus filtré.", bravo: "Les reins. Sans filtre, le corps s'empoisonne lui-même." },
      { organe: "poumons", texte: "Cas n° 2 : hors de l'eau, le sujet s'essouffle et manque d'oxygène.", bravo: "Les poumons, bien sûr. La peau seule ne suffit pas à l'effort." },
      { organe: "intestins", texte: "Cas n° 3 : le sujet mange normalement mais n'absorbe plus les nutriments.", bravo: "Les intestins. Digérer ne sert à rien si l'on n'absorbe pas." }
    ]
  },

  /* ---------------------------------------------------------- ÉTAPE 6
     type "choix"  : reponses = textes
     type "organe" : reponses = identifiants d'organes (illustrés)
     type "outil"  : reponses = identifiants d'instruments (illustrés)
     type "ordre"  : reponses = éléments DANS LE BON ORDRE (mélangés au jeu)
     bonne = position de la bonne réponse, en partant de 0                    */
  evaluation: {
    intro: "Posez tout. Sept questions, une seule réponse à chaque fois. Réfléchissez avant de choisir.",
    points: 20,
    questions: [
      { type: "organe", question: "Quel organe assure la circulation du sang ?", reponses: ["foie", "coeur", "poumons", "vessie"], bonne: 1, explication: "Le cœur agit comme une pompe : à chaque battement, il envoie le sang vers les organes." },
      { type: "choix", question: "Quel est le rôle des poumons ?", reponses: ["Filtrer le sang et produire l'urine", "Stocker des réserves d'énergie", "Échanger l'oxygène et le dioxyde de carbone avec l'air", "Brasser les aliments"], bonne: 2, explication: "Les poumons apportent l'oxygène au sang et rejettent le dioxyde de carbone. La filtration, elle, revient aux reins." },
      { type: "outil", question: "Quel instrument permet de manipuler délicatement un tissu ?", reponses: ["scalpel", "ciseaux", "epingles", "pince"], bonne: 3, explication: "La pince anatomique saisit et soulève sans couper. C'est elle qui a écarté la paroi puis les volets." },
      { type: "choix", question: "Pourquoi faut-il fixer le sujet avant une observation ?", reponses: ["Pour garder des gestes précis et ne pas abîmer les organes", "Pour que la séance dure plus longtemps", "Pour éviter de porter des gants", "Pour le rendre plus joli"], bonne: 0, explication: "Un sujet stable évite que la lame dévie, et garde la zone étudiée bien visible." },
      { type: "organe", question: "Quel organe brasse les aliments et commence leur digestion ?", reponses: ["reins", "coeur", "estomac", "vessie"], bonne: 2, explication: "L'estomac brasse les aliments avec des sucs acides. Les intestins prennent ensuite le relais." },
      { type: "ordre", question: "Remettez les manipulations dans l'ordre.", reponses: ["Enfiler les gants", "Fixer les membres", "Soulever la paroi", "Inciser la ligne médiane", "Écarter les volets"], explication: "Se protéger, fixer, soulever, inciser, écarter : chaque geste prépare et sécurise le suivant." },
      { type: "choix", question: "Pourquoi respecter un ordre de manipulation ?", reponses: ["Parce que la tradition l'exige", "Parce que chaque étape rend la suivante plus sûre", "Pour finir avant les autres élèves", "L'ordre n'a pas d'importance"], bonne: 1, explication: "Inciser avant de soulever la paroi, par exemple, exposerait directement les organes à la lame." }
    ]
  }
};
