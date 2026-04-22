import React, { useState } from 'react';

interface BingoGridProps {
  numbers: number[];
  marked: boolean[];
  onCellClick: (idx: number) => void;
  locked: boolean;
}

export const BingoGrid: React.FC<BingoGridProps> = ({ numbers, marked, onCellClick, locked }) => {
  return (
    <div className="grid grid-cols-5 gap-2 w-80">
      {numbers.map((num, idx) => (
        <button
          key={idx}
          className={`aspect-square w-full rounded text-xl font-bold border border-zinc-300 flex items-center justify-center transition-colors
            ${marked[idx] ? 'bg-green-400 text-white line-through' : 'bg-white text-black'}
            ${locked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'}`}
          onClick={() => !locked && onCellClick(idx)}
          disabled={!locked}
        >
          {num}
        </button>
      ))}
    </div>
  );
};
