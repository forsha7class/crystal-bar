/* Cart state: localStorage-backed, quantity by line id, plus a per-line note. */

const CART_KEY = "crystal-bar-cart-v1";
const LANG_KEY = "crystal-bar-lang";
const ORDER_KEY = "crystal-bar-order-v1";

function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(lines) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
  } catch {
    /* private mode: the cart simply does not survive a reload */
  }
}

function allItems() {
  const items = MENU.map((m) => ({ ...m, kind: "menu" }));
  Object.values(BUNDLES).forEach((b) => items.push({ ...b, kind: "bundle" }));
  return items;
}

function findItem(id) {
  return allItems().find((i) => i.id === id) || null;
}

const Cart = {
  lines: readCart(),

  add(id, qty = 1) {
    const item = findItem(id);
    if (!item) return;
    const line = this.lines.find((l) => l.id === id);
    if (line) {
      line.qty += qty;
    } else {
      this.lines.push({ id, qty, note: "" });
    }
    this.save();
  },

  setQty(id, qty) {
    const line = this.lines.find((l) => l.id === id);
    if (!line) return;
    line.qty = Math.max(1, Math.min(20, qty));
    this.save();
  },

  setNote(id, note) {
    const line = this.lines.find((l) => l.id === id);
    if (!line) return;
    line.note = note;
    this.save();
  },

  remove(id) {
    this.lines = this.lines.filter((l) => l.id !== id);
    this.save();
  },

  clear() {
    this.lines = [];
    this.save();
  },

  count() {
    return this.lines.reduce((n, l) => n + l.qty, 0);
  },

  subtotal() {
    return this.lines.reduce((sum, l) => {
      const item = findItem(l.id);
      return item ? sum + item.price * l.qty : sum;
    }, 0);
  },

  detailed() {
    return this.lines
      .map((l) => {
        const item = findItem(l.id);
        return item ? { ...l, item, lineTotal: item.price * l.qty } : null;
      })
      .filter(Boolean);
  },

  save() {
    writeCart(this.lines);
  },
};

window.Cart = Cart;
