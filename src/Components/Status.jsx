import React from 'react'
import { X, MODE } from '../utils/game.js'

const warnaSimbol = (simbol) => (simbol === X ? 'text-cyan-400' : 'text-rose-400')

const Status = ({ hasil, seri, giliran, giliranBot, mode }) => {
  const lawanBot = mode === MODE.BOT

  let teks
  if (hasil && lawanBot) teks = hasil.pemenang === X ? 'You win!' : 'Computer wins!'
  else if (hasil) teks = `Player ${hasil.pemenang} wins!`
  else if (seri) teks = "It's a draw"
  else if (giliranBot) teks = 'Computer is thinking...'
  else teks = lawanBot ? 'Your turn' : `Player ${giliran}'s turn`

  return (
    <p
      aria-live='polite'
      className={`text-center text-lg font-semibold h-7 ${hasil ? warnaSimbol(hasil.pemenang) : 'text-white'}`}
    >
      {teks}
    </p>
  )
}

export default Status;
