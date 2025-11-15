import React from 'react';
import Square from './Square';

const Board = ({ squares, onSquareClick, disabled }) => {
    return (
        <div className='flex flex-wrap justify-center mb3' style={{ width: '300px', margin: '0 auto' }}>
            {squares.map((value, index) => (
                <Square
                    key={index}
                    value={value}
                    onClick={() => onSquareClick(index)}
                    disabled={disabled || !!value}
                />
            ))}
        </div>
    );
};

export default Board;
