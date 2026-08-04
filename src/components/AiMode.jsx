import React from "react";
import { AI_MODE_HEURISTIC, AI_MODE_MINIMAX } from '../constants';

const AiMode = ({ aiMode, onAiModeChange }) => {
    return (
        <div className='pa3 mb3'>
            <label className='f5 b mr3' style={{ color: '#0ccac4' }}>
                AI difficulty:
            </label>
            <button
                onClick={() => onAiModeChange(AI_MODE_HEURISTIC)}
                className={`f6 link dim br2 ph3 pv2 ma1 dib white ${aiMode === AI_MODE_HEURISTIC ? 'bg-dark-red' : 'bg-mid-gray'}`}
            >
                Casual
            </button>
            <button
                onClick={() => onAiModeChange(AI_MODE_MINIMAX)}
                className={`f6 link dim br2 ph3 pv2 ma1 dib white ${aiMode === AI_MODE_MINIMAX ? 'bg-dark-red' : 'bg-mid-gray'}`}
            >
                Unbeatable
            </button>
        </div>
    );
}

export default AiMode;
