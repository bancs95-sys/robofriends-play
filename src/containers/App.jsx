import React, { Component } from 'react';
import CardList from '../components/CardList';
import SearchBox from '../components/SearchBox';
import Symbol from '../components/Symbol';
import './App.css';
import Scroll from '../components/Scroll';
import TicTacToe from '../components/TicTacToe/TicTacToe';
import { DEFAULT_USER_SYMBOL } from '../constants';


class App extends Component {
    constructor() {
        super()
        this.state = {
            robots: [],
            searchfield: '',
            activePlayer: null,
            userSymbol: DEFAULT_USER_SYMBOL
        }
        // Bind the method to ensure stable reference
        this.handleStartGame = this.handleStartGame.bind(this);
    }

    componentDidMount() {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(users => this.setState({ robots: users }));
    }

    onSearchChange = (event) => {
        this.setState({ searchfield: event.target.value });
    }

    handleStartGame(player) {
        //console.log('Starting game with player:', player);
        this.setState({ activePlayer: player });
    }

    handleCloseGame = () => {
        //console.log('Closing game with player');
        this.setState({ activePlayer: null });
    }

    handleSymbolChange = (symbol) => {
        this.setState({ userSymbol: symbol });
    }

    render(){
        const { searchfield, robots, activePlayer, userSymbol } = this.state;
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
                        onExit={this.handleCloseGame}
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
                        onSymbolChange={this.handleSymbolChange}
                    />

                    <SearchBox searchChange={this.onSearchChange} searchfield={searchfield}/>
                    <Scroll>
                        <CardList robots={filteredRobots} onPlay={this.handleStartGame}/>
                    </Scroll>
                </div>
            );
    }
}

export default App;