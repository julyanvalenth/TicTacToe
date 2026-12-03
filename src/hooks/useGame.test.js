import { describe, expect, it } from 'vitest'
import { gameReducer, stateAwal } from './useGame.js'
import { X, O, MODE } from '../utils/game.js'

const mainkan = (state, langkah) =>
  langkah.reduce((s, index) => gameReducer(s, { type: 'jalan', index }), state)

describe('gameReducer', () => {
  it('isi kotak gantian X lalu O', () => {
    const state = mainkan(stateAwal, [0, 4])
    expect(state.papan[0]).toBe(X)
    expect(state.papan[4]).toBe(O)
  })

  it('kotak yang sudah terisi tidak bisa ditimpa', () => {
    const state = mainkan(stateAwal, [0, 0])
    expect(state.papan.filter(Boolean)).toHaveLength(1)
  })

  it('skor nambah sekali saat menang dan papan terkunci', () => {
    const state = mainkan(stateAwal, [0, 3, 1, 4, 2, 5])
    expect(state.skor).toEqual({ [X]: 1, [O]: 0, seri: 0 })
    expect(state.papan[5]).toBeNull()
  })

  it('hitung seri', () => {
    const state = mainkan(stateAwal, [0, 1, 2, 4, 3, 5, 7, 6, 8])
    expect(state.skor.seri).toBe(1)
  })

  it('ronde baru ganti yang mulai kalau game selesai', () => {
    const selesai = mainkan(stateAwal, [0, 3, 1, 4, 2])
    expect(gameReducer(selesai, { type: 'ronde' }).mulai).toBe(O)

    const belum = mainkan(stateAwal, [0])
    expect(gameReducer(belum, { type: 'ronde' }).mulai).toBe(X)
  })

  it('ganti mode reset skor', () => {
    const menang = mainkan(stateAwal, [0, 3, 1, 4, 2])
    const state = gameReducer(menang, { type: 'mode', mode: MODE.BOT })
    expect(state.mode).toBe(MODE.BOT)
    expect(state.skor[X]).toBe(0)
  })
})
