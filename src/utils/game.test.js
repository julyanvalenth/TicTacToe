import { describe, expect, it } from 'vitest'
import { X, O, papanKosong, cekPemenang, cariGiliran, langkahBot } from './game.js'

const _ = null

describe('cekPemenang', () => {
  it('papan kosong belum ada pemenang', () => {
    expect(cekPemenang(papanKosong)).toBeNull()
  })

  it('menang baris, kolom, dan diagonal', () => {
    expect(cekPemenang([X, X, X, O, O, _, _, _, _])).toEqual({ pemenang: X, garis: [0, 1, 2] })
    expect(cekPemenang([O, X, _, O, X, _, O, _, X])).toEqual({ pemenang: O, garis: [0, 3, 6] })
    expect(cekPemenang([_, _, O, X, O, X, O, X, _])).toEqual({ pemenang: O, garis: [2, 4, 6] })
  })

  it('papan penuh tanpa pemenang', () => {
    expect(cekPemenang([X, O, X, X, O, O, O, X, X])).toBeNull()
  })
})

describe('cariGiliran', () => {
  it('ikut siapa yang mulai lalu gantian', () => {
    expect(cariGiliran(papanKosong, X)).toBe(X)
    expect(cariGiliran([X, _, _, _, _, _, _, _, _], X)).toBe(O)
    expect(cariGiliran([O, _, _, _, _, _, _, _, _], O)).toBe(X)
  })
})

describe('langkahBot', () => {
  it('ambil langkah menang kalau ada', () => {
    expect(langkahBot([O, O, _, X, X, _, _, _, _], O)).toBe(2)
  })

  it('blok lawan yang hampir menang', () => {
    expect(langkahBot([X, X, _, _, O, _, _, _, _], O)).toBe(2)
  })

  it('pilih menang daripada blok', () => {
    expect(langkahBot([X, X, _, O, O, _, X, _, _], O)).toBe(5)
  })

  it('ambil tengah kalau masih kosong', () => {
    expect(langkahBot([X, _, _, _, _, _, _, _, _], O)).toBe(4)
  })

  it('selalu pilih kotak yang kosong', () => {
    const papan = [X, O, X, X, O, O, O, X, _]
    expect(langkahBot(papan, O)).toBe(8)
  })
})
