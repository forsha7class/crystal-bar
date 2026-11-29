/* Menu: five-star hotel standard, in rupiah, tax and service included.
   Each item: id, cat, name (id/en), desc (id/en), price, img, and optional tag/bundle. */

const MENU = [
  // ---------------------------------------------------------------- signature
  {
    id: "crystal-negroni",
    cat: "signature",
    name: { id: "Crystal Negroni", en: "Crystal Negroni" },
    desc: { id: "Gin, campari, vermouth merah, kulit jeruk", en: "Gin, campari, red vermouth, orange peel" },
    price: 145000,
    img: "negroni",
    tag: "signature",
  },
  {
    id: "strawberry-martini",
    cat: "signature",
    name: { id: "Strawberry Martini", en: "Strawberry Martini" },
    desc: { id: "Vodka, stroberi segar, lime, sedikit gula", en: "Vodka, fresh strawberry, lime, a little sugar" },
    price: 155000,
    img: "strawberry-cocktail",
    tag: "valentine",
  },
  {
    id: "espresso-martini",
    cat: "signature",
    name: { id: "Espresso Martini", en: "Espresso Martini" },
    desc: { id: "Vodka, kopi espresso, liqueur kopi", en: "Vodka, espresso, coffee liqueur" },
    price: 150000,
    img: "espresso-martini",
  },
  {
    id: "mojito",
    cat: "signature",
    name: { id: "Mojito", en: "Mojito" },
    desc: { id: "Rum putih, mint, lime, soda", en: "White rum, mint, lime, soda" },
    price: 135000,
    img: "mojito",
  },

  // ---------------------------------------------------------------- classics
  {
    id: "old-fashioned",
    cat: "classic",
    name: { id: "Old Fashioned", en: "Old Fashioned" },
    desc: { id: "Bourbon, gula, bitter aromatik", en: "Bourbon, sugar, aromatic bitters" },
    price: 165000,
    img: "negroni-rocks",
  },
  {
    id: "negroni-rocks",
    cat: "classic",
    name: { id: "Negroni on the Rocks", en: "Negroni on the Rocks" },
    desc: { id: "Gin, campari, vermouth, satu es batu besar", en: "Gin, campari, vermouth, one large cube" },
    price: 155000,
    img: "negroni-rocks",
  },
  {
    id: "whiskey-sour",
    cat: "classic",
    name: { id: "Whiskey Sour", en: "Whiskey Sour" },
    desc: { id: "Whiskey, lemon, sirup gula, putih telur", en: "Whiskey, lemon, sugar syrup, egg white" },
    price: 160000,
    img: "bartender-pour",
  },

  // ---------------------------------------------------------------- mocktails
  {
    id: "virgin-mojito",
    cat: "mocktail",
    name: { id: "Virgin Mojito", en: "Virgin Mojito" },
    desc: { id: "Mint, lime, soda, tanpa alkohol", en: "Mint, lime, soda, no alcohol" },
    price: 95000,
    img: "mojito",
    tag: "noalcohol",
  },
  {
    id: "berry-fizz",
    cat: "mocktail",
    name: { id: "Berry Fizz", en: "Berry Fizz" },
    desc: { id: "Stroberi, raspberry, soda, lemon", en: "Strawberry, raspberry, soda, lemon" },
    price: 105000,
    img: "strawberry-cocktail",
    tag: "noalcohol",
  },
  {
    id: "ginger-cooler",
    cat: "mocktail",
    name: { id: "Ginger Cooler", en: "Ginger Cooler" },
    desc: { id: "Jahe, madu, lime, soda", en: "Ginger, honey, lime, soda" },
    price: 90000,
    img: "mojito",
    tag: "noalcohol",
  },

  // ---------------------------------------------------------------- wine & champagne
  {
    id: "champagne-glass",
    cat: "wine",
    name: { id: "Champagne, per gelas", en: "Champagne, by the glass" },
    desc: { id: "Brut, disajikan dingin", en: "Brut, served chilled" },
    price: 285000,
    img: "champagne",
  },
  {
    id: "champagne-bottle",
    cat: "wine",
    name: { id: "Champagne, satu botol", en: "Champagne, one bottle" },
    desc: { id: "Brut, 750 ml, dengan ember es", en: "Brut, 750 ml, with an ice bucket" },
    price: 1650000,
    img: "champagne",
    tag: "valentine",
  },
  {
    id: "red-wine",
    cat: "wine",
    name: { id: "Red Wine, per gelas", en: "Red Wine, by the glass" },
    desc: { id: "Cabernet sauvignon, 150 ml", en: "Cabernet sauvignon, 150 ml" },
    price: 175000,
    img: "negroni-rocks",
  },

  // ---------------------------------------------------------------- beer
  {
    id: "local-lager",
    cat: "beer",
    name: { id: "Lager lokal", en: "Local lager" },
    desc: { id: "Botol 330 ml, disajikan dingin", en: "330 ml bottle, served cold" },
    price: 75000,
    img: "beer",
  },
  {
    id: "craft-ipa",
    cat: "beer",
    name: { id: "Craft IPA", en: "Craft IPA" },
    desc: { id: "Pahit, aroma hop, 330 ml", en: "Bitter, hoppy, 330 ml" },
    price: 110000,
    img: "beer",
  },

  // ---------------------------------------------------------------- coffee & tea
  {
    id: "espresso",
    cat: "coffee",
    name: { id: "Espresso", en: "Espresso" },
    desc: { id: "Biji single origin Bali", en: "Bali single origin beans" },
    price: 45000,
    img: "latte",
  },
  {
    id: "cappuccino",
    cat: "coffee",
    name: { id: "Cappuccino", en: "Cappuccino" },
    desc: { id: "Espresso, susu steamed, busa tebal", en: "Espresso, steamed milk, thick foam" },
    price: 55000,
    img: "latte",
  },
  {
    id: "es-kopi-susu",
    cat: "coffee",
    name: { id: "Es kopi susu", en: "Iced coffee with milk" },
    desc: { id: "Espresso, susu, gula aren", en: "Espresso, milk, palm sugar" },
    price: 50000,
    img: "latte",
  },

  // ---------------------------------------------------------------- dessert
  {
    id: "tiramisu",
    cat: "dessert",
    name: { id: "Tiramisu", en: "Tiramisu" },
    desc: { id: "Mascarpone, kopi, bubuk kakao", en: "Mascarpone, coffee, cocoa" },
    price: 85000,
    img: "tiramisu",
  },
  {
    id: "chocolate-board",
    cat: "dessert",
    name: { id: "Papan cokelat untuk berdua", en: "Chocolate board for two" },
    desc: { id: "Truffle, dark chocolate, stroberi, kacang", en: "Truffle, dark chocolate, strawberry, nuts" },
    price: 145000,
    img: "tiramisu",
    tag: "valentine",
  },

  // ---------------------------------------------------------------- bites
  {
    id: "truffle-fries",
    cat: "bites",
    name: { id: "Truffle fries", en: "Truffle fries" },
    desc: { id: "Kentang, minyak truffle, parmesan", en: "Potato, truffle oil, parmesan" },
    price: 75000,
    img: "bar-shelves",
  },
  {
    id: "cheese-board",
    cat: "bites",
    name: { id: "Papan keju", en: "Cheese board" },
    desc: { id: "Tiga keju, madu, roti panggang", en: "Three cheeses, honey, toasted bread" },
    price: 165000,
    img: "bar-counter",
  },
];

const CATEGORIES = [
  { id: "all", label: { id: "Semua", en: "All" } },
  { id: "signature", label: { id: "Signature", en: "Signature" } },
  { id: "classic", label: { id: "Klasik", en: "Classics" } },
  { id: "mocktail", label: { id: "Mocktail", en: "Mocktails" } },
  { id: "wine", label: { id: "Wine", en: "Wine" } },
  { id: "beer", label: { id: "Bir", en: "Beer" } },
  { id: "coffee", label: { id: "Kopi", en: "Coffee" } },
  { id: "dessert", label: { id: "Dessert", en: "Dessert" } },
  { id: "bites", label: { id: "Camilan", en: "Bites" } },
];

// The Valentine bundle is added as one line, with its own price and photograph.
const BUNDLES = {
  valentine: {
    id: "bundle-valentine",
    name: { id: "Paket Berdua Valentine", en: "Valentine Two-Pack" },
    desc: {
      id: "Dua koktail merah, satu papan cokelat, dua kursi di sisi bar",
      en: "Two red cocktails, one chocolate board, two seats at the bar",
    },
    price: 385000,
    img: "strawberry-cocktail",
  },
};

window.MENU = MENU;
window.CATEGORIES = CATEGORIES;
window.BUNDLES = BUNDLES;
