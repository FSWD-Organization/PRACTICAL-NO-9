import { useState } from 'react';
import Board from './components/Board';
import './App.css';

function App() {
  // State to track all 9 squares (null = empty, 'X' or 'O' when filled)
  const [squares, setSquares] = useState(Array(9).fill(null));
  
  // State to track whose turn it is (true = X's turn, false = O's turn)
  const [isXNext, setIsXNext] = useState(true);

  /**
   * Function to calculate the winner
   * Returns 'X', 'O', or null
   */
  const calculateWinner = (squares) => {
    // All possible winning combinations
    const lines = [
      [0, 1, 2], // Top row
      [3, 4, 5], // Middle row
      [6, 7, 8], // Bottom row
      [0, 3, 6], // Left column
      [1, 4, 7], // Middle column
      [2, 5, 8], // Right column
      [0, 4, 8], // Diagonal top-left to bottom-right
      [2, 4, 6], // Diagonal top-right to bottom-left
    ];

    // Check each winning combination
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      
      // If all three squares in a line match and aren't empty
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] }; // Return winner and winning line
      }
    }
    
    return null; // No winner yet
  };

  /**
   * Handle click on a square
   */
  const handleClick = (index) => {
    // If square is already filled or game is won, do nothing
    if (squares[index] || calculateWinner(squares)) {
      return;
    }

    // Create a copy of the squares array
    const newSquares = squares.slice();
    
    // Fill the clicked square with X or O
    newSquares[index] = isXNext ? 'X' : 'O';
    
    // Update the state
    setSquares(newSquares);
    setIsXNext(!isXNext); // Switch player
  };

  /**
   * Restart the game
   */
  const handleRestart = () => {
    setSquares(Array(9).fill(null)); // Clear all squares
    setIsXNext(true); // X starts first
  };

  // Check if there's a winner
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo?.winner;
  const winningLine = winnerInfo?.line || [];

  // Check if board is full (draw)
  const isBoardFull = squares.every(square => square !== null);

  // Determine what status message to show
  let status;
  if (winner) {
    status = `🎉 Winner: ${winner}`;
  } else if (isBoardFull) {
    status = "🤝 It's a Draw!";
  } else {
    status = `Next Player: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div className="app">
      <h1>🎮 Tic-Tac-Toe</h1>
      
      <div className="status">{status}</div>
      
      <Board 
        squares={squares} 
        onClick={handleClick}
        winningLine={winningLine}
      />
      
      <button className="restart-btn" onClick={handleRestart}>
        🔄 Restart Game
      </button>
    </div>
  );
}

export default App;