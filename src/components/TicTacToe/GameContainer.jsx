import React from 'react';

const GameContainer = ({ children }) => {
    return (
        <div className='tc bg-white br3 pa4 ma4 shadow-5' 
             style={{ maxWidth: '500px', margin: '2rem auto', position: 'relative' }}>
            {children}
        </div>
    );
};

export default GameContainer;
