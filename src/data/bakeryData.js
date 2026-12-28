export const bakeryInfo = {
  name: "Le Petit Croissant",
  tagline: "L'Art de la Boulangerie Parisienne",
  subDescription: "Traditional French artisan bakery crafting golden viennoiseries, sourdough breads, and exquisite patisseries daily since 1988.",
  address: "42 Rue de Bretagne, 75003 Paris, France",
  phone: "+33 1 42 72 00 99",
  email: "bonjour@lepetitcroissant-paris.com",
  hours: [
    { days: "Lundi – Vendredi", time: "06:30 – 20:00" },
    { days: "Samedi – Dimanche", time: "07:00 – 19:30" }
  ],
  announcement: "✨ Célébration du Meilleur Croissant de Paris 2024 ! Commandez en ligne pour un retrait prioritaire."
};

export const categories = [
  { id: 'all', name: 'Tout Afficher' },
  { id: 'viennoiserie', name: 'Viennoiseries' },
  { id: 'pain', name: 'Pains & Levain' },
  { id: 'patisserie', name: 'Pâtisseries' },
  { id: 'boisson', name: 'Boissons & Café' }
];

export const products = [
  {
    id: 1,
    name: "Croissant Pur Beurre AOP",
    category: "viennoiserie",
    price: 1.40,
    rating: 4.9,
    reviews: 320,
    description: "Feuilletage croustillant et alvéolé, façonné au beurre AOP Charentes-Poitou.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    badge: "Best-seller",
    allergens: ["Gluten", "Lait"],
    dietary: ["Végétarien"]
  },
  {
    id: 2,
    name: "Pain au Chocolat Maison",
    category: "viennoiserie",
    price: 1.60,
    rating: 4.8,
    reviews: 280,
    description: "Deux bâtons de chocolat noir Valrhona enveloppés dans une pâte feuilletée dorée à point.",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=80",
    badge: "Populaire",
    allergens: ["Gluten", "Lait", "Soja"],
    dietary: ["Végétarien"]
  },
  {
    id: 3,
    name: "Baguette de Tradition Française",
    category: "pain",
    price: 1.25,
    rating: 5.0,
    reviews: 410,
    description: "Farine de blé sans additif, longue fermentation sur levain. Croûte croustillante et mie fondante.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80",
    badge: "Médaille d'Or",
    allergens: ["Gluten"],
    dietary: ["Végétarien", "Vegan"]
  },
  {
    id: 4,
    name: "Éclair au Chocolat Noir Intense",
    category: "patisserie",
    price: 3.80,
    rating: 4.9,
    reviews: 195,
    description: "Pâte à choux croustillante, crème pâtissière onctueuse au cacao grand cru et glaçage brillant.",
    image: "https://images.unsplash.com/photo-1612204051568-a8360636387e?auto=format&fit=crop&w=800&q=80",
    badge: "Chef's Choice",
    allergens: ["Gluten", "Lait", "Œufs"],
    dietary: ["Végétarien"]
  },
  {
    id: 5,
    name: "Tarte Citron Meringuée",
    category: "patisserie",
    price: 4.50,
    rating: 4.9,
    reviews: 240,
    description: "Pâte sablée bretonne, crémeux citron acidulé et meringue française aérienne légèrement dorée.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80",
    badge: "Signature",
    allergens: ["Gluten", "Lait", "Œufs"],
    dietary: ["Végétarien"]
  },
  {
    id: 6,
    name: "Brioche Feuilletée au Sucre",
    category: "viennoiserie",
    price: 3.20,
    rating: 4.7,
    reviews: 110,
    description: "Une fusion divine entre la brioche moelleuse et le feuilletage du croissant, parsemée de grains de sucre.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    badge: "Nouveau",
    allergens: ["Gluten", "Lait", "Œufs"],
    dietary: ["Végétarien"]
  },
  {
    id: 7,
    name: "Pain au Levain Naturel & Graines",
    category: "pain",
    price: 4.20,
    rating: 4.8,
    reviews: 150,
    description: "Mélange rustique de seigle, sarrasin, lin et tournesol. Riche en fibres et longue conservation.",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80",
    badge: "Bio",
    allergens: ["Gluten", "Graines de sésame"],
    dietary: ["Végétarien", "Vegan"]
  },
  {
    id: 8,
    name: "Café Latte Artisanal",
    category: "boisson",
    price: 3.90,
    rating: 4.8,
    reviews: 88,
    description: "Espresso corsé de torréfaction locale et lait velouté (ou option avoine/amande).",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    badge: "Boisson",
    allergens: ["Lait"],
    dietary: ["Végétarien"]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Camille Laurent",
    role: "Critique Culinaire",
    comment: "Le meilleur croissant de tout Paris. Le feuilletage est d'une légèreté incomparable et le goût de beurre AOP est sublime.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    name: "Marc Dupond",
    role: "Habitué du Marais",
    comment: "Impossible de commencer ma journée sans leur baguette tradition et un pain au chocolat. Un accueil toujours chaleureux !",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    role: "Touriste Américaine",
    comment: "We booked a pastry workshop and bought boxes of treats. Truly a magical Parisian experience!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
  }
];

export const storyMilestones = [
  { year: "1988", title: "Fondation", desc: "Ouverture de la première boutique rue de Bretagne par Jean-Pierre et Marie." },
  { year: "2005", title: "Grand Prix de la Baguette", desc: "Lauréat du prestigieux prix de la meilleure baguette de Paris." },
  { year: "2018", title: "Transition 100% Bio", desc: "Partenariat exclusif avec des agriculteurs français pour des farines sans OGM." },
  { year: "2024", title: "Innovation & Tradition", desc: "Lancement du service de commande en ligne pour le retrait express en boutique." }
];
