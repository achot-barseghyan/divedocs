// Questions "Accidents" for /niveau2/quiz
// Source : cours club « Les accidents de plongée – Formation Niveau 2 », 12/2026

import type { OpenQuestion, QcmQuestion } from './quizNiveau2'

export const ACC_QCM: QcmQuestion[] = [
  /* ---- Pression et lois ---- */
  {
    t: 'acc',
    q: 'Quelle loi physique explique les barotraumatismes ?',
    o: ['La loi de Mariotte', 'La loi de Henry', "Le principe d'Archimède", 'La loi de Dalton'],
    c: [0],
    e: 'Mariotte : les volumes de gaz varient avec la pression, d’où les barotraumatismes.',
  },
  {
    t: 'acc',
    q: "Quelle loi physique explique l'accident de désaturation (ADD) ?",
    o: ['La loi de Mariotte', 'La loi de Henry', "Le principe d'Archimède", 'La loi de Charles'],
    c: [1],
    e: 'Henry : le gaz se dissout dans les tissus selon la pression et la durée.',
  },
  {
    t: 'acc',
    q: 'Quels risques sont liés à la hausse de consommation et de densité du gaz en profondeur ?',
    o: ['La panne d’air', 'L’essoufflement', 'Le placage de masque', 'Le barotraumatisme dentaire'],
    c: [0, 1],
    e: 'On consomme davantage en profondeur : risques de panne d’air et d’essoufflement.',
  },

  /* ---- Barotraumatismes ---- */
  {
    t: 'acc',
    q: 'Quelle manœuvre ne faut-il jamais faire à la remontée ?',
    o: ['Expirer', 'Une manœuvre de Valsalva', 'Purger son gilet', 'Regarder son ordinateur'],
    c: [1],
    e: 'Oreilles : équilibrer tôt et en douceur à la descente ; jamais de Valsalva à la remontée.',
  },
  {
    t: 'acc',
    q: 'Comment éviter le placage de masque ?',
    o: [
      'Souffler par le nez dans le masque à la descente',
      'Serrer davantage la sangle',
      'Faire une Valsalva à la remontée',
      'Descendre plus vite',
    ],
    c: [0],
    e: 'Le placage survient à la descente (yeux rouges, marques sur le visage) : on souffle par le nez dans le masque.',
  },
  {
    t: 'acc',
    q: 'Quels barotraumatismes surviennent surtout à la remontée ?',
    o: ['Dents', 'Estomac, intestins', 'Poumons (surpression pulmonaire)', 'Placage de masque'],
    c: [0, 1, 2],
    e: 'Dents, estomac/intestins et poumons : à la remontée. Le placage de masque se produit à la descente.',
  },
  {
    t: 'acc',
    q: 'Comment prévenir un barotraumatisme des sinus ?',
    o: [
      'Ne pas plonger enrhumé',
      'En cas de douleur, remonter un peu et ralentir',
      'Forcer la descente pour passer la douleur',
      'Boire une boisson gazeuse avant la plongée',
    ],
    c: [0, 1],
    e: 'Sinus : douleur au front ou sous les yeux, saignement de nez. Douleur : on stoppe, on signale, on ne force jamais.',
  },
  {
    t: 'acc',
    q: 'Comment prévenir un barotraumatisme de l’estomac ou des intestins ?',
    o: [
      'Éviter boissons gazeuses et aliments fermentescibles',
      'Souffler par le nez',
      'Faire une Valsalva',
      'Descendre lentement',
    ],
    c: [0],
    e: 'Le gaz digestif se dilate à la remontée (ballonnements, douleurs).',
  },
  {
    t: 'acc',
    q: 'En cas de douleur (oreilles, sinus, dents) pendant la plongée, que fais-tu ?',
    o: ['On stoppe', 'On signale', 'On force pour continuer', 'On ignore si c’est léger'],
    c: [0, 1],
    e: 'Douleur : on stoppe, on signale, on ne force jamais.',
  },

  /* ---- Surpression pulmonaire ---- */
  {
    t: 'acc',
    q: 'Quelle est la cause de la surpression pulmonaire ?',
    o: [
      'Air bloqué dans les poumons à la remontée',
      "Excès d'azote dissous dans les tissus",
      'Accumulation de CO₂',
      'Afflux de sang vers le thorax',
    ],
    c: [0],
    e: 'L’air se dilate sans pouvoir sortir (panique, blocage de la glotte, Valsalva) : les alvéoles se déchirent.',
  },
  {
    t: 'acc',
    q: 'Où le risque de surpression pulmonaire est-il maximal ?',
    o: ['Près du fond', 'À mi-profondeur', 'Près de la surface', 'Au-delà de 40 m'],
    c: [2],
    e: 'C’est près de la surface que les variations de volume sont les plus fortes (de 10 m à la surface, le volume double).',
  },
  {
    t: 'acc',
    q: 'Quels signes évoquent une surpression pulmonaire ?',
    o: [
      'Douleur thoracique, toux, gêne à respirer',
      'Crachats sanglants, voix modifiée, cou gonflé',
      'Troubles neurologiques, perte de connaissance',
      'Euphorie et rires incontrôlés',
    ],
    c: [0, 1, 2],
    e: 'L’euphorie est un signe de narcose. La surpression pulmonaire est une urgence vitale.',
  },
  {
    t: 'acc',
    q: 'Conduite à tenir face à une surpression pulmonaire :',
    o: [
      'Alerter les secours immédiatement',
      'O₂ à 15 L/min et surveiller la respiration',
      'Réimmerger la victime pour recomprimer',
      'Donner de l’aspirine',
    ],
    c: [0, 1],
    e: 'Jamais de réimmersion, pas d’aspirine.',
  },
  {
    t: 'acc',
    q: 'Quelle est la parade contre la surpression pulmonaire ?',
    o: [
      'Expirer et ne jamais bloquer sa respiration à la remontée',
      'Faire une Valsalva à la remontée',
      'Remonter le plus vite possible',
      'Retenir son souffle pour économiser l’air',
    ],
    c: [0],
    e: 'Expirer à la remontée, maîtriser vitesse et gilet, REC apprise avec un encadrant.',
  },

  /* ---- ADD ---- */
  {
    t: 'acc',
    q: 'Quelle étape provoque la formation de bulles nocives (ADD) ?',
    o: [
      'Une remontée trop rapide ou des paliers écourtés',
      'La descente',
      'Le séjour au fond',
      'Une remontée maîtrisée',
    ],
    c: [0],
    e: 'Au fond l’azote se dissout ; une remontée maîtrisée l’évacue ; trop rapide, il forme des bulles trop nombreuses ou trop grosses.',
  },
  {
    t: 'acc',
    q: 'Un ADD peut-il survenir en respectant son ordinateur ?',
    o: ['Oui', 'Non, jamais', 'Seulement au-delà de 40 m', 'Seulement en nitrox'],
    c: [0],
    e: 'Un ADD peut survenir même en respectant son ordinateur.',
  },
  {
    t: 'acc',
    q: 'Quels sont des signes d’ADD ?',
    o: [
      'Démangeaisons (« puces »), marbrures (« moutons »)',
      'Douleur articulaire profonde et croissante (« bends »)',
      'Fourmillements, faiblesse, difficulté à uriner',
      'Fatigue anormale sans rapport avec l’effort',
    ],
    c: [0, 1, 2, 3],
    e: 'Tout signe anormal après une plongée = accident jusqu’à preuve du contraire.',
  },
  {
    t: 'acc',
    q: 'Douleur dans le dos, fourmillements, faiblesse des jambes, difficulté à uriner : quelle atteinte d’ADD ?',
    o: ['Moelle épinière', 'Cerveau', 'Oreille interne', 'Peau'],
    c: [0],
    e: 'Ces signes évoquent une atteinte médullaire (moelle épinière).',
  },
  {
    t: 'acc',
    q: 'Vertiges, nausées, bourdonnements, baisse d’audition après la plongée évoquent un ADD :',
    o: ['De l’oreille interne', 'Cutané', 'Ostéo-articulaire', 'Pulmonaire'],
    c: [0],
    e: 'Atteinte de l’oreille interne.',
  },
  {
    t: 'acc',
    q: 'Quels facteurs liés au profil favorisent l’ADD ?',
    o: [
      'Les yoyos',
      'Le profil inversé (le plus profond à la fin)',
      'Les plongées successives',
      'Commencer par le plus profond',
    ],
    c: [0, 1, 2],
    e: 'Commencer par le plus profond est au contraire le profil recommandé.',
  },
  {
    t: 'acc',
    q: 'Quels facteurs liés au plongeur favorisent l’ADD ?',
    o: ['Fatigue, stress', 'Déshydratation', 'Froid', 'Foramen ovale perméable (FOP)'],
    c: [0, 1, 2, 3],
    e: 'Aussi : âge, surpoids, condition physique, reprise sans réadaptation.',
  },
  {
    t: 'acc',
    q: 'Après la plongée, qu’est-ce qui favorise un ADD ?',
    o: [
      'Un effort physique important',
      'L’apnée',
      'Un effort à glotte fermée (remonter l’ancre)',
      'Se reposer et s’hydrater',
    ],
    c: [0, 1, 2],
    e: 'Aussi : montée en altitude, avion. Il faut au contraire se reposer, s’hydrater, se couvrir.',
  },
  {
    t: 'acc',
    q: 'Après une plongée, combien de temps sans prendre l’avion ?',
    o: ['6 h', '12 h', '24 h', '48 h'],
    c: [2],
    e: 'Pas d’effort ni d’apnée pendant 6 h, pas d’altitude pendant 12 h, pas d’avion pendant 24 h.',
  },
  {
    t: 'acc',
    q: 'Après une plongée, combien de temps sans effort ni apnée ?',
    o: ['1 h', '3 h', '6 h', '24 h'],
    c: [2],
    e: 'Pas d’effort ni d’apnée pendant 6 h.',
  },
  {
    t: 'acc',
    q: 'Après une plongée, combien de temps avant de monter en altitude ?',
    o: ['3 h', '6 h', '12 h', '24 h'],
    c: [2],
    e: 'Pas d’altitude pendant 12 h, pas d’avion pendant 24 h.',
  },
  {
    t: 'acc',
    q: 'Pendant la plongée, pour prévenir l’ADD, il faut :',
    o: [
      'Respecter la vitesse de remontée de l’ordinateur',
      'Suivre la procédure la plus contraignante de la palanquée',
      'Faire les paliers et un palier de sécurité',
      'Finir la plongée par le plus profond',
    ],
    c: [0, 1, 2],
    e: 'Commencer par le plus profond, éviter yoyos et efforts.',
  },

  /* ---- Procédures de rattrapage ---- */
  {
    t: 'acc',
    q: 'Remontée trop rapide (ordinateur) : dans quel délai redescendre ?',
    o: ['Moins de 1 min', 'Moins de 3 min', 'Moins de 5 min', 'Moins de 10 min'],
    c: [1],
    e: 'En moins de 3 min : redescendre au moins à mi-profondeur, 5 min, puis 1 min à 6 m et 5 min à 3 m en plus des paliers prévus.',
  },
  {
    t: 'acc',
    q: 'Remontée trop rapide depuis 30 m sans signe : quelle procédure de rattrapage ?',
    o: [
      '5 min à 15 m au moins, puis 1 min à 6 m et 5 min à 3 m',
      '3 min à 3 m',
      '5 min à 30 m puis remontée normale',
      'Aucune, il suffit de surveiller',
    ],
    c: [0],
    e: 'Redescendre en moins de 3 min au moins à mi-profondeur, 5 min, puis 1 min à 6 m et 5 min à 3 m, en plus des paliers prévus.',
  },
  {
    t: 'acc',
    q: 'Palier obligatoire interrompu, réimmersion possible : que fais-tu ?',
    o: [
      'Redescendre en moins de 3 min, reprendre le palier et ajouter 3 min à 3 m',
      'Redescendre à mi-profondeur 5 min',
      'Rester en surface sous O₂ sans redescendre',
      'Ne rien faire si l’interruption a duré moins de 3 min',
    ],
    c: [0],
    e: 'Reprendre le palier interrompu et ajouter 3 min à 3 m.',
  },
  {
    t: 'acc',
    q: 'Réimmersion non réalisable, 3 min de palier au maximum non faites et aucun signe :',
    o: [
      'Observation 3 h',
      'Pas de plongée pendant 24 h',
      'Secours au moindre signe',
      'Nouvelle plongée possible 1 h après',
    ],
    c: [0, 1, 2],
    e: 'Si signe d’accident ou plus de 3 min non faites : secours immédiatement.',
  },
  {
    t: 'acc',
    q: 'Un plongeur présente des signes d’accident en surface. Peut-on le réimmerger ?',
    o: ['Non, jamais', 'Oui, à mi-profondeur', 'Oui, à 3 m sous O₂', 'Oui si les signes sont légers'],
    c: [0],
    e: 'Signes d’accident = jamais de réimmersion : oxygène et secours.',
  },

  /* ---- Narcose ---- */
  {
    t: 'acc',
    q: 'À partir de quelle profondeur la narcose apparaît-elle souvent ?',
    o: ['10 m environ', '20 m environ', '30 m environ', '60 m environ'],
    c: [2],
    e: 'Souvent dès 30 m environ, mais c’est très variable.',
  },
  {
    t: 'acc',
    q: 'Quels sont des signes de narcose ?',
    o: [
      'Euphorie ou angoisse',
      'Réflexes ralentis, attention réduite',
      'Instruments oubliés, comportement incohérent',
      'Crachats mousseux',
    ],
    c: [0, 1, 2],
    e: 'Les crachats mousseux évoquent un OPI.',
  },
  {
    t: 'acc',
    q: 'Narcose : quelle est la conduite à tenir ?',
    o: [
      'Prévenir le GP',
      'Remonter de quelques mètres',
      'Ne pas redescendre et surveiller l’équipier',
      'Descendre pour s’accoutumer',
    ],
    c: [0, 1, 2],
    e: 'En remontant de quelques mètres, les signes régressent.',
  },
  {
    t: 'acc',
    q: 'Quels facteurs favorisent la narcose ?',
    o: ['Fatigue, stress', 'Froid', 'Alcool, médicaments', 'Descente progressive'],
    c: [0, 1, 2],
    e: 'Une descente progressive aide au contraire à prévenir la narcose.',
  },

  /* ---- Essoufflement ---- */
  {
    t: 'acc',
    q: 'L’essoufflement est dû à :',
    o: ["Une accumulation de CO₂", "Un excès d'azote", 'Un manque d’O₂ dans le bloc', 'Une surpression pulmonaire'],
    c: [0],
    e: 'Cercle vicieux : respiration rapide et superficielle, mauvaise élimination du CO₂, qui stimule encore la respiration.',
  },
  {
    t: 'acc',
    q: 'Quelles causes favorisent l’essoufflement ?',
    o: ['Effort, courant', 'Froid, stress', 'Surlestage', 'Détendeur mal réglé, gaz dense en profondeur'],
    c: [0, 1, 2, 3],
    e: 'Prévention : limiter les efforts, bien se lester, expirer à fond, matériel entretenu.',
  },
  {
    t: 'acc',
    q: 'Comment rompre le cercle vicieux de l’essoufflement ?',
    o: ['Stopper l’effort', 'Expirer à fond', 'Signaler', 'Palmer plus fort pour sortir du courant'],
    c: [0, 1, 2],
    e: 'Stopper l’effort, expirer à fond, signaler ; puis remontée assistée maîtrisée.',
  },

  /* ---- Froid ---- */
  {
    t: 'acc',
    q: 'Quel signe indique une hypothermie grave ?',
    o: ['Les frissons cessent, somnolence', 'Frissons', 'Mains engourdies', 'Consommation augmentée'],
    c: [0],
    e: 'Quand les frissons cessent avec somnolence, c’est une hypothermie : alerter les secours.',
  },
  {
    t: 'acc',
    q: 'Le froid favorise :',
    o: ['L’ADD', 'L’essoufflement', 'La narcose', 'Le placage de masque'],
    c: [0, 1, 2],
    e: 'Le froid favorise ADD, essoufflement et narcose.',
  },
  {
    t: 'acc',
    q: 'Un plongeur a froid après la plongée. Que lui donner ?',
    o: ['Une boisson chaude sans alcool', 'Un petit alcool pour se réchauffer', 'Rien', 'Une boisson gazeuse'],
    c: [0],
    e: 'Sécher, couvrir, boisson chaude sans alcool.',
  },

  /* ---- OPI ---- */
  {
    t: 'acc',
    q: 'Quel est le mécanisme de l’œdème pulmonaire d’immersion (OPI) ?',
    o: [
      'Afflux de sang vers le thorax en immersion',
      'Air bloqué dans les poumons à la remontée',
      'Bulles d’azote dans le sang',
      'Accumulation de CO₂',
    ],
    c: [0],
    e: 'Favorisé par eau froide, effort, stress, hypertension, âge, hyperhydratation.',
  },
  {
    t: 'acc',
    q: 'Quels signes évoquent un OPI ?',
    o: [
      'Essoufflement anormal, toux',
      'Crachats mousseux ou sanglants',
      'Sensation d’étouffer, au fond ou en surface',
      'Démangeaisons (« puces »)',
    ],
    c: [0, 1, 2],
    e: 'Les « puces » sont un signe d’ADD cutané.',
  },
  {
    t: 'acc',
    q: 'OPI : dans quelle position installer la victime ?',
    o: ['Assise', 'Allongée à plat', 'Jambes surélevées', 'Sur le ventre'],
    c: [0],
    e: 'Position assise, O₂ 15 L/min, alerte, même si amélioration.',
  },

  /* ---- Panne d'air ---- */
  {
    t: 'acc',
    q: 'Comment prévenir la panne d’air ?',
    o: [
      'Vérifier bloc ouvert et plein',
      'Contrôler souvent le manomètre',
      'Annoncer sa mi-pression et sa réserve',
      'Respirer le moins possible',
    ],
    c: [0, 1, 2],
    e: 'En cas de panne : signaler, prendre le détendeur de secours de l’équipier, remontée maîtrisée ensemble.',
  },

  /* ---- Intervenir ---- */
  {
    t: 'acc',
    q: 'En PE40, face à un équipier en difficulté, ton rôle est de :',
    o: [
      'Donner ton détendeur de secours si besoin',
      'Maintenir la profondeur, ne jamais descendre',
      'Rejoindre le GP, qui prend en charge',
      'Remonter seul chercher de l’aide en surface',
    ],
    c: [0, 1, 2],
    e: 'PE40 : le relais. On reste avec la palanquée et on rejoint le GP.',
  },
  {
    t: 'acc',
    q: 'En PA20, lors d’une assistance, où marquer un arrêt pendant la remontée ?',
    o: ['Entre 5 et 3 m', 'À 10 m', 'À mi-profondeur', 'Aucun arrêt'],
    c: [0],
    e: 'Remonter à vitesse maîtrisée, gilet en priorité, arrêt marqué entre 5 et 3 m, sortie sécurisée, prévenir le DP.',
  },
  {
    t: 'acc',
    q: 'Quelle est la première règle avant d’intervenir sur un plongeur en difficulté ?',
    o: ['Se protéger d’abord pour éviter le suraccident', 'Remonter le plus vite possible', 'Lâcher son lest', 'Appeler les secours sous l’eau'],
    c: [0],
    e: 'Se protéger d’abord : éviter le suraccident.',
  },

  /* ---- Secours en surface ---- */
  {
    t: 'acc',
    q: 'À quel débit administrer l’oxygène à un accidenté ?',
    o: ['6 L/min', '9 L/min', '15 L/min', '25 L/min'],
    c: [2],
    e: 'O₂ à 15 L/min au masque haute concentration, maintenu jusqu’au relais médical.',
  },
  {
    t: 'acc',
    q: 'En mer, comment alerter les secours ?',
    o: ['VHF canal 16', '196', '18', 'VHF canal 72'],
    c: [0, 1],
    e: 'En mer : VHF canal 16 (à privilégier) ou 196. À terre : 15 ou 112.',
  },
  {
    t: 'acc',
    q: 'À terre, quels numéros pour alerter ?',
    o: ['15', '112', '196', '17'],
    c: [0, 1],
    e: 'À terre : 15 (SAMU) ou 112. Le 196 est le numéro d’urgence en mer.',
  },
  {
    t: 'acc',
    q: 'Faire boire un accidenté conscient : combien ?',
    o: ['1 L d’eau la première heure, par petites prises', '1 L d’un coup', '25 cl seulement', 'Rien, jamais'],
    c: [0],
    e: 'Pas si inconscient, nausées ou lésion digestive suspectée.',
  },
  {
    t: 'acc',
    q: 'Que transmettre aux secours avec la victime ?',
    o: ['La fiche d’évacuation', 'Son ordinateur de plongée', 'Son bloc', 'Sa licence'],
    c: [0, 1],
    e: 'Fiche d’évacuation et ordinateur de plongée accompagnent la victime.',
  },
  {
    t: 'acc',
    q: 'Que ne faut-il jamais faire à un accidenté de plongée ?',
    o: ['Le réimmerger', 'Lui donner de l’aspirine', 'Lui donner de l’oxygène', 'Le couvrir'],
    c: [0, 1],
    e: 'Pas de réimmersion, pas d’aspirine ; l’oxygène est maintenu jusqu’au relais médical.',
  },
  {
    t: 'acc',
    q: 'Quand utiliser l’insufflateur ?',
    o: [
      'Si la victime fait moins de 6 respirations/min',
      'Systématiquement',
      'Si la victime parle',
      'Jamais en plongée',
    ],
    c: [0],
    e: 'Insufflateur si moins de 6 respirations/min ; RCP et DAE si nécessaire.',
  },

  /* ---- Cas pratiques ---- */
  {
    t: 'acc',
    q: '20 min après la sortie, ton équipier est très fatigué et a des fourmillements dans les jambes. Que suspectes-tu ?',
    o: ['Un ADD', 'Une narcose', 'Un simple coup de fatigue', 'Un barotraumatisme de l’oreille'],
    c: [0],
    e: 'Suspicion d’ADD : prévenir le DP, O₂ 15 L/min, alerte, eau, fiche et ordinateur ; surveiller toute la palanquée.',
  },
  {
    t: 'acc',
    q: 'PE40, à 35 m : ton voisin rit, répond de travers et ne regarde plus ses instruments. Que fais-tu ?',
    o: [
      'Alerter le GP',
      'Le tenir si besoin sans descendre',
      'Le remonter seul jusqu’à la surface',
      'Attendre que ça passe',
    ],
    c: [0, 1],
    e: 'Narcose probable : c’est le GP qui fait remonter de quelques mètres.',
  },
]

export const ACC_OPEN: OpenQuestion[] = [
  {
    t: 'acc',
    q: 'Quels sont les quatre points à connaître pour chaque accident ?',
    r: 'Les causes et le mécanisme, les signes, la prévention, la conduite à tenir.',
    k: [
      ['causes / mécanisme', 'cause', 'mecanisme'],
      ['signes', 'signe', 'symptome'],
      ['prévention', 'prevention', 'prevenir'],
      ['conduite à tenir', 'conduite', 'reagir', 'cat'],
    ],
  },
  {
    t: 'acc',
    q: 'Comment prévenir la surpression pulmonaire ?',
    r: 'Expirer à la remontée et ne jamais bloquer sa respiration ; maîtriser sa vitesse et son gilet ; REC apprise avec un encadrant.',
    min: 2,
    k: [
      ['expirer / ne pas bloquer', 'expir', 'bloquer', 'souffler'],
      ['vitesse', 'vitesse', 'lentement'],
      ['gilet', 'gilet', 'stab'],
    ],
  },
  {
    t: 'acc',
    q: 'Cite les principales localisations de l’ADD.',
    r: 'Peau, articulations et os, moelle épinière, cerveau, oreille interne, poumons et cœur.',
    min: 4,
    k: [
      ['peau', 'peau', 'cutane', 'puce', 'mouton'],
      ['articulations', 'articul', 'os', 'bends'],
      ['moelle épinière', 'moelle', 'medullaire'],
      ['cerveau', 'cerveau', 'cerebral'],
      ['oreille interne', 'oreille', 'vestibul'],
      ['poumons / cœur', 'poumon', 'coeur', 'cardio'],
    ],
  },
  {
    t: 'acc',
    q: 'Après une plongée, quels délais respecter (effort, apnée, altitude, avion) ?',
    r: 'Pas d’effort ni d’apnée pendant 6 h, pas d’altitude pendant 12 h, pas d’avion pendant 24 h.',
    n: [6, 12, 24],
    tol: 0,
  },
  {
    t: 'acc',
    q: 'Remontée trop rapide de 20 m à la surface, sans signe (PA20). Que fais-tu ?',
    r: 'Prévenir le DP. En moins de 3 min, redescendre à 10 m au moins, y rester 5 min, puis 1 min à 6 m et 5 min à 3 m. Si impossible : O₂ et évacuation.',
    n: [3, 10, 5, 6],
    tol: 0,
    k: [['oxygène / évacuation si impossible', 'o2', 'oxygene', 'evacu', 'secours']],
  },
  {
    t: 'acc',
    q: 'Palier obligatoire interrompu, réimmersion possible : quelle procédure ?',
    r: 'Redescendre en moins de 3 min, reprendre le palier interrompu et ajouter 3 min à 3 m.',
    n: [3],
    tol: 0,
    k: [['reprendre le palier', 'reprendre', 'palier']],
  },
  {
    t: 'acc',
    q: 'Quels sont les signes de la narcose et la conduite à tenir ?',
    r: 'Euphorie ou angoisse, réflexes ralentis, comportement incohérent. Prévenir le GP, remonter de quelques mètres, ne pas redescendre, surveiller l’équipier.',
    min: 3,
    k: [
      ['euphorie / angoisse', 'euphori', 'angoiss', 'rire', 'rit'],
      ['réflexes ralentis / attention', 'reflexe', 'attention', 'incoherent', 'instrument'],
      ['prévenir le GP', 'gp', 'guide', 'prevenir'],
      ['remonter de quelques mètres', 'remonter', 'remonte'],
    ],
  },
  {
    t: 'acc',
    q: 'PA20, à 18 m, après un palmage contre le courant, ton équipier respire très vite et s’agite. Que fais-tu ?',
    r: 'Essoufflement : stopper l’effort, signaler, faire expirer, rassurer, assister une remontée maîtrisée, prévenir le DP.',
    min: 3,
    k: [
      ['stopper l’effort', 'stop', 'arret', 'effort'],
      ['expirer', 'expir', 'souffler'],
      ['rassurer', 'rassur', 'calm'],
      ['remontée maîtrisée', 'remont'],
      ['prévenir le DP', 'dp', 'directeur'],
    ],
  },
  {
    t: 'acc',
    q: 'Quels sont les signes d’un OPI et la conduite à tenir ?',
    r: 'Essoufflement anormal, toux, crachats mousseux ou sanglants. Sortir de l’eau, position assise, O₂ 15 L/min, alerter même si amélioration.',
    min: 4,
    k: [
      ['essoufflement / toux', 'essouffl', 'toux', 'etouff'],
      ['crachats mousseux', 'mousseu', 'crachat'],
      ['position assise', 'assis'],
      ['oxygène', 'o2', 'oxygene'],
      ['alerter', 'alert', 'secours', '15', '112'],
    ],
  },
  {
    t: 'acc',
    q: 'Décris la chaîne des secours en surface face à un accident de plongée.',
    r: 'Détecter le signe anormal, sortir de l’eau et prévenir le DP, oxygène à 15 L/min, alerter les secours (VHF 16 / 196 en mer, 15 / 112 à terre), faire boire, couvrir, surveiller, évacuer avec la fiche et l’ordinateur.',
    min: 4,
    k: [
      ['sortir de l’eau / prévenir le DP', 'sortir', 'dp', 'directeur'],
      ['oxygène 15 L/min', 'o2', 'oxygene'],
      ['alerter', 'alert', 'vhf', '196', '112', '15'],
      ['faire boire', 'boire', 'eau', 'hydrat'],
      ['couvrir / surveiller', 'couvrir', 'surveill'],
      ['fiche et ordinateur', 'fiche', 'ordinateur', 'ordi'],
    ],
  },
  {
    t: 'acc',
    q: 'Quels numéros ou canaux pour alerter les secours, en mer et à terre ?',
    r: 'En mer : VHF canal 16 (à privilégier) ou 196. À terre : 15 ou 112.',
    min: 3,
    k: [
      ['VHF canal 16', '16', 'vhf'],
      ['196', '196'],
      ['15', '15', 'samu'],
      ['112', '112'],
    ],
  },
]
