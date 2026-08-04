import React, { useState, useEffect } from 'react';
import CardList from '../components/CardList';
import SearchBox from '../components/SearchBox';
import Symbol from '../components/Symbol';
import AiMode from '../components/AiMode';
import './App.css';
import Scroll from '../components/Scroll';
import TicTacToe from '../components/TicTacToe/TicTacToe';
import { DEFAULT_USER_SYMBOL, DEFAULT_AI_MODE } from '../constants';


const App = () => {
    const [robots, setRobots] = useState([]);
    const [searchfield, setSearchfield] = useState('');
    const [activePlayer, setActivePlayer] = useState(null);
    const [userSymbol, setUserSymbol] = useState(DEFAULT_USER_SYMBOL);
    const [aiMode, setAiMode] = useState(DEFAULT_AI_MODE);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(users => setRobots(users));
    }, []);

    const onSearchChange = (event) => {
        setSearchfield(event.target.value);
    }

    const handleStartGame = (player) => {
        //console.log('Starting game with player:', player);
        setActivePlayer(player);
    }

    const handleCloseGame = () => {
        //console.log('Closing game with player');
        setActivePlayer(null);
    }

    const handleSymbolChange = (symbol) => {
        setUserSymbol(symbol);
    }

    const handleAiModeChange = (mode) => {
        setAiMode(mode);
    }

    const filteredRobots = robots.filter(robot => {
        return robot.name.toLowerCase().includes(searchfield.toLowerCase());
    });
    
    if (activePlayer) {
        return (
            <div className='tc'>
                <TicTacToe
                    playerName={activePlayer.name}
                    playerId={activePlayer.id}
                    userSymbol={userSymbol}
                    aiMode={aiMode}
                    onExit={handleCloseGame}
                />
            </div>
        );
    }
    
    return !robots.length ?
        <h1>Loading..</h1> :
        (
            <div className='tc'>
                <h1>RoboFriends</h1>
                
                <Symbol 
                    userSymbol={userSymbol}
                    onSymbolChange={handleSymbolChange}
                />

                <AiMode
                    aiMode={aiMode}
                    onAiModeChange={handleAiModeChange}
                />

                <SearchBox searchChange={onSearchChange} searchfield={searchfield}/>
                <Scroll>
                    <CardList robots={filteredRobots} onPlay={handleStartGame}/>
                </Scroll>
            </div>
        );
}

export default App;
