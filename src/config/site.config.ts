export const site = {
  brand: {
    name: "BiteRush",
    tagline: "Le goût de la maison, livré en un message.",
    logo: "/img/logo-biterush.png",
    theme: "fastfood" as const,
    colors: {
      primary: "hsl(158,70%,30%)",
      accent: "hsl(42,78%,55%)",
      terra: "hsl(18,75%,52%)",
      bg: "hsl(36,38%,96%)",
      ink: "hsl(25,25%,14%)",
    },
    fonts: {
      heading: "Fraunces",
      body: "Inter",
    },
  },
  contact: {
    whatsapp: "22644608789",
    phoneDisplay: "+226 44 60 87 89",
    address: "Secteur 15, Ouaga 2000, Ouagadougou",
    mapImage: "/img/hero-pizza.jpg",
    hours: {
      0: [["10:00", "22:00"]],
      1: [["10:00", "22:00"]],
      2: [["10:00", "22:00"]],
      3: [["10:00", "22:00"]],
      4: [["10:00", "22:30"]],
      5: [["10:00", "23:00"]],
      6: [["11:00", "23:00"]],
    } as Record<number, string[][] | null>,
  },
  menu: [
    {
      category: "Pizzas",
      items: [
        {
          name: "Pizza Royale",
          price: "4 500 F",
          desc: "Jambon, champignons, poivrons, mozzarella fondante sur base tomate maison.",
          img: "/img/dish-pizza.jpg",
          tag: "Best-seller",
        },
      ],
    },
    {
      category: "Poulet & Grillades",
      items: [
        {
          name: "Poulet Croustillant",
          price: "3 200 F",
          desc: "Filets de poulet panés croustillants, sauce piquante maison, frites fraîches.",
          img: "/img/dish-chicken.jpg",
          tag: "⚡ Rapide",
        },
      ],
    },
    {
      category: "Shawarma & Sandwichs",
      items: [
        {
          name: "Shawarma Maison",
          price: "2 800 F",
          desc: "Viande marinée aux épices orientales, légumes croquants, sauce au yaourt.",
          img: "/img/dish-shawarma.jpg",
          tag: "",
        },
      ],
    },
    {
      category: "Burgers",
      items: [
        {
          name: "BiteRush Burger",
          price: "3 500 F",
          desc: "Double steak haché, cheddar fondu, oignons caramélisés, sauce signature.",
          img: "/img/dish-burger.jpg",
          tag: "Signature",
        },
      ],
    },
    {
      category: "Pâtisseries & Desserts",
      items: [
        {
          name: "Pastry du Jour",
          price: "1 200 F",
          desc: "Pâtisseries fraîches préparées chaque matin : croissants, pain au chocolat, muffins.",
          img: "/img/dish-pastry.jpg",
          tag: "Frais",
        },
        {
          name: "Ice Cream Maison",
          price: "1 000 F",
          desc: "Glaces artisanales aux saveurs locales : mangue, baobab, vanille.",
          img: "/img/dish-icecream.jpg",
          tag: "",
        },
      ],
    },
  ],
  offer: {
    active: true,
    label: "Offre du jour",
    title: "Menu Complet à",
    highlight: "5 500 F",
    desc: "Burger + frites + boisson fraîche. Valable tous les jours de 12h à 15h. Commandez maintenant sur WhatsApp — livraison en 30 min à Ouaga 2000.",
  },
  story:
    "BiteRush est né d'une simple envie : manger ce qu'on aime, rapidement, sans compromis sur la qualité. Depuis notre cuisine à Ouaga 2000, on prépare chaque jour des pizzas fraîches, du poulet croustillant, des shawarmas généreux et des pâtisseries du matin. Tout est fait maison, commandé en un message WhatsApp.",
  reviews: [
    {
      author: "Salif T.",
      area: "Ouaga 2000",
      text: "Le meilleur shawarma de la ville. Livraison rapide, portions généreuses. Je commande 3 fois par semaine !",
      stars: 5,
    },
    {
      author: "Mariam B.",
      area: "Secteur 15",
      text: "La pizza royale est incroyable. Et les pâtisseries du matin sont fraîches comme chez un boulanger.",
      stars: 5,
    },
    {
      author: "Adama K.",
      area: "Zone du Bois",
      text: "Commande simple, livraison rapide, qualité constante. BiteRush c'est ma cantine du midi.",
      stars: 5,
    },
    {
      author: "Fanta O.",
      area: "Ouaga 2000",
      text: "Le BiteRush Burger vaut le détour. Sauce signature inoubliable.",
      stars: 5,
    },
  ],
  showReviews: true,
  geo: { lat: 12.3247, lng: -1.5347 },
};
