"use client";
import React, { useState } from "react";
import { BingoSetup } from "../components/BingoSetup";
import { BingoGrid } from "../components/BingoGrid";
import { RoomManager } from "../components/RoomManager";
import { BingoProgress } from "../components/BingoProgress";
import { checkBingo, bingoProgress } from "../lib/bingoLogic";
import { Confetti } from "../components/Confetti";
import { GameControls } from "../components/GameControls";

export default function Home() {
  const [room, setRoom] = useState<{ id: string; room_code: string } | null>(null);
  const [numbers, setNumbers] = useState<number[] | null>(null);
  const [marked, setMarked] = useState<boolean[]>(Array(25).fill(false));
  const [locked, setLocked] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const completedLines = checkBingo(marked);
  const progress = completedLines.length;
  const hasWon = progress >= 5;

  React.useEffect(() => {
    if (hasWon) setShowConfetti(true);
    else setShowConfetti(false);
  }, [hasWon]);

  const handleStart = (nums: number[]) => {
    const unique = new Set(nums);
    if (unique.size !== 25 || nums.some(n => n < 1 || n > 25)) {
      alert("Numbers must be unique and between 1-25");
      return;
    }
    setNumbers(nums);
    setLocked(true);
    setMarked(Array(25).fill(false));
  };

  const handleCellClick = (idx: number) => {
    if (!locked) return;
    setMarked(prev => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleReset = () => {
    setNumbers(null);
    setMarked(Array(25).fill(false));
    setLocked(false);
    setShowConfetti(false);
  };

  const handleLeaveRoom = () => {
    setRoom(null);
    setNumbers(null);
    setMarked(Array(25).fill(false));
    setLocked(false);
    setShowConfetti(false);
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 dark:bg-black py-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-black dark:text-zinc-50">Online Bingo Game</h1>
      {!room ? (
        <RoomManager onRoomJoined={setRoom} />
      ) : !numbers ? (
        <BingoSetup onStart={handleStart} />
      ) : (
        <>
          <BingoProgress completed={progress} />
          <BingoGrid numbers={numbers} marked={marked} onCellClick={handleCellClick} locked={locked} />
          <GameControls onReset={handleReset} onLeaveRoom={handleLeaveRoom} />
          {hasWon && (
            <div className="mt-6 text-2xl font-bold text-green-600">🎉 BINGO! You win! 🎉</div>
          )}
          {showConfetti && <Confetti />}
        </>
      )}
      {room && (
        <div className="mt-4 text-center text-zinc-700 dark:text-zinc-300">
          Room Code: <span className="font-mono font-bold">{room.room_code}</span>
        </div>
      )}
    </div>
  );
}
