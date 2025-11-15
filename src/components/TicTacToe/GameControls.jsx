import React from 'react';

const GameControls = ({ onRestart, onExit }) => {
    return (
        <div className='mt4'>
            <button 
                onClick={onRestart} 
                className='f6 link dim br2 ph3 pv2 ma2 dib white bg-dark-green'
            >
                Restart
            </button>
            <button 
                onClick={onExit} 
                className='f6 link dim br2 ph3 pv2 ma2 dib white bg-red'
            >
                Close
            </button>
        </div>
    );
};

export default GameControls;
