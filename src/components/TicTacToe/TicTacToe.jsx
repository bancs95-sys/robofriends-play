import React, { useState, useEffect, useRef, useCallback } from 'react';
import { calculateWinner, findBestMove } from './utils';
import Board from './Board';
import GameHeader from './GameHeader';
import GameStatus from './GameStatus';
import GameControls from './GameControls';
import GameContainer from './GameContainer';
import { ROBOT_MOVE_DELAY, DEFAULT_USER_SYMBOL, BOARD_SIZE } from '../../constants';

const TicTacToe = ({ playerName, playerId, userSymbol: userSymbolProp, aiMode, onExit }) => {
    const [squares, setSquares] = useState(Array(BOARD_SIZE).fill(null));
    const [userSymbol, setUserSymbol] = useState(userSymbolProp || DEFAULT_USER_SYMBOL);
    const [robotSymbol, setRobotSymbol] = useState(userSymbolProp === 'X' ? 'O' : 'X');
    const [isUserTurn, setIsUserTurn] = useState(true);
    const robotMoveTimeout = useRef(null);
    const squaresRef = useRef(squares);
    const robotSymbolRef = useRef(robotSymbol);
    const aiModeRef = useRef(aiMode);

    squaresRef.current = squares;
    robotSymbolRef.current = robotSymbol;
    aiModeRef.current = aiMode;

    const makeRobotMove = () => {
        const currentSquares = squaresRef.current.slice();
        const winner = calculateWinner(currentSquares);
        
        if (winner || currentSquares.every(sq => sq !== null)) return;
        
        const robotMove = findBestMove(currentSquares, robotSymbolRef.current, aiModeRef.current);
        if (robotMove !== null) {
            currentSquares[robotMove] = robotSymbolRef.current;
            setSquares(currentSquares);
            setIsUserTurn(true);
        }
    }

    const resetGame = useCallback(() => {
        // Clear any pending robot moves
        if (robotMoveTimeout.current) {
            clearTimeout(robotMoveTimeout.current);
            robotMoveTimeout.current = null;
        }

        const robotSymbolValue = userSymbolProp === 'X' ? 'O' : 'X';
        const currentUserSymbol = userSymbolProp || DEFAULT_USER_SYMBOL;

        setSquares(Array(BOARD_SIZE).fill(null));
        setUserSymbol(currentUserSymbol);
        setRobotSymbol(robotSymbolValue);
        setIsUserTurn(true);

        if (currentUserSymbol === 'O') {
            robotMoveTimeout.current = setTimeout(() => {
                makeRobotMove();
            }, ROBOT_MOVE_DELAY);
        }
    }, [userSymbolProp]);

    useEffect(() => {
        resetGame();
    }, [playerId, aiMode, resetGame]);

    useEffect(() => {
        return () => {
            if (robotMoveTimeout.current) {
                clearTimeout(robotMoveTimeout.current);
            }
        };
    }, []);

    const handleSquareClick = (index) => {
        const currentSquares = squares.slice();
        const winner = calculateWinner(currentSquares);
        
        if (currentSquares[index] || winner || !isUserTurn) return;
        
        currentSquares[index] = userSymbol;
        const newWinner = calculateWinner(currentSquares);
        const isBoardFull = currentSquares.every(sq => sq !== null);

        setSquares(currentSquares);
        setIsUserTurn(false);

        if (!newWinner && !isBoardFull) {
            robotMoveTimeout.current = setTimeout(() => {
                makeRobotMove();
            }, ROBOT_MOVE_DELAY);
        }
    }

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
                onSquareClick={handleSquareClick}
                disabled={!isUserTurn || isGameOver}
            />

            <GameControls 
                onRestart={resetGame}
                onExit={onExit}
            />
        </GameContainer>
    );
}

export default TicTacToe;
