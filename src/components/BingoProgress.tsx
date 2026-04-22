import React from "react";

interface BingoProgressProps {
  completed: number;
}

export const BingoProgress: React.FC<BingoProgressProps> = ({ completed }) => {
  const letters = "BINGO";
  return (
    <div className="flex gap-2 text-3xl font-extrabold tracking-widest justify-center my-4">
      {letters.split("").map((l, i) => (
        <span key={l} className={i < completed ? "text-green-500" : "text-zinc-400"}>{l}</span>
      ))}
    </div>
  );
};
