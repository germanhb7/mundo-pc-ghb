const store = [
  {
    id: "KB-001",
    title: "Teclado Mecánico RGB",
    description: "Switches rojos, anti-ghosting, retroiluminación RGB.",
    code: "PERI-KB-001",
    price: 59999,
    status: true,
    stock: 20,
    category: "Periféricos",
    thumbnails: ["https://i.imgur.com/GsgUkjd.png"]
  },
  {
    id: "MS-002",
    title: "Mouse Gamer 8K DPI",
    description: "Sensor óptico preciso, 6 botones programables.",
    code: "PERI-MS-002",
    price: 34999,
    status: true,
    stock: 35,
    category: "Periféricos",
    thumbnails: ["https://i.imgur.com/oV9TUvx.png"]
  },
  {
    id: "HD-003",
    title: "Headset 7.1",
    description: "Sonido envolvente, micrófono con cancelación de ruido.",
    code: "PERI-HD-003",
    price: 69999,
    status: true,
    stock: 15,
    category: "Audio",
    thumbnails: ["https://i.imgur.com/wxgRMx6.png"]
  }
];

function all() { return [...store]; }

function add(product) {
  const id = (product.code || Date.now().toString()).slice(0, 3).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  const normalized = {
    id,
    title: String(product.title || "").trim(),
    description: String(product.description || "").trim(),
    code: String(product.code || "").trim(),
    price: Number(product.price || 0),
    status: Boolean(product.status ?? true),
    stock: Number(product.stock || 0),
    category: String(product.category || "Periféricos").trim(),
    thumbnails: Array.isArray(product.thumbnails) ? product.thumbnails : [""]
  };
  store.unshift(normalized);
  return normalized;
}

function removeById(id) {
  const idx = store.findIndex(p => p.id === id);
  if (idx !== -1) {
    const [removed] = store.splice(idx, 1);
    return removed;
  }
  return null;
}

module.exports = { all, add, removeById };
