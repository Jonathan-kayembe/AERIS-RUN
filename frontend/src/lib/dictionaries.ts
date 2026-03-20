import { SiteLang } from "@/lib/i18n-shared";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    products: string;
    cart: string;
    checkout: string;
    cartAria: string;
    profileAria: string;
  };
  footer: {
    baseline: string;
    shop: string;
    support: string;
    company: string;
    about: string;
    shipping: string;
    returns: string;
    shoes: string;
    apparel: string;
    accessories: string;
    faq: string;
    contact: string;
  };
  home: {
    heroDrop: string;
    heroTitle: string;
    heroSubtitle: string;
    shopNow: string;
    goCheckout: string;
    featured: string;
    featuredProductDesc: string;
    card1Tag: string;
    card1Title: string;
    card1Desc: string;
    card2Tag: string;
    card2Title: string;
    card2Desc: string;
    card3Tag: string;
    card3Title: string;
    card3Desc: string;
    identityTag: string;
    identityTitle: string;
    identityBody: string;
    supportFaqText: string;
    supportShippingText: string;
    supportReturnsText: string;
    contactEmailLabel: string;
  };
  products: {
    collectionTag: string;
    title: string;
    searchPlaceholder: string;
    loading: string;
    loadError: string;
  };
  product: {
    newBadge: string;
    view: string;
    stock: string;
    available: string;
  };
  productDetail: {
    highlights: string;
  };
  addToCart: {
    add: string;
    added: string;
  };
  productType: Record<string, string>;
  cart: {
    title: string;
    loading: string;
    empty: string;
    browse: string;
    subtotal: string;
    shippingNote: string;
    continue: string;
    quantity: string;
    description: string;
    type: string;
    remove: string;
  };
  checkout: {
    title: string;
    details: string;
    payment: string;
    summary: string;
    items: string;
    cartLinesTitle: string;
    subtotal: string;
    shipping: string;
    total: string;
    payNow: string;
    continueToReview: string;
    processing: string;
    fullName: string;
    address: string;
    cardholder: string;
    cardNumber: string;
    mm: string;
    yy: string;
    cvv: string;
    noShipping: string;
    shippingError: string;
    paymentError: string;
    days: string;
  };
  review: {
    title: string;
    subtitle: string;
    confirm: string;
    back: string;
    missing: string;
    yourItems: string;
    lineSubtotal: string;
    delivery: string;
    billing: string;
    cardEnds: string;
  };
  orders: {
    loading: string;
    empty: string;
    orderPrefix: string;
    itemsSuffix: string;
    status: string;
    loadError: string;
    orderRef: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    email: string;
    password: string;
    signIn: string;
    signingIn: string;
    newHere: string;
    createAccount: string;
    invalidCredentials: string;
  };
  register: {
    title: string;
    subtitle: string;
    fullName: string;
    email: string;
    strongPassword: string;
    confirmPassword: string;
    create: string;
    creating: string;
    alreadyHave: string;
    signInLink: string;
    mismatch: string;
    successRedirect: string;
    signupError: string;
  };
  profile: {
    title: string;
    signedInAs: string;
    signOut: string;
    backShop: string;
    personalTitle: string;
    personalHint: string;
    myOrders: string;
  };
  profileForm: {
    changePassword: string;
    changePasswordHint: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    save: string;
    saving: string;
    updateFailed: string;
    reauthEmail: string;
    updated: string;
    networkError: string;
  };
  confirmation: {
    title: string;
    thanks: string;
    orderNumber: string;
    continue: string;
  };
  errorPage: {
    title: string;
    retry: string;
  };
  notFound: {
    title: string;
    message: string;
    backHome: string;
  };
};

const fr: Dictionary = {
  meta: {
    title: "AERIS RUN | Boutique running et streetwear",
    description:
      "Chaussures running, vetements et accessoires AERIS RUN. Panier, paiement et suivi de commande.",
  },
  nav: {
    home: "Accueil",
    products: "Produits",
    cart: "Panier",
    checkout: "Paiement",
    cartAria: "Panier",
    profileAria: "Profil",
  },
  footer: {
    baseline: "Performance, style et confort pour la ville.",
    shop: "Boutique",
    support: "Support",
    company: "Entreprise",
    about: "A propos",
    shipping: "Livraison",
    returns: "Retours",
    shoes: "Chaussures",
    apparel: "Vetements",
    accessories: "Accessoires",
    faq: "FAQ",
    contact: "Contact",
  },
  home: {
    heroDrop: "Nouveau drop 2026",
    heroTitle: "Cours plus vite. Look plus net.",
    heroSubtitle:
      "Boutique running et streetwear AERIS RUN: produits, panier, paiement et suivi de commande.",
    shopNow: "Acheter maintenant",
    goCheckout: "Aller au paiement",
    featured: "En vedette",
    featuredProductDesc:
      "Ultra legere - mousse reactive - parfaite pour la ville.",
    card1Tag: "Culture du drop",
    card1Title: "Sorties limitees chaque semaine",
    card1Desc: "Capsules running et streetwear en quantite limitee.",
    card2Tag: "Qualite premium",
    card2Title: "Produits testes performance",
    card2Desc: "Materiaux legers, confort longue distance, look urbain.",
    card3Tag: "Livraison rapide",
    card3Title: "Paiement en moins de 60s",
    card3Desc:
      "Paiement fluide, suivi de commande clair, experience mobile-first.",
    identityTag: "Identite AERIS",
    identityTitle: "Concu pour courir, pense pour la ville",
    identityBody:
      "AERIS RUN combine performance running et design lifestyle: silhouettes propres, palette sombre premium et experience shopping rapide.",
    supportFaqText:
      "Commandes, tailles et suivi: consulte ta confirmation par courriel ou connecte-toi pour voir tes commandes. Delais selon l'option choisie au paiement.",
    supportShippingText:
      "Options et tarifs de livraison sont calcules a l'etape paiement (service SOAP). Choisis la formule qui te convient avant de valider.",
    supportReturnsText:
      "30 jours pour un echange ou un remboursement sur articles non portes, avec etiquette retour. Contacte le support pour une autorisation.",
    contactEmailLabel: "Nous ecrire",
  },
  products: {
    collectionTag: "Collection AERIS 2026",
    title: "Chaussures running, vetements, accessoires",
    searchPlaceholder: "Rechercher (Velocity, hoodie, casquette...)",
    loading: "Chargement du catalogue...",
    loadError: "Impossible de charger le catalogue.",
  },
  product: {
    newBadge: "Nouveau",
    view: "Voir",
    stock: "Stock",
    available: "disponibles",
  },
  productDetail: {
    highlights: "Points forts",
  },
  addToCart: {
    add: "Ajouter au panier",
    added: "Ajoute au panier",
  },
  productType: {
    "running-shoes": "Chaussures running",
    apparel: "Vetements",
    streetwear: "Streetwear",
    accessories: "Accessoires",
  },
  cart: {
    title: "Panier",
    loading: "Chargement du panier...",
    empty: "Ton panier est vide.",
    browse: "Voir le catalogue",
    subtotal: "Sous-total",
    shippingNote: "Frais de livraison calcules au paiement.",
    continue: "Continuer vers le paiement",
    quantity: "Quantite",
    description: "Description",
    type: "Type",
    remove: "Retirer",
  },
  checkout: {
    title: "Paiement",
    details: "Informations",
    payment: "Paiement",
    summary: "Resume",
    items: "Articles",
    cartLinesTitle: "Detail des articles",
    subtotal: "Sous-total",
    shipping: "Livraison",
    total: "Total",
    payNow: "Payer maintenant",
    continueToReview: "Continuer vers la revision",
    processing: "Traitement...",
    fullName: "Nom complet",
    address: "Adresse de livraison",
    cardholder: "Titulaire de la carte",
    cardNumber: "Numero de carte",
    mm: "MM",
    yy: "AA",
    cvv: "CVV",
    noShipping: "Aucune option de livraison selectionnee.",
    shippingError: "Erreur de livraison.",
    paymentError: "Paiement refuse.",
    days: "jours",
  },
  review: {
    title: "Revision de la commande",
    subtitle:
      "Verifie les informations ci-dessous. La commande sera enregistree en base apres confirmation.",
    confirm: "Confirmer la commande",
    back: "Retour au paiement",
    missing: "Aucune commande en revision. Retourne au paiement pour recommencer.",
    yourItems: "Articles",
    lineSubtotal: "Sous-total ligne",
    delivery: "Livraison",
    billing: "Livraison et coordonnees",
    cardEnds: "Carte (fin)",
  },
  orders: {
    loading: "Chargement des commandes...",
    empty: "Aucune commande pour le moment.",
    orderPrefix: "Commande",
    itemsSuffix: "article(s)",
    status: "En traitement",
    loadError: "Impossible de charger les commandes.",
    orderRef: "Commande",
  },
  auth: {
    loginTitle: "Connexion",
    loginSubtitle: "Connecte-toi pour finaliser tes commandes.",
    email: "Courriel",
    password: "Mot de passe",
    signIn: "Se connecter",
    signingIn: "Connexion...",
    newHere: "Nouveau ici?",
    createAccount: "Creer un compte",
    invalidCredentials: "Courriel ou mot de passe invalide.",
  },
  register: {
    title: "Creer un compte",
    subtitle: "Rejoins la boutique AERIS RUN.",
    fullName: "Nom complet",
    email: "Courriel",
    strongPassword: "Mot de passe fort",
    confirmPassword: "Confirmer le mot de passe",
    create: "Creer le compte",
    creating: "Creation...",
    alreadyHave: "Deja un compte?",
    signInLink: "Se connecter",
    mismatch: "Les mots de passe ne correspondent pas.",
    successRedirect: "Compte cree avec succes. Redirection...",
    signupError: "Erreur d'inscription.",
  },
  profile: {
    title: "Mon profil",
    signedInAs: "Connecte en tant que",
    signOut: "Deconnexion",
    backShop: "Retour au shop",
    personalTitle: "Informations personnelles",
    personalHint:
      "Tu peux modifier ton nom, ton courriel et ton mot de passe ici.",
    myOrders: "Mes commandes",
  },
  profileForm: {
    changePassword: "Modifier le mot de passe",
    changePasswordHint:
      "Le mot de passe actuel est requis seulement si tu veux en definir un nouveau.",
    currentPassword: "Mot de passe actuel",
    newPassword: "Nouveau mot de passe",
    confirmPassword: "Confirmer le mot de passe",
    save: "Enregistrer les modifications",
    saving: "Mise a jour...",
    updateFailed: "Mise a jour impossible.",
    reauthEmail:
      "Profil mis a jour. Reconnecte-toi pour appliquer le nouveau courriel.",
    updated: "Profil mis a jour.",
    networkError: "Erreur reseau. Reessaie.",
  },
  confirmation: {
    title: "Commande confirmee",
    thanks: "Merci pour votre achat. Votre commande a bien ete enregistree.",
    orderNumber: "Numero de commande",
    continue: "Continuer mes achats",
  },
  errorPage: {
    title: "Erreur inattendue",
    retry: "Reessayer",
  },
  notFound: {
    title: "Page introuvable",
    message: "Le lien demande n'existe pas.",
    backHome: "Retour a l'accueil",
  },
};

const en: Dictionary = {
  meta: {
    title: "AERIS RUN | Running & streetwear store",
    description:
      "AERIS RUN running shoes, apparel and accessories. Cart, checkout and order tracking.",
  },
  nav: {
    home: "Home",
    products: "Products",
    cart: "Cart",
    checkout: "Checkout",
    cartAria: "Cart",
    profileAria: "Profile",
  },
  footer: {
    baseline: "Performance, style and comfort for the city.",
    shop: "Shop",
    support: "Support",
    company: "Company",
    about: "About",
    shipping: "Shipping",
    returns: "Returns",
    shoes: "Shoes",
    apparel: "Apparel",
    accessories: "Accessories",
    faq: "FAQ",
    contact: "Contact",
  },
  home: {
    heroDrop: "New Drop 2026",
    heroTitle: "Run Faster. Look Sharper.",
    heroSubtitle:
      "AERIS RUN running and streetwear store: products, cart, checkout and order tracking.",
    shopNow: "Shop now",
    goCheckout: "Go to checkout",
    featured: "Featured",
    featuredProductDesc: "Ultra light - responsive foam - city ready.",
    card1Tag: "Drop culture",
    card1Title: "Weekly limited releases",
    card1Desc: "Limited running and streetwear capsules every week.",
    card2Tag: "Premium quality",
    card2Title: "Performance tested gear",
    card2Desc:
      "Lightweight materials, long-distance comfort and clean city style.",
    card3Tag: "Fast delivery",
    card3Title: "Checkout in under 60s",
    card3Desc:
      "Smooth checkout, clear order tracking, mobile-first experience.",
    identityTag: "AERIS identity",
    identityTitle: "Built for runners, styled for city",
    identityBody:
      "AERIS RUN combines running performance and lifestyle design: clean silhouettes, premium dark palette and fast shopping flow.",
    supportFaqText:
      "Orders, sizing and tracking: check your email confirmation or sign in to view your orders. Delivery times depend on the option you pick at checkout.",
    supportShippingText:
      "Shipping options and rates are calculated at checkout (SOAP service). Pick the option that works for you before you pay.",
    supportReturnsText:
      "30 days for exchange or refund on unworn items with return label. Contact support for a return authorization.",
    contactEmailLabel: "Email us",
  },
  products: {
    collectionTag: "AERIS Collection 2026",
    title: "Running shoes, apparel, accessories",
    searchPlaceholder: "Search (Velocity, hoodie, cap...)",
    loading: "Loading product catalog...",
    loadError: "Unable to load the catalog.",
  },
  product: {
    newBadge: "New",
    view: "View",
    stock: "Stock",
    available: "available",
  },
  productDetail: {
    highlights: "Highlights",
  },
  addToCart: {
    add: "Add to cart",
    added: "Added to cart",
  },
  productType: {
    "running-shoes": "Running shoes",
    apparel: "Apparel",
    streetwear: "Streetwear",
    accessories: "Accessories",
  },
  cart: {
    title: "Cart",
    loading: "Loading cart...",
    empty: "Your cart is empty.",
    browse: "Browse products",
    subtotal: "Subtotal",
    shippingNote: "Shipping calculated at checkout.",
    continue: "Continue to checkout",
    quantity: "Quantity",
    description: "Description",
    type: "Type",
    remove: "Remove",
  },
  checkout: {
    title: "Checkout",
    details: "Details",
    payment: "Payment",
    summary: "Summary",
    items: "Items",
    cartLinesTitle: "Line items",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    payNow: "Pay now",
    continueToReview: "Continue to review",
    processing: "Processing...",
    fullName: "Full name",
    address: "Shipping address",
    cardholder: "Cardholder",
    cardNumber: "Card number",
    mm: "MM",
    yy: "YY",
    cvv: "CVV",
    noShipping: "No shipping option selected.",
    shippingError: "Shipping error.",
    paymentError: "Payment declined.",
    days: "days",
  },
  review: {
    title: "Order review",
    subtitle:
      "Review everything below. Your order will be saved to the database after you confirm.",
    confirm: "Confirm order",
    back: "Back to checkout",
    missing: "Nothing to review. Return to checkout to continue.",
    yourItems: "Items",
    lineSubtotal: "Line subtotal",
    delivery: "Shipping",
    billing: "Shipping & details",
    cardEnds: "Card (last digits)",
  },
  orders: {
    loading: "Loading orders...",
    empty: "No orders yet.",
    orderPrefix: "Order",
    itemsSuffix: "item(s)",
    status: "Processing",
    loadError: "Unable to load orders.",
    orderRef: "Order",
  },
  auth: {
    loginTitle: "Login",
    loginSubtitle: "Sign in to complete your orders.",
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    signingIn: "Signing in...",
    newHere: "New here?",
    createAccount: "Create account",
    invalidCredentials: "Invalid email or password.",
  },
  register: {
    title: "Create account",
    subtitle: "Join the AERIS RUN store.",
    fullName: "Full name",
    email: "Email",
    strongPassword: "Strong password",
    confirmPassword: "Confirm password",
    create: "Create account",
    creating: "Creating...",
    alreadyHave: "Already have an account?",
    signInLink: "Sign in",
    mismatch: "Passwords do not match.",
    successRedirect: "Account created successfully. Redirecting...",
    signupError: "Sign-up error.",
  },
  profile: {
    title: "My profile",
    signedInAs: "Signed in as",
    signOut: "Sign out",
    backShop: "Back to shop",
    personalTitle: "Personal information",
    personalHint: "You can update your name, email and password here.",
    myOrders: "My orders",
  },
  profileForm: {
    changePassword: "Change password",
    changePasswordHint:
      "Current password is required only when setting a new password.",
    currentPassword: "Current password",
    newPassword: "New password",
    confirmPassword: "Confirm password",
    save: "Save changes",
    saving: "Updating...",
    updateFailed: "Unable to update profile.",
    reauthEmail:
      "Profile updated. Please sign in again to apply your new email.",
    updated: "Profile updated.",
    networkError: "Network error. Try again.",
  },
  confirmation: {
    title: "Order confirmed",
    thanks: "Thank you for your purchase. Your order has been recorded.",
    orderNumber: "Order number",
    continue: "Continue shopping",
  },
  errorPage: {
    title: "Unexpected error",
    retry: "Try again",
  },
  notFound: {
    title: "Page not found",
    message: "The requested link does not exist.",
    backHome: "Back to home",
  },
};

export function getDictionary(lang: SiteLang): Dictionary {
  return lang === "en" ? en : fr;
}

export function productTypeLabel(
  productType: string,
  lang: SiteLang,
): string {
  const d = getDictionary(lang);
  return d.productType[productType] ?? productType;
}

export function translateOrderStatus(status: string, lang: SiteLang): string {
  const d = getDictionary(lang);
  const s = status.toLowerCase().trim();
  if (s === "processing" || s === "en traitement" || s === "pending") {
    return d.orders.status;
  }
  return status;
}
