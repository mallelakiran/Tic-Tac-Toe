import react from 'react';
export default function TicTacToe() {
    const [Board, setBoard] = react.useState(Array(9).fill(null));
    const [isXTurn, setIsXTurn] = react.useState(true);
    const [winner, setWinner] = react.useState(null);
    const renderSquare = (index) => {
        return (
            <button className='square' onClick={() => handleClick(index)}>{Board[index]}</button>
        )
    }
    const handleClick = (index) => {
        if(Board[index] != null){
            return;
        }
        console.log(index, 'click')
        Board[index] = isXTurn ? 'X' : 'O';
        setIsXTurn(!isXTurn);
        setBoard(Board);
        const checkWinner1 = checkWinner(Board);
        if (checkWinner1) {
            setWinner(Board[checkWinner1[0]]);

        }
    }
    const checkWinner = (Board) => {
        const combinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ]
        for (let i = 0; i < combinations.length; i++) {
            const [a, b, c] = combinations[i];
            if (Board[a] === Board[b] && Board[b] === Board[c]) {
                return combinations[i];
            }
        }
        return null;
    }
    return (
        <>
            <div className='board'>
                <div className='board-row'>
                    {renderSquare(0)}
                    {renderSquare(1)}
                    {renderSquare(2)}
                </div>
                <div className='board-row'>
                    {renderSquare(3)}
                    {renderSquare(4)}
                    {renderSquare(5)}
                </div>
                <div className='board-row'>
                    {renderSquare(6)}
                    {renderSquare(7)}
                    {renderSquare(8)}
                </div>
            </div>
            <button className="button" onClick={() => setBoard(Array(9).fill(null))}>Reset</button>
            {winner && <div>{winner} is winner of this Game
                
                </div>}
            

        </>
    );
}