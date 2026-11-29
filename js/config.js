/* Crystal Bar: everything the owner changes lives here.
   Prices are in rupiah and already include tax and service. */

const CONFIG = {
  // Order destination. Replace with the bar's WhatsApp number in international form (62…, no + or spaces).
  WA_NUMBER: "6281234567890",

  // USDT on TRC20 (Tron). Replace with the bar's own wallet.
  USDT_ADDRESS: "TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",

  // QRIS image the guest scans. Replace the file at assets/img/qris.png with the real one.
  QRIS_IMAGE: "assets/img/qris.png",

  // Rate used when the live price cannot be fetched: rupiah per USDT.
  FALLBACK_RATE: 16000,

  // Bar identity
  BRAND: "Crystal Bar",
  TABLES: 10,
};

window.CONFIG = CONFIG;
