import { useState } from 'react'
import './App.css'

function Square({ value, onClick }) {
  return (
    <button className={`square ${value}`} onClick={onClick}>
      {value}
    </button>
  )
}

export default function App() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)

  const currentSquares = history[currentMove]
  const xIsNext = currentMove % 2 === 0
  const winner = calculateWinner(currentSquares)

  const isDraw =
    currentSquares.every(square => square !== null) && !winner

  function handleClick(i) {
    const nextSquares = currentSquares.slice()

    if (nextSquares[i] || winner) return

    nextSquares[i] = xIsNext ? 'X' : 'O'

    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      nextSquares,
    ]

    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(move) {
    setCurrentMove(move)
  }

  const moves = history.map((_, move) => {
    const isCurrent = move === currentMove

    return (
      <li key={move}>
        <button
          onClick={() => jumpTo(move)}
          className={isCurrent ? "active-move" : ""}
        >
          {move === 0
            ? "Go to game start"
            : "Go to move #" + move}
        </button>
      </li>
    )
  })

  return (
    <div className="container">
      {/* HEADER */}
      <div className="header">
        <h1 className="title">Tic Tac Toe</h1>

        <h2>
          {winner
            ? "Winner: " + winner
            : isDraw
            ? "It's a draw!"
            : "Next player: " + (xIsNext ? 'X' : 'O')}
        </h2>
      </div>

      {/* GAME AREA */}
      <div className="game">
        {/* BOARD */}
        <div className="board">
          <div className="board-row">
            <Square value={currentSquares[0]} onClick={() => handleClick(0)} />
            <Square value={currentSquares[1]} onClick={() => handleClick(1)} />
            <Square value={currentSquares[2]} onClick={() => handleClick(2)} />
          </div>

          <div className="board-row">
            <Square value={currentSquares[3]} onClick={() => handleClick(3)} />
            <Square value={currentSquares[4]} onClick={() => handleClick(4)} />
            <Square value={currentSquares[5]} onClick={() => handleClick(5)} />
          </div>

          <div className="board-row">
            <Square value={currentSquares[6]} onClick={() => handleClick(6)} />
            <Square value={currentSquares[7]} onClick={() => handleClick(7)} />
            <Square value={currentSquares[8]} onClick={() => handleClick(8)} />
          </div>
        </div>

        {/* MOVES */}
        <div className="moves-container">
          <ol>{moves}</ol>
        </div>
      </div>
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ]

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]

    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a]
    }
  }

  return null
}