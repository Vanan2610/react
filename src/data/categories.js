export const categories = [
  // Root Categories
  { id: 1, name: "Clothing", parent: null },
  { id: 2, name: "Footwear", parent: null },
  { id: 3, name: "Accessories", parent: null },
  { id: 4, name: "Electronics", parent: null },
  { id: 5, name: "Home & Living", parent: null },
  { id: 6, name: "Beauty & Personal Care", parent: null },
  { id: 7, name: "Sports & Outdoor", parent: null },

  // Clothing → Subcategories
  { id: 101, name: "Men's Clothing", parent: 1 },
  { id: 102, name: "Women's Clothing", parent: 1 },
  { id: 103, name: "Kids Clothing", parent: 1 },

  // Men's Clothing → Subcategories
  { id: 201, name: "T-Shirts", parent: 101 },
  { id: 202, name: "Shirts", parent: 101 },
  { id: 203, name: "Jeans", parent: 101 },
  { id: 204, name: "Shorts", parent: 101 },
  { id: 205, name: "Ethnic Wear", parent: 101 },

  // Women's Clothing → Subcategories
  { id: 211, name: "Kurti", parent: 102 },
  { id: 212, name: "Saree", parent: 102 },
  { id: 213, name: "Tops", parent: 102 },
  { id: 214, name: "Leggings", parent: 102 },
  { id: 215, name: "Dresses", parent: 102 },

  // Kids Clothing → Subcategories
  { id: 221, name: "Boys Wear", parent: 103 },
  { id: 222, name: "Girls Wear", parent: 103 },
  { id: 223, name: "Infant Wear", parent: 103 },

  // Footwear → Subcategories
  { id: 301, name: "Men's Footwear", parent: 2 },
  { id: 302, name: "Women's Footwear", parent: 2 },
  { id: 303, name: "Kids Footwear", parent: 2 },

  // Men's Footwear
  { id: 311, name: "Sneakers", parent: 301 },
  { id: 312, name: "Sandals", parent: 301 },
  { id: 313, name: "Formal Shoes", parent: 301 },

  // Women's Footwear
  { id: 321, name: "Heels", parent: 302 },
  { id: 322, name: "Flats", parent: 302 },
  { id: 323, name: "Casual Shoes", parent: 302 },

  // Accessories → Subcategories
  { id: 401, name: "Bags", parent: 3 },
  { id: 402, name: "Watches", parent: 3 },
  { id: 403, name: "Jewellery", parent: 3 },
  { id: 404, name: "Belts", parent: 3 },
  { id: 405, name: "Wallets", parent: 3 },

  // Electronics → Subcategories
  { id: 501, name: "Mobiles", parent: 4 },
  { id: 502, name: "Laptops", parent: 4 },
  { id: 503, name: "Smart Watches", parent: 4 },
  { id: 504, name: "Headphones", parent: 4 },
  { id: 505, name: "Tablets", parent: 4 },

  // Home & Living → Subcategories
  { id: 601, name: "Furniture", parent: 5 },
  { id: 602, name: "Kitchen", parent: 5 },
  { id: 603, name: "Decor", parent: 5 },
  { id: 604, name: "Lighting", parent: 5 },

  // Beauty → Subcategories
  { id: 701, name: "Makeup", parent: 6 },
  { id: 702, name: "Skin Care", parent: 6 },
  { id: 703, name: "Hair Care", parent: 6 },
  { id: 704, name: "Fragrances", parent: 6 },

  // Sports → Subcategories
  { id: 801, name: "Gym Equipment", parent: 7 },
  { id: 802, name: "Cricket", parent: 7 },
  { id: 803, name: "Football", parent: 7 },
  { id: 804, name: "Cycling", parent: 7 },
];
