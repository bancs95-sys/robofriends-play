import React from 'react';

const GameStatus = ({ winner, isBoardFull, isUserTurn, userSymbol, robotSymbol, playerName }) => {
    let status;
    
    if (winner) {
        status = winner === userSymbol ? 'You Win!' : `${playerName} Wins!`;
    } else if (isBoardFull) {
        status = 'Draw!';
    } else {
        status = isUserTurn 
            ? `Your turn (${userSymbol})` 
            : `${playerName}'s turn (${robotSymbol})`;
    }

    return (
        <div className='f4 mb3 b' style={{ color: '#333', minHeight: '30px' }}>
            {status}
        </div>
    );
};

export default GameStatus;
