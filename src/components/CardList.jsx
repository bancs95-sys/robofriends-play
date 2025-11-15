import React from 'react';
import Card from './Card';

const CardList = ({ robots, onPlay }) => {
   
    return (
        <div>
            {robots.map((user) => (
                <Card 
                    key={user.id} 
                    id={user.id} 
                    name={user.name} 
                    email={user.email}
                    onPlay={onPlay}
                />
            ))}
        </div>
    );
}

export default CardList;