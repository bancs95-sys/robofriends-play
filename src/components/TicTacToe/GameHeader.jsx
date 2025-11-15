import React from 'react';

const GameHeader = ({ playerName, playerId, userSymbol, robotSymbol }) => {
    return (
        <div className='mb3'>
            <img 
                src={`https://robohash.org/${playerId}?200x200`} 
                alt={`${playerName} avatar`} 
                className='br-100 dib mb3'
                style={{ width: '100px', height: '100px' }}
            />
            <h2 className='f3 mb2' style={{ color: '#0ccac4' }}>
                {playerName} — Tic Tac Toe
            </h2>
            <p className='f6 gray'>
                You: {userSymbol} | {playerName}: {robotSymbol}
            </p>
        </div>
    );
};

export default GameHeader;
