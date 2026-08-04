import { AI_MODE_MINIMAX } from '../../constants';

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

export const isBoardFull = (squares) => squares.every(sq => sq !== null);

const getOpponentSymbol = (symbol) => symbol === 'X' ? 'O' : 'X';

export const findBestMoveHeuristic = (squares, robotSymbol) => {
    const userSymbol = getOpponentSymbol(robotSymbol);
    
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

const evaluateBoard = (squares, robotSymbol, userSymbol) => {
    const winner = calculateWinner(squares);
    if (winner === robotSymbol) return 10;
    if (winner === userSymbol) return -10;
    if (isBoardFull(squares)) return 0;
    return null;
};

const minimax = (squares, isMaximizing, robotSymbol, userSymbol) => {
    const score = evaluateBoard(squares, robotSymbol, userSymbol);
    if (score !== null) return score;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (!squares[i]) {
                squares[i] = robotSymbol;
                bestScore = Math.max(bestScore, minimax(squares, false, robotSymbol, userSymbol));
                squares[i] = null;
            }
        }
        return bestScore;
    }

    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
        if (!squares[i]) {
            squares[i] = userSymbol;
            bestScore = Math.min(bestScore, minimax(squares, true, robotSymbol, userSymbol));
            squares[i] = null;
        }
    }
    return bestScore;
};

export const findBestMoveMinimax = (squares, robotSymbol) => {
    const userSymbol = getOpponentSymbol(robotSymbol);
    let bestMove = null;
    let bestScore = -Infinity;

    for (let i = 0; i < 9; i++) {
        if (!squares[i]) {
            const testSquares = squares.slice();
            testSquares[i] = robotSymbol;
            const score = minimax(testSquares, false, robotSymbol, userSymbol);
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
};

export const findBestMove = (squares, robotSymbol, aiMode) => {
    if (aiMode === AI_MODE_MINIMAX) {
        return findBestMoveMinimax(squares, robotSymbol);
    }
    return findBestMoveHeuristic(squares, robotSymbol);
};
