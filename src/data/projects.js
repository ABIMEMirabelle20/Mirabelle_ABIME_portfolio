// Projets de la section "Projets". L'ordre du tableau est l'ordre d'affichage ;
// tous les projets ont la même importance.
//
// Champs :
//   id, theme     couleur du projet : 'wine', 'pink', 'plum' ou 'lemon'
//   status        'development' pour un projet en cours (identité "en développement")
//   category      catégorie affichée dans l'archive { fr, en }
//   title         "Nom : précision" (le nom court est affiché en grand)
//   tagline, description   textes { fr, en }
//   year          année, ou null (un projet en développement affiche son état à la place)
//   stack         technologies
//   image         capture d'écran importée (ou null : un aperçu en préparation s'affiche)
//   github, demo  liens (ou null : le bouton n'apparaît pas)
//   problem, role, result   optionnels { fr, en } ou null (non affichés si null)

import numera from '../assets/projects/numera.webp';
import niceCreation from '../assets/projects/nice-creation.webp';

const projects = [
  {
    id: 'eri',
    theme: 'plum',
    status: 'development',
    category: { fr: 'Plateforme', en: 'Platform' },
    problem: null,
    role: null,
    result: null,
    title: 'Èrí : plateforme mobile-first pour artisans et indépendants béninois',
    tagline: {
      fr: 'Chaque savoir-faire devient une preuve visible.',
      en: 'Every skill becomes visible proof.',
    },
    description: {
      fr: "Èrí est une plateforme mobile-first pour les artisans et indépendants béninois. Un profil réunit une galerie de réalisations, des avis clients vérifiés par lien d’invitation et un score de fiabilité lisible en un coup d’œil, avec une présentation rédigée avec l’aide de l’IA. Le but : faire trouver les bons professionnels, pas seulement les lister. Aujourd’hui, c’est un projet front-end de démonstration : 9 écrans, 8 artisans fictifs (Cotonou, Calavi, Porto-Novo), des comptes, profils, avis et invitations enregistrés localement sur l’appareil, et une IA simulée par des modèles de texte. Prochaine étape : Supabase pour l’authentification, la base de données et les photos, et un vrai modèle de langage appelé depuis une fonction serveur.",
      en: 'Èrí is a mobile-first platform for Beninese craftspeople and freelancers. A profile brings together a gallery of their work, customer reviews verified through an invitation link and a reliability score readable at a glance, with a presentation written with the help of AI. The goal: help people find the right professionals, not just list them. Today it is a front-end demonstration project: 9 screens, 8 fictional craftspeople (Cotonou, Calavi, Porto-Novo), accounts, profiles, reviews and invitations stored locally on the device, and an AI simulated with text templates. Next step: Supabase for authentication, the database and photos, and a real language model called from a server function.',
    },
    year: null,
    stack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'React Router', 'Lucide React', 'SVG', 'localStorage'],
    image: null,
    github: null,
    demo: null,
  },

  {
    id: 'agritech-benin',
    theme: 'lemon',
    status: 'development',
    category: { fr: 'IA et agriculture', en: 'AI and agriculture' },
    problem: null,
    role: null,
    result: null,
    title: 'AgriTech Bénin : l’IA au service des agriculteurs',
    tagline: {
      fr: 'L’IA au service de l’agriculture béninoise.',
      en: 'AI in service of Beninese agriculture.',
    },
    description: {
      fr: "Un projet qui explore comment l’intelligence artificielle peut soutenir l’agriculture au Bénin. L’idée : analyser des photos de plants de tomate pour aider à repérer d’éventuelles maladies, puis, à terme, donner des conseils utiles aux agriculteurs. La vision à long terme : rendre la solution accessible grâce à des interactions simples et, potentiellement, à un support des langues locales. Né lors du hackathon de l’événement IndabaX Bénin, le projet est en développement.",
      en: 'A project exploring how artificial intelligence can support agriculture in Benin. The idea: analyze photos of tomato plants to help identify possible diseases and, eventually, give farmers useful guidance. The longer-term vision: make the solution accessible through simple interactions and, potentially, local-language support. Born at the IndabaX Bénin hackathon, the project is in development.',
    },
    year: null,
    stack: ['React', 'Vite', 'JavaScript', 'CSS', 'TensorFlow.js', 'MobileNetV2', 'Keras', 'localStorage'],
    image: null,
    github: null,
    demo: null,
  },

  {
    id: 'money-map',
    theme: 'wine',
    status: 'development',
    category: { fr: 'Finance personnelle', en: 'Personal finance' },
    problem: null,
    role: null,
    result: null,
    title: 'Money Map : gestion de finances personnelles',
    tagline: {
      fr: 'Comprendre, organiser et suivre ses finances.',
      en: 'Understand, organize and track your finances.',
    },
    description: {
      fr: "Money Map est une application de gestion de finances personnelles qui aide à mieux comprendre, organiser et suivre son argent. Elle rend la gestion financière plus claire grâce à une interface intuitive, au suivi des dépenses, à l’organisation des finances et à des visualisations utiles. Le projet est en développement : l’interface fonctionne pour l’instant avec des données de démonstration.",
      en: 'Money Map is a personal finance management application that helps people better understand, organize and track their money. It makes financial management clearer through an intuitive interface, expense tracking, financial organization and useful visual insights. The project is in development: the interface currently runs on demonstration data.',
    },
    year: null,
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Lucide React'],
    image: null,
    github: null,
    demo: null,
  },

  {
    id: 'perso-3',
    theme: 'pink',
    category: { fr: 'Jeu', en: 'Game' },
    problem: null,
    role: null,
    result: null,
    title: 'Numera : jeu de devinette',
    tagline: {
      fr: 'Plus vous approchez, plus ça chauffe.',
      en: 'The closer you get, the hotter it gets.',
    },
    description: {
      fr: "Mini-jeu de devinette avec un radar de proximité animé (du cyan froid à l'or brûlant), 4 niveaux de difficulté, sons générés via Web Audio API et score persistant en local.",
      en: 'A number-guessing game with an animated proximity radar (cold cyan to hot gold), 4 difficulty levels, sounds generated via the Web Audio API, and a locally persisted score.',
    },
    year: '2026',
    stack: ['React', 'Vite', 'Web Audio API', 'CSS3'],
    image: numera,
    github: 'https://github.com/ABIMEMirabelle20/number-guess-game',
    demo: 'https://number-guess-game-green-sigma.vercel.app/',
  },

  {
    id: 'perso-4',
    theme: 'plum',
    category: { fr: 'Site vitrine', en: 'Showcase site' },
    problem: null,
    role: null,
    result: null,
    title: 'Nice Crochet : site vitrine',
    tagline: {
      fr: 'Chaque maille a son mot à dire.',
      en: 'Every stitch has something to say.',
    },
    description: {
      fr: "Site vitrine conçu pour une marque de crochet artisanal, où chaque collection raconte une histoire : pièces en édition limitée, commandes sur-mesure suivies pas à pas, et un parcours de formation en ligne pensé pour transmettre le geste, pas seulement le vendre.",
      en: 'A showcase site built for a handmade crochet brand, where every collection tells a story: limited-edition pieces, made-to-order commissions tracked step by step, and an online training path designed to pass on the craft, not just sell it.',
    },
    year: '2026',
    stack: ['React', 'Vite', 'JS', 'CSS'],
    image: niceCreation,
    github: 'https://github.com/ABIMEMirabelle20/Site_Nice_Crochet.git',
    demo: 'https://site-nice-crochet.vercel.app/',
  },
];

export default projects;