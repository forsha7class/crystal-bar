# Crystal Bar

Situs pemesanan Crystal Bar, bar resmi Bali Crystal College di Tampaksiring, Gianyar.
Satu halaman statis: tamu memindai kode QR di meja, membuka menu, memesan, lalu memilih
bayar QRIS atau USDT (TRC20). Pelayan mengantar ke nomor meja.

Live: <https://forsha7class.github.io/crystal-bar/>

## Isi

```
index.html            halaman utama (6 layar: hero, valentine, menu, ruangan, kunjungi, penutup)
qr.html               lembar QR siap cetak, 10 kartu untuk meja 1-10
css/site.css          gaya halaman (token warna, tata letak per layar)
js/config.js          nomor WhatsApp, alamat USDT, kurs cadangan
js/menu-data.js       menu dan paket Valentine
js/i18n.js            kamus dua bahasa (id / en)
js/cart.js            keranjang di localStorage
js/app.js             render menu, keranjang, pembayaran, kurs USDT, kirim WhatsApp
assets/               sistem desain, foto, logo, QR, gambar QRIS
tools/make-qr.py      membuat ulang 10 QR meja
```

## Mengubah data

- **Nomor WhatsApp** — `js/config.js`, `WA_NUMBER` (format `62...`, tanpa `+` dan tanpa spasi).
- **Alamat USDT** — `js/config.js`, `USDT_ADDRESS` (jaringan TRC20 saja).
- **Gambar QRIS** — ganti `assets/img/qris.png` dengan QRIS milik bar.
- **Kurs cadangan** — `js/config.js`, `FALLBACK_RATE`. Halaman memakai kurs CoinGecko
  (tether/IDR) saat online, dan kurs ini saat offline.
- **Menu dan harga** — `js/menu-data.js`. Harga dalam rupiah, sudah termasuk pajak dan service.
- **Jumlah meja** — `js/config.js`, `TABLES` (10). Ubah juga `TABLES` di `tools/make-qr.py`
  lalu buat ulang QR-nya.

## QR per meja

Tiap QR membuka `?meja=N` (1 sampai 10), dan halaman mengisi nomor meja di formulir
pembayaran. Untuk mencetak, buka `qr.html` lalu cetak (A4). Bila alamat situs berubah,
ubah `SITE` di `tools/make-qr.py` lalu jalankan:

```sh
pip install segno
python3 tools/make-qr.py
```

## Menjalankan lokal

Tidak ada build. Jalankan server statis dari folder ini:

```sh
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000/>. (Membuka `index.html` langsung dari disk juga jalan,
tapi modul JavaScript lebih aman lewat server.)

## Catatan

- Tanpa backend. Pesanan diteruskan ke bar lewat tautan WhatsApp yang sudah terisi rincian.
- Bahasa Indonesia default; tombol ID/EN di kanan atas, pilihan disimpan di browser.
- Foto adalah pengganti berlisensi dari Wikimedia Commons sampai foto asli bar tersedia;
  kredit fotografer ada di baris kaki halaman (buka "Foto: Wikimedia Commons").
- Tiga hal wajib diganti sebelum QR dicetak: `WA_NUMBER`, `USDT_ADDRESS`, dan `assets/img/qris.png`.
  Selama masih contoh, pesanan akan terkirim ke nomor contoh dan QRIS-nya bukan milik bar.
