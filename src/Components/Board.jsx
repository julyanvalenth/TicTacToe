import React from 'react'
import Square from './Square.jsx'

const Board = ({ papan, onPilih, garisMenang, kunci }) => {
  return (
    <div className='grid grid-cols-3 gap-3 w-full max-w-xs mx-auto'>
      {papan.map((isi, i) => (
        <Square
          key={i}
          index={i}
          value={isi}
          onClick={() => onPilih(i)}
          menang={garisMenang.includes(i)}
          disabled={kunci || isi !== null}
        />
      ))}
    </div>
  )
}

export default Board;
