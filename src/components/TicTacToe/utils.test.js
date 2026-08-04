import { describe, it, expect, vi, afterEach } from 'vitest';
import {
    calculateWinner,
    isBoardFull,
    findBestMoveHeuristic,
    findBestMoveMinimax,
    findBestMove,
} from './utils';
import { AI_MODE_HEURISTIC, AI_MODE_MINIMAX } from '../../constants';

const emptyBoard = () => Array(9).fill(null);

describe('calculateWinner', () => {
    it('returns null for an empty board', () => {
        expect(calculateWinner(emptyBoard())).toBeNull();
    });

    it('returns null when no line is complete', () => {
        const squares = ['X', 'O', 'X', 'O', 'X', 'O', null, null, null];
        expect(calculateWinner(squares)).toBeNull();
    });

    it('detects a row win', () => {
        const squares = ['X', 'X', 'X', 'O', 'O', null, null, null, null];
        expect(calculateWinner(squares)).toBe('X');
    });

    it('detects a column win', () => {
        const squares = ['O', 'X', null, 'O', 'X', null, 'O', null, null];
        expect(calculateWinner(squares)).toBe('O');
    });

    it('detects a diagonal win', () => {
        const squares = ['X', 'O', 'O', 'O', 'X', null, null, null, 'X'];
        expect(calculateWinner(squares)).toBe('X');
    });
});

describe('isBoardFull', () => {
    it('returns false when squares are empty', () => {
        expect(isBoardFull(emptyBoard())).toBe(false);
    });

    it('returns true when every square is filled', () => {
        const squares = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
        expect(isBoardFull(squares)).toBe(true);
    });
});

describe('findBestMoveHeuristic', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('takes a winning move when available', () => {
        const squares = ['O', 'O', null, 'X', 'X', null, null, null, null];
        expect(findBestMoveHeuristic(squares, 'O')).toBe(2);
    });

    it('blocks the opponent from winning', () => {
        const squares = ['X', 'X', null, 'O', null, null, null, null, null];
        expect(findBestMoveHeuristic(squares, 'O')).toBe(2);
    });

    it('takes the center when it is open', () => {
        const squares = ['X', null, null, null, null, null, null, null, 'O'];
        expect(findBestMoveHeuristic(squares, 'O')).toBe(4);
    });

    it('takes an available corner when center is taken', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);

        const squares = [null, 'X', null, null, 'O', null, null, 'X', null];
        expect(findBestMoveHeuristic(squares, 'O')).toBe(0);
    });

    it('returns null on a full board', () => {
        const squares = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
        expect(findBestMoveHeuristic(squares, 'O')).toBeNull();
    });
});

describe('findBestMoveMinimax', () => {
    it('opens with an optimal square on an empty board as X', () => {
        expect([0, 2, 4, 6, 8]).toContain(findBestMoveMinimax(emptyBoard(), 'X'));
    });

    it('takes a winning move when available', () => {
        const squares = ['O', 'O', null, 'X', 'X', null, null, null, null];
        expect(findBestMoveMinimax(squares, 'O')).toBe(2);
    });

    it('blocks an immediate opponent win', () => {
        const squares = ['X', 'X', null, null, 'O', null, null, null, null];
        expect(findBestMoveMinimax(squares, 'O')).toBe(2);
    });

    it('blocks a corner fork with a side square', () => {
        const squares = ['X', null, null, null, 'O', null, null, null, 'X'];
        expect([1, 3, 5, 7]).toContain(findBestMoveMinimax(squares, 'O'));
    });

    it('never allows X to force a win against perfect O play', () => {
        const canUserForceWin = (squares, isUserTurn) => {
            const winner = calculateWinner(squares);
            if (winner === 'X') return true;
            if (winner === 'O' || isBoardFull(squares)) return false;

            if (isUserTurn) {
                for (let i = 0; i < 9; i++) {
                    if (!squares[i]) {
                        const next = squares.slice();
                        next[i] = 'X';
                        if (canUserForceWin(next, false)) return true;
                    }
                }
                return false;
            }

            const robotMove = findBestMoveMinimax(squares, 'O');
            const next = squares.slice();
            next[robotMove] = 'O';
            return canUserForceWin(next, true);
        };

        expect(canUserForceWin(emptyBoard(), true)).toBe(false);
    });
});

describe('findBestMove', () => {
    it('uses heuristic mode by default', () => {
        const squares = ['X', 'X', null, null, 'O', null, null, null, null];
        expect(findBestMove(squares, 'O', AI_MODE_HEURISTIC)).toBe(2);
    });

    it('uses minimax mode when requested', () => {
        expect([0, 2, 4, 6, 8]).toContain(findBestMove(emptyBoard(), 'X', AI_MODE_MINIMAX));
    });
});
