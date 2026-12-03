import React from 'react'
import { X, O, MODE } from '../utils/game.js'

const Score = ({ skor, mode }) => {
  const lawanBot = mode === MODE.BOT

  const list = [
    { label: lawanBot ? 'You (X)' : 'Player X', nilai: skor[X], warna: 'text-cyan-400' },
    { label: 'Draw', nilai: skor.seri, warna: 'text-white/80' },
    { label: lawanBot ? 'CPU (O)' : 'Player O', nilai: skor[O], warna: 'text-rose-400' },
  ]

  return (
    <div className='grid grid-cols-3 gap-3'>
      {list.map((item) => (
        <div key={item.label} className='bg-white/5 rounded-2xl py-3 text-center'>
          <p className='text-xs text-white/60'>{item.label}</p>
          <p className={`text-2xl font-bold ${item.warna}`}>{item.nilai}</p>
        </div>
      ))}
    </div>
  )
}

export default Score;
