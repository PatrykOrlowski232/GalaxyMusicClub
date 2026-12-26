export type BarCategoryId = "drinks" | "beer" | "shots" | "soft" | "bottles";

export type BarMenuItem = {
  id: string;
  name: string;
  detail?: string;
  price: string;
  image?: string;
};

export const barMenu: Record<BarCategoryId, BarMenuItem[]> = {
  drinks: [
    { id: "mojito", name: "Mojito", detail: "350 ml", price: "26 zł", image: "/bar-mojito.jpg" },
    { id: "aperol", name: "Aperol Spritz", detail: "300 ml", price: "27 zł", image: "/bar-aperol.jpg" },
    { id: "gin-tonic", name: "Gin & Tonic", detail: "300 ml", price: "25 zł" },
    { id: "whisky-sour", name: "Whisky Sour", detail: "200 ml", price: "28 zł", image: "/bar-whisky-sour.jpg" },
    { id: "cuba-libre", name: "Cuba Libre", detail: "300 ml", price: "25 zł" },
    { id: "sex-on-the-beach", name: "Sex on the Beach", detail: "300 ml", price: "27 zł" },
    { id: "long-island", name: "Long Island Iced Tea", detail: "400 ml", price: "32 zł" },
  ],
  beer: [
    { id: "lech-free", name: "Lech Free", detail: "bezalkoholowe · 0,5 l", price: "11 zł" },
    { id: "zywiec", name: "Żywiec", detail: "lager · 0,5 l", price: "12 zł" },
    { id: "ipa", name: "IPA Kraft", detail: "rzemieślnicze · 0,4 l", price: "16 zł" },
    { id: "pszeniczne", name: "Pszeniczne", detail: "niefiltrowane · 0,5 l", price: "13 zł" },
  ],
  shots: [
    { id: "jagermeister-shot", name: "Jägermeister", detail: "40 ml", price: "12 zł" },
    { id: "tequila-shot", name: "Tequila", detail: "40 ml", price: "14 zł" },
    { id: "vodka-shot", name: "Wódka", detail: "40 ml", price: "10 zł" },
    { id: "sambuca", name: "Sambuca", detail: "40 ml", price: "13 zł" },
    { id: "absynthe", name: "Absynthe", detail: "40 ml", price: "15 zł" },
    { id: "fireball", name: "Fireball", detail: "40 ml", price: "14 zł" },
  ],
  soft: [
    { id: "soda", name: "Napoje gazowane", detail: "330 ml", price: "9 zł" },
    { id: "energy", name: "Energetyki", detail: "250 ml", price: "13 zł" },
    { id: "juice", name: "Soki", detail: "250 ml", price: "10 zł" },
    { id: "other-juice", name: "Inne soki", detail: "250 ml", price: "11 zł" },
    { id: "water", name: "Woda", detail: "500 ml", price: "7 zł" },
    { id: "flavored-water", name: "Woda smakowa", detail: "500 ml", price: "8 zł" },
    { id: "ice-tea", name: "Ice Tea", detail: "500 ml", price: "10 zł" },
  ],
  bottles: [
    { id: "red-wine", name: "Wino czerwone", detail: "wytrawne / półwytrawne · 700–750 ml", price: "120 zł" },
    { id: "white-wine", name: "Wino białe", detail: "wytrawne / półwytrawne · 700–750 ml", price: "120 zł" },
    { id: "prosecco", name: "Prosecco", detail: "700–750 ml", price: "110 zł" },
    { id: "whisky-bottle", name: "Whisky", detail: "np. Jack Daniel's, Jameson · 700–750 ml", price: "320 zł" },
    { id: "vodka-bottle", name: "Wódka", detail: "np. Żubrówka, Finlandia · 700–750 ml", price: "260 zł" },
    { id: "rum-bottle", name: "Rum", detail: "np. Bacardi · 700–750 ml", price: "260 zł" },
    { id: "gin-bottle", name: "Gin", detail: "np. Bombay Sapphire · 700–750 ml", price: "280 zł" },
    { id: "tequila-bottle", name: "Tequila", detail: "np. Olmeca, Jose Cuervo · 700–750 ml", price: "280 zł" },
    { id: "jagermeister-bottle", name: "Jägermeister", detail: "700–750 ml", price: "300 zł" },
    { id: "champagne", name: "Szampan", detail: "Moët & Chandon / Veuve Clicquot · 700–750 ml", price: "490 zł" },
  ],
};

export const barCategories: BarCategoryId[] = [
  "drinks",
  "beer",
  "shots",
  "soft",
  "bottles",
];
