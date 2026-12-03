import React from 'react'
import { MODE } from '../utils/game.js'

const pilihan = [
  { value: MODE.PVP, label: '2 Players' },
  { value: MODE.BOT, label: 'vs Computer' },
]

const ModeSwitch = ({ mode, onGanti }) => {
  return (
    <div className='flex bg-white/5 rounded-full p-1'>
      {pilihan.map((item) => (
        <button
          key={item.value}
          onClick={() => onGanti(item.value)}
          aria-pressed={mode === item.value}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${mode === item.value ? 'bg-white text-slate-900' : 'text-white/70 hover:text-white'}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default ModeSwitch;
