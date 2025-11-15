import React, { Component } from 'react';
import { calculateWinner, findBestMove } from './utils';
import Board from './Board';
import GameHeader from './GameHeader';
import GameStatus from './GameStatus';
import GameControls from './GameControls';
import GameContainer from './GameContainer';
import { ROBOT_MOVE_DELAY, DEFAULT_USER_SYMBOL, BOARD_SIZE } from '../../constants';

class TicTacToe extends Component {
    constructor(props) {
        super(props);
        const { userSymbol } = props;
        const robotSymbol = userSymbol === 'X' ? 'O' : 'X';
        this.state = {
            squares: Array(BOARD_SIZE).fill(null),
            userSymbol: userSymbol || DEFAULT_USER_SYMBOL,
            robotSymbol: robotSymbol,
            isUserTurn: true
        };
        this.robotMoveTimeout = null;
    }

    componentDidUpdate(prevProps) {
        if (prevProps.playerId !== this.props.playerId || prevProps.userSymbol !== this.props.userSymbol) {
            this.resetGame();
        }
    }

    componentDidMount() {
        this.resetGame();
    }

    componentWillUnmount() {
        if (this.robotMoveTimeout) {
            clearTimeout(this.robotMoveTimeout);
        }
    }

    resetGame = () => {
        // Clear any pending robot moves
        if (this.robotMoveTimeout) {
            clearTimeout(this.robotMoveTimeout);
            this.robotMoveTimeout = null;
        }

        const robotSymbol = this.props.userSymbol === 'X' ? 'O' : 'X';
        this.setState({
            squares: Array(BOARD_SIZE).fill(null),
            userSymbol: this.props.userSymbol || DEFAULT_USER_SYMBOL,
            robotSymbol: robotSymbol,
            isUserTurn: true
        }, () => {
            if (this.state.userSymbol === 'O') {
                this.robotMoveTimeout = setTimeout(() => {
                    this.makeRobotMove();
                }, ROBOT_MOVE_DELAY);
            }
        });
    }

    makeRobotMove = () => {
        const squares = this.state.squares.slice();
        const winner = calculateWinner(squares);
        
        if (winner || squares.every(sq => sq !== null)) return;
        
        const robotMove = findBestMove(squares, this.state.robotSymbol);
        if (robotMove !== null) {
            squares[robotMove] = this.state.robotSymbol;
            this.setState({
                squares: squares,
                isUserTurn: true
            });
        }
    }

    handleSquareClick = (index) => {
        const squares = this.state.squares.slice();
        const winner = calculateWinner(squares);
        
        if (squares[index] || winner || !this.state.isUserTurn) return;
        
        squares[index] = this.state.userSymbol;
        this.setState({
            squares: squares,
            isUserTurn: false
        }, () => {
            const newWinner = calculateWinner(this.state.squares);
            const isBoardFull = this.state.squares.every(sq => sq !== null);
            
            if (!newWinner && !isBoardFull) {
                this.robotMoveTimeout = setTimeout(() => {
                    this.makeRobotMove();
                }, ROBOT_MOVE_DELAY);
            }
        });
    }

    render() {
        const { playerName, playerId, onExit } = this.props;
        const { squares, userSymbol, robotSymbol, isUserTurn } = this.state;
        
        const winner = calculateWinner(squares);
        const isBoardFull = squares.every(sq => sq !== null);
        const isGameOver = !!winner || isBoardFull;

        return (
            <GameContainer>
                <GameHeader 
                    playerName={playerName}
                    playerId={playerId}
                    userSymbol={userSymbol}
                    robotSymbol={robotSymbol}
                />

                <GameStatus 
                    winner={winner}
                    isBoardFull={isBoardFull}
                    isUserTurn={isUserTurn}
                    userSymbol={userSymbol}
                    robotSymbol={robotSymbol}
                    playerName={playerName}
                />

                <Board 
                    squares={squares}
                    onSquareClick={this.handleSquareClick}
                    disabled={!isUserTurn || isGameOver}
                />

                <GameControls 
                    onRestart={this.resetGame}
                    onExit={onExit}
                />
            </GameContainer>
        );
    }
}

export default TicTacToe;