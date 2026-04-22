import React, { useState } from 'react';

interface BingoSetupProps {
  onStart: (numbers: number[]) => void;
}

export const BingoSetup: React.FC<BingoSetupProps> = ({ onStart }) => {
  const [numbers, setNumbers] = useState<number[]>(Array.from({ length: 25 }, (_, i) => i + 1));

  const shuffle = () => {
    const arr = [...numbers];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setNumbers(arr);
  };

  const handleInput = (idx: number, value: string) => {
    const val = parseInt(value, 10);
    if (!isNaN(val) && val >= 1 && val <= 25) {
      const newNumbers = [...numbers];
      newNumbers[idx] = val;
      setNumbers(newNumbers);
    }
  };

  return (
    <div className="flex flex-col gap-4 items-center">
      <div className="grid grid-cols-5 gap-2 w-80">
        {numbers.map((num, idx) => (
          <input
            key={idx}
            type="number"
            min={1}
            max={25}
            value={num}
            onChange={e => handleInput(idx, e.target.value)}
            className="aspect-square w-full rounded text-xl font-bold border border-zinc-300 text-center"
          />
        ))}
      </div>
      <div className="flex gap-4 mt-2">
        <button
          className="px-4 py-2 rounded bg-blue-500 text-white font-semibold hover:bg-blue-600"
          onClick={shuffle}
        >
          Shuffle
        </button>
        <button
          className="px-4 py-2 rounded bg-green-500 text-white font-semibold hover:bg-green-600"
          onClick={() => onStart(numbers)}
        >
          Start Game
        </button>
      </div>
    </div>
  );
};
