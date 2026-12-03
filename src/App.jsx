import React from 'react'

import useGame from './hooks/useGame.js'
import ModeSwitch from './Components/ModeSwitch.jsx'
import Score from './Components/Score.jsx'
import Status from './Components/Status.jsx'
import Board from './Components/Board.jsx'

function App() {
  const game = useGame()
  const selesai = game.hasil !== null || game.seri

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white flex items-center justify-center p-4'>
      <main className='w-full max-w-md bg-white/10 backdrop-blur-md border border-white/10 rounded-4xl p-6 sm:p-8 shadow-2xl'>
        <h1 className='text-3xl sm:text-4xl font-bold text-center mb-6'>
          <span className='text-cyan-400'>Tic</span> Tac <span className='text-rose-400'>Toe</span>
        </h1>

        <ModeSwitch mode={game.mode} onGanti={game.gantiMode} />

        <div className='mt-5'>
          <Score skor={game.skor} mode={game.mode} />
        </div>

        <div className='my-5'>
          <Status
            hasil={game.hasil}
            seri={game.seri}
            giliran={game.giliran}
            giliranBot={game.giliranBot}
            mode={game.mode}
          />
        </div>

        <Board
          papan={game.papan}
          onPilih={game.jalan}
          garisMenang={game.hasil ? game.hasil.garis : []}
          kunci={selesai || game.giliranBot}
        />

        <div className='flex gap-3 mt-6'>
          <button
            onClick={game.ronde}
            className='flex-1 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold transition-colors'
          >
            {selesai ? 'Next Round' : 'Restart'}
          </button>
          <button
            onClick={game.reset}
            className='flex-1 py-3 rounded-2xl bg-white/10 hover:bg-white/20 font-semibold transition-colors'
          >
            Reset Score
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
