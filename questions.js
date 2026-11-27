/*
  Banque de questions — Sciences du Coran, Niveau 2, Semestre 1
  Sources : manuel « Sciences du Coran » (U. Mathieu) et slides
  « 1. SDC – Définition et particularités du Coran ».

  Format d'une question :
  Q("id-de-partie", "Énoncé", ["choix A","choix B","choix C","choix D"], [indices des bonnes réponses], "Explication", "Source")
  - les indices commencent à 0 (0 = A, 1 = B, 2 = C, 3 = D)
  - une ou plusieurs bonnes réponses possibles
  - l'ordre des questions et des choix est mélangé à chaque partie
*/

window.PARTS = [
  { id: "intro", group: "Introduction",                  label: "Introduction : vivre avec le Coran" },
  { id: "1.1",   group: "1ère partie : Connaître le Coran", label: "1.1 Définition du Coran" },
  { id: "1.2",   group: "1ère partie : Connaître le Coran", label: "1.2 Les particularités" },
  { id: "1.3",   group: "1ère partie : Connaître le Coran", label: "1.3 L’histoire du Coran" },
  { id: "1.4",   group: "1ère partie : Connaître le Coran", label: "1.4 La structure" },
  { id: "1.5",   group: "1ère partie : Connaître le Coran", label: "1.5 Les noms du Coran" },
  { id: "1.6",   group: "1ère partie : Connaître le Coran", label: "1.6 Les lettres détachées" },
  { id: "2.0",   group: "2e partie : Comprendre le Coran",  label: "Introduction : le tafsir" },
  { id: "2.1",   group: "2e partie : Comprendre le Coran",  label: "2.1 Le Mecquois et le Médinois" },
  { id: "2.2",   group: "2e partie : Comprendre le Coran",  label: "2.2 Les causes de Révélation" },
  { id: "2.3",   group: "2e partie : Comprendre le Coran",  label: "2.3 La science des concordances" },
  { id: "2.4",   group: "2e partie : Comprendre le Coran",  label: "2.4 La finalité de la sourate" },
  { id: "2.5",   group: "2e partie : Comprendre le Coran",  label: "2.5 Les mots du Coran" }
];

(function () {
  const Q = (part, text, choices, answers, expl, src) => ({ part, text, choices, answers, expl, src });
  const M = "Manuel", S = "Slides";

  window.QUESTIONS = [

  /* ───────── INTRODUCTION (9) ───────── */
  Q("intro", "Selon le cours, quel est le but ultime de toutes les sciences islamiques ?",
    ["Nous faire comprendre le Coran", "Mémoriser l’ensemble des hadiths", "Maîtriser la grammaire arabe", "Connaître l’histoire des califes"],
    [0], "Le Livre d’Allah est la source de toutes les connaissances : le but de toutes les sciences islamiques est de nous le faire comprendre.", M + " – Introduction"),

  Q("intro", "D’après le hadith rapporté par at-Tirmidhi et Ibn Majah, que rapporte la lecture d’une seule lettre du Coran ?",
    ["Une bonne action, et la bonne action vaut dix fois son salaire", "Une seule bonne action, sans multiplication", "Sept bonnes actions", "Le pardon de tous les péchés de la journée"],
    [0], "« Celui qui lit une seule lettre du Coran s’inscrit une bonne action et la bonne action a dix fois son salaire. » Alif, Lam et Mim sont trois lettres.", M + " – Introduction"),

  Q("intro", "D’après ‘Aisha, que reçoit celui qui lit le Coran avec difficulté ?",
    ["Deux récompenses", "Aucune récompense tant qu’il ne le maîtrise pas", "Une seule récompense", "Dix récompenses par verset"],
    [0], "Celui qui récite parfaitement est avec les nobles anges, et celui qui le lit avec difficulté a deux récompenses (al-Bukhari et Muslim).", M + " – Introduction"),

  Q("intro", "Selon le hadith rapporté par Muslim (Abu Hurayra), que se passe-t-il quand des gens se réunissent pour réciter et étudier le Livre ?",
    ["La sérénité descend sur eux", "Les anges les entourent", "La miséricorde les recouvre", "Allah les mentionne à ceux qui sont auprès de Lui"],
    [0, 1, 2, 3], "Les quatre sont dans le hadith : sérénité, miséricorde, anges qui les entourent, et Allah les mentionne à ceux qui sont auprès de Lui.", M + " – Introduction"),

  Q("intro", "Quel rôle le Coran aura-t-il le Jour de la résurrection selon le hadith rapporté par Muslim ?",
    ["Intercesseur pour les siens", "Simple témoin muet", "Il disparaîtra des cœurs", "Il ne concernera que les savants"],
    [0], "« Lisez le Coran car il viendra le Jour de la résurrection en intercesseur pour les siens. »", M + " – Introduction"),

  Q("intro", "Parmi ces propositions, lesquelles font partie des trois types de rapport au Coran présentés dans le cours ?",
    ["Celui qui a délaissé le Coran", "Celui qui récite le Coran", "Celui qui a concrétisé la finalité de sa descente", "Celui qui traduit le Coran"],
    [0, 1, 2], "Les trois catégories : celui qui l’a délaissé, celui qui le récite, celui qui a concrétisé la finalité de sa descente.", M + " – Introduction"),

  Q("intro", "Quel problème pose l’attitude de « celui qui récite » le Coran (lecture et mémorisation) ?",
    ["Elle confond le moyen et la finalité", "Elle est blâmable en elle-même", "Elle délaisse toute lecture", "Elle est réservée aux savants"],
    [0], "On se hâte de maîtriser la technique en délaissant le sens : la lecture est un moyen, la finalité est la méditation.", M + " – Introduction"),

  Q("intro", "Quelle est la finalité de la descente du Coran d’après le verset 29 de la sourate Sad ?",
    ["At-tadabbur, la méditation", "La mémorisation intégrale", "La psalmodie", "La traduction dans toutes les langues"],
    [0], "« Voici un Livre béni que Nous avons fait descendre vers toi, afin qu’ils méditent sur ses versets… » (Sad, 29).", M + " – Introduction"),

  Q("intro", "Le mot tadabbur vient de la racine da-ba-ra. Que signifie-t-elle ?",
    ["Derrière, parvenir à quelque chose de caché", "Réciter, lire", "Descendre, faire descendre", "Différencier, distinguer"],
    [0], "Az-Zajjaj : « le regard vers la conséquence d’une chose » ; az-Zamakhshari : le regard vers la profondeur d’une chose et ses finalités.", M + " – Introduction"),

  /* ───────── 1.1 DÉFINITION (13) ───────── */
  Q("1.1", "De quelle racine vient le mot al-Qur’an ?",
    ["qa-ra-a", "ka-ta-ba", "fa-ra-qa", "da-ba-ra"],
    [0], "Al-Qur’an vient de la racine trilitère qa-ra-a.", M + " 1.1 / " + S),

  Q("1.1", "Quels sens porte la racine qa-ra-a ?",
    ["Lire", "Rassembler", "Réciter", "Distinguer"],
    [0, 1, 2], "Qa-ra-a signifie réciter, lire ou rassembler ; d’où la traduction « la récitation » ou « la lecture ». Distinguer, c’est fa-ra-qa (Furqan).", M + " 1.1 / " + S),

  Q("1.1", "Quels éléments font partie de la définition terminologique du Coran retenue dans le cours ?",
    ["La parole d’Allah", "En langue arabe", "Transmise par voie de tawatur", "Transmise par un petit nombre de narrateurs (âhâd)"],
    [0, 1, 2], "« La parole d’Allah, révélée à Son Prophète Muhammad, en langue arabe, transmise par voie de tawatur. »", M + " 1.1 / " + S),

  Q("1.1", "La mention « révélée à Son Prophète Muhammad » exclut les révélations antérieures. Lesquelles sont correctement associées ?",
    ["La Torah, révélée à Musa", "Les Évangiles, révélés à ‘Isa", "Les Feuillets, révélés à Ibrahim", "Les Psaumes, révélés à Sulayman"],
    [0, 1, 2], "Les Psaumes ont été révélés à Dawud, pas à Sulayman.", M + " 1.1 / " + S),

  Q("1.1", "Une traduction du Coran est-elle considérée comme du Coran ?",
    ["Non : c’est une interprétation humaine du message divin", "Oui, si elle est fidèle au texte", "Oui, si des savants l’ont validée", "Seulement pour les non-arabophones"],
    [0], "La Révélation a eu lieu en arabe ; les traductions ne sont pas du Coran, ce sont des interprétations.", M + " 1.1 / " + S),

  Q("1.1", "Qu’est-ce qu’une information transmise par voie de tawatur ?",
    ["Une information rapportée par un grand nombre à un grand nombre, à chaque maillon, si bien que la raison exclut une entente sur un mensonge", "Une information rapportée par un seul Compagnon digne de confiance", "Une information transmise uniquement par écrit", "Une information confirmée par deux témoins"],
    [0], "C’est le mode de transmission du Coran, des Compagnons jusqu’à nous.", M + " 1.1 / " + S),

  Q("1.1", "Sur les slides, la définition développée du Coran ajoute d’autres éléments. Lesquels ?",
    ["Dont la récitation constitue un acte cultuel", "Retranscrite entre les deux couvertures du Mus-haf", "Mettant au défi les négateurs par la plus petite de ses sourates", "Révélée en plusieurs langues"],
    [0, 1, 2], "La définition développée : parole d’Allah, révélée sur le cœur du Prophète, en arabe, récitation = acte cultuel, entre les deux couvertures du Mus-haf, défi par la plus petite sourate, transmise de façon mutawatir.", S + " – Définition"),

  Q("1.1", "Sur le schéma comparant Coran et hadith, quel est le statut d’authenticité du Coran ?",
    ["Mutawatir : authenticité avérée (sahih)", "Mash-hur", "Âhâd, à authentifier au cas par cas", "Hasan (bon)"],
    [0], "Le Coran est mutawatir à chaque génération : son authenticité est avérée.", S + " – Tawatur"),

  Q("1.1", "D’après le schéma des slides, quels jugements peut recevoir un hadith âhâd après authentification ?",
    ["Authentique (sahih)", "Bon (hasan)", "Faible (da‘if)", "Mutawatir"],
    [0, 1, 2], "Les hadiths âhâd demandent une authentification poussée : sahih, hasan, da‘if ou apocryphe (mawdu‘). Mutawatir est une autre catégorie.", S + " – Tawatur"),

  Q("1.1", "Lesquelles font partie des bienséances envers le Coran présentées sur les slides ?",
    ["Les ablutions", "L’isti‘adha", "La basmala", "Le lire uniquement de nuit"],
    [0, 1, 2], "Bienséances : ablutions, environnement, tenue, isti‘adha, basmala, qibla, sol, mus’haf.", S + " – La parole d’Allah"),

  Q("1.1", "Pourquoi les slides présentent-elles plusieurs traductions du verset « Inna a‘taynaka al-kawthar » (S.108, A.1) ?",
    ["Pour montrer qu’une traduction est une interprétation : chaque traducteur rend le sens différemment", "Pour montrer qu’une seule traduction est valable", "Pour prouver que le verset n’a pas de sens", "Pour comparer des versions différentes du texte arabe"],
    [0], "Hamidullah, Penot, Berque et Chiadmi traduisent chacun différemment : la traduction est une interprétation.", S + " – En langue arabe"),

  Q("1.1", "Comment Ibn Taymiyya considérait-il l’apprentissage de la langue arabe ?",
    ["Comme une obligation, car il est nécessaire pour comprendre le Coran et la Sunna", "Comme un simple acte recommandé", "Comme réservé aux savants", "Comme sans lien avec la religion"],
    [0], "« Toute chose nécessaire dans l’accomplissement d’une obligation devient aussi obligatoire. »", S + " – L’importance de la langue arabe"),

  /* ───────── 1.2 PARTICULARITÉS (15) ───────── */
  Q("1.2", "Lesquelles font partie des particularités du Coran étudiées dans le cours ?",
    ["Un livre préservé", "Un livre clair", "Un livre exhaustif dans tous les détails", "Un livre réservé à une élite savante"],
    [0, 1], "Le Coran est complet mais pas exhaustif (il est kulliy, global), et il est clair, non réservé à une élite. Les six particularités : révélé, préservé, inimitable, clair, complet, valable en tout temps et en tout lieu.", M + " 1.2 / " + S),

  Q("1.2", "Que rapporte-t-on de ‘Ali ibn Abi Talib au sujet du Coran ?",
    ["Celui qui mécroit à une seule lettre du Coran aura mécru au Coran tout entier", "Le meilleur d’entre vous est celui qui apprend le Coran et l’enseigne", "Apprenez la langue arabe car elle fait partie de votre religion", "Nul verset n’est hors de sa place"],
    [0], "Parole citée pour la particularité « un livre révélé ».", M + " 1.2 / " + S),

  Q("1.2", "Quel verset montre qu’Allah S’est chargé Lui-même de la préservation du Coran ?",
    ["al-Hijr (S.15), v. 9", "al-Baqara (S.2), v. 2", "Yunus (S.10), v. 38", "al-Qamar (S.54), v. 17"],
    [0], "« En vérité c’est Nous qui avons fait descendre le Coran (le Dhikr), et c’est Nous qui en sommes gardien. »", M + " 1.2 / " + S),

  Q("1.2", "Que signifie le terme mu‘jiz appliqué au Coran ?",
    ["Inimitable", "Clair", "Global", "Préservé"],
    [0], "Le Coran est mu‘jiz, inimitable : c’est le principal miracle accordé au Prophète.", M + " 1.2 / " + S),

  Q("1.2", "Sur quels plans le Coran est-il inimitable ?",
    ["Les prédictions", "Le législatif", "La rhétorique", "La généalogie des tribus"],
    [0, 1, 2], "Quatre plans : prédictions, législatif, rhétorique, connaissances (miracles) scientifiques.", M + " 1.2 / " + S),

  Q("1.2", "Quel verset contient le défi « Composez donc une sourate semblable à ceci » ?",
    ["Yunus (S.10), v. 38", "al-Hijr (S.15), v. 9", "Sad (S.38), v. 29", "al-Furqan (S.25), v. 1"],
    [0], "Défi lancé à ceux qui prétendaient que le Prophète avait inventé le Coran ; personne n’a pu y répondre malgré la maîtrise de l’éloquence.", M + " 1.2 / " + S),

  Q("1.2", "Quel verset dit : « Nous avons rendu le Coran facile pour la méditation. Y a-t-il quelqu’un pour réfléchir ? »",
    ["al-Qamar (S.54), v. 17", "Al ‘Imran (S.3), v. 7", "Yusuf (S.12), v. 2", "al-Isra (S.17), v. 9"],
    [0], "Il illustre la particularité « un livre clair », accessible à chaque croyant.", M + " 1.2 / " + S),

  Q("1.2", "Comment définit-on les versets muhkam ?",
    ["Univoques : ils n’ont pas besoin d’être explicités, c’est la base du Livre et la majorité des versets", "Équivoques : leur sens est ambigu", "Abrogés", "Rares et réservés aux savants"],
    [0], "Al ‘Imran, 7 : des versets sans équivoque, « base du Livre », et d’autres qui peuvent prêter à des interprétations diverses (mutashabih).", M + " 1.2 / " + S),

  Q("1.2", "Lesquels de ces passages sont donnés comme exemples de textes univoques (muhkam) ?",
    ["« Et accomplissez la salat »", "« Et acquittez-vous de la zakat »", "« Et n’approchez point de la fornication »", "« Passez les mains mouillées sur vos têtes »"],
    [0, 1, 2], "Le passage sur l’essuyage de la tête est l’exemple de texte équivoque sur les slides.", S + " – Un livre clair"),

  Q("1.2", "Pour « passez les mains mouillées sur vos têtes » (S.5), quelles positions présentent les slides ?",
    ["L’imam Malik : la totalité de la tête ; l’imam ash-Shafi‘i : une partie de la tête", "L’imam Malik : une partie ; l’imam ash-Shafi‘i : la totalité", "Les deux imams : la totalité de la tête", "Les deux imams : seulement le front"],
    [0], "La divergence est linguistique : le sens donné à la préposition bi dans bi-ru’usikum.", S + " – Textes équivoques"),

  Q("1.2", "Quels grands domaines de la religion le Coran aborde-t-il (un livre complet) ?",
    ["Le dogme (‘aqida)", "La législation", "L’éthique", "La médecine détaillée"],
    [0, 1, 2], "Dogme, législation (cultuelle et mondaine) et éthique.", M + " 1.2"),

  Q("1.2", "Que signifie que le Coran est kulliy ?",
    ["Il est global : orientations, finalités, grands principes, avec peu de détails", "Il est exhaustif et détaille tout", "Il ne concerne que le dogme", "Il est réservé à une élite"],
    [0], "Les détails (juz’iy) sont surtout dans la Sunna ; le caractère global garde le Coran intemporel, universel et accessible.", M + " 1.2"),

  Q("1.2", "Quelles sont les deux règles essentielles posées par le cours ?",
    ["Ne jamais couper le Coran de son ensemble", "Recenser l’ensemble d’une thématique avant de formaliser une conception", "Ne lire que les versets muhkam", "Se limiter à une seule traduction"],
    [0, 1], "Le Coran étant complet, il se lit dans son ensemble : sortir un verset de son passage provoquerait des désastres dans la compréhension.", M + " 1.2"),

  Q("1.2", "Quel verset illustre que l’éthique est la finalité des actes d’adoration ?",
    ["« En vérité, la prière préserve de la turpitude et du blâmable » (al-‘Ankabut, 45)", "« Lis au nom de ton Seigneur » (al-‘Alaq, 1)", "« Alif, Lam, Mim » (al-Baqara, 1)", "« Pourquoi n’a-t-on pas fait descendre le Coran en une seule fois ? » (al-Furqan, 32)"],
    [0], "Aussi at-Tawba, 103 sur l’aumône qui purifie.", M + " 1.2"),

  /* ───────── 1.3 HISTOIRE (18) ───────── */
  Q("1.3", "D’après le hadith de ‘Aisha, comment a débuté la Révélation ?",
    ["Par des songes véridiques durant le sommeil", "Par l’apparition de Jibril à La Mecque en public", "Par la lecture d’un livre", "Par la Nuit du Voyage"],
    [0], "Puis vint l’amour de la retraite au mont Hira, jusqu’à ce que la Vérité le surprenne.", M + " 1.3"),

  Q("1.3", "Combien de fois l’ange a-t-il dit « Lis ! » et serré le Prophète avant de lui révéler les premiers versets ?",
    ["Trois fois", "Une fois", "Deux fois", "Sept fois"],
    [0], "Il le serra à trois reprises au point de l’épuiser, puis révéla « Lis au nom de ton Seigneur qui a créé… ».", M + " 1.3"),

  Q("1.3", "Qui était Waraqa ibn Nawfal ?",
    ["Le cousin de Khadija", "Un homme âgé et non-voyant", "Un connaisseur des Anciens Livres", "Le premier scribe de la Révélation"],
    [0, 1, 2], "Il reconnut le Confident (Jibril) envoyé à Moïse et annonça que son peuple le chasserait.", M + " 1.3"),

  Q("1.3", "Quel âge avait le Prophète au début de la Révélation, et combien de temps a duré la prophétie ?",
    ["40 ans ; 23 années", "40 ans ; 13 années", "25 ans ; 23 années", "33 ans ; 10 années"],
    [0], "À 40 ans commence la Révélation, qui s’étend sur 23 années.", M + " 1.3"),

  Q("1.3", "Quel est le sens linguistique d’al-Wahy ?",
    ["Informer, et cela de manière secrète", "Descendre progressivement", "Réciter à haute voix", "Écrire sur des feuillets"],
    [0], "Définition des savants : « l’enseignement de façon secrète provenant de la part d’Allah pour les Prophètes ».", M + " 1.3"),

  Q("1.3", "Par quel mode le Coran a-t-il été révélé ?",
    ["Uniquement par l’intermédiaire de Jibril", "Directement, sans intermédiaire", "Par des songes uniquement", "Par écrit sur des tablettes"],
    [0], "La Révélation se fait directement ou par Jibril ; le Coran a été révélé uniquement par Jibril.", M + " 1.3"),

  Q("1.3", "Selon le Prophète (question d’al-Harith ibn Hisham), quelle forme de Révélation lui était la plus difficile ?",
    ["Quand elle venait comme le bruit d’une cloche", "Quand l’ange venait sous la forme d’un homme", "Quand elle venait en songe", "Quand elle venait la nuit"],
    [0], "Parfois comme le bruit d’une cloche (le plus difficile), parfois l’ange sous la forme d’un homme.", M + " 1.3"),

  Q("1.3", "Quels versets situent le moment de la descente du Coran ?",
    ["« Nous l’avons fait descendre en une nuit bénie » (ad-Dukhan, 3)", "« Nous l’avons fait descendre pendant la nuit d’al-Qadr » (al-Qadr, 1)", "« Le mois de Ramadan au cours duquel le Coran a été descendu » (al-Baqara, 185)", "« Pourquoi n’a-t-on pas fait descendre sur lui le Coran en une seule fois ? » (al-Furqan, 32)"],
    [0, 1, 2], "Al-Furqan 32 rapporte l’objection de Quraysh sur la fragmentation, pas le moment de la descente.", M + " 1.3"),

  Q("1.3", "Quelles sont les étapes de la descente du Coran ?",
    ["Du Lawh al-Mahfudh à Bayt al-‘Izza en une fois (Nuit du destin), puis de Bayt al-‘Izza au Prophète progressivement pendant 23 ans", "Directement du Lawh al-Mahfudh au Prophète en une nuit", "De Bayt al-‘Izza au Lawh al-Mahfudh, puis au Prophète", "Au Prophète en une fois, puis aux Compagnons progressivement"],
    [0], "Ibn ‘Abbas : descendu en une fois vers le ciel inférieur (Bayt al-‘Izza), puis progressivement sur le Messager.", M + " 1.3"),

  Q("1.3", "Quelles sont les sagesses de la descente fragmentée du Coran ?",
    ["Faciliter la mémorisation et la compréhension", "Instaurer graduellement les lois", "Une éducation spirituelle pas à pas", "Permettre sa traduction progressive"],
    [0, 1, 2], "Les trois sagesses présentées dans le cours.", M + " 1.3"),

  Q("1.3", "Dans quel ordre s’est fait l’interdiction graduelle de l’alcool ?",
    ["al-Baqara 219, puis an-Nisa 43, puis al-Ma’ida 90-91", "an-Nisa 43, puis al-Baqara 219, puis al-Ma’ida 90-91", "al-Ma’ida 90-91, puis an-Nisa 43, puis al-Baqara 219", "al-Baqara 219, puis al-Ma’ida 90-91, puis an-Nisa 43"],
    [0], "1. Plus de péché que d’utilité (sans loi). 2. Ne pas prier en état d’ivresse. 3. Interdiction totale.", M + " 1.3"),

  Q("1.3", "Sur quels supports les scribes écrivaient-ils les versets du vivant du Prophète ?",
    ["Des omoplates de chameau", "Du cuir tanné", "Des tablettes de bois", "Des pierres"],
    [0, 1, 2, 3], "Les quatre, ainsi que des morceaux de parchemin.", M + " 1.3"),

  Q("1.3", "Lesquels figurent parmi les scribes (kuttab) du Prophète cités dans le cours ?",
    ["Zayd ibn Thabit", "Ubay ibn Ka‘b", "‘Ali", "Hudhayfa ibn al-Yaman"],
    [0, 1, 2], "Environ quarante scribes, dont ‘Ali, Mu‘awiya, Ubay ibn Ka‘b, Zayd ibn Thabit. Hudhayfa est lié à l’époque d’‘Uthman.", M + " 1.3"),

  Q("1.3", "Quel événement a poussé à la compilation du Coran sous Abu Bakr ?",
    ["La bataille d’al-Yamama, où soixante-dix huffadh furent tués", "La bataille de Badr", "Les divergences de lecture en Arménie et en Azerbaïdjan", "La mort de Khadija"],
    [0], "‘Umar craignait qu’une grande partie du Coran se perde si les mémorisateurs mouraient sur les fronts.", M + " 1.3"),

  Q("1.3", "Sur quels piliers reposait la méthode de Zayd ibn Thabit pour le premier recueil ?",
    ["Le recensement de tous les versets écrits", "N’accepter un verset que si deux témoins prouvent son authenticité", "La corrélation entre l’écrit et l’oral", "La consultation des Gens du Livre"],
    [0, 1, 2], "Trois piliers, pour ne laisser aucune place à l’erreur.", M + " 1.3"),

  Q("1.3", "Pourquoi ‘Uthman ibn ‘Affan a-t-il fait établir un exemplaire unique ?",
    ["Des erreurs et divergences de lecture apparaissaient dans les nouvelles contrées, menaçant le texte", "Le recueil d’Abu Bakr avait été perdu", "Les points diacritiques manquaient", "Pour traduire le Coran en persan"],
    [0], "Hudhayfa ibn al-Yaman l’avait constaté en Arménie et en Azerbaïdjan. Les copies, faites sur le mus’haf de Hafsa, furent envoyées aux provinces.", M + " 1.3"),

  Q("1.3", "Qui a introduit quoi à l’époque des dynasties ?",
    ["Abu al-Aswad ad-Du’ali : la vocalisation (fatha, kasra, damma) ; Nasr ibn ‘Asim : les points distinguant les lettres", "Abu al-Aswad ad-Du’ali : les points distinguant les lettres ; Nasr ibn ‘Asim : la vocalisation", "Zayd ibn Thabit : la vocalisation ; ‘Uthman : les points", "Hafsa : la vocalisation ; Abu Bakr : les points"],
    [0], "Naqt i‘rab (vocalisation) par Abu al-Aswad ad-Du’ali, points graphiques par Nasr ibn ‘Asim.", M + " 1.3"),

  /* ───────── 1.4 STRUCTURE (8) ───────── */
  Q("1.4", "Combien de sourates compte le Coran ?",
    ["114", "112", "116", "120"],
    [0], "La première est al-Fatiha, la dernière an-Nas.", M + " 1.4"),

  Q("1.4", "Comment sont regroupées les sourates selon le cours ?",
    ["En hizb (environ 10 pages) et en juz (2 hizb)", "En juz (10 pages) et en hizb (2 juz)", "En 7 parties égales uniquement", "En sections mecquoises et médinoises"],
    [0], "Un juz = 2 hizb.", M + " 1.4"),

  Q("1.4", "Quelles sont la plus longue et la plus courte sourate ?",
    ["al-Baqara (286 versets) et al-Kawthar (3 versets)", "al-Baqara (286 versets) et al-Ikhlas (4 versets)", "Al ‘Imran (200 versets) et al-Kawthar (3 versets)", "an-Nisa (176 versets) et an-Nas (6 versets)"],
    [0], "Retiens : al-Baqara 286, al-Kawthar 3.", M + " 1.4"),

  Q("1.4", "Quels sont les premiers versets révélés au Prophète ?",
    ["Les cinq premiers versets de la sourate al-‘Alaq", "La sourate al-Fatiha", "Les premiers versets d’al-Baqara", "Le verset 281 d’al-Baqara"],
    [0], "« Lis, au nom de ton Seigneur qui a créé… » (al-‘Alaq, 1-5).", M + " 1.4"),

  Q("1.4", "Selon l’avis majoritaire, quel est le dernier verset révélé ?",
    ["al-Baqara, v. 281 : « Redoutez un Jour durant lequel vous reviendrez à Allah… »", "al-Fatiha, v. 7", "an-Nas, v. 6", "al-‘Alaq, v. 5"],
    [0], "Ce point fait l’objet de nombreuses divergences ; l’avis majoritaire retient al-Baqara 281.", M + " 1.4"),

  Q("1.4", "Que signifient les notions tawqifi et ijtihadi ?",
    ["Tawqifi : décret, volonté divine ; ijtihadi : travail humain", "Tawqifi : travail humain ; ijtihadi : décret divin", "Les deux désignent un choix des Compagnons", "Les deux désignent l’ordre chronologique"],
    [0], "Notions utilisées pour discuter de l’ordre des versets et des sourates.", M + " 1.4"),

  Q("1.4", "Que retient le cours sur l’ordre des versets et des sourates ?",
    ["L’ordre des versets est tawqifi par consensus (ijma‘)", "L’ordre des sourates : trois avis, et l’on retient qu’il est entièrement tawqifi", "L’ordre des sourates est chronologique", "L’ordre des versets est ijtihadi"],
    [0, 1], "L’ordre n’est ni chronologique ni thématique : c’est un choix divin, d’où la science des concordances.", M + " 1.4"),

  Q("1.4", "Quel exemple de lien entre sourates le cours donne-t-il pour l’ordre du mus’haf ?",
    ["La demande « Guide-nous » d’al-Fatiha, à laquelle répond al-Baqara : « un guide (hudan) pour les pieux »", "Le lien entre an-Nas et al-Fatiha", "Le lien entre al-Kahf et Maryam", "Le lien entre al-‘Alaq et al-Qadr"],
    [0], "Al-Baqara détaille le sens de la guidance demandée dans al-Fatiha.", M + " 1.4"),

  /* ───────── 1.5 NOMS (7) ───────── */
  Q("1.5", "Lesquels sont des noms du Coran étudiés dans le cours ?",
    ["al-Furqan", "adh-Dhikr", "al-Injil", "az-Zabur"],
    [0, 1], "Les cinq noms : al-Qur’an, al-Kitab, at-Tanzil, al-Furqan, adh-Dhikr. Al-Injil (l’Évangile) et az-Zabur (les Psaumes) sont des révélations antérieures.", M + " 1.5"),

  Q("1.5", "Quels sens implique la racine ka-ta-ba (al-Kitab) ?",
    ["Écrire", "Destiner", "Nouer", "Réciter"],
    [0, 1, 2], "Le Kitab est un tout cohérent, et il est écrit (maktub) auprès d’Allah dans la Table Gardée.", M + " 1.5"),

  Q("1.5", "Quelle est la racine de Furqan et que signifie-t-elle ?",
    ["fa-ra-qa : différencier, distinguer", "fa-sa-ra : expliquer", "qa-ra-a : rassembler", "na-za-la : descendre"],
    [0], "Le Furqan distingue le vrai du faux, le beau du laid, la vérité de l’égarement, la lumière des ténèbres.", M + " 1.5"),

  Q("1.5", "Combien de fois le nom Furqan revient-il dans le texte coranique ?",
    ["7 fois", "3 fois", "12 fois", "114 fois"],
    [0], "Il donne aussi son nom à une sourate.", M + " 1.5"),

  Q("1.5", "Quelle particularité les linguistes notent-ils pour le terme Tanzil ?",
    ["C’est une descente successive, en plusieurs étapes", "C’est une descente en un seul bloc", "Il signifie « rappel »", "Il désigne uniquement les révélations antérieures"],
    [0], "Le Tanzil rappelle l’origine divine : un lien entre ciel et terre, entre le Créateur et Sa créature.", M + " 1.5"),

  Q("1.5", "Quel nom du Coran est associé à l’image de l’eau rassemblée de plusieurs sources dans un réservoir ?",
    ["al-Qur’an", "al-Kitab", "adh-Dhikr", "al-Furqan"],
    [0], "Qa-ra-a a aussi le sens de rassembler les parties éparses. Al-Qur’an renvoie à la dimension pratique.", M + " 1.5"),

  Q("1.5", "Associe l’adjectif à son sens : Shifa signifie…",
    ["Guérison", "Lumière", "Bonne nouvelle", "Guidance"],
    [0], "Nur = lumière, Huda = guidance, Bushra = bonne nouvelle, Shifa = guérison (Yunus, 57).", M + " 1.5"),

  /* ───────── 1.6 LETTRES DÉTACHÉES (5) ───────── */
  Q("1.6", "Où trouve-t-on les lettres détachées (al-huruf al-muqatta‘a) et combien de lettres peuvent-elles compter ?",
    ["Uniquement au début de sourates ; d’une à cinq lettres", "Au milieu des sourates ; jusqu’à dix lettres", "À la fin des sourates ; toujours trois lettres", "Dans toutes les sourates ; une seule lettre"],
    [0], "Exemples : Alif Lam Mim, Ta Ha, Kaf Ha Ya ‘Ayn Sad, Nun.", M + " 1.6"),

  Q("1.6", "Quelle était l’attitude majoritaire des Compagnons et des Tabi‘in face aux lettres détachées ?",
    ["Ils refusaient de les interpréter : leur sens appartient à Allah seul", "Ils les interprétaient toutes comme des Noms divins", "Ils les considéraient comme des erreurs de copie", "Ils les lisaient comme des nombres"],
    [0], "C’est le premier avis.", M + " 1.6"),

  Q("1.6", "Quelles interprétations relèvent du 2e avis sur les lettres détachées ?",
    ["Elles font référence aux Noms et Attributs divins", "Elles servent à attirer l’attention", "Elles sont un défi témoignant de l’inimitabilité", "Elles indiquent la date de la fin du monde"],
    [0, 1, 2], "Trois explications proposées par des savants anciens.", M + " 1.6"),

  Q("1.6", "Selon Ibn ‘Abbas, à quels noms renvoient les lettres Kaf, Ha, Ya, ‘Ayn, Sad (Maryam, 1) ?",
    ["Kâfin, Hâdin, Amîn, ‘Âlim, Sâdiq", "Karim, Hakim, Yaqin, ‘Aziz, Samad", "Kabir, Hayy, Wahid, ‘Alim, Sabur", "Kafi, Hamid, Yasin, ‘Adl, Salam"],
    [0], "Le Protecteur, le Guide, le Loyal, le Savant, le Véridique.", M + " 1.6"),

  Q("1.6", "Quel verset illustre l’explication « attirer l’attention » ?",
    ["« Ne prêtez pas l’oreille à ce Coran, et faites du chahut » (Fussilat, 26)", "« Nous avons rendu le Coran facile pour la méditation » (al-Qamar, 17)", "« Composez donc une sourate semblable » (Yunus, 38)", "« Lis au nom de ton Seigneur » (al-‘Alaq, 1)"],
    [0], "Les notables de Quraysh interdisaient d’écouter : ces lettres inhabituelles poussaient à tendre l’oreille.", M + " 1.6"),

  /* ───────── 2.0 TAFSIR (5) ───────── */
  Q("2.0", "Que signifie la racine fa-sa-ra, d’où vient le mot tafsir ?",
    ["Traduire", "Expliquer", "Commenter", "Rassembler"],
    [0, 1, 2], "En français : exégèse ou commentaire.", M + " 2 – Le tafsir"),

  Q("2.0", "Sur quoi s’appuie le tafsir bil-ma’thur (par le texte) ?",
    ["Un autre verset du Coran", "Un hadith du Prophète", "Une parole des Compagnons", "L’opinion personnelle de l’exégète"],
    [0, 1, 2], "L’opinion relève du tafsir bir-ra’y, deuxième étape.", M + " 2 – Le tafsir"),

  Q("2.0", "Qu’est-ce que le tafsir bir-ra’y ?",
    ["L’ijtihad de l’exégète, à l’aide des sciences outils, quand aucun texte n’explique le verset", "L’explication par un autre verset", "La simple traduction du verset", "Une opinion libre sans méthode"],
    [0], "Il exige de posséder les instruments de l’ijtihad.", M + " 2 – Le tafsir"),

  Q("2.0", "Pourquoi la définition dit-elle que le tafsir « tente » d’expliquer le sens ?",
    ["Le texte vient d’Allah et est parfait, mais l’explication vient des Hommes : divergences ou erreurs sont possibles", "Parce que le Coran est incompréhensible", "Parce que le tafsir n’a aucune méthode", "Parce que seuls les Compagnons pouvaient comprendre"],
    [0], "Le tafsir est aussi une science : méthodologie, outils, règles, gens habilités.", M + " 2 – Le tafsir"),

  Q("2.0", "Selon Abu Shahbah, dans quel ordre l’exégète doit-il chercher le sens d’un verset ?",
    ["Coran, Sunna authentique, Compagnons, Tabi‘in, puis sa raison (ijtihad)", "Sunna, Coran, Tabi‘in, Compagnons, raison", "Raison, Coran, Sunna, Compagnons, Tabi‘in", "Compagnons, Coran, Sunna, raison, Tabi‘in"],
    [0], "En cas de divergence, on retient l’opinion la mieux appuyée par des preuves.", M + " 2 – Le tafsir"),

  /* ───────── 2.1 MECQUOIS / MÉDINOIS (6) ───────── */
  Q("2.1", "Quel est le critère du Mecquois et du Médinois retenu dans le cours ?",
    ["Mecquois : avant la Hijra ; Médinois : après la Hijra", "Mecquois : révélé dans la ville de La Mecque ; Médinois : dans la ville de Médine", "Mecquois : sourates courtes ; Médinois : sourates longues", "Mecquois : adressé aux Mecquois ; Médinois : aux Médinois"],
    [0], "Le critère est temporel : la Hijra.", M + " 2.1"),

  Q("2.1", "Comment se répartissent les 114 sourates selon le cours ?",
    ["82 mecquoises, 20 médinoises, 12 font l’objet de divergence", "86 mecquoises et 28 médinoises", "60 mecquoises, 40 médinoises, 14 discutées", "100 mecquoises et 14 médinoises"],
    [0], "82 + 20 + 12 = 114.", M + " 2.1"),

  Q("2.1", "Lesquels sont des thèmes de la Révélation mecquoise ?",
    ["La déconstruction des concepts erronés", "La construction de l’Unicité", "Les récits des Prophètes", "La quasi-intégralité des versets législatifs"],
    [0, 1, 2], "Aussi : interpeller l’intellect, le caractère et l’éthique. Les versets législatifs sont médinois.", M + " 2.1"),

  Q("2.1", "Lesquels sont des thèmes de la Révélation médinoise ?",
    ["Les adorations", "Le législatif", "L’hypocrisie", "La déconstruction du polythéisme"],
    [0, 1, 2], "Après la Hijra, l’objectif est de structurer la foi du croyant à travers des règles.", M + " 2.1"),

  Q("2.1", "Comment l’imam al-Jurjani définit-il l’hypocrite ?",
    ["Celui qui nourrit la mécréance mais exprime la croyance", "Celui qui délaisse le Coran", "Celui qui mécroit ouvertement", "Celui qui associe à Allah"],
    [0], "Les munafiqun apparaissent dans la société médinoise (al-Baqara, 14).", M + " 2.1"),

  Q("2.1", "À quelle question répond la science du Mecquois et du Médinois ?",
    ["« Quand ? » : dater le verset pour mieux le comprendre", "« Comment ? » : dans quelles circonstances", "« Où ? » : dans quel lieu précis", "« Qui ? » : quel Compagnon l’a transmis"],
    [0], "Le « comment ? » est la question des causes de Révélation.", M + " 2.1"),

  /* ───────── 2.2 CAUSES DE RÉVÉLATION (5) ───────── */
  Q("2.2", "Comment définit-on les causes de Révélation (asbab an-nuzul) ?",
    ["Les événements ou les questions qui ont motivé la révélation d’un texte, pour les commenter ou y répondre", "L’ordre chronologique des sourates", "Le lien entre deux sourates voisines", "La finalité centrale d’une sourate"],
    [0], "Science du « comment ? » : dans un contexte de guerre, de paix… ?", M + " 2.2"),

  Q("2.2", "Tous les versets ont-ils une cause de Révélation ?",
    ["Non : la majorité est descendue sans cause particulière", "Oui, chaque verset en a une", "Seulement les versets mecquois", "Seulement les versets médinois"],
    [0], "Deux catégories : sans cause particulière (majorité) et suite à une cause.", M + " 2.2"),

  Q("2.2", "Quelle est la cause de Révélation de la sourate al-Kafirun ?",
    ["Des polythéistes de Quraysh proposèrent au Prophète d’adorer Allah une année s’il adorait leurs divinités une année", "Une prière faite de nuit sans connaître la qibla", "L’hostilité d’Abu Lahab", "La bataille d’al-Yamama"],
    [0], "La sourate est descendue en réponse à cette proposition.", M + " 2.2"),

  Q("2.2", "Que permet de comprendre la cause de Révélation d’al-Baqara 115 (« où que vous vous tourniez… ») ?",
    ["Celui qui ne connaît pas la qibla et n’a aucun moyen de la trouver prie selon son ijtihad et n’a pas à refaire sa prière", "Qu’il est permis de prier dans n’importe quelle direction en toute circonstance", "Que la qibla a été changée", "Que la prière en voyage est annulée"],
    [0], "Sans sa cause, on pourrait n’y voir qu’un sens spirituel.", M + " 2.2"),

  Q("2.2", "Qui a dit : « la connaissance de la cause produit celle de l’effet » ?",
    ["Ibn Taymiyya", "al-Wahidi", "Ibn Daqiq al-‘Id", "az-Zamakhshari"],
    [0], "Al-Wahidi : on ne peut expliquer un verset sans l’histoire de sa révélation. Ibn Daqiq al-‘Id : une méthode solide.", M + " 2.2"),

  /* ───────── 2.3 CONCORDANCES (4) ───────── */
  Q("2.3", "À quels niveaux étudie-t-on les concordances (‘ilm al-munasabat) ?",
    ["Au niveau du verset", "Au niveau de la sourate", "Au niveau des traductions", "Au niveau des chaînes de transmission"],
    [0, 1], "On passe d’une compréhension microscopique à une compréhension macroscopique.", M + " 2.3"),

  Q("2.3", "Quels messages le lien dans al-Isra 23 (adorer Allah seul et bonté envers les parents) fait-il ressortir ?",
    ["Le bon comportement envers les parents a une place immense", "L’obéissance à Allah précède celle des parents", "Le lien avec nos parents reflète notre lien avec Allah", "On doit obéir aux parents même dans la désobéissance à Allah"],
    [0, 1, 2], "Nulle obéissance à la créature dans la désobéissance au Créateur.", M + " 2.3"),

  Q("2.3", "Quel lien unit les sourates al-Jumu‘a et al-Munafiqun ?",
    ["Un effet miroir : les croyants d’un côté, les hypocrites de l’autre", "Elles ont la même cause de Révélation", "Elles sont toutes deux mecquoises", "Aucun lien"],
    [0], "Le Prophète les lisait le vendredi : encourager les croyants, effrayer les hypocrites.", M + " 2.3"),

  /* ───────── 2.4 FINALITÉ DE LA SOURATE (4) ───────── */
  Q("2.4", "Que signifie la racine sa-wa-ra, d’où vient le mot sourate ?",
    ["Un mur, une délimitation, une construction", "Une lecture", "Une descente", "Un rappel"],
    [0], "At-Tabari : elle sépare une partie d’une autre.", M + " 2.4"),

  Q("2.4", "Selon l’imam al-Ja‘bari, combien de versets au minimum contient une sourate ?",
    ["3", "1", "5", "7"],
    [0], "Une délimitation avec un début et une fin, contenant au minimum trois versets.", M + " 2.4"),

  Q("2.4", "Quels moyens le cours donne-t-il pour déterminer le thème d’une sourate ?",
    ["Son nom", "Son début", "Une méditation profonde", "Son nombre de versets"],
    [0, 1, 2], "Méthode de méditation : identifier les thèmes, chercher le dénominateur commun, relire la sourate à sa lumière. Cela reste un ijtihad humain.", M + " 2.4"),

  Q("2.4", "Dans la sourate al-Kahf (se préserver des épreuves), quelles épreuves sont illustrées ?",
    ["La foi (les jeunes gens de la caverne)", "La richesse (le propriétaire des jardins)", "Le savoir (Musa et al-Khidr)", "La maladie (Ayyub)"],
    [0, 1, 2], "La quatrième épreuve est le pouvoir (Dhul-Qarnayn, Gog et Magog).", M + " 2.4"),

  /* ───────── 2.5 MOTS DU CORAN (5) ───────── */
  Q("2.5", "Vers quelles sources l’exégète se tourne-t-il pour étudier les mots du Coran ?",
    ["Les dictionnaires de référence (Lisan al-‘Arab)", "Les ouvrages spécialisés (Mufradat al-Qur’an)", "La poésie antéislamique", "Les traductions françaises"],
    [0, 1, 2], "Lisan al-‘Arab d’Ibn Manzur, Mufradat al-Qur’an d’al-Asfahani, ash-shi‘r al-jahili.", M + " 2.5"),

  Q("2.5", "Qui est l’auteur de « Mufradat al-Qur’an » ?",
    ["al-Asfahani", "Ibn Manzur", "at-Tabari", "al-Qurtubi"],
    [0], "Ibn Manzur est l’auteur du dictionnaire Lisan al-‘Arab.", M + " 2.5"),

  Q("2.5", "De quels termes al-hamd (« louange ») est-il la combinaison ?",
    ["ash-shukr : le remerciement, la gratitude", "ath-thana’ : l’éloge, la valorisation des qualités", "adh-dhikr : le rappel", "at-tasbih : la glorification"],
    [0, 1], "Exemple tiré d’al-Fatiha, verset 1.", M + " 2.5"),

  Q("2.5", "Comment appelle-t-on un mot qui a plusieurs sens, comme salat ?",
    ["Un terme polysémique (lafdh mushtarak)", "Un terme univoque (muhkam)", "Une lettre détachée", "Un terme tawqifi"],
    [0], "Un mot peut avoir un sens linguistique, terminologique, coutumier (‘urf) ou particulier.", M + " 2.5"),

  Q("2.5", "Dans al-Ahzab 56, que signifie la salat des anges sur le Prophète ?",
    ["L’istighfar, la demande de pardon", "La grâce et l’élévation du statut", "La prière rituelle", "La récitation du Coran"],
    [0], "Salat d’Allah : grâce, bénédiction, miséricorde, élévation. Salat des hommes : demander pour lui grâce, bénédiction, miséricorde et élévation.", M + " 2.5")
  ];

  window.QUESTIONS.forEach((q, i) => { q.id = i + 1; });
})();
