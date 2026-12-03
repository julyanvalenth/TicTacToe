import React from 'react'
import { X } from '../utils/game.js'

const Square = ({ value, index, onClick, menang, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={`Square ${index + 1}${value ? `, ${value}` : ''}`}
      className={`aspect-square w-full rounded-2xl text-5xl sm:text-6xl font-extrabold flex items-center justify-center transition-colors
        ${menang ? 'bg-white/25 ring-2 ring-white/60' : 'bg-white/5 enabled:hover:bg-white/10'}
        ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
    >
      {value && (
        <span className={`animate-muncul ${value === X ? 'text-cyan-400' : 'text-rose-400'}`}>{value}</span>
      )}
    </button>
  )
}

export default Square;
