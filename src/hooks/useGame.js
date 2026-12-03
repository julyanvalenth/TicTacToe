import { useEffect, useReducer } from 'react'
import { X, O, MODE, papanKosong, lawanDari, papanPenuh, cekPemenang, cariGiliran, langkahBot } from '../utils/game.js'

const BOT = O

export const stateAwal = {
  papan: papanKosong,
  mode: MODE.PVP,
  mulai: X,
  skor: { [X]: 0, [O]: 0, seri: 0 },
}

const selesai = (papan) => cekPemenang(papan) !== null || papanPenuh(papan)

export function gameReducer(state, action) {
  switch (action.type) {
    case 'jalan': {
      const { papan, mulai, skor } = state
      if (papan[action.index] || selesai(papan)) return state

      const baru = [...papan]
      baru[action.index] = cariGiliran(papan, mulai)

      const hasil = cekPemenang(baru)
      let skorBaru = skor
      if (hasil) skorBaru = { ...skor, [hasil.pemenang]: skor[hasil.pemenang] + 1 }
      else if (papanPenuh(baru)) skorBaru = { ...skor, seri: skor.seri + 1 }

      return { ...state, papan: baru, skor: skorBaru }
    }
    case 'ronde':
      return {
        ...state,
        papan: papanKosong,
        mulai: selesai(state.papan) ? lawanDari(state.mulai) : state.mulai,
      }
    case 'reset':
      return { ...stateAwal, mode: state.mode }
    case 'mode':
      return action.mode === state.mode ? state : { ...stateAwal, mode: action.mode }
    default:
      return state
  }
}

const useGame = () => {
  const [state, dispatch] = useReducer(gameReducer, stateAwal)
  const { papan, mode, mulai, skor } = state

  const hasil = cekPemenang(papan)
  const seri = !hasil && papanPenuh(papan)
  const giliran = cariGiliran(papan, mulai)
  const giliranBot = mode === MODE.BOT && giliran === BOT && !hasil && !seri

  useEffect(() => {
    if (!giliranBot) return
    const timer = setTimeout(() => {
      dispatch({ type: 'jalan', index: langkahBot(papan, BOT) })
    }, 500)
    return () => clearTimeout(timer)
  }, [papan, giliranBot])

  return {
    papan,
    mode,
    skor,
    hasil,
    seri,
    giliran,
    giliranBot,
    jalan: (index) => {
      if (!giliranBot) dispatch({ type: 'jalan', index })
    },
    ronde: () => dispatch({ type: 'ronde' }),
    reset: () => dispatch({ type: 'reset' }),
    gantiMode: (m) => dispatch({ type: 'mode', mode: m }),
  }
}

export default useGame;
