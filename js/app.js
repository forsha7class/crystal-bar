/* Page behaviour: language, menu render, search, cart, checkout, USDT rate, WhatsApp handoff.

   The page's markup: the sheets (#all-sheet, #cart-sheet, #checkout-sheet, #done-sheet), the
   nav's cart (#cart-open) and the phone bar's (#cart-open-2), and the one action every other
   button opens the full menu with (data-open="all-sheet") or adds the bundle with
   (data-add="bundle-valentine"). Nothing here assumes an element the page does not have. */

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let lang = (localStorage.getItem(LANG_KEY) || "id") === "en" ? "en" : "id";
  let activeCat = "all";
  let query = "";
  let payMethod = "qris";
  let rate = CONFIG.FALLBACK_RATE;

  const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

  /* ------------------------------------------------------------------ language */
  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || (I18N.id && I18N.id[key]) || key;
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    $$("[data-i18n-ph]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n-ph"));
      if (value) el.setAttribute("placeholder", value);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n-aria"));
      if (value) el.setAttribute("aria-label", value);
    });
    const sw = $("#lang-switch");
    if (sw) {
      sw.setAttribute("aria-pressed", String(lang === "en"));
      sw.setAttribute("aria-label", lang === "id" ? "Switch to English" : "Ganti ke bahasa Indonesia");
    }
    renderChips();
    renderMenu();
    renderCart();
  }

  /* ------------------------------------------------------------------ menu */
  function matches(item) {
    if (activeCat !== "all" && item.cat !== activeCat) return false;
    if (!query) return true;
    return [item.name[lang], item.name.id, item.desc[lang], item.desc.id]
      .join(" ")
      .toLowerCase()
      .includes(query);
  }

  function renderChips() {
    const box = $("#menu-chips");
    if (!box) return;
    box.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (cat.id === activeCat ? " is-on" : "");
      btn.textContent = cat.label[lang];
      btn.setAttribute("aria-pressed", String(cat.id === activeCat));
      btn.addEventListener("click", () => {
        activeCat = cat.id;
        renderChips();
        renderMenu();
      });
      box.appendChild(btn);
    });
  }

  function card(item) {
    const el = document.createElement("article");
    el.className = "shop-card";

    const tagText =
      item.tag === "valentine"
        ? "Valentine"
        : item.tag === "noalcohol"
          ? lang === "id" ? "Tanpa alkohol" : "Alcohol-free"
          : item.tag === "signature"
            ? lang === "id" ? "Andalan" : "Signature"
            : "";

    el.innerHTML = `
      <figure class="shop-card__media">
        <img src="assets/img/${item.img}-500.jpg" srcset="assets/img/${item.img}-500.jpg 500w, assets/img/${item.img}-960.jpg 960w" sizes="72px" width="500" height="625" alt="" loading="lazy" decoding="async">
      </figure>
      <div class="shop-card__body">
        <h3 class="shop-card__name">${item.name[lang]}</h3>
        <p class="shop-card__desc">${item.desc[lang]}</p>
        <span class="shop-card__price">${rupiah(item.price)}${tagText ? ` · ${tagText}` : ""}</span>
      </div>
      <button class="add-btn" type="button" aria-label="${lang === "id" ? "Tambah" : "Add"} ${item.name[lang]}">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      </button>`;

    el.querySelector(".add-btn").addEventListener("click", () => {
      Cart.add(item.id, 1);
      renderCart();
      toast(t("toast.added"));
    });

    return el;
  }

  // The full menu's 22 cards are built the first time its sheet opens, and the cart's lines the first time
  // the cart opens: a visitor who reads the page never downloads 22 thumbnail photographs. Until then the
  // counts and totals (which are on the page) are updated as usual.
  let menuBuilt = false;
  let cartBuilt = false;

  function renderMenu() {
    const list = $("#menu-list");
    const empty = $("#menu-empty");
    if (!list) return;
    if (!menuBuilt) return;
    const items = MENU.filter(matches);
    list.innerHTML = "";
    items.forEach((item) => list.appendChild(card(item)));
    if (empty) empty.hidden = items.length > 0;
  }

  /* ------------------------------------------------------------------ cart */
  function renderCart() {
    const count = Cart.count();
    const total = Cart.subtotal();

    const countEl = $("#cart-count");
    if (countEl) countEl.textContent = String(count);
    const barTotal = $("#bar-total");
    if (barTotal) barTotal.textContent = rupiah(total);

    const sub = $("#cart-sub");
    if (sub) sub.textContent = rupiah(total);
    const coTotal = $("#co-total");
    if (coTotal) coTotal.textContent = rupiah(total);
    const allSub = $("#all-sub");
    if (allSub) allSub.textContent = rupiah(total);
    updateUsdt();

    const box = $("#cart-items");
    if (!box) return;
    const detailed = Cart.detailed();
    if (!cartBuilt) return;
    box.innerHTML = "";

    const toCheckout = $("#to-checkout");
    if (!detailed.length) {
      const p = document.createElement("p");
      p.className = "cart-empty";
      p.textContent = t("cart.empty");
      box.appendChild(p);
      if (toCheckout) {
        toCheckout.disabled = true;
        toCheckout.style.opacity = ".55";
      }
      return;
    }
    if (toCheckout) {
      toCheckout.disabled = false;
      toCheckout.style.opacity = "";
    }

    detailed.forEach(({ id, qty, note, item, lineTotal }) => {
      const line = document.createElement("div");
      line.className = "line";
      line.innerHTML = `
        <img src="assets/img/${item.img}-500.jpg" alt="" width="56" height="72" loading="lazy" decoding="async">
        <div>
          <p class="line__name">${item.name[lang]}</p>
          <p class="line__note">${note ? note : item.desc[lang]}</p>
          <span class="line__price">${rupiah(lineTotal)}</span>
        </div>
        <div class="line__end">
          <div class="qty">
            <button type="button" data-act="minus" aria-label="${lang === "id" ? "Kurangi" : "Decrease"}">−</button>
            <span>${qty}</span>
            <button type="button" data-act="plus" aria-label="${lang === "id" ? "Tambah" : "Increase"}">+</button>
          </div>
          <button class="line__del" type="button" data-act="del">${t("cart.remove")}</button>
        </div>`;

      line.querySelector('[data-act="minus"]').addEventListener("click", () => {
        if (qty <= 1) Cart.remove(id);
        else Cart.setQty(id, qty - 1);
        renderCart();
      });
      line.querySelector('[data-act="plus"]').addEventListener("click", () => {
        Cart.setQty(id, qty + 1);
        renderCart();
      });
      line.querySelector('[data-act="del"]').addEventListener("click", () => {
        Cart.remove(id);
        renderCart();
        toast(t("toast.removed"));
      });

      box.appendChild(line);
    });
  }

  /* ------------------------------------------------------------------ sheets */
  let lastFocus = null;

  function openSheet(id) {
    const sheet = $(id);
    if (!sheet) return;
    if (id === "#all-sheet" && !menuBuilt) { menuBuilt = true; renderMenu(); }
    if (id === "#cart-sheet" && !cartBuilt) { cartBuilt = true; renderCart(); }
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    const focusable = sheet.querySelector("button, input, a");
    if (focusable) setTimeout(() => focusable.focus(), 40);
  }

  function closeSheets() {
    $$(".sheet").forEach((s) => (s.hidden = true));
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ------------------------------------------------------------------ toast */
  let toastTimer = null;
  function toast(message) {
    // Inside a sheet the sheet's own total is the answer: it flashes for a moment instead of a pill
    // laid over the sheet's head (a toast there covers the menu's title and its close button).
    const open = document.querySelector(".sheet:not([hidden])");
    if (open) {
      const row = open.querySelector(".sheet__foot .sheet__row") || open.querySelector(".sheet__foot");
      if (row) {
        row.classList.remove("is-flash");
        void row.offsetWidth;
        row.classList.add("is-flash");
      }
      const status = $("#toast");
      if (status) status.textContent = message;   // still read out by a screen reader (aria-live)
      return;
    }
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.hidden = true), 1900);
  }

  /* ------------------------------------------------------------------ USDT */
  function updateUsdt() {
    const idr = Cart.subtotal();
    const amount = $("#usdt-amount");
    const rateEl = $("#usdt-rate");
    if (amount) amount.textContent = idr > 0 ? (idr / rate).toFixed(2) + " USDT" : "—";
    if (rateEl) rateEl.textContent = `1 USDT ≈ ${rupiah(Math.round(rate))}`;
  }

  let rateAsked = false;
  async function loadRate() {
    // asked for the first time when a guest reaches the payment step: a visitor reading the page
    // makes no request to CoinGecko (the USDT line shows the fallback rate until then)
    if (rateAsked) return;
    rateAsked = true;
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=idr", {
        headers: { accept: "application/json" },
      });
      if (!res.ok) throw new Error("rate");
      const data = await res.json();
      const idr = data && data.tether && data.tether.idr;
      if (typeof idr === "number" && idr > 1000) {
        rate = idr;
        updateUsdt();
      }
    } catch {
      rate = CONFIG.FALLBACK_RATE;
      updateUsdt();
    }
  }

  /* ------------------------------------------------------------------ order */
  function orderCode() {
    const now = new Date();
    const stamp = String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
    const rnd = Math.random().toString(36).slice(2, 5).toUpperCase();
    return `CB-${stamp}-${rnd}`;
  }

  function buildMessage(code) {
    const name = ($("#co-name") || {}).value || "";
    const table = ($("#co-table") || {}).value || "";
    const note = ($("#co-note") || {}).value || "";
    const lines = Cart.detailed();

    const L = lang === "id"
      ? { head: "Pesanan baru dari Crystal Bar", code: "Kode", table: "Meja", name: "Nama", note: "Catatan", pay: "Bayar", total: "Total", usdt: "Perkiraan USDT", thanks: "Diantar ke meja, terima kasih." }
      : { head: "New order from Crystal Bar", code: "Code", table: "Table", name: "Name", note: "Note", pay: "Payment", total: "Total", usdt: "USDT estimate", thanks: "Bringing it to the table, thank you." };

    const body = lines
      .map((l) => `• ${l.qty}× ${l.item.name[lang]}${l.note ? ` (${l.note})` : ""} — ${rupiah(l.lineTotal)}`)
      .join("\n");

    const total = Cart.subtotal();
    const payLabel = payMethod === "qris" ? "QRIS" : "USDT (TRC20)";
    const usdtLine = payMethod === "usdt" ? `\n${L.usdt}: ${(total / rate).toFixed(2)} USDT` : "";

    return [
      `*${L.head}*`,
      `${L.code}: ${code}`,
      `${L.table}: ${table.trim() || "-"}`,
      name.trim() ? `${L.name}: ${name.trim()}` : null,
      "",
      body,
      "",
      `${L.total}: ${rupiah(total)}`,
      `${L.pay}: ${payLabel}${usdtLine}`,
      note.trim() ? `${L.note}: ${note.trim()}` : null,
      "",
      L.thanks,
    ]
      .filter((l) => l !== null)
      .join("\n");
  }

  /* ------------------------------------------------------------------ the nav's current section */
  function markCurrentSection() {
    const links = $$(".nav__links .nav__link");
    const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!targets.length) return;

    const set = (id) => {
      for (const a of links) {
        if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      }
    };

    const pick = () => {
      const line = window.innerHeight * 0.45;
      let best = null;
      for (const sec of targets) if (sec.getBoundingClientRect().top <= line) best = sec;
      set(best ? best.id : "");
    };

    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick, { passive: true });
    pick();
  }

  /* ------------------------------------------------------------------ wiring */
  function init() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
    const addr = $("#usdt-addr");
    if (addr) addr.textContent = CONFIG.USDT_ADDRESS;

    // table number from the QR link: ?meja=7 or ?table=7. Only a table the bar has (1 to TABLES) is taken,
    // so a hand-typed or mangled link leaves the field empty rather than ordering to "abc" or table 11.
    const params = new URLSearchParams(location.search);
    const table = (params.get("meja") || params.get("table") || "").trim();
    if (/^\d+$/.test(table) && +table >= 1 && +table <= CONFIG.TABLES && $("#co-table")) {
      $("#co-table").value = String(+table);
    }

    // language
    const sw = $("#lang-switch");
    if (sw) {
      sw.addEventListener("click", () => {
        lang = lang === "id" ? "en" : "id";
        localStorage.setItem(LANG_KEY, lang);
        applyLanguage();
      });
    }

    // every button that opens the full menu
    $$("[data-open]").forEach((btn) => {
      btn.addEventListener("click", () => openSheet("#" + btn.dataset.open));
    });

    // the Valentine bundle
    $$("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Cart.add(btn.dataset.add, 1);
        renderCart();
        openSheet("#cart-sheet");
        toast(t("toast.added"));   // the cart is open now, so the total flashes (a pill would cover the sheet)
      });
    });

    // the cart, from the nav and from the phone bar
    $$("#cart-open, #cart-open-2").forEach((btn) => {
      btn.addEventListener("click", () => openSheet("#cart-sheet"));
    });

    // search
    const search = $("#menu-search");
    if (search) {
      let searchTimer = null;
      search.addEventListener("input", (e) => {
        clearTimeout(searchTimer);
        const value = e.target.value.trim().toLowerCase();
        searchTimer = setTimeout(() => {
          query = value;
          renderMenu();
        }, 150);
      });
    }

    // the full menu's foot: to the cart
    const toCart = $("#all-to-cart");
    if (toCart) toCart.addEventListener("click", () => openSheet("#cart-sheet"));

    // the cart's foot: to the payment
    const toCheckout = $("#to-checkout");
    if (toCheckout) {
      toCheckout.addEventListener("click", () => openSheet("#checkout-sheet"));
    }

    // close buttons and Escape
    $$("[data-close-sheet]").forEach((el) => el.addEventListener("click", closeSheets));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSheets();
    });

    // payment tabs
    $$(".pay-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        payMethod = tab.dataset.pay;
        $$(".pay-tab").forEach((t2) => {
          const on = t2 === tab;
          t2.classList.toggle("is-on", on);
          t2.setAttribute("aria-selected", String(on));
        });
        $$(".pay-body").forEach((p) => {
          p.hidden = p.dataset.panel !== payMethod;
        });
        if (payMethod === "usdt") loadRate();
      });
    });

    // copy the USDT address
    const copy = $("#copy-usdt");
    if (copy) {
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(CONFIG.USDT_ADDRESS);
          toast(t("co.copied"));
        } catch {
          const code = $("#usdt-addr");
          const range = document.createRange();
          range.selectNodeContents(code);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      });
    }

    // place the order
    const place = $("#place-order");
    if (place) {
      place.addEventListener("click", () => {
        if (!Cart.count()) {
          toast(t("co.needItems"));
          return;
        }
        const field = $("#co-table");
        if (!field.value.trim()) {
          toast(t("co.needTable"));
          field.focus();
          return;
        }

        const code = orderCode();
        const url = `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(buildMessage(code))}`;

        $("#done-code").textContent = code;
        $("#wa-link").href = url;
        try {
          localStorage.setItem(ORDER_KEY, JSON.stringify({ code, at: Date.now() }));
        } catch {
          /* ignore */
        }

        Cart.clear();
        renderCart();
        closeSheets();
        openSheet("#done-sheet");
      });
    }

    markCurrentSection();
    applyLanguage();
    updateUsdt();   // the fallback rate until a guest opens the payment step
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
