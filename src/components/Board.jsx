import Square from './Square';

function Board({ squares, onClick, winningLine }) {
  /**
   * Render a single square
   */
  const renderSquare = (index) => {
    // Check if this square is part of the winning line
    const isWinningSquare = winningLine.includes(index);
    
    return (
      <Square
        value={squares[index]}
        onClick={() => onClick(index)}
        isWinning={isWinningSquare}
      />
    );
  };

  return (
    <div className="board">
      {/* Row 1 */}
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      
      {/* Row 2 */}
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      
      {/* Row 3 */}
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
}

export default Board;