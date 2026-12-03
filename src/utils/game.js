export const X = 'X'
export const O = 'O'

export const MODE = {
  PVP: 'pvp',
  BOT: 'bot',
}

export const papanKosong = Array(9).fill(null)

const garisMenang = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export const lawanDari = (simbol) => (simbol === X ? O : X)

export const papanPenuh = (papan) => papan.every(Boolean)

export function cekPemenang(papan) {
  for (const [a, b, c] of garisMenang) {
    if (papan[a] && papan[a] === papan[b] && papan[a] === papan[c]) {
      return { pemenang: papan[a], garis: [a, b, c] }
    }
  }
  return null
}

export function cariGiliran(papan, mulai) {
  const terisi = papan.filter(Boolean).length
  return terisi % 2 === 0 ? mulai : lawanDari(mulai)
}

const acak = (arr) => arr[Math.floor(Math.random() * arr.length)]

export function langkahBot(papan, bot) {
  const kosong = papan.flatMap((isi, i) => (isi ? [] : [i]))

  for (const simbol of [bot, lawanDari(bot)]) {
    const langkah = kosong.find((i) => {
      const coba = [...papan]
      coba[i] = simbol
      return cekPemenang(coba) !== null
    })
    if (langkah !== undefined) return langkah
  }

  if (!papan[4]) return 4

  const pojok = [0, 2, 6, 8].filter((i) => !papan[i])
  return acak(pojok.length > 0 ? pojok : kosong)
}
