import React from "react";

const Symbol = ({ userSymbol, onSymbolChange }) => {
    return (
        <div className='pa3 mb3'>
            <label className='f5 b mr3' style={{ color: '#0ccac4' }}>
                Choose your symbol:
            </label>
            <button
                onClick={() => onSymbolChange('X')}
                className={`f6 link dim br2 ph3 pv2 ma1 dib white ${userSymbol === 'X' ? 'bg-dark-red' : 'bg-mid-gray'}`}
            >
                X
            </button>
            <button
                onClick={() => onSymbolChange('O')}
                className={`f6 link dim br2 ph3 pv2 ma1 dib white ${userSymbol === 'O' ? 'bg-dark-red' : 'bg-mid-gray'}`}
            >
                O
            </button>
        </div>
    );
}

export default Symbol;