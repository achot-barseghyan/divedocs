// Questions for /niveau2/quiz (see design "Révisions Niveau 2")

import { ACC_OPEN, ACC_QCM } from './quizNiveau2Accidents'
import { OPEN_CALC, QCM_CALC } from './quizNiveau2Calculs'

export type ThemeId = 'phy' | 'reg' | 'acc'

export const THEMES: { id: ThemeId; name: string }[] = [
  { id: 'phy', name: 'Physique' },
  { id: 'reg', name: 'Réglementation' },
  { id: 'acc', name: 'Accidents' },
]

// o = 4 options, c = indexes of the correct options (one or more), e = explanation
export interface QcmQuestion {
  t: ThemeId
  q: string
  o: string[]
  c: number[]
  e: string
  key?: string // stable id for stats, when q changes (generated calculations)
  keyLabel?: string // name shown in stats for that id
}

// r = model answer, k = expected items [label, ...variants], n = expected numbers,
// tol = tolerance on numbers, min = number of k items that is enough (otherwise all)
export interface OpenQuestion {
  t: ThemeId
  q: string
  r: string
  k?: string[][]
  n?: number[]
  tol?: number
  min?: number
  key?: string
  keyLabel?: string
}

const STATIC_QCM: QcmQuestion[] = [
  /* ---- PHYSIQUE ---- */
  {
    t: 'phy',
    q: "Une pression, c'est :",
    o: [
      'Une force appliquée sur une surface (P = F/S)',
      'Un volume multiplié par une température',
      'Une masse divisée par un volume',
      'Une force multipliée par une distance',
    ],
    c: [0],
    e: 'P = F / S. Exemple : les raquettes à neige répartissent le poids sur une plus grande surface.',
  },
  {
    t: 'phy',
    q: 'Quelle est la pression atmosphérique au niveau de la mer ?',
    o: ['0,5 bar', '1 bar', '2 bars', '10 bars'],
    c: [1],
    e: "Elle vaut 1 bar au niveau de la mer et diminue avec l'altitude.",
  },
  {
    t: 'phy',
    q: 'La pression relative (hydrostatique) augmente de :',
    o: [
      '1 bar tous les 1 m',
      '1 bar tous les 5 m',
      '1 bar tous les 10 m',
      '2 bars tous les 10 m',
    ],
    c: [2],
    e: 'P relative = profondeur / 10.',
  },
  {
    t: 'phy',
    q: 'La pression absolue est égale à :',
    o: [
      'P atmosphérique − P relative',
      'P atmosphérique + P relative',
      'P relative × 10',
      'P atmosphérique × profondeur',
    ],
    c: [1],
    e: 'P abs = P atm + P relative.',
  },
  {
    t: 'phy',
    q: 'À quelle profondeur la pression a-t-elle doublé par rapport à la surface ?',
    o: ['5 m', '10 m', '20 m', '30 m'],
    c: [1],
    e: '1 bar en surface, 2 bars à 10 m. Elle double à nouveau à 30 m (4 bars).',
  },
  {
    t: 'phy',
    q: 'Dans quelle zone la variation de pression est-elle la plus forte en proportion ?',
    o: [
      'Entre 0 et 10 m',
      'Entre 10 et 20 m',
      'Entre 20 et 30 m',
      'Entre 30 et 40 m',
    ],
    c: [0],
    e: "La pression est multipliée par 2 entre 0 et 10 m. C'est la zone des paliers, à surveiller pour éviter les barotraumatismes.",
  },
  {
    t: 'phy',
    q: "La poussée d'Archimède est dirigée :",
    o: [
      'Verticalement, de haut en bas',
      'Verticalement, de bas en haut',
      'Horizontalement, dans le sens du courant',
      'Dans toutes les directions',
    ],
    c: [1],
    e: 'Poussée verticale, de bas en haut.',
  },
  {
    t: 'phy',
    q: "La poussée d'Archimède est égale :",
    o: [
      'Au poids réel du plongeur',
      'Au poids du volume de fluide déplacé',
      'À la pression absolue',
      'Au poids du lest',
    ],
    c: [1],
    e: 'Tout corps plongé dans un fluide reçoit une poussée égale au poids du volume de fluide déplacé.',
  },
  {
    t: 'phy',
    q: 'Le poids apparent est égal à :',
    o: [
      "Poids réel + poussée d'Archimède",
      "Poids réel − poussée d'Archimède",
      "Poussée d'Archimède − lest",
      'Poids réel × pression',
    ],
    c: [1],
    e: "Poids apparent = poids réel − poussée d'Archimède.",
  },
  {
    t: 'phy',
    q: 'Sur quoi agit la ceinture de plomb ?',
    o: [
      'Sur le poids réel',
      "Sur la poussée d'Archimède",
      'Sur la pression absolue',
      "Sur la consommation d'air",
    ],
    c: [0],
    e: "Le lest agit sur le poids réel. Le gilet agit sur la poussée d'Archimède (il change le volume).",
  },
  {
    t: 'phy',
    q: 'Sur quoi agit le gilet stabilisateur ?',
    o: [
      'Sur le poids réel',
      "Sur la poussée d'Archimède",
      'Sur la pression atmosphérique',
      'Sur la saturation en azote',
    ],
    c: [1],
    e: "En gonflant le gilet, on augmente le volume, donc la poussée d'Archimède.",
  },
  {
    t: 'phy',
    q: 'Un plongeur bien lesté doit pouvoir se stabiliser :',
    o: [
      'À 3 m, gilet totalement vide',
      'À 3 m, gilet à moitié gonflé',
      'En surface, gilet vide',
      'À 10 m, gilet vide',
    ],
    c: [0],
    e: 'Stabilisé à 3 m gilet vide. Attention au surlestage compensé par le gonflage du gilet.',
  },
  {
    t: 'phy',
    q: 'Quelles affirmations sur la loi de Boyle-Mariotte sont vraies ?',
    o: [
      "Elle s'applique à température constante",
      "Le volume d'un gaz est inversement proportionnel à la pression absolue",
      "Le volume d'un gaz augmente quand la pression augmente",
      'P × V = constante',
    ],
    c: [0, 1, 3],
    e: 'À température constante, P × V = constante : si la pression double, le volume est divisé par 2.',
  },
  {
    t: 'phy',
    q: 'On descend une bouteille en plastique vide et fermée. Que se passe-t-il ?',
    o: [
      'Elle gonfle',
      "Elle s'écrase de plus en plus",
      'Elle ne change pas',
      "Elle se remplit d'eau",
    ],
    c: [1],
    e: "L'air se comprime avec la pression. Elle reprend sa forme à la remontée.",
  },
  {
    t: 'phy',
    q: 'Pourquoi faut-il expirer pendant la remontée ?',
    o: [
      "Pour consommer moins d'air",
      "Parce que l'air des poumons se dilate quand la pression diminue",
      "Pour éliminer plus vite l'azote",
      'Pour descendre plus vite',
    ],
    c: [1],
    e: "Boyle-Mariotte : l'air se dilate à la remontée. Bloquer sa respiration expose à la surpression pulmonaire (barotraumatisme).",
  },
  {
    t: 'phy',
    q: "Pourquoi ne jamais donner de l'air à un apnéiste en profondeur ?",
    o: [
      "L'air qu'il inspire se dilate à la remontée : risque de surpression pulmonaire",
      'Il risque une narcose immédiate',
      'Cela vide trop vite la bouteille',
      'Son masque risque de se plaquer',
    ],
    c: [0],
    e: "L'air inspiré au fond se dilate en remontant. L'apnéiste ne pense pas à expirer.",
  },
  {
    t: 'phy',
    q: 'À quelle pression passe-t-on sur réserve ?',
    o: ['20 bars', '50 bars', '100 bars', '150 bars'],
    c: [1],
    e: "L'autonomie = temps d'immersion avant de passer sur réserve (50 bars).",
  },
  {
    t: 'phy',
    q: "De quoi dépend l'autonomie en air ?",
    o: [
      "De la quantité d'air dans la bouteille",
      'De la profondeur',
      'De la consommation du plongeur (froid, stress...)',
      'De la couleur de la bouteille',
    ],
    c: [0, 1, 2],
    e: "Elle dépend aussi de l'expérience et de l'entraînement du plongeur.",
  },
  {
    t: 'phy',
    q: "Quels facteurs peuvent augmenter la consommation d'air ?",
    o: [
      'Le froid',
      'Le stress',
      'Un mauvais lestage',
      'Une bonne forme physique',
    ],
    c: [0, 1, 2],
    e: 'Lestage, froid, stress et forme physique influencent la consommation.',
  },
  {
    t: 'phy',
    q: 'La loi de Henry dit que la quantité de gaz dissous dans un liquide est :',
    o: [
      'Inversement proportionnelle à la pression',
      'Proportionnelle à la pression du gaz sur le liquide',
      'Indépendante de la pression',
      'Proportionnelle au volume du liquide',
    ],
    c: [1],
    e: 'À température constante et à saturation, la quantité de gaz dissous est proportionnelle à la pression du gaz sur le liquide.',
  },
  {
    t: 'phy',
    q: "Pour se protéger d'une mauvaise désaturation, le plongeur doit :",
    o: [
      'Utiliser un moyen de décompression',
      'Respecter la vitesse de remontée',
      'Réaliser les paliers préconisés',
      'Remonter le plus vite possible',
    ],
    c: [0, 1, 2],
    e: 'Et planifier la plongée en palanquée : durée, profondeur maximum.',
  },
  {
    t: 'phy',
    q: 'Quelle est la PpO₂ limite absolue tolérée pour de courtes expositions ?',
    o: ['0,21 bar', '1 bar', '1,6 bar', '5,6 bars'],
    c: [2],
    e: '1,6 bar, par exemple aux paliers avec un mélange riche en oxygène.',
  },
  {
    t: 'phy',
    q: "La PpN₂ maximale tolérée à l'air est de 5,6 bars. À quelle profondeur cela correspond-il ?",
    o: ['40 m', '50 m', '60 m', '70 m'],
    c: [2],
    e: "5,6 bars de PpN₂ correspondent à 60 m, profondeur limite réglementaire à l'air.",
  },

  /* ---- RÉGLEMENTATION (source : cours club « PN2 / Théorie – Cadre réglementaire », 2026-2027) ---- */
  {
    t: 'reg',
    q: 'Quel ministère encadre la plongée et lui consacre une partie du code du sport ?',
    o: [
      'Le ministère des Sports',
      "Le ministère de l'Environnement",
      'Le ministère de la Mer',
      'Le ministère de la Santé',
    ],
    c: [0],
    e: 'Le ministère des Sports (de la Jeunesse et de la Vie associative) : le code du sport contient une partie consacrée à la plongée.',
  },
  {
    t: 'reg',
    q: 'Que fait le ministère des Sports vis-à-vis de la FFESSM ?',
    o: [
      'Il lui délègue une partie de ses missions de service public',
      'Il lui apporte une aide humaine, technique et financière',
      'Il lui donne un agrément',
      'Il élit son comité directeur national',
    ],
    c: [0, 1, 2],
    e: "Délégation de service public d'une partie de ses missions à la Fédération, en échange d'une aide humaine, technique et financière. Le ministère donne aussi l'agrément.",
  },
  {
    t: 'reg',
    q: 'Pour quelles questions interagit-on surtout avec les collectivités territoriales (région, département, commune) ?',
    o: [
      'Les autorisations',
      'Les subventions',
      'La mise à disposition de moyens',
      'La délivrance des brevets',
    ],
    c: [0, 1, 2],
    e: 'Collectivités territoriales : principalement autorisations, subventions et mise à disposition de moyens. Les brevets sont délivrés par la Fédération.',
  },
  {
    t: 'reg',
    q: 'Que peut-on dire de la FFESSM ?',
    o: [
      'Créée en 1955',
      'Siège à Marseille',
      'Association loi 1901 délégataire de service public',
      'Entreprise privée avec siège à Paris',
    ],
    c: [0, 1, 2],
    e: 'Fédération Française d’Études et de Sports Sous-Marins : créée en 1955, siège à Marseille, association loi 1901 délégataire de service public.',
  },
  {
    t: 'reg',
    q: "Tous les combien se tient l'assemblée générale fédérale de la FFESSM ?",
    o: ['Tous les ans', 'Tous les 2 ans', 'Tous les 4 ans', 'Tous les 10 ans'],
    c: [2],
    e: 'Assemblée générale fédérale tous les 4 ans, en lien avec le comité directeur national (CDN).',
  },
  {
    t: 'reg',
    q: 'Quels sont les organes déconcentrés (O.D.) de la FFESSM ?',
    o: [
      'Les comités régionaux / interrégionaux',
      'Les comités départementaux (codep)',
      'Les clubs affiliés et les structures commerciales agréées (SCA)',
      'Les mairies',
    ],
    c: [0, 1, 2],
    e: 'La FFESSM délègue une partie de ses attributions à 17 comités (inter)régionaux, 90 comités départementaux, aux clubs affiliés et SCA. Les commissions spécialisées sont aussi des relais.',
  },
  {
    t: 'reg',
    q: 'Combien la FFESSM compte-t-elle de comités régionaux / interrégionaux ?',
    o: ['5', '17', '90', '2 500'],
    c: [1],
    e: '17 comités régionaux/interrégionaux et 90 comités départementaux.',
  },
  {
    t: 'reg',
    q: 'Quels ordres de grandeur correspondent à la FFESSM ?',
    o: [
      '2 500 clubs affiliés',
      '130 000 adhérents',
      '450 centres agréés',
      '1 million de licenciés',
    ],
    c: [0, 1, 2],
    e: '2 500 clubs affiliés, 130 000 adhérent·e·s, 450 centres agréés.',
  },
  {
    t: 'reg',
    q: 'Lesquelles sont des commissions spécialisées de la FFESSM ?',
    o: [
      'Environnement et biologie subaquatiques',
      'Archéologie subaquatique',
      'Nage avec palmes',
      'Voile et croisière',
    ],
    c: [0, 1, 2],
    e: 'Exemples : plongée sous-marine, apnée, nage avec palmes, environnement et biologie, archéologie, photo vidéo, hockey, plongée souterraine, pêche sous-marine, plongée sportive en piscine...',
  },
  {
    t: 'reg',
    q: 'À quoi te sert le Manuel de formation technique (MFT) ?',
    o: [
      "Il donne les attendus à l'examen et en fin de formation",
      'Il donne les pré-requis pour se présenter à un niveau',
      'Il remplace le carnet de plongée',
      'Il fixe le tarif de la licence',
    ],
    c: [0, 1],
    e: "Le MFT est la référence pour les attendus à l'examen et les pré-requis. Il a une partie générale puis une partie par niveau / mélange.",
  },
  {
    t: 'reg',
    q: 'Quand tu consultes le MFT en ligne, à quoi dois-tu faire attention ?',
    o: [
      'Vérifier la date de modification pour être sûr·e d’être à jour',
      'Le lire uniquement en version papier',
      'Le faire valider par la mairie',
      'Rien, il ne change jamais',
    ],
    c: [0],
    e: 'Le MFT évolue : vérifier la date de modification (plongee.ffessm.fr/mft).',
  },
  {
    t: 'reg',
    q: 'À quoi sert DORIS / Cromis ?',
    o: [
      "Découvrir la biologie et l'environnement",
      'Calculer ses paliers',
      'Renouveler sa licence',
      'Passer son CACI',
    ],
    c: [0],
    e: "DORIS / Cromis : découvrir la bio et l'environnement. Le carnet de plongée en ligne est jumelé avec Cromis.",
  },
  {
    t: 'reg',
    q: 'À quel brevet CMAS correspond le Niveau 2 FFESSM ?',
    o: ['CMAS *', 'CMAS **', 'CMAS ***', 'Aucun'],
    c: [1],
    e: 'Niveau 1 → CMAS *, Niveau 2 → CMAS **.',
  },
  {
    t: 'reg',
    q: 'Quelle est la période de validité de la licence fédérale ?',
    o: [
      "1 an à partir de la date d'achat",
      "Du 15 septembre au 31 décembre de l'année suivante",
      'Du 1er janvier au 31 décembre',
      '2 ans',
    ],
    c: [1],
    e: "Délivrée annuellement par un club, du 15 septembre au 31 décembre de l'année suivante.",
  },
  {
    t: 'reg',
    q: 'À partir de quel âge prend-on une licence « Adulte » ?',
    o: ['12 ans', '14 ans', '16 ans', '18 ans'],
    c: [2],
    e: 'Licence Jeune à partir de 12 ans, Adulte à partir de 16 ans (autorisation parentale pour les mineurs).',
  },
  {
    t: 'reg',
    q: "Dans quels cas la licence n'est-elle pas obligatoire ?",
    o: [
      'Pour un baptême',
      'Pour le pack découverte',
      'Pour une plongée en autonomie',
      'Pour passer le Niveau 2',
    ],
    c: [0, 1],
    e: 'La licence est non obligatoire pour les baptêmes et le pack découverte.',
  },
  {
    t: 'reg',
    q: 'Qu’est-ce qui est inclus dans la licence fédérale ?',
    o: [
      "L'assurance responsabilité civile (RC)",
      'Le permis pêche',
      'La participation aux formations et au passage de brevets',
      "L'assurance individuelle accident",
    ],
    c: [0, 1, 2],
    e: "Inclus : formations et brevets, activités et compétitions fédérales, participation aux organes, assurance RC, permis pêche. L'assurance individuelle est facultative (tarif préférentiel).",
  },
  {
    t: 'reg',
    q: 'La responsabilité civile (RC), c’est :',
    o: [
      'La responsabilité des dommages causés involontairement à autrui',
      'Une assurance qui couvre tes propres blessures sans tiers responsable',
      'Une assurance qui couvre les infractions à la loi',
      'Une assurance facultative',
    ],
    c: [0],
    e: 'RC : dommages causés involontairement à autrui (négligence, imprudence). Elle est obligatoire et incluse dans la licence.',
  },
  {
    t: 'reg',
    q: 'Que faut-il pour qu’on parle de responsabilité civile ?',
    o: [
      'Une victime',
      'Un dommage ou un préjudice',
      'Un lien entre les deux',
      'Un témoin',
    ],
    c: [0, 1, 2],
    e: 'Exemple : un camarade (victime), son masque abîmé (dommage), parce que tu as posé ton bloc dessus (lien).',
  },
  {
    t: 'reg',
    q: 'Tu causes un préjudice volontaire à quelqu’un. Qui paie les dommages et intérêts ?',
    o: ['Toi-même', "L'assurance RC de la licence", 'Le club', 'La FFESSM'],
    c: [0],
    e: "Préjudice volontaire ou exclu du contrat : le responsable paie lui-même. Préjudice involontaire garanti : l'assurance RC prend en charge tout ou partie.",
  },
  {
    t: 'reg',
    q: 'Tu tombes malade et tu dois annuler tes plongées en voyage. Quelle assurance peut te couvrir ?',
    o: [
      "L'assurance individuelle (facultative)",
      'La responsabilité civile',
      'Aucune, ce n’est jamais assurable',
      'La licence seule',
    ],
    c: [0],
    e: "C'est le rôle de l'assurance individuelle, facultative et en plus de la RC. Elle couvre aussi les dommages corporels sans tiers responsable.",
  },
  {
    t: 'reg',
    q: 'En autonomie, tu dépasses tes prérogatives (ex. tu descends à 30 m en PA20). Que se passe-t-il côté assurance ?',
    o: [
      "C'est une infraction à la loi : aucune assurance possible",
      "L'assurance RC te couvre",
      "L'assurance individuelle te couvre",
      'Le club prend en charge',
    ],
    c: [0],
    e: "Une infraction à la loi (code pénal) n'est pas assurable.",
  },
  {
    t: 'reg',
    q: 'Que peut-on dire du certificat d’absence de contre-indication (CACI) ?',
    o: [
      'Il est valable 1 an',
      "Sa validité est interrompue en cas d'accident ou d'éléments médicaux nouveaux",
      'C’est un acte médical non remboursé',
      'Seul un médecin fédéral peut le délivrer',
    ],
    c: [0, 1, 2],
    e: 'Un médecin généraliste peut le délivrer, mais un médecin du sport ou fédéral est nécessaire pour certaines pratiques et après un accident. Un formulaire-type est recommandé.',
  },
  {
    t: 'reg',
    q: 'Après un accident de plongée, qui peut délivrer le CACI pour reprendre ?',
    o: [
      'Un médecin du sport ou un médecin fédéral',
      'N’importe quel médecin généraliste',
      'Le directeur de plongée',
      'Le président du club',
    ],
    c: [0],
    e: 'Après un accident : médecin du sport ou fédéral. Ensuite, reprise progressive.',
  },
  {
    t: 'reg',
    q: 'Lesquels sont des exemples de contre-indications à la plongée ?',
    o: ['Grossesse', 'Diabète', 'Certains traitements', 'Porter des lunettes'],
    c: [0, 1, 2],
    e: 'Exemples : certains traitements, grossesse, diabète, problèmes cardio, pneumo, neuro, hémato, ORL, ophtalmo...',
  },
  {
    t: 'reg',
    q: 'Quelles aptitudes donne le brevet Niveau 1 ?',
    o: [
      'Plongée encadrée jusqu’à 20 m (PE20)',
      'Plongée autonome jusqu’à 20 m (PA20)',
      'Plongée encadrée jusqu’à 40 m (PE40)',
      'Plongée autonome jusqu’à 40 m (PA40)',
    ],
    c: [0],
    e: 'Niveau 1 : PE20, pas d’autonomie (+ PA12 si qualification autonomie).',
  },
  {
    t: 'reg',
    q: 'Quelles sont les prérogatives du Niveau 2 ?',
    o: [
      'Plongée encadrée jusqu’à 40 m (PE40)',
      'Plongée autonome jusqu’à 20 m (PA20)',
      'Plongée autonome jusqu’à 40 m (PA40)',
      'Plongée encadrée jusqu’à 60 m (PE60)',
    ],
    c: [0, 1],
    e: "PE40 et PA20, toujours sous la responsabilité d'un directeur de plongée (DP).",
  },
  {
    t: 'reg',
    q: "Une palanquée, c'est :",
    o: [
      'Un groupe de plongeurs évoluant ensemble selon les mêmes paramètres : profondeur, trajet, durée',
      'Le bateau de plongée',
      'Le groupe des encadrants du club',
      'Deux plongeurs de même niveau',
    ],
    c: [0],
    e: 'Mêmes paramètres : profondeur, trajet, durée.',
  },
  {
    t: 'reg',
    q: 'Quel est le rôle du directeur de plongée (DP) ?',
    o: [
      "Il est responsable de l'organisation et de la sécurité de la plongée",
      'Il fixe les paramètres de la plongée',
      'Il délivre les licences',
      'Il signe le CACI',
    ],
    c: [0, 1],
    e: "Le DP est responsable de l'organisation et de la sécurité de la plongée et en fixe les paramètres. Ton carnet de plongée et ton carnet de suivi sont à sa disposition.",
  },
  {
    t: 'reg',
    q: 'En autonomie (PA20), combien de plongeurs N2 peut compter la palanquée ?',
    o: ['1', '2 ou 3', '4', '5'],
    c: [1],
    e: 'En autonomie jusqu’à 20 m : palanquée de 2 ou 3 plongeurs.',
  },
  {
    t: 'reg',
    q: 'En plongée encadrée jusqu’à 40 m (PE40), combien de plongeurs N2 au maximum avec le guide ?',
    o: ['2', '3', '4', '6'],
    c: [2],
    e: 'De 1 à 4 plongeurs N2, plus le guide.',
  },
  {
    t: 'reg',
    q: 'Que veut dire « co-responsabilité en autonomie » ?',
    o: [
      'En autonomie, chaque membre de la palanquée est responsable de la sécurité de la palanquée',
      'Le DP est seul responsable de tout',
      "L'assurance couvre tout ce qui arrive",
      'Seul le plus expérimenté est responsable',
    ],
    c: [0],
    e: "Sans guide, les plongeurs autonomes partagent la responsabilité. D'où l'importance de la RC et de l'assurance individuelle.",
  },
  {
    t: 'reg',
    q: "Quelles sont les conditions d'accès à la formation Niveau 2 ?",
    o: [
      'Niveau 1 validé avec 4 plongées en milieu naturel',
      'Licence fédérale en cours de validité',
      'CACI à jour',
      'Être majeur',
    ],
    c: [0, 1, 2],
    e: "Il n'est pas nécessaire d'être majeur : 15 ans minimum pour l'examen du N2 complet, 16 ans pour l'autonomie.",
  },
  {
    t: 'reg',
    q: "Quel âge minimum faut-il pour l'autonomie (PA20) ?",
    o: ['14 ans', '15 ans', '16 ans', '18 ans'],
    c: [2],
    e: "15 ans pour l'examen du N2 complet, 16 ans pour l'autonomie.",
  },
  {
    t: 'reg',
    q: 'Lesquelles sont des compétences spécifiques au PA20 (autonomie) ?',
    o: [
      'Évoluer en autonomie',
      'Planifier la plongée en fonction des consignes du DP',
      'Être attentif au matériel de ses équipiers',
      'Communiquer avec le GP',
    ],
    c: [0, 1, 2],
    e: 'PA20 : être attentif au matériel de ses équipiers, évoluer en autonomie, planifier selon les consignes du DP, intervenir et porter assistance à un plongeur en difficulté. « Communiquer avec le GP » est une compétence du PE40.',
  },
  {
    t: 'reg',
    q: 'Après le Niveau 2, quelles formations peux-tu envisager ?',
    o: ['PA40 ou N3 complet', 'RIFAP', 'PSC1', 'Directeur de plongée'],
    c: [0, 1, 2],
    e: 'Et ensuite : PA40 ou N3 complet, E1, mais aussi PB1, PA1, RIFAP, PSC1...',
  },
  {
    t: 'reg',
    q: 'Dans ton cours, quel matériel fait partie de ton « matériel habituel » (déjà utilisé en plongée encadrée) ?',
    o: [
      'Bloc avec son détendeur et son manomètre',
      'Gilet stabilisateur',
      'Parachute de signalisation',
      'Ordinateur',
    ],
    c: [0, 1],
    e: "Matériel habituel : bloc + détendeur + manomètre, et gilet (pour rejoindre la surface et s'y maintenir). L'ordinateur, le parachute et le détendeur de secours sont présentés comme les nouveautés de l'autonomie.",
  },
  {
    t: 'reg',
    q: 'Quelles sont les « nouveautés de l’autonomie » côté matériel ?',
    o: [
      'Un ordinateur (ou tables MN90 avec montre et profondimètre)',
      'Un parachute de signalisation',
      'Un détendeur de secours',
      'Une lampe',
    ],
    c: [0, 1, 2],
    e: 'Gérer sa remontée (ordinateur ou tables + montre + profondimètre), se signaler (parachute), assister son binôme (détendeur de secours).',
  },
  {
    t: 'reg',
    q: 'À quoi sert le détendeur de secours en autonomie ?',
    o: [
      'À assister son binôme',
      'À gonfler le parachute uniquement',
      'À remplacer le manomètre',
      'À calculer ses paliers',
    ],
    c: [0],
    e: 'Les nouveautés de l’autonomie : assister (détendeur de secours), gérer sa remontée (ordinateur / tables), se signaler (parachute).',
  },
]

/* ================= QUESTIONS OUVERTES =================
   r = réponse modèle, k = éléments attendus [libellé, variantes...], n = nombres attendus,
   min = nombre d'éléments k suffisants (sinon tous) */

const STATIC_OPEN: OpenQuestion[] = [
  /* ---- PHYSIQUE ---- */
  {
    t: 'phy',
    q: 'Donne la formule de la pression absolue.',
    r: 'P absolue = P atmosphérique + P relative',
    k: [
      ['atmosphérique', 'atmospherique', 'atm'],
      ['relative', 'hydrostatique', 'rel'],
    ],
  },
  {
    t: 'phy',
    q: 'Quelle est la pression atmosphérique au niveau de la mer ?',
    r: '1 bar',
    n: [1],
    k: [['bar']],
  },
  {
    t: 'phy',
    q: 'De combien augmente la pression relative quand on descend ?',
    r: '1 bar tous les 10 mètres (P relative = profondeur / 10)',
    n: [1, 10],
  },
  {
    t: 'phy',
    q: 'À quelle profondeur la pression double-t-elle par rapport à la surface ? Et à quelle profondeur double-t-elle à nouveau ?',
    r: 'À 10 m (2 bars), puis à 30 m (4 bars)',
    n: [10, 30],
  },
  {
    t: 'phy',
    q: 'Pourquoi faut-il être particulièrement vigilant entre 10 m et la surface ?',
    r: "Parce que c'est là que la pression varie le plus en proportion (elle double entre 0 et 10 m). Risque de barotraumatismes. C'est aussi la zone des paliers.",
    k: [
      [
        'la pression double / varie le plus',
        'double',
        'varie',
        'variation',
        'x2',
        'x 2',
      ],
      ['barotraumatismes ou paliers', 'barotraum', 'palier'],
    ],
  },
  {
    t: 'phy',
    q: "Énonce le principe d'Archimède.",
    r: 'Tout corps plongé dans un fluide reçoit de la part de celui-ci une poussée verticale, dirigée de bas en haut, égale au poids du volume de fluide déplacé.',
    k: [
      ['fluide', 'fluide', 'liquide', 'eau'],
      ['de bas en haut', 'bas en haut', 'vers le haut', 'verticale'],
      ['poids', 'poids'],
      ['volume déplacé', 'deplace'],
    ],
  },
  {
    t: 'phy',
    q: 'Donne la formule du poids apparent.',
    r: "Poids apparent = poids réel − poussée d'Archimède",
    k: [
      ['poids réel', 'reel'],
      ["poussée d'Archimède", 'archimede', 'poussee'],
    ],
  },
  {
    t: 'phy',
    q: 'Sur quoi agit la ceinture de plomb ? Et le gilet stabilisateur ?',
    r: "Le plomb agit sur le poids réel. Le gilet agit sur la poussée d'Archimède (le volume).",
    k: [
      ['poids réel', 'poids reel', 'reel'],
      ["poussée d'Archimède", 'archimede', 'volume'],
    ],
  },
  {
    t: 'phy',
    q: 'À quelle profondeur et dans quel état de gilet un plongeur bien lesté doit-il être stabilisé ?',
    r: 'À 3 m, gilet totalement vide',
    n: [3],
    k: [['gilet vide', 'vide', 'purge', 'degonfle', 'sans air']],
  },
  {
    t: 'phy',
    q: 'Énonce la loi de Boyle-Mariotte.',
    r: "À température constante, le volume d'un gaz varie de manière inversement proportionnelle à la pression absolue à laquelle il est soumis. P × V = constante.",
    k: [
      ['température constante', 'temperature'],
      ['volume', 'volume'],
      ['pression', 'pression'],
      ['inversement proportionnel', 'invers', 'pv', 'p x v', 'p*v', 'pxv'],
    ],
  },
  {
    t: 'phy',
    q: "Pourquoi ne faut-il jamais donner de l'air à un apnéiste ?",
    r: "L'air inspiré au fond se dilate à la remontée (Boyle-Mariotte). L'apnéiste ne l'expire pas : risque de surpression pulmonaire (barotraumatisme).",
    k: [
      [
        "l'air se dilate",
        'dilat',
        'augmente de volume',
        'volume augmente',
        'gonfle',
      ],
      [
        'surpression pulmonaire / barotraumatisme',
        'surpression',
        'barotraum',
        'poumon',
        'pulmonaire',
      ],
    ],
    min: 1,
  },
  {
    t: 'phy',
    q: "Qu'est-ce que l'autonomie d'un plongeur ? À quelle pression commence la réserve ?",
    r: "Le temps d'immersion avant de passer sur réserve. Réserve = 50 bars.",
    n: [50],
    k: [['temps', 'temps', 'duree']],
  },
  {
    t: 'phy',
    q: "Cite les facteurs dont dépend l'autonomie en air.",
    r: "La quantité d'air dans la bouteille, la profondeur, la consommation du plongeur (froid, stress...), son expérience et son entraînement.",
    k: [
      ["quantité d'air", 'quantite', 'air', 'bouteille', 'volume'],
      ['profondeur', 'profondeur'],
      [
        'consommation',
        'consommation',
        'conso',
        'froid',
        'stress',
        'experience',
        'entrainement',
      ],
    ],
  },
  {
    t: 'phy',
    q: 'Énonce la loi de Henry.',
    r: "À température constante et à saturation, la quantité de gaz dissous dans un liquide est proportionnelle à la pression qu'exerce ce gaz sur le liquide.",
    k: [
      ['température constante', 'temperature'],
      ['gaz dissous', 'dissou', 'dissolution', 'dissout'],
      ['proportionnelle', 'proportionnel'],
      ['pression', 'pression'],
    ],
  },
  {
    t: 'phy',
    q: 'Que doit faire le plongeur pour éviter une mauvaise désaturation ?',
    r: 'Utiliser un moyen de décompression, respecter la vitesse de remontée, réaliser les paliers. Et planifier la plongée avant.',
    k: [
      [
        'moyen de décompression',
        'decompression',
        'ordinateur',
        'ordi',
        'table',
      ],
      ['vitesse de remontée', 'vitesse'],
      ['paliers', 'palier'],
    ],
  },
  {
    t: 'phy',
    q: 'Quelle est la PpO₂ limite maximale tolérée pour de courtes expositions ?',
    r: '1,6 bar',
    n: [1.6],
  },
  {
    t: 'phy',
    q: "Quelle est la PpN₂ maximale tolérée à l'air, et à quelle profondeur correspond-elle ?",
    r: '5,6 bars, soit 60 m',
    n: [5.6, 60],
  },

  /* ---- RÉGLEMENTATION (source : cours club « PN2 / Théorie – Cadre réglementaire », 2026-2027) ---- */
  {
    t: 'reg',
    q: 'Que délègue le ministère des Sports à la FFESSM, et en échange de quoi ?',
    r: "Une partie de ses missions de service public (délégation de service public), en échange d'une aide humaine, technique et financière.",
    k: [
      ['service public / missions', 'service public', 'mission'],
      ['aide humaine, technique, financière', 'humain', 'technique', 'financ'],
    ],
  },
  {
    t: 'reg',
    q: 'Pour quoi interagit-on avec les collectivités territoriales ? Cite au moins 2 éléments.',
    r: 'Les autorisations, les subventions et la mise à disposition de moyens.',
    min: 2,
    k: [
      ['autorisations', 'autoris'],
      ['subventions', 'subvention'],
      ['mise à disposition de moyens', 'moyens', 'disposition'],
    ],
  },
  {
    t: 'reg',
    q: 'Que signifie FFESSM ? Donne son année de création et sa ville de siège.',
    r: "Fédération Française d'Études et de Sports Sous-Marins. Créée en 1955, siège à Marseille.",
    n: [1955],
    k: [
      [
        'études et sports sous-marins',
        'etudes',
        'sports sous-marins',
        'sous-marin',
      ],
      ['Marseille', 'marseille'],
    ],
  },
  {
    t: 'reg',
    q: 'Quel est le statut juridique de la FFESSM ?',
    r: 'Une association loi 1901, délégataire de service public.',
    n: [1901],
    k: [
      ['association', 'association'],
      ['délégataire de service public', 'service public', 'delegat'],
    ],
  },
  {
    t: 'reg',
    q: 'Cite les organes déconcentrés de la FFESSM.',
    r: 'Les comités régionaux / interrégionaux (17), les comités départementaux (90), les clubs affiliés et structures commerciales agréées (SCA).',
    min: 3,
    k: [
      ['comités régionaux', 'regional', 'region'],
      ['comités départementaux / codep', 'departement', 'codep'],
      ['clubs', 'club'],
      ['structures commerciales agréées (SCA)', 'commercial', 'sca'],
    ],
  },
  {
    t: 'reg',
    q: 'Cite au moins 3 commissions spécialisées de la FFESSM.',
    r: 'Par exemple : plongée sous-marine, apnée, nage avec palmes, environnement et biologie, archéologie, photo vidéo, hockey, plongée souterraine, pêche sous-marine, plongée sportive en piscine, orientation, randosub...',
    min: 3,
    k: [
      ['plongée sous-marine', 'plongee sous-marine', 'technique'],
      ['apnée / plongée libre', 'apnee', 'plongee libre'],
      ['nage avec palmes', 'nage avec palmes', 'nap'],
      ['environnement et biologie', 'bio', 'environnement'],
      ['archéologie', 'archeo'],
      ['photo vidéo', 'photo', 'video'],
      ['hockey subaquatique', 'hockey'],
      ['plongée souterraine', 'souterrain'],
      ['pêche sous-marine', 'peche'],
      ['plongée sportive en piscine', 'piscine', 'psp'],
      ['nage en eau vive', 'eau vive'],
      ['tir sur cible', 'tir'],
      ['orientation', 'orientation'],
      ['randosub', 'randosub'],
      ['sirènes & tritons', 'sirene', 'triton'],
    ],
  },
  {
    t: 'reg',
    q: "Qu'est-ce que le MFT, et à quoi te sert-il ?",
    r: "Le Manuel de formation technique. C'est la référence pour les attendus à l'examen et en fin de formation, et pour les pré-requis. Bien vérifier sa date de modification.",
    k: [
      ['manuel de formation technique', 'manuel', 'formation technique'],
      [
        'attendus / examen / pré-requis',
        'examen',
        'attendu',
        'requis',
        'reference',
      ],
    ],
  },
  {
    t: 'reg',
    q: 'À quels brevets CMAS correspondent le Niveau 1 et le Niveau 2 ?',
    r: 'Niveau 1 → CMAS 1 étoile. Niveau 2 → CMAS 2 étoiles.',
    n: [1, 2],
    k: [['CMAS / étoiles', 'cmas', 'etoile', '*']],
  },
  {
    t: 'reg',
    q: 'Quelle est la période de validité de la licence fédérale ? Qui la délivre ?',
    r: "Du 15 septembre au 31 décembre de l'année suivante. Elle est délivrée par un club.",
    n: [15, 31],
    k: [
      ['septembre → décembre', 'septembre', 'sept'],
      ['club', 'club'],
    ],
  },
  {
    t: 'reg',
    q: 'À partir de quel âge prend-on une licence Jeune ? Et une licence Adulte ?',
    r: 'Jeune à partir de 12 ans, Adulte à partir de 16 ans.',
    n: [12, 16],
  },
  {
    t: 'reg',
    q: 'Cite au moins 3 choses incluses dans la licence fédérale.',
    r: 'Participation aux formations et passage de brevets, participation aux activités et compétitions fédérales, participation aux différents organes, assurance responsabilité civile (RC), permis pêche.',
    min: 3,
    k: [
      ['formations / brevets', 'formation', 'brevet'],
      ['activités / compétitions', 'activite', 'competition', 'rencontre'],
      ['organes / élections', 'organe', 'election', 'vote'],
      ['responsabilité civile', 'responsabilite civile', 'rc'],
      ['permis pêche', 'peche'],
    ],
  },
  {
    t: 'reg',
    q: "Qu'est-ce que la responsabilité civile ? Est-elle obligatoire ?",
    r: 'La responsabilité des dommages causés involontairement à autrui (négligence, imprudence). Elle est obligatoire, et incluse dans la licence.',
    k: [
      ['dommages causés à autrui', 'autrui', 'tiers', 'quelqu', 'autre'],
      ['involontaire', 'involontaire', 'negligence', 'imprudence'],
      ['obligatoire', 'obligatoire', 'oui'],
    ],
  },
  {
    t: 'reg',
    q: 'Quels sont les 3 éléments nécessaires pour engager la responsabilité civile ? Donne un exemple.',
    r: 'Une victime (un camarade), un dommage ou préjudice (son masque abîmé) et un lien entre les deux (tu as posé ton bloc dessus).',
    k: [
      ['victime', 'victime'],
      ['dommage / préjudice', 'dommage', 'prejudice'],
      ['lien', 'lien', 'cause'],
    ],
  },
  {
    t: 'reg',
    q: "Quelle est la différence entre la responsabilité civile et l'assurance individuelle ?",
    r: "La RC (obligatoire, incluse dans la licence) couvre les dommages causés involontairement à autrui. L'assurance individuelle (facultative, en plus) te couvre toi, par exemple pour tes dommages corporels sans tiers responsable ou l'annulation d'un voyage.",
    k: [
      ['RC = dommages à autrui', 'autrui', 'tiers', 'autre'],
      [
        'individuelle = facultative / pour soi',
        'facultati',
        'toi',
        'soi',
        'moi',
        'corporel',
      ],
    ],
  },
  {
    t: 'reg',
    q: 'Tu dépasses tes prérogatives en plongée autonome. Es-tu assuré ? Pourquoi ?',
    r: "Non. C'est une infraction à la loi (code pénal) : aucune assurance n'est possible.",
    k: [
      ['non / pas d’assurance', 'non', 'pas assur', 'aucune'],
      ['infraction / code pénal', 'infraction', 'penal', 'loi'],
    ],
  },
  {
    t: 'reg',
    q: 'Que signifie CACI ? Quelle est sa durée de validité ?',
    r: "Certificat d'absence de contre-indication. Valable 1 an, validité interrompue en cas d'accident ou d'éléments médicaux nouveaux.",
    n: [1],
    k: [['contre-indication', 'contre-indication', 'contre indication']],
  },
  {
    t: 'reg',
    q: 'Dans quels cas la validité du CACI est-elle interrompue avant 1 an ?',
    r: "En cas d'accident ou d'éléments médicaux nouveaux.",
    k: [
      ['accident', 'accident'],
      ['éléments médicaux nouveaux', 'nouveau', 'medical', 'maladie', 'sante'],
    ],
  },
  {
    t: 'reg',
    q: 'Cite au moins 3 exemples de contre-indications à la plongée.',
    r: 'Certains traitements, grossesse, diabète, problèmes cardio, pneumo, neuro, hémato, ORL, ophtalmo.',
    min: 3,
    k: [
      ['traitements', 'traitement', 'medicament'],
      ['grossesse', 'grossesse', 'enceinte'],
      ['diabète', 'diabet'],
      ['cardio', 'cardi', 'coeur'],
      ['pneumo', 'pneumo', 'poumon', 'asthme'],
      ['neuro', 'neuro'],
      ['hémato', 'hemato', 'sang'],
      ['ORL', 'orl', 'oreille', 'sinus'],
      ['ophtalmo', 'ophtalmo', 'yeux', 'oeil'],
    ],
  },
  {
    t: 'reg',
    q: "Quelles sont les prérogatives d'un plongeur Niveau 2 ?",
    r: "PE40 : plongée d'exploration encadrée jusqu'à 40 m. PA20 : en autonomie jusqu'à 20 m. Toujours sous la responsabilité d'un DP.",
    n: [40, 20],
    k: [
      ['encadré', 'encadr', 'pe'],
      ['autonome', 'autonom', 'pa'],
    ],
  },
  {
    t: 'reg',
    q: 'Quelles aptitudes donne le Niveau 1 ?',
    r: "PE20 : plongée encadrée jusqu'à 20 m. Pas d'autonomie.",
    n: [20],
    k: [['encadré', 'encadr', 'pe']],
  },
  {
    t: 'reg',
    q: 'Définis une palanquée.',
    r: 'Un groupe de plongeurs évoluant ensemble selon les mêmes paramètres : profondeur, trajet, durée.',
    k: [
      ['groupe', 'groupe', 'plongeurs', 'ensemble'],
      ['profondeur', 'profondeur'],
      ['trajet', 'trajet', 'parcours', 'itineraire'],
      ['durée', 'duree', 'temps'],
    ],
  },
  {
    t: 'reg',
    q: 'Qui est le DP et quel est son rôle ?',
    r: "Le directeur de plongée. Il est responsable de l'organisation et de la sécurité de la plongée, et en fixe les paramètres.",
    k: [
      ['directeur de plongée', 'directeur'],
      ['organisation / sécurité', 'organis', 'securite'],
      ['fixe les paramètres', 'parametre', 'fixe'],
    ],
    min: 2,
  },
  {
    t: 'reg',
    q: 'Combien de plongeurs N2 dans une palanquée autonome (PA20) ? Et en plongée encadrée à 40 m (PE40) ?',
    r: 'PA20 : 2 ou 3 plongeurs. PE40 : de 1 à 4 plongeurs, plus le guide.',
    n: [3, 4],
  },
  {
    t: 'reg',
    q: "Quelles sont les conditions d'accès à la formation Niveau 2 ?",
    r: "N1 validé avec 4 plongées en milieu naturel, licence fédérale en cours de validité et CACI à jour. Âge : 15 ans minimum pour l'examen du N2 complet, 16 ans pour l'autonomie.",
    n: [4],
    k: [
      ['Niveau 1', 'niveau 1', 'n1'],
      ['licence', 'licence'],
      ['CACI / certificat médical', 'caci', 'certificat', 'medical'],
    ],
  },
  {
    t: 'reg',
    q: "Quel âge minimum pour l'examen du N2 complet ? Et pour l'autonomie ?",
    r: "15 ans pour l'examen du N2 complet, 16 ans pour l'autonomie.",
    n: [15, 16],
  },
  {
    t: 'reg',
    q: 'Cite au moins 2 compétences spécifiques au PA20 (autonomie).',
    r: 'Être attentif au matériel de ses équipiers, évoluer en autonomie, planifier la plongée en fonction des consignes du DP, intervenir et porter assistance à un plongeur en difficulté.',
    min: 2,
    k: [
      ['attentif au matériel des équipiers', 'materiel', 'equipier'],
      ['évoluer en autonomie', 'autonom', 'evoluer'],
      ['planifier selon les consignes du DP', 'planifi', 'consigne'],
      ['porter assistance', 'assist', 'difficulte', 'intervenir'],
    ],
  },
  {
    t: 'reg',
    q: 'Que peux-tu préparer après le Niveau 2 ?',
    r: 'PA40 ou N3 complet, E1, mais aussi PB1, PA1, RIFAP, PSC1...',
    min: 2,
    k: [
      ['PA40', 'pa40', 'pa 40'],
      ['N3', 'n3', 'niveau 3'],
      ['E1', 'e1', 'initiateur'],
      ['RIFAP', 'rifap'],
      ['PSC1', 'psc1', 'psc'],
      ['PB1', 'pb1'],
      ['PA1', 'pa1'],
    ],
  },
  {
    t: 'reg',
    q: 'Quel est ton « matériel habituel », déjà utilisé en plongée encadrée ?',
    r: "Un bloc avec son détendeur et son manomètre, et un gilet stabilisateur (pour rejoindre la surface et s'y maintenir).",
    k: [
      ['bloc / bouteille', 'bloc', 'bouteille'],
      ['détendeur', 'detendeur'],
      ['manomètre', 'manometre', 'mano'],
      ['gilet', 'gilet', 'stab'],
    ],
  },
  {
    t: 'reg',
    q: 'Quelles sont les nouveautés de l’autonomie côté matériel, et à quoi sert chaque élément ?',
    r: 'Un ordinateur (ou tables MN90 + montre + profondimètre) pour gérer sa remontée, un parachute pour se signaler, un détendeur de secours pour assister son binôme.',
    k: [
      ['ordinateur / tables', 'ordinateur', 'ordi', 'table'],
      ['parachute', 'parachute'],
      ['détendeur de secours / octopus', 'secours', 'octopus', 'octo'],
    ],
  },
]

/* ================= POOLS ================= */

// A pool entry is either a fixed question or a generator (calculations whose
// values change every time); realize() turns it into a question.
export type Entry<Q> = Q | { t: ThemeId; gen: () => Q }

export const realize = <Q>(e: Entry<Q>): Q =>
  typeof e === 'object' && e !== null && 'gen' in e ? e.gen() : e

export const QCM: Entry<QcmQuestion>[] = [...STATIC_QCM, ...ACC_QCM, ...QCM_CALC]
export const OPEN: Entry<OpenQuestion>[] = [...STATIC_OPEN, ...ACC_OPEN, ...OPEN_CALC]

/* ================= CORRECTION DES QUESTIONS OUVERTES ================= */

export type Verdict = 'ok' | 'mid' | 'ko'

export interface GradeItem {
  label: string
  hit: boolean
  num?: boolean
}

// Lowercase, strip accents and apostrophes so "Poussée d'Archimède" matches "poussee d archimede"
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, ' ')
    .replace(/×/g, ' x ')
    .replace(/\s+/g, ' ')
    .trim()

// Short keywords (rc, pa, n1...) must match a whole word, longer ones can be substrings
const hasAlt = (text: string, alt: string) => {
  const a = norm(alt)
  if (a.length <= 3) {
    const escaped = a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text)
  }
  return text.includes(a)
}

// "3 000" -> 3000, "2,5" -> 2.5
const numbersIn = (raw: string) =>
  (raw.replace(/(\d)\s(?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map(
    (x) => parseFloat(x.replace(',', '.'))
  )

export const gradeOpen = (
  q: OpenQuestion,
  answer: string
): { verdict: Verdict; items: GradeItem[] } => {
  const text = norm(answer)
  const nums = numbersIn(answer)
  const numItems: GradeItem[] = (q.n || []).map((v) => {
    const tol = q.tol ?? Math.max(0.01, Math.abs(v) * 0.02)
    return {
      label: String(v).replace('.', ','),
      hit: nums.some((x) => Math.abs(x - v) <= tol),
      num: true,
    }
  })
  const keyItems: GradeItem[] = (q.k || []).map((g) => ({
    label: g[0]!,
    hit: g.some((a) => hasAlt(text, a)),
  }))
  const items = [...numItems, ...keyItems]
  const numOk = numItems.every((i) => i.hit)
  const keyHits = keyItems.filter((i) => i.hit).length
  const keyOk = q.min ? keyHits >= q.min : keyHits === keyItems.length
  let verdict: Verdict =
    numOk && keyOk ? 'ok' : items.some((i) => i.hit) ? 'mid' : 'ko'
  if (!answer.trim()) verdict = 'ko'
  return { verdict, items }
}
