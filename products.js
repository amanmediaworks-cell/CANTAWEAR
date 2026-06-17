const products = [
  {
    id: "sherwani-01",
    name: "Royal Navy Emperor Sherwani",
    category: "Sherwani Collection",
    categoryKey: "sherwani",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "assets/images/sherwani.png",
    description: "Handcrafted with premium gold zardozi embroidery on pure royal navy raw silk. Designed for the modern groom who commands elegance."
  },
  {
    id: "suit-01",
    name: "Monarch Midnight Three-Piece Suit",
    category: "Men's Suits",
    categoryKey: "suits",
    sizes: ["M", "L", "XL", "XXL"],
    image: "assets/images/suit.png",
    description: "Impeccably tailored slim-fit three-piece suit in premium wool blend navy. Features peak lapels and a gold silk lining for ultimate luxury."
  },
  {
    id: "indowestern-01",
    name: "Asymmetric Imperial Indo-Western",
    category: "Indo-Western",
    categoryKey: "indowestern",
    sizes: ["S", "M", "L", "XL"],
    image: "assets/images/indowestern.png",
    description: "An elegant contemporary silhouette featuring an overlapping asymmetric cut in rich deep navy with subtle gold highlights."
  },
  {
    id: "kurta-01",
    name: "Saffron Majesty Silk Kurta",
    category: "Kurta Pajama",
    categoryKey: "kurta",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "assets/images/kurta.png",
    description: "Crafted in rich textured silk-cotton with exquisite tone-on-tone embroidery around the band collar. Classic comfort and royal charm."
  },
  {
    id: "ladies-01",
    name: "Shahi Rajkumari Lehenga Choli",
    category: "Ladies Ethnic Wear",
    categoryKey: "ladies",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "assets/images/ladies.png",
    description: "A breathtaking navy and gold wedding lehenga featuring meticulous hand-embellished zari work, complete with a sheer net dupatta."
  },
  {
    id: "designer-01",
    name: "Avant-Garde Velvet Bandhgala",
    category: "Designer Wear",
    categoryKey: "designer",
    sizes: ["M", "L", "XL"],
    image: "assets/images/designer.png",
    description: "A premium velvet bandhgala jacket with custom gold-plated buttons and high-grade structured shoulders. Perfect for elite gatherings."
  },
  {
    id: "wedding-01",
    name: "Darbar Gold Groom Sherwani",
    category: "Wedding Collection",
    categoryKey: "wedding",
    sizes: ["S", "M", "L", "XL"],
    image: "assets/images/sherwani.png",
    description: "Our signature wedding groom masterpiece. Heavily hand-embroidered with classic motifs in premium gold threads on navy raw silk."
  },
  {
    id: "festive-01",
    name: "Jashn Crimson Silk Bandhgala",
    category: "Festive Collection",
    categoryKey: "festive",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "assets/images/designer.png",
    description: "Celebrate in style with this rich banarasi silk bandhgala jacket. Designed for wedding receptions, sangeet, and high festivals."
  }
];

// Export for module/global access
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
