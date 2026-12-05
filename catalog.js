// ===== CATALOG (products page only) =====
// Photos live in the public Supabase Storage bucket "Products-all" (one folder per category).
// Loaded after app.js and before products.js. Each photo = one product card.
// Prices / descriptions below are placeholders (set per category) - edit them here.
const BUCKET_URL =
  "https://bwvugaovuqgushcfowrs.supabase.co/storage/v1/object/public/Products-all/";

const SWISS2P_FILES = [
  "IMG20261020185141",
  "IMG20261020185218",
  "IMG20261020185304",
  "IMG20261020185335",
  "IMG20261020185410",
  "IMG20261020185449",
  "IMG20261021144819",
  "IMG20261021144821",
  "IMG20261021144825",
  "IMG20261021144827",
];

// folder = category key = Supabase folder name
const CATALOG = [
  {
    cat: "amal-classic-2p",
    label: "Amal Classic 2 Piece",
    count: 50,
    price: 1250,
    desc: "Amal Classic 2 piece suit with matching shirt and trouser fabric in a bold printed design.",
  },
  {
    cat: "classic-cotton-2p",
    label: "Classic Cotton 2 Piece",
    count: 33,
    price: 1000,
    desc: "Printed classic cotton shirt and trouser fabric. Soft, breathable cotton for everyday wear.",
  },
  {
    cat: "classic-cotton-3p",
    label: "Classic Cotton 3 Piece",
    count: 36,
    price: 1500,
    desc: "Printed classic cotton 3 piece suit with a matching dupatta. Comfortable fabric for everyday wear.",
  },
  {
    cat: "j-swiss-lawn",
    label: "J. Swiss Lawn",
    count: 9,
    price: 600,
    desc: "Printed j. Swiss lawn suit from our 3 suits deal. Bright prints, packed and ready to stitch.",
  },
  {
    cat: "jhalak-digital",
    label: "Jhalak Digital",
    count: 31,
    price: 1100,
    desc: "Jhalak Digital 1 piece suit fabric with a bold digital print on a soft ground.",
  },
  {
    cat: "lakhani-fabric",
    label: "Lakhani Fabric",
    count: 24,
    price: 1750,
    desc: "Lakhani Fabric printed 3 piece set with shirt, plain trouser fabric and dupatta.",
  },
  {
    cat: "polo-cotton",
    label: "Polo Cotton",
    count: 40,
    price: 350,
    oldPrice: 500,
    desc: "Polo Cotton printed suit fabric. Soft, durable cotton for everyday wear.",
  },
  {
    cat: "swiss-lawn-2p",
    label: "Swiss Lawn 2 Piece",
    files: SWISS2P_FILES,
    price: 600,
    desc: "Swiss lawn 2 piece suit in a bright print. Lightweight fabric at an easy price.",
  },
  {
    cat: "swiss-lawn-3p",
    label: "Swiss Lawn 3 Piece",
    count: 26,
    price: 850,
    desc: "Swiss lawn 3 piece suit with printed shirt, trouser and dupatta. Light and airy.",
  },
];

(function buildCatalog() {
  let id = 1000;
  CATALOG.forEach((c) => {
    CAT_LABELS[c.cat] = c.label;
    const files =
      c.files ||
      Array.from(
        { length: c.count },
        (_, i) => c.cat + "-" + String(i + 1).padStart(2, "0"),
      );
    files.forEach((f, i) => {
      const n = String(i + 1).padStart(2, "0");
      // Rating / reviews are placeholders, derived from position so they stay stable
      const k = (id * 7 + i * 3) % 6;
      products.push({
        id: ++id,
        catalog: true,
        name: c.label + " " + n,
        cat: c.cat,
        price: c.price,
        oldPrice: c.oldPrice || null,
        badge:
          i === 0 ? "new" : i === 1 ? "popular" : c.oldPrice ? "sale" : null,
        rating: +(4.4 + k / 10).toFixed(1),
        reviews: 18 + ((id * 13) % 90),
        desc: c.desc,
        img: BUCKET_URL + c.cat + "/" + f + ".webp",
        imgPos: "center 25%",
      });
    });
  });
})();
