export type CatalogProduct = {
  id: string;
  name: string;
  stock: string;
  price: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image: any;
  description: string;
  ingredients: string[];
};

export type CatalogSection = {
  id: string;
  title: string;
  items: CatalogProduct[];
};

export const catalogCategories = [
  "Tiramisu",
  "Dessert Box",
  "Basic Cake",
  "Burnt Cheese Cake",
];

export const catalogSections: CatalogSection[] = [
  {
    id: "tiramisu",
    title: "Tiramisu",
    items: [
      {
        id: "classic-tiramisu",
        name: "Classic Tiramisu",
        stock: "Sisa 10 Slice",
        price: 22000,
        image: require("@/assets/images/classic_tiramissu.png"),
        description:
          "Tiramisu klasik dengan lapisan krim mascarpone, kopi, dan cocoa yang seimbang untuk teman santai kapan saja.",
        ingredients: ["Mascarpone", "Kopi Espresso", "Cocoa Powder"],
      },
      {
        id: "matcha-tiramisu",
        name: "Matcha Tiramisu",
        stock: "Sisa 10 Slice",
        price: 22000,
        image: require("@/assets/images/matcha_tiramissu.png"),
        description:
          "Perpaduan matcha premium dan cream cheese lembut, dengan rasa earthy yang ringan dan manis yang pas.",
        ingredients: ["Matcha Jepang", "Cream Cheese", "Sponge Cake"],
      },
    ],
  },
  {
    id: "dessert-box",
    title: "Dessert Box",
    items: [
      {
        id: "choco-turkish",
        name: "Choco Turkish",
        stock: "Sisa 10 Pcs",
        price: 18000,
        image: require("@/assets/images/choco_turkish.png"),
        description:
          "Dessert box cokelat dengan tekstur moist dan lapisan ganache creamy, cocok untuk hadiah maupun camilan.",
        ingredients: ["Dark Chocolate", "Fresh Cream", "Cocoa"],
      },
      {
        id: "tiramissu-box",
        name: "Tiramissu",
        stock: "Sisa 10 Pcs",
        price: 15000,
        image: require("@/assets/images/tiramissu.png"),
        description:
          "Dessert box tiramisu praktis dengan lapisan cake lembut, cream keju, dan taburan cocoa yang ringan.",
        ingredients: ["Lady Finger", "Cream Cheese", "Cocoa Powder"],
      },
    ],
  },
  {
    id: "basic-cake",
    title: "Basic Cake",
    items: [
      {
        id: "bc-matcha",
        name: "Basic Cake - Matcha",
        stock: "Sisa 10 Pcs",
        price: 35000,
        image: require("@/assets/images/basic_cake.png"),
        description:
          "Basic cake matcha dengan tekstur lembut dan rasa matcha yang khas, cocok untuk camilan atau hadiah.",
        ingredients: ["Matcha", "Butter", "Flour"],
      },
      {
        id: "bc-tiramissu",
        name: "Basic Cake - Tiramissu",
        stock: "Sisa 10 Pcs",
        price: 35000,
        image: require("@/assets/images/basic_cake.png"),
        description:
          "Basic cake tiramisu dengan tekstur lembut dan rasa klasik tiramisu, cocok untuk camilan atau hadiah.",
        ingredients: ["Tiramisu", "Butter", "Flour"],
      },
    ],
  },
  {
    id: "burnt-cheese-cake",
    title: "Burnt Cheese Cake",
    items: [
      {
        id: "brownies-bcc",
        name: "Brownies Burnt Cheese Cake",
        stock: "Sisa 10 Pcs",
        price: 25000,
        image: require("@/assets/images/burnt_cheese_cake.png"),
        description:
          "Burnt cheese cake dengan tekstur lembut dan rasa cokelat yang kaya, cocok untuk camilan atau hadiah.",
        ingredients: ["Dark Chocolate", "Butter", "Flour"],
      },
      {
        id: "matcha-bcc",
        name: "Matcha Burnt Cheese Cake",
        stock: "Sisa 10 Pcs",
        price: 22000,
        image: require("@/assets/images/burnt_cheese_cake.png"),
        description:
          "Burnt cheese cake dengan tekstur lembut dan rasa matcha yang khas, cocok untuk camilan atau hadiah.",
        ingredients: ["Matcha", "Butter", "Flour"],
      },
    ],
  },
];

export const catalogProducts = catalogSections.flatMap(
  (section) => section.items,
);

export function findCatalogProductById(id: string) {
  return catalogProducts.find((product) => product.id === id);
}
