export type CategoryId = "spices" | "flours" | "oils";

export type SizeOption = {
  id: string;
  label: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  nameSi: string;
  category: CategoryId;
  blurb: string;
  kind: "pouch" | "bottle";
  tone: string;
  accent: string;
  sizes: SizeOption[];
};

export const WHATSAPP_NUMBER = "94760021431";
export const WHATSAPP_DISPLAY = "076 002 1431";

export const categories: { id: CategoryId | "all"; label: string; labelSi: string }[] = [
  { id: "all", label: "All", labelSi: "සියල්ල" },
  { id: "spices", label: "Spices", labelSi: "කුළුබඩු" },
  { id: "flours", label: "Flours", labelSi: "පිටි" },
  { id: "oils", label: "Oils", labelSi: "තෙල්" },
];

function sizes(labels: string[], prices: number[]): SizeOption[] {
  return labels.map((label, index) => ({
    id: label,
    label,
    price: prices[index],
  }));
}

const spicePack = ["100g", "200g", "250g", "500g", "1kg"];
const flourPack = ["250g", "500g", "1kg"];

export const products: Product[] = [
  {
    id: "chilli-flakes",
    name: "Chilli Flakes",
    nameSi: "කෑලි මිරිස්",
    category: "spices",
    blurb: "Coarse dried chilli for heat you can see.",
    kind: "pouch",
    tone: "#b84332",
    accent: "#7d2618",
    sizes: sizes(spicePack, [480, 890, 1080, 1980, 3650]),
  },
  {
    id: "chilli-powder",
    name: "Chilli Powder",
    nameSi: "මිරිස් කුඩු",
    category: "spices",
    blurb: "Fine red chilli for everyday curries.",
    kind: "pouch",
    tone: "#c4532a",
    accent: "#8a3014",
    sizes: sizes(spicePack, [420, 780, 940, 1750, 3280]),
  },
  {
    id: "raw-curry",
    name: "Raw Curry Powder",
    nameSi: "අමු තුනපහ",
    category: "spices",
    blurb: "Unroasted blend for vegetable and fish curries.",
    kind: "pouch",
    tone: "#c9a227",
    accent: "#8c6d12",
    sizes: sizes(spicePack, [450, 840, 1020, 1890, 3490]),
  },
  {
    id: "roasted-curry",
    name: "Roasted Curry Powder",
    nameSi: "බැදපු තුනපහ",
    category: "spices",
    blurb: "Toasted spices with a deeper, rounder flavour.",
    kind: "pouch",
    tone: "#b5812d",
    accent: "#6e4a12",
    sizes: sizes(spicePack, [470, 860, 1050, 1940, 3590]),
  },
  {
    id: "pepper-powder",
    name: "Pepper Powder",
    nameSi: "ගම්මිරිස් කුඩු",
    category: "spices",
    blurb: "Freshly milled black pepper.",
    kind: "pouch",
    tone: "#5c4a3a",
    accent: "#3a2d22",
    sizes: sizes(spicePack, [690, 1290, 1560, 2950, 5600]),
  },
  {
    id: "turmeric",
    name: "Turmeric Powder",
    nameSi: "කහ කුඩු",
    category: "spices",
    blurb: "Bright turmeric for colour and aroma.",
    kind: "pouch",
    tone: "#e2b100",
    accent: "#9a7600",
    sizes: sizes(spicePack, [380, 700, 860, 1580, 2950]),
  },
  {
    id: "cinnamon",
    name: "Cinnamon Powder",
    nameSi: "කුරුඳු කුඩු",
    category: "spices",
    blurb: "Ceylon cinnamon, ground fine.",
    kind: "pouch",
    tone: "#a86b3c",
    accent: "#6d4120",
    sizes: sizes(spicePack, [540, 980, 1180, 2200, 4100]),
  },
  {
    id: "kurakkan-flour",
    name: "Kurakkan Flour",
    nameSi: "කුරහන් පිටි",
    category: "flours",
    blurb: "Finger-millet flour for roti, porridge, and sweets.",
    kind: "pouch",
    tone: "#8d6a45",
    accent: "#5c4128",
    sizes: sizes(flourPack, [240, 420, 760]),
  },
  {
    id: "kithul-flour",
    name: "Kithul Flour",
    nameSi: "කිතුල් පිටි",
    category: "flours",
    blurb: "Traditional kithul flour for local sweets.",
    kind: "pouch",
    tone: "#c4a574",
    accent: "#8a6a3e",
    sizes: sizes(flourPack, [380, 690, 1280]),
  },
  {
    id: "corn-flour",
    name: "Corn Flour",
    nameSi: "ඉරිඟු පිටි",
    category: "flours",
    blurb: "Light corn flour for thickening and baking.",
    kind: "pouch",
    tone: "#e6c85a",
    accent: "#b08a20",
    sizes: sizes(flourPack, [220, 390, 720]),
  },
  {
    id: "rice-flour",
    name: "Rice Flour",
    nameSi: "හාල් පිටි",
    category: "flours",
    blurb: "Fine rice flour for hoppers, strings, and batter.",
    kind: "pouch",
    tone: "#efe6d4",
    accent: "#cbb892",
    sizes: sizes(flourPack, [180, 280, 520]),
  },
  {
    id: "coconut-oil",
    name: "Coconut Oil",
    nameSi: "පොල් තෙල්",
    category: "oils",
    blurb: "Pure coconut oil for cooking and everyday use.",
    kind: "bottle",
    tone: "#f4efe4",
    accent: "#234b35",
    sizes: sizes(["750ml", "1000ml"], [1450, 1850]),
  },
];

export function formatLkr(value: number) {
  return `LKR ${value.toLocaleString("en-LK")}`;
}

export function resolveLine(item: { productId: string; sizeId: string; qty: number }) {
  const product = products.find((entry) => entry.id === item.productId);
  const size = product?.sizes.find((entry) => entry.id === item.sizeId);
  if (!product || !size) return null;
  return { product, size, lineTotal: size.price * item.qty };
}

export function normalizePhone(input: string) {
  const compact = input.replace(/[^\d+]/g, "");
  let local = compact;
  if (local.startsWith("+94")) local = `0${local.slice(3)}`;
  else if (local.startsWith("94") && local.length === 11) local = `0${local.slice(2)}`;
  else if (/^7\d{8}$/.test(local)) local = `0${local}`;
  if (!/^07\d{8}$/.test(local)) return null;
  return local;
}
