// Stand-in pictures, used when a product's own picture is missing or broken.
// The category is checked before the title.
const PICTURES: [RegExp, string][] = [
  [/drink|cola|juice|water|içki/i, "/images/drink.svg"],
  [/h[au]mburger|burger/i, "/images/humburger.jpg"],
  [/sha?urma|sahurma|döner|doner/i, "/images/shaurma.jpg"],
  [/pizza/i, "/images/pizza-delicious.png"],
];

type ProductInfo = { category?: string; title?: string };

export const getFallbackImage = ({ category = "", title = "" }: ProductInfo): string => {
  for (const text of [category, title]) {
    const found = PICTURES.find(([pattern]) => pattern.test(text));
    if (found) return found[1];
  }
  return "/images/food.svg";
};
