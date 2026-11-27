# QA Automation Take-Home Task - Exodrinks

Automated test untuk web (SauceDemo) dan API (JSONPlaceholder) menggunakan Playwright dan TypeScript.

## Tools yang Digunakan

| Tools | Kegunaan |
|---|---|
| Playwright | Framework automation untuk test web dan API |
| TypeScript | Bahasa pemrograman test |
| Node.js | Runtime untuk menjalankan test |
| GitHub Actions | Menjalankan test otomatis di CI |

## Aplikasi yang Diuji

- Web: https://www.saucedemo.com (akun `standard_user` / `secret_sauce`)
- API: https://jsonplaceholder.typicode.com

## Skenario Test

### Web (`tests/web`)

| File | Skenario |
|---|---|
| `login.spec.ts` | Login berhasil dengan akun valid |
| `login.spec.ts` | Login gagal dengan password salah dan pesan error tampil |
| `cart.spec.ts` | Menambahkan satu produk ke keranjang, jumlah pada ikon keranjang bertambah |

### API (`tests/api`)

| File | Skenario |
|---|---|
| `posts.spec.ts` | GET /posts/1 mengembalikan status 200 dan data yang sesuai |
| `posts.spec.ts` | POST /posts membuat data baru dengan status 201 |
| `posts.spec.ts` | GET /posts/9999 mengembalikan status 404 |

## Prasyarat

- Node.js versi 18 atau lebih baru (cek dengan `node -v`)
- Git
- Koneksi internet

## Instalasi

```bash
git clone https://github.com/fauzanrakha68/exodrinks-qa-task.git
cd exodrinks-qa-task
npm install
npx playwright install chromium
```

## Menjalankan Test

```bash
# Semua test
npm test

# Hanya test web
npm run test:web

# Hanya test API
npm run test:api

# Menampilkan browser saat test berjalan
npx playwright test --headed

# Membuka laporan HTML hasil eksekusi terakhir
npm run report
```

## Struktur Project

```
.
├── .github/workflows/playwright.yml   # Konfigurasi GitHub Actions
├── data/                              # Data test (akun yang dipakai)
│   └── users.ts
├── pages/                             # Page Object (selector dan aksi tiap halaman)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CartPage.ts
├── tests/
│   ├── web/                           # Test web
│   │   ├── login.spec.ts
│   │   └── cart.spec.ts
│   └── api/                           # Test API
│       └── posts.spec.ts
├── playwright.config.ts               # Konfigurasi Playwright
└── package.json
```

## Catatan

- Test web menggunakan atribut `data-test` sebagai selector karena lebih stabil dibanding class CSS.
- JSONPlaceholder adalah API simulasi: data yang dibuat lewat POST tidak benar-benar tersimpan, sehingga test POST memeriksa respons server, bukan data yang tersimpan.
- Test berjalan otomatis di GitHub Actions setiap push dan pull request ke branch `main`.