import React from "react";

interface GameControlsProps {
  onReset: () => void;
  onLeaveRoom: () => void;
  isHost?: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({ onReset, onLeaveRoom, isHost }) => {
  return (
    <div className="flex gap-4 mt-6 justify-center">
      <button
        className="px-4 py-2 rounded bg-gray-300 text-black font-semibold hover:bg-gray-400"
        onClick={onReset}
      >
        Reset
      </button>
      <button
        className="px-4 py-2 rounded bg-red-500 text-white font-semibold hover:bg-red-600"
        onClick={onLeaveRoom}
      >
        Leave Room
      </button>
      {isHost && (
        <button
          className="px-4 py-2 rounded bg-blue-500 text-white font-semibold hover:bg-blue-600"
          // onClick={onHostAction}
        >
          Host Controls
        </button>
      )}
    </div>
  );
};
