# Tic Tac Toe

Game tic-tac-toe sederhana pakai React + Vite, styling pakai Tailwind CSS.

Live demo: https://tictac-toe-topaz.vercel.app

## Fitur

- Main berdua di satu device, atau lawan komputer
- Skor menang/seri (tersimpan selama halaman belum di-refresh)
- Garis yang menang di-highlight
- Yang jalan duluan gantian tiap ronde, biar adil

## Cara jalanin

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173`.

Perintah lain:

```bash
npm test        # unit test (vitest)
npm run lint
npm run build
```

## Struktur

```
src/
  Components/   Board, Square, Score, Status, ModeSwitch
  hooks/        useGame.js
  utils/        game.js
  App.jsx
```

Logika game (cek pemenang, giliran siapa, langkah komputer) saya pisah di `utils/game.js` dan sengaja tidak pakai React sama sekali, jadi gampang dites.

State-nya ada di `hooks/useGame.js` pakai `useReducer`. Semua langkah lewat satu reducer, jadi papan dan skor selalu update bareng dan skor tidak bisa kehitung dua kali. Komponen di `Components/` cuma nampilin data dari hook.

File test ada di sebelah file aslinya (`game.test.js` dan `useGame.test.js`).

## Soal komputernya

Urutan langkah komputer:

1. Kalau bisa menang, langsung ambil
2. Kalau pemain hampir menang, diblok
3. Ambil kotak tengah
4. Ambil pojok
5. Sisanya kotak kosong mana saja

Awalnya kepikiran pakai minimax biar komputernya tidak pernah kalah, tapi hasilnya pasti seri terus dan jadi tidak seru. Jadi saya pakai aturan di atas saja. Komputernya masih bisa dikalahkan kalau kamu bikin dua ancaman sekaligus (coba mulai dari pojok, lalu pojok seberangnya).
