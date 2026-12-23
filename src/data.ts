/* ============================================================
   data.ts — ALL the game's "content" lives here.

   This file is on purpose separate from the game logic. To add a
   new trash item or a new level later, you only edit THIS file —
   you don't have to touch the game engine. See README.md.
   ============================================================ */

export type BinId = "compost" | "recyclable" | "hazardous" | "nonRecyclable";

export interface Bin {
  /** internal name used by items below ("bin" field) */
  id: BinId;
  /** what the player sees */
  label: string;
  /** bin color from the design doc */
  color: string;
  /** little icon shown on the bin */
  emoji: string;
}

/**
 * What a level can put in the spotlight:
 *   dirty / clean  the same thing with and without food on it
 *   tricky         looks like it belongs in another bin
 *   device         batteries, electronics and medical items
 *   kitchen, bathroom, office, party   where you find it (levels 16 to 19)
 */
export type Tag =
  | "dirty"
  | "clean"
  | "tricky"
  | "device"
  | "kitchen"
  | "bathroom"
  | "office"
  | "party";

export interface WasteItem {
  /** shown to the player */
  name: string;
  /** the picture; leave it out when art.ts has a drawing with this name */
  emoji?: string;
  /** which bin id is CORRECT for this item */
  bin: BinId;
  /** the first level it falls in */
  from: number;
  tags: Tag[];
  /** a short educational fact shown after sorting */
  fact: string;
}

export interface Level {
  level: number;
  /** pixels per second the item falls */
  speed: number;
  /** how many correct sorts finish the level */
  itemsToSort: number;
  /** how many items can fall at the same time */
  concurrent: number;
  /** which bins appear on screen this level */
  allowedBins: BinId[];
  /** the learning theme (shown at level start) */
  focus: string;
  /** items that teach the theme: about two in three falling items are these */
  spotlight?: (item: WasteItem) => boolean;
}

/* ---- The four bins ---------------------------------------- */
export const BINS: Bin[] = [
  { id: "compost", label: "Compost", color: "#8B5E3C", emoji: "🌱" },
  { id: "recyclable", label: "Recyclable", color: "#206135", emoji: "♻️" },
  { id: "hazardous", label: "Hazardous", color: "#D97706", emoji: "⚠️" },
  { id: "nonRecyclable", label: "Non-Recyclable", color: "#4B5563", emoji: "🗑️" },
];

// Quick lookup helper: BIN_BY_ID["compost"] -> the compost bin object
export const BIN_BY_ID = Object.fromEntries(BINS.map((b) => [b.id, b])) as Record<BinId, Bin>;

/* ---- The waste items --------------------------------------- */
export const ITEMS: WasteItem[] = [
  {
    name: "Banana Peel",
    emoji: "🍌",
    bin: "compost",
    from: 3,
    tags: ["kitchen"],
    fact: "Banana peels break down in weeks and enrich soil with potassium.",
  },
  {
    name: "Apple Core",
    emoji: "🍎",
    bin: "compost",
    from: 3,
    tags: ["kitchen"],
    fact: "Apple cores compost quickly, seeds and all.",
  },
  {
    name: "Vegetable Scraps",
    emoji: "🥦",
    bin: "compost",
    from: 3,
    tags: ["kitchen"],
    fact: "Vegetable scraps turn into rich compost instead of landfill methane.",
  },
  {
    name: "Fruit Peels",
    emoji: "🍊",
    bin: "compost",
    from: 3,
    tags: ["kitchen"],
    fact: "Fruit peels compost well and keep food waste out of landfill.",
  },
  {
    name: "Eggshells",
    bin: "compost",
    from: 3,
    tags: ["kitchen"],
    fact: "Crushed eggshells add calcium to compost.",
  },
  {
    name: "Stale Bread",
    emoji: "🍞",
    bin: "compost",
    from: 4,
    tags: ["kitchen"],
    fact: "Bread composts. Bury it in the middle of the pile so it doesn't attract pests.",
  },
  {
    name: "Coffee Grounds",
    bin: "compost",
    from: 7,
    tags: ["kitchen", "office"],
    fact: "Used coffee grounds add nitrogen that composting microbes love.",
  },
  {
    name: "Tea Bags",
    bin: "compost",
    from: 7,
    tags: ["kitchen", "office"],
    fact: "Tea leaves compost well. Check that the bag itself isn't plastic.",
  },
  {
    name: "Dry Leaves",
    emoji: "🍂",
    bin: "compost",
    from: 7,
    tags: [],
    fact: "Dry leaves are 'browns': the carbon that balances a compost pile.",
  },
  {
    name: "Grass Clippings",
    emoji: "🌿",
    bin: "compost",
    from: 7,
    tags: [],
    fact: "Fresh grass clippings are 'greens', rich in nitrogen.",
  },
  {
    name: "Wilted Flowers",
    emoji: "🥀",
    bin: "compost",
    from: 7,
    tags: ["party"],
    fact: "Old flowers and plant trimmings belong in the compost.",
  },
  {
    name: "Corn Cob",
    emoji: "🌽",
    bin: "compost",
    from: 7,
    tags: ["kitchen"],
    fact: "Corn cobs compost slowly. Chop them up to speed it along.",
  },
  {
    name: "Nut Shells",
    emoji: "🥜",
    bin: "compost",
    from: 7,
    tags: ["kitchen", "party"],
    fact: "Nut shells add carbon and help air move through the compost.",
  },
  {
    name: "Potato Peels",
    emoji: "🥔",
    bin: "compost",
    from: 7,
    tags: ["kitchen"],
    fact: "Potato peels are mostly water and starch, so they break down fast.",
  },
  {
    name: "Watermelon Rind",
    emoji: "🍉",
    bin: "compost",
    from: 7,
    tags: ["kitchen", "party"],
    fact: "Watermelon rind is over 90% water. Cut it up and it composts quickly.",
  },
  {
    name: "Carved Pumpkin",
    emoji: "🎃",
    bin: "compost",
    from: 7,
    tags: ["party"],
    fact: "After Halloween, take out the candle and compost the pumpkin.",
  },
  {
    name: "Used Paper Towel",
    emoji: "🧻",
    bin: "compost",
    from: 10,
    tags: ["tricky", "kitchen"],
    fact: "Used paper towel is too short-fibred to recycle, but with only food on it, it composts.",
  },
  {
    name: "PET Bottle",
    bin: "recyclable",
    from: 1,
    tags: [],
    fact: "Empty, rinsed plastic bottles can become new bottles or clothing fibre.",
  },
  {
    name: "Glass Jar",
    bin: "recyclable",
    from: 1,
    tags: ["clean", "kitchen"],
    fact: "Glass can be recycled again and again without losing quality.",
  },
  {
    name: "Aluminium Can",
    bin: "recyclable",
    from: 1,
    tags: ["party"],
    fact: "Recycling a can saves about 95% of the energy of making a new one.",
  },
  {
    name: "Cardboard",
    emoji: "📦",
    bin: "recyclable",
    from: 1,
    tags: ["office"],
    fact: "Flatten clean, dry cardboard so it recycles efficiently.",
  },
  {
    name: "Newspaper",
    emoji: "📰",
    bin: "recyclable",
    from: 1,
    tags: [],
    fact: "Paper can be recycled about 5 to 7 times before its fibres get too short.",
  },
  {
    name: "Food Tin",
    emoji: "🥫",
    bin: "recyclable",
    from: 2,
    tags: ["kitchen"],
    fact: "Steel food tins are recycled easily. Give them a quick rinse first.",
  },
  {
    name: "Shampoo Bottle",
    emoji: "🧴",
    bin: "recyclable",
    from: 2,
    tags: ["bathroom"],
    fact: "Bathroom bottles are recyclable too, and often forgotten. Empty them first.",
  },
  {
    name: "Glass Bottle",
    emoji: "🍾",
    bin: "recyclable",
    from: 2,
    tags: ["party"],
    fact: "One recycled glass bottle saves energy and raw sand.",
  },
  {
    name: "Office Paper",
    emoji: "📄",
    bin: "recyclable",
    from: 2,
    tags: ["office"],
    fact: "Clean office paper is high-quality fibre that mills are happy to get.",
  },
  {
    name: "Envelope",
    emoji: "✉️",
    bin: "recyclable",
    from: 2,
    tags: ["office"],
    fact: "Paper envelopes are recyclable, and most mills can handle small windows.",
  },
  {
    name: "Old Notebook",
    emoji: "📓",
    bin: "recyclable",
    from: 2,
    tags: ["office"],
    fact: "Recycle the pages. Take off a plastic cover or metal spiral first.",
  },
  {
    name: "Paper Bag",
    emoji: "🛍️",
    bin: "recyclable",
    from: 6,
    tags: ["clean", "party"],
    fact: "A clean, dry paper bag is recyclable. Reuse it first if you can.",
  },
  {
    name: "Clean Pizza Box",
    bin: "recyclable",
    from: 6,
    tags: ["clean", "tricky", "party"],
    fact: "No grease and no crumbs means this box recycles like any cardboard.",
  },
  {
    name: "Battery",
    emoji: "🔋",
    bin: "hazardous",
    from: 8,
    tags: ["device", "office"],
    fact: "Batteries can leak toxic metals and start fires. Take them to a drop-off point.",
  },
  {
    name: "Light Bulb",
    emoji: "💡",
    bin: "hazardous",
    from: 8,
    tags: [],
    fact: "Some bulbs contain mercury and need special disposal.",
  },
  {
    name: "Paint Can",
    bin: "hazardous",
    from: 8,
    tags: ["tricky"],
    fact: "Leftover paint is hazardous. Never pour it down the drain.",
  },
  {
    name: "Spray Can",
    bin: "hazardous",
    from: 8,
    tags: ["tricky", "bathroom"],
    fact: "A spray can that isn't empty is under pressure and can burst or burn.",
  },
  {
    name: "Household Chemicals",
    emoji: "🧪",
    bin: "hazardous",
    from: 8,
    tags: ["kitchen"],
    fact: "Strong cleaners can react with other waste. Never mix them or pour them away.",
  },
  {
    name: "Motor Oil",
    emoji: "🛢️",
    bin: "hazardous",
    from: 8,
    tags: [],
    fact: "One litre of used motor oil can spoil a huge amount of water. Garages often take it back.",
  },
  {
    name: "Smartphone",
    emoji: "📱",
    bin: "hazardous",
    from: 9,
    tags: ["device", "office"],
    fact: "Old phones are e-waste. Recycling them recovers precious metals.",
  },
  {
    name: "Medicine",
    emoji: "💊",
    bin: "hazardous",
    from: 9,
    tags: ["device", "bathroom"],
    fact: "Return unused medicine to a pharmacy that takes it back, not the bin or the toilet.",
  },
  {
    name: "Laptop",
    emoji: "💻",
    bin: "hazardous",
    from: 9,
    tags: ["device", "office"],
    fact: "Laptops hold metals worth recovering and a battery that can catch fire.",
  },
  {
    name: "Old Television",
    emoji: "📺",
    bin: "hazardous",
    from: 9,
    tags: ["device"],
    fact: "Older TVs can contain lead. Take them to an e-waste collection point.",
  },
  {
    name: "Headphones",
    emoji: "🎧",
    bin: "hazardous",
    from: 9,
    tags: ["device", "office"],
    fact: "Anything with a plug, a battery or a cable is e-waste.",
  },
  {
    name: "Smartwatch",
    emoji: "⌚",
    bin: "hazardous",
    from: 9,
    tags: ["device"],
    fact: "Small gadgets hide small batteries. They are e-waste too.",
  },
  {
    name: "Thermometer",
    emoji: "🌡️",
    bin: "hazardous",
    from: 9,
    tags: ["device", "bathroom"],
    fact: "Old glass thermometers may hold mercury, which is poisonous if it spills.",
  },
  {
    name: "Used Needle",
    emoji: "💉",
    bin: "hazardous",
    from: 9,
    tags: ["device", "bathroom"],
    fact: "Used needles go in a sharps container, so nobody gets hurt.",
  },
  {
    name: "Nail Polish",
    emoji: "💅",
    bin: "hazardous",
    from: 10,
    tags: ["tricky", "bathroom"],
    fact: "Nail polish is flammable and holds strong solvents, so it is hazardous waste.",
  },
  {
    name: "Printer Cartridge",
    emoji: "🖨️",
    bin: "hazardous",
    from: 10,
    tags: ["tricky", "office"],
    fact: "Ink and toner cartridges need special handling. Many shops take them back.",
  },
  {
    name: "Unused Firecracker",
    emoji: "🧨",
    bin: "hazardous",
    from: 10,
    tags: ["party"],
    fact: "Unused firecrackers can still go off. Ask your local waste or fire service.",
  },
  {
    name: "Fire Extinguisher",
    emoji: "🧯",
    bin: "hazardous",
    from: 13,
    tags: [],
    fact: "Extinguishers are under pressure, even old ones. Never crush them or bin them.",
  },
  {
    name: "Face Mask",
    bin: "nonRecyclable",
    from: 1,
    tags: ["bathroom"],
    fact: "Disposable masks mix several materials and can't be recycled.",
  },
  {
    name: "Ceramic",
    bin: "nonRecyclable",
    from: 1,
    tags: ["tricky", "kitchen"],
    fact: "Ceramics melt at a higher temperature than glass, so they spoil glass recycling.",
  },
  {
    name: "Plastic Film",
    bin: "nonRecyclable",
    from: 1,
    tags: ["tricky", "kitchen"],
    fact: "Thin plastic film jams sorting machines. Keep it out of the recycling.",
  },
  {
    name: "Styrofoam",
    bin: "nonRecyclable",
    from: 1,
    tags: ["party"],
    fact: "Styrofoam is rarely recyclable and breaks into harmful bits.",
  },
  {
    name: "Candy Wrapper",
    emoji: "🍬",
    bin: "nonRecyclable",
    from: 1,
    tags: ["party"],
    fact: "Shiny wrappers mix plastic and metal layers that can't be separated.",
  },
  {
    name: "Old Sponge",
    emoji: "🧽",
    bin: "nonRecyclable",
    from: 2,
    tags: ["kitchen", "bathroom"],
    fact: "Most kitchen sponges are plastic foam and can't be recycled.",
  },
  {
    name: "Toothbrush",
    emoji: "🪥",
    bin: "nonRecyclable",
    from: 2,
    tags: ["bathroom"],
    fact: "A toothbrush mixes plastics and nylon bristles, so it can't be recycled at home.",
  },
  {
    name: "Used Pen",
    emoji: "🖊️",
    bin: "nonRecyclable",
    from: 2,
    tags: ["office"],
    fact: "Pens mix plastic, metal and ink. A refillable one makes less waste.",
  },
  {
    name: "Sticking Plaster",
    emoji: "🩹",
    bin: "nonRecyclable",
    from: 2,
    tags: ["bathroom"],
    fact: "Used plasters are a hygiene risk, so they go in general waste.",
  },
  {
    name: "Balloon",
    emoji: "🎈",
    bin: "nonRecyclable",
    from: 2,
    tags: ["party"],
    fact: "Balloons aren't recyclable and can harm animals that swallow them.",
  },
  {
    name: "Cigarette Butt",
    emoji: "🚬",
    bin: "nonRecyclable",
    from: 4,
    tags: ["party"],
    fact: "Cigarette filters are plastic, not cotton, and litter for years.",
  },
  {
    name: "Pizza Box",
    bin: "nonRecyclable",
    from: 6,
    tags: ["dirty", "tricky", "party"],
    fact: "Grease soaks into the fibres, so an oily pizza box spoils paper recycling.",
  },
  {
    name: "Dirty Sauce Jar",
    bin: "nonRecyclable",
    from: 6,
    tags: ["dirty", "kitchen"],
    fact: "Food left inside spoils clean recycling. Rinse the jar and it can be recycled.",
  },
  {
    name: "Oily Bottle",
    bin: "nonRecyclable",
    from: 6,
    tags: ["dirty", "kitchen"],
    fact: "Oil spreads to everything around it. Wash the bottle and it can be recycled.",
  },
  {
    name: "Till Receipt",
    emoji: "🧾",
    bin: "nonRecyclable",
    from: 10,
    tags: ["tricky", "office"],
    fact: "Most receipts are coated thermal paper, which spoils paper recycling.",
  },
  {
    name: "Takeaway Cup",
    emoji: "🥤",
    bin: "nonRecyclable",
    from: 10,
    tags: ["tricky", "party", "office"],
    fact: "Takeaway cups mix paper and plastic layers that few places can recycle.",
  },
  {
    name: "Broken Wine Glass",
    emoji: "🍷",
    bin: "nonRecyclable",
    from: 10,
    tags: ["tricky", "party", "kitchen"],
    fact: "Drinking glass melts differently from jars and bottles. Wrap it and bin it.",
  },
  {
    name: "Broken Mirror",
    emoji: "🪞",
    bin: "nonRecyclable",
    from: 10,
    tags: ["tricky", "bathroom"],
    fact: "The coating on a mirror means it can't go with bottles and jars.",
  },
  {
    name: "Razor",
    emoji: "🪒",
    bin: "nonRecyclable",
    from: 10,
    tags: ["tricky", "bathroom"],
    fact: "A disposable razor mixes steel and plastic. Wrap the blade before you bin it.",
  },
  {
    name: "Wax Crayon",
    emoji: "🖍️",
    bin: "nonRecyclable",
    from: 13,
    tags: ["office"],
    fact: "Crayons are wax and can't be recycled. Give usable ones away.",
  },
];

// Group items by bin — handy for the "Learn About Waste" screen and
// for building each level's item pool.
export const ITEMS_BY_BIN = BINS.reduce(
  (acc, bin) => {
    acc[bin.id] = ITEMS.filter((it) => it.bin === bin.id);
    return acc;
  },
  {} as Record<BinId, WasteItem[]>,
);

/* ---- Levels -------------------------------------------------
   Levels 1 to 15 follow the design doc. 16 to 20 tour the places
   waste comes from and end with everything at full speed. To tweak
   one, just edit it; to add more, copy a block (see README.md).
------------------------------------------------------------- */
const ALL_BINS: BinId[] = ["compost", "recyclable", "hazardous", "nonRecyclable"];
const BASIC_BINS: BinId[] = ["compost", "recyclable", "nonRecyclable"];
const has = (item: WasteItem, ...tags: Tag[]): boolean => tags.some((t) => item.tags.includes(t));

export const LEVELS: Level[] = [
  {
    level: 1,
    speed: 70,
    itemsToSort: 8,
    concurrent: 1,
    allowedBins: ["recyclable", "nonRecyclable"],
    focus: "Recyclable vs Non-Recyclable",
  },
  {
    level: 2,
    speed: 85,
    itemsToSort: 10,
    concurrent: 1,
    allowedBins: ["recyclable", "nonRecyclable"],
    focus: "More common household waste",
    spotlight: (i) => i.from === 2,
  },
  {
    level: 3,
    speed: 100,
    itemsToSort: 12,
    concurrent: 1,
    allowedBins: BASIC_BINS,
    focus: "Introducing Compost",
    spotlight: (i) => i.bin === "compost",
  },
  {
    level: 4,
    speed: 115,
    itemsToSort: 15,
    concurrent: 1,
    allowedBins: BASIC_BINS,
    focus: "Mixed sorting across 3 bins",
  },
  {
    level: 5,
    speed: 130,
    itemsToSort: 18,
    concurrent: 1,
    allowedBins: BASIC_BINS,
    focus: "Milestone: all basic waste types",
  },
  {
    level: 6,
    speed: 140,
    itemsToSort: 20,
    concurrent: 1,
    allowedBins: BASIC_BINS,
    focus: "Clean vs contaminated recyclables",
    spotlight: (i) => has(i, "clean", "dirty"),
  },
  {
    level: 7,
    speed: 150,
    itemsToSort: 25,
    concurrent: 1,
    allowedBins: BASIC_BINS,
    focus: "More compostable materials",
    spotlight: (i) => i.bin === "compost" && i.from === 7,
  },
  {
    level: 8,
    speed: 160,
    itemsToSort: 30,
    concurrent: 1,
    allowedBins: ALL_BINS,
    focus: "⚠️ Introducing Hazardous Waste",
    spotlight: (i) => i.bin === "hazardous",
  },
  {
    level: 9,
    speed: 175,
    itemsToSort: 35,
    concurrent: 1,
    allowedBins: ALL_BINS,
    focus: "Batteries, electronics & medicines",
    spotlight: (i) => has(i, "device"),
  },
  {
    level: 10,
    speed: 190,
    itemsToSort: 40,
    concurrent: 1,
    allowedBins: ALL_BINS,
    focus: "Tricky look-alike items",
    spotlight: (i) => has(i, "tricky"),
  },
  {
    level: 11,
    speed: 200,
    itemsToSort: 45,
    concurrent: 2,
    allowedBins: ALL_BINS,
    focus: "Multiple items at once!",
  },
  {
    level: 12,
    speed: 215,
    itemsToSort: 50,
    concurrent: 2,
    allowedBins: ALL_BINS,
    focus: "Contamination awareness challenge",
    spotlight: (i) => has(i, "clean", "dirty", "tricky"),
  },
  {
    level: 13,
    speed: 230,
    itemsToSort: 60,
    concurrent: 2,
    allowedBins: ALL_BINS,
    focus: "Advanced mixed waste",
    spotlight: (i) => i.from >= 8,
  },
  {
    level: 14,
    speed: 245,
    itemsToSort: 70,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "Minimal reaction time!",
  },
  {
    level: 15,
    speed: 260,
    itemsToSort: 80,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "🌍 Sustainability Challenge: every item",
  },
  {
    level: 16,
    speed: 265,
    itemsToSort: 85,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "🍳 Kitchen clear-out",
    spotlight: (i) => has(i, "kitchen"),
  },
  {
    level: 17,
    speed: 270,
    itemsToSort: 90,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "🛁 Bathroom cabinet",
    spotlight: (i) => has(i, "bathroom"),
  },
  {
    level: 18,
    speed: 280,
    itemsToSort: 95,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "💼 Office tidy-up",
    spotlight: (i) => has(i, "office"),
  },
  {
    level: 19,
    speed: 290,
    itemsToSort: 100,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "🎉 After the party",
    spotlight: (i) => has(i, "party"),
  },
  {
    level: 20,
    speed: 300,
    itemsToSort: 110,
    concurrent: 3,
    allowedBins: ALL_BINS,
    focus: "🏆 Zero Waste Final: everything at full speed",
  },
];

/** Everything that can fall in a level. */
export function levelItems(level: Level): WasteItem[] {
  return ITEMS.filter((it) => it.from <= level.level && level.allowedBins.includes(it.bin));
}

/* ---- Scoring (straight from the design doc) ---------------- */
export const SCORING = {
  correct: 100,
  fastBonus: 50, // EXTRA when sorted in under 2 seconds (100 -> 150)
  fastThresholdMs: 2000,
  compostCorrect: 125, // flat points for a correct compost sort
  hazardousCorrect: 150, // flat points for a correct hazardous sort
  wrongBin: -50,
  missed: -75,
  streak5Bonus: 250,
  streak10Bonus: 500,
  perfectLevelBonus: 1000,
} as const;

/* ---- A few rotating sustainability quotes for the splash --- */
export const QUOTES = [
  "We do not inherit the Earth from our ancestors; we borrow it from our children.",
  "The greatest threat to our planet is the belief that someone else will save it.",
  "Every piece of trash sorted right is a small win for the planet.",
  "Reduce, reuse, recycle — in that order.",
];
