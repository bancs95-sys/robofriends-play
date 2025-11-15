import React from 'react';

const Square = ({ value, onClick, disabled }) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className='w-30 h3 ma1 br2 ba b--dark-green bg-lightest-blue f2 b pointer'
            style={{ 
                minHeight: '80px',
                borderColor: '#0ccac4',
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.6 : 1
            }}
            aria-label={`Square ${value || 'empty'}`}
        >
            {value}
        </button>
    );
};

export default Square;
