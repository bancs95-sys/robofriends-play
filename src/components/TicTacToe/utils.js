export const calculateWinner = (squares) => {
    const lines = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for (let [a,b,c] of lines) {
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
};

export const findBestMove = (squares, robotSymbol) => {
    const userSymbol = robotSymbol === 'X' ? 'O' : 'X';
    
    // Try to win
    for (let i = 0; i < 9; i++) {
        if (!squares[i]) {
            const testSquares = squares.slice();
            testSquares[i] = robotSymbol;
            if (calculateWinner(testSquares) === robotSymbol) {
                return i;
            }
        }
    }
    
    // Block opponent from winning
    for (let i = 0; i < 9; i++) {
        if (!squares[i]) {
            const testSquares = squares.slice();
            testSquares[i] = userSymbol;
            if (calculateWinner(testSquares) === userSymbol) {
                return i;
            }
        }
    }
    
    // Take center if available
    if (!squares[4]) return 4;
    
    // Take a corner
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => !squares[i]);
    if (availableCorners.length > 0) {
        return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }
    
    // Take any available square
    for (let i = 0; i < 9; i++) {
        if (!squares[i]) {
            return i;
        }
    }
    
    return null;
};
