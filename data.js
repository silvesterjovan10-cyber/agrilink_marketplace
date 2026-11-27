// AgriLink v2 – Fictitious data only

const PRODUCTS = [
  {
    id: "p1",
    name: "Longe 5 Maize Seed (2kg)",
    category: "Seeds",
    batchCode: "SEED-UG-2026-0042",
    price: 28000,
    dealer: "Green Valley Agro – Mbale",
    status: "genuine",
    description: "Certified open-pollinated maize seed for mid-altitude areas."
  },
  {
    id: "p2",
    name: "NPK 17:17:17 Fertiliser (50kg)",
    category: "Fertiliser",
    batchCode: "FERT-UG-2026-0118",
    price: 145000,
    dealer: "FarmCare Supplies – Tororo",
    status: "genuine",
    description: "Balanced compound fertiliser for basal application."
  },
  {
    id: "p3",
    name: "Cypermethrin 5% EC (1 litre)",
    category: "Pesticide",
    batchCode: "PEST-UG-2026-0077",
    price: 32000,
    dealer: "AgroShield Dealers – Iganga",
    status: "genuine",
    description: "Broad-spectrum insecticide for common field pests."
  },
  {
    id: "p4",
    name: "Bean Seed K131 (1kg)",
    category: "Seeds",
    batchCode: "SEED-UG-2026-0091",
    price: 15000,
    dealer: "Green Valley Agro – Mbale",
    status: "genuine",
    description: "Improved bean variety with good disease tolerance."
  },
  {
    id: "p5",
    name: "Urea 46% (50kg)",
    category: "Fertiliser",
    batchCode: "FERT-UG-2026-0155",
    price: 120000,
    dealer: "FarmCare Supplies – Tororo",
    status: "genuine",
    description: "Nitrogen fertiliser for top dressing."
  },
  {
    id: "p6",
    name: "Glyphosate 480g/L (1 litre)",
    category: "Pesticide",
    batchCode: "PEST-UG-2026-0033",
    price: 28000,
    dealer: "AgroShield Dealers – Iganga",
    status: "genuine",
    description: "Non-selective herbicide for land preparation."
  }
];

const GENUINE_CODES = PRODUCTS.map(p => p.batchCode);

const DEALERS = [
  { id: "d1", name: "Green Valley Agro", location: "Mbale", products: 2, status: "Active" },
  { id: "d2", name: "FarmCare Supplies", location: "Tororo", products: 2, status: "Active" },
  { id: "d3", name: "AgroShield Dealers", location: "Iganga", products: 2, status: "Active" }
];

const USERS = {
  farmer: {
    phone: "0772000111",
    password: "farmer123",
    name: "Amina N.",
    role: "farmer"
  },
  admin: {
    phone: "0701222333",
    password: "admin123",
    name: "John K.",
    role: "admin"
  }
};
