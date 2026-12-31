export type ServiceIcon = "mobile" | "web" | "app" | "erp" | "cart" | "code";

export type ServiceInfo = {
  icon: ServiceIcon;
  /** Une phrase, affichée sur l'accueil et sous le titre de la page. */
  description: string;
  /** Page de l'expertise : la définition, puis le détail. */
  question: string;
  intro: string[];
  offers: { title: string; text: string }[];
  audience: string[];
  faq: { question: string; answer: string }[];
};

// Textes de chaque expertise, par slug de catégorie. Un slug inconnu reçoit FALLBACK.
const SERVICES: Record<string, ServiceInfo> = {
  "developpement-mobile": {
    icon: "mobile",
    description: "Applications iOS et Android performantes, pensées pour vos utilisateurs.",
    question: "Une application mobile, c’est quoi ?",
    intro: [
      "C’est un logiciel que vos clients ou vos équipes installent sur leur téléphone, depuis l’App Store ou Google Play. Il s’ouvre d’un geste, sans passer par un navigateur.",
      "Une application peut utiliser ce que le téléphone sait faire : appareil photo, localisation, notifications, et même fonctionner sans connexion. Elle convient surtout aux services que l’on utilise souvent.",
    ],
    offers: [
      { title: "iOS et Android", text: "Une application disponible sur iPhone comme sur les téléphones Android." },
      { title: "Parcours et écrans", text: "Des maquettes à valider avant le développement, pour que chaque action soit simple à trouver." },
      { title: "Notifications", text: "Un rappel, une commande prête, un message : l’information arrive au bon moment." },
      { title: "Connexion à vos outils", text: "L’application échange ses données avec votre site, votre ERP ou votre base existante." },
      { title: "Publication", text: "La préparation et l’envoi de l’application sur les stores, puis ses mises à jour." },
    ],
    audience: [
      "Vos clients reviennent souvent et vous voulez leur simplifier la vie.",
      "Vos équipes travaillent sur le terrain, loin d’un ordinateur.",
      "Vous avez une idée de service qui n’a de sens que sur un téléphone.",
    ],
    faq: [
      { question: "Application mobile ou site web ?", answer: "Un site suffit pour être trouvé et présenter votre activité. Une application se justifie quand on l’utilise régulièrement, ou quand elle a besoin des fonctions du téléphone." },
      { question: "Faut-il développer deux applications, iOS et Android ?", answer: "Pas forcément. Une grande partie du code peut souvent être partagée entre les deux. Nous choisissons l’approche avec vous, selon les fonctions attendues." },
      { question: "Que se passe-t-il après la publication ?", answer: "Les téléphones et les stores évoluent, une application doit donc être mise à jour. Nous pouvons assurer ce suivi et ajouter des fonctions au fil du temps." },
    ],
  },
  "creation-de-sites-web": {
    icon: "web",
    description: "Sites vitrines rapides, responsives et optimisés pour le référencement.",
    question: "Un site vitrine, c’est quoi ?",
    intro: [
      "C’est l’adresse de votre entreprise sur internet. Un visiteur y comprend en quelques secondes ce que vous faites, pour qui, et comment vous joindre.",
      "Un bon site vitrine s’affiche vite, se lit aussi bien sur un téléphone que sur un grand écran, et aide les moteurs de recherche à comprendre votre activité.",
    ],
    offers: [
      { title: "Design sur mesure", text: "Une mise en page construite autour de votre image, pas un modèle que l’on retrouve ailleurs." },
      { title: "Tous les écrans", text: "Le site s’adapte au téléphone, à la tablette et à l’ordinateur." },
      { title: "Référencement", text: "Une structure, des titres et une vitesse d’affichage qui facilitent votre présence sur Google." },
      { title: "Contenu modifiable", text: "Un espace d’administration pour mettre à jour vos textes et vos images vous-même." },
      { title: "Prise de contact", text: "Formulaire, téléphone, plan d’accès : le visiteur sait toujours quoi faire ensuite." },
    ],
    audience: [
      "Vous n’avez pas encore de site et vos clients vous cherchent en ligne.",
      "Votre site actuel est lent, daté ou difficile à lire sur un téléphone.",
      "Vous voulez recevoir des demandes, pas seulement être présent.",
    ],
    faq: [
      { question: "Que dois-je préparer ?", answer: "Votre logo, quelques photos et une idée de ce que vous voulez dire suffisent pour commencer. Nous vous aidons ensuite à organiser le contenu." },
      { question: "Pourrai-je modifier le site moi-même ?", answer: "Oui, si vous le souhaitez. Nous prévoyons alors un espace d’administration et nous vous montrons comment l’utiliser." },
      { question: "Mon site sera-t-il premier sur Google ?", answer: "Personne ne peut le garantir. Un site rapide, clair et bien structuré vous donne de bonnes bases, et le reste dépend de votre contenu et de vos concurrents." },
    ],
  },
  "applications-web": {
    icon: "app",
    description: "Plateformes et outils métier sur mesure, accessibles partout.",
    question: "Une application web, c’est quoi ?",
    intro: [
      "C’est un logiciel qui s’utilise dans un navigateur, sans rien installer. Là où un site vitrine se consulte, une application web sert à travailler : on s’y connecte, on saisit, on suit, on valide.",
      "Elle remplace souvent des fichiers Excel, des e-mails et des outils qui ne se parlent pas. Tout le monde travaille sur la même information, au bureau comme à distance.",
    ],
    offers: [
      { title: "Outils internes", text: "Suivi de dossiers, plannings, demandes : un outil calqué sur votre façon de travailler." },
      { title: "Espaces clients", text: "Vos clients se connectent pour suivre leurs demandes, leurs documents ou leurs commandes." },
      { title: "Tableaux de bord", text: "Vos chiffres importants réunis sur un écran et tenus à jour." },
      { title: "Comptes et droits", text: "Chacun accède à ce qui le concerne, et seulement à cela." },
      { title: "Connexions", text: "L’application échange avec les logiciels que vous utilisez déjà, quand ils le permettent." },
    ],
    audience: [
      "Une tâche importante repose sur un fichier que tout le monde modifie.",
      "Vous payez plusieurs logiciels et aucun ne correspond vraiment à votre métier.",
      "Vous voulez proposer un service en ligne à vos propres clients.",
    ],
    faq: [
      { question: "Quelle différence avec un site web ?", answer: "Un site présente, une application fait. Dès que l’on se connecte pour créer, modifier ou suivre quelque chose, on parle d’application web." },
      { question: "Fonctionne-t-elle sur un téléphone ?", answer: "Oui, depuis le navigateur du téléphone. Nous adaptons les écrans aux usages mobiles dès la conception." },
      { question: "Peut-on commencer petit ?", answer: "C’est même conseillé. Une première version avec l’essentiel permet de l’utiliser vite, puis de l’enrichir selon vos retours." },
    ],
  },
  "solutions-erp": {
    icon: "erp",
    description: "Ventes, stocks et finances centralisés dans un seul outil de gestion.",
    question: "Un ERP, c’est quoi ?",
    intro: [
      "ERP est l’abréviation d’Enterprise Resource Planning, ou progiciel de gestion intégré. Concrètement, c’est un seul logiciel pour gérer toute l’entreprise : ventes, achats, stocks, facturation, finances.",
      "Chaque information n’est saisie qu’une fois. Quand une vente est enregistrée, le stock baisse, la facture se prépare et vos chiffres se mettent à jour. Les services ne travaillent plus chacun de leur côté.",
    ],
    offers: [
      { title: "Ventes et achats", text: "Devis, commandes, factures et fournisseurs suivis du début à la fin." },
      { title: "Stocks", text: "Ce qui entre, ce qui sort et ce qui manque, visible à tout moment." },
      { title: "Finances", text: "Paiements, échéances et dépenses réunis pour savoir où vous en êtes." },
      { title: "Reprise des données", text: "Vos clients, produits et historiques sont transférés depuis vos outils actuels." },
      { title: "Formation", text: "Vos équipes apprennent à utiliser l’outil sur leurs propres cas." },
    ],
    audience: [
      "Vous ressaisissez les mêmes informations dans plusieurs logiciels.",
      "Vous découvrez les ruptures de stock ou les impayés trop tard.",
      "Votre entreprise grandit et les tableurs ne suivent plus.",
    ],
    faq: [
      { question: "Un ERP est-il réservé aux grandes entreprises ?", answer: "Non. Une petite entreprise peut démarrer avec un ou deux modules, par exemple les ventes et les stocks, puis en ajouter quand le besoin apparaît." },
      { question: "Faut-il tout changer d’un coup ?", answer: "Non. La mise en place peut se faire par étapes, service par service, pour ne pas bloquer votre activité." },
      { question: "Que deviennent mes données actuelles ?", answer: "Nous étudions vos fichiers et vos logiciels au départ, puis nous définissons avec vous ce qui doit être repris, nettoyé ou archivé." },
    ],
  },
  "e-commerce": {
    icon: "cart",
    description: "Boutiques en ligne sécurisées, du catalogue jusqu’au paiement.",
    question: "Un site e-commerce, c’est quoi ?",
    intro: [
      "C’est un magasin ouvert en permanence. Vos clients parcourent vos produits, les ajoutent au panier, paient et choisissent leur livraison, sans que vous ayez à intervenir.",
      "Derrière la vitrine, vous disposez d’un espace pour gérer le catalogue, les prix, les stocks et les commandes. C’est cette partie qui vous fait gagner du temps chaque jour.",
    ],
    offers: [
      { title: "Catalogue", text: "Produits, variantes, photos et recherche, pour trouver le bon article rapidement." },
      { title: "Panier et commande", text: "Un parcours court, clair jusqu’à la dernière étape, sur téléphone comme sur ordinateur." },
      { title: "Paiement sécurisé", text: "Le paiement passe par un prestataire spécialisé, choisi avec vous." },
      { title: "Livraison", text: "Modes, zones et frais réglés selon votre organisation." },
      { title: "Gestion des commandes", text: "Un espace pour préparer, suivre et mettre à jour chaque commande." },
    ],
    audience: [
      "Vous vendez en magasin et vous voulez toucher des clients plus loin.",
      "Vous prenez vos commandes par message et vous n’arrivez plus à suivre.",
      "Votre boutique actuelle est lente ou perd des clients au moment de payer.",
    ],
    faq: [
      { question: "Combien de produits faut-il pour se lancer ?", answer: "Il n’y a pas de minimum. Une petite sélection bien présentée est souvent plus efficace qu’un grand catalogue incomplet." },
      { question: "Les paiements sont-ils sûrs ?", answer: "Les données bancaires sont traitées par le prestataire de paiement, dont c’est le métier. Votre boutique n’a pas besoin de les conserver." },
      { question: "Peut-on relier la boutique à mon stock ?", answer: "Oui, si votre logiciel de gestion permet l’échange de données. Une vente en ligne met alors votre stock à jour." },
    ],
  },
};

const FALLBACK: ServiceInfo = {
  icon: "code",
  description: "Des solutions numériques sur mesure pour accompagner votre croissance.",
  question: "Du sur-mesure, c’est quoi ?",
  intro: [
    "C’est une solution numérique construite à partir de votre besoin, et non un produit standard auquel vous devez vous adapter.",
    "Nous partons de votre activité et de vos objectifs, puis nous choisissons avec vous la forme la plus simple pour y répondre.",
  ],
  offers: [
    { title: "Analyse", text: "Comprendre votre besoin, vos utilisateurs et vos contraintes." },
    { title: "Conception", text: "Des maquettes et des choix techniques validés avec vous." },
    { title: "Développement", text: "Une réalisation par étapes, avec des démonstrations régulières." },
    { title: "Suivi", text: "La mise en production, la formation et les évolutions." },
  ],
  audience: [
    "Les logiciels du marché ne correspondent pas à votre besoin.",
    "Vous avez une idée et vous cherchez une équipe pour la réaliser.",
  ],
  faq: [],
};

export function serviceInfo(slug: string): ServiceInfo {
  return SERVICES[slug] ?? FALLBACK;
}
