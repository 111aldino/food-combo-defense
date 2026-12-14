# Food Combo Defense

> Entry bounty **Make Fun** ([make.fun](https://make.fun)) — akun `@aldino`.

## Ini proyek apa?

Repo ini berisi entry untuk bounty Make Fun **Food Combo Defense**. Entry dibuat sebagai program kecil yang menghasilkan output sesuai spec bounty (teks/gambar/game/bot/solver, tergantung bountynya), lalu di-submit ke kompetisi Make Fun.

Program utamanya menulis hasil entry ke `/output/entry.txt` saat dijalankan oleh grader Make Fun.

Contoh/teks entry di kode: "Peanuts in Coke is just salted caramel with bubbles and a crunch: salt tames the sugar, fizz cuts the fat, and your drink doubles as your snack."

## Detail bounty

- **Platform:** Make Fun (make.fun)
- **Reward:** $5
- **Repo dibuat/diupdate:** 2026-11-30

## Cara menjalankan

```bash
npx tsx main.ts  # atau runtime TypeScript/Node sesuai spec kit bounty
```

Catatan: di lingkungan grader Make Fun, output ditulis ke `/output/entry.txt`. Untuk jalan lokal, siapkan folder output-nya atau set variabel lingkungan output bila program mendukungnya (mis. `MAKEFUN_OUTPUT_DIR`).

## Isi repo

- `.makefun`
- `LICENSE`
- `main.ts`

---
*README ini ditambahkan 14 Desember 2026 supaya repo ini gampang dikenali saat dibuka lagi di GitHub. Kode entry tidak diubah.*
