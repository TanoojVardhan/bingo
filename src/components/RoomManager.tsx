"use client";
import React, { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

interface RoomManagerProps {
  onRoomJoined: (room: { id: string; room_code: string }) => void;
}

export const RoomManager: React.FC<RoomManagerProps> = ({ onRoomJoined }) => {
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const createRoom = async () => {
    if (!isSupabaseConfigured) {
      setError("Please add Supabase credentials to .env.local and restart Next.js server!");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      const { data, error } = await supabase
        .from("rooms")
        .insert([{ room_code: code }])
        .select()
        .single();
      setLoading(false);
      if (error) {
        console.error("Create room error:", JSON.stringify(error));
        setError(`Failed to create room: ${error.message || "Unknown Supabase error"}`);
        return;
      }
      if (!data) {
        setError("Failed to create room: No data returned");
        return;
      }
      onRoomJoined(data);
    } catch (err: any) {
      setLoading(false);
      console.error("Create room exception:", err);
      setError(`Error: ${err?.message || "Unknown error"}`);
    }
  };

  const joinRoom = async () => {
    if (!isSupabaseConfigured) {
      setError("Please add Supabase credentials to .env.local and restart Next.js server!");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { data, error } = await supabase
        .from("rooms")
        .select()
        .eq("room_code", roomCode)
        .single();
      setLoading(false);
      if (error) {
        console.error("Join room error:", error);
        setError(`Failed to join room: ${error.message}`);
        return;
      }
      if (!data) {
        setError("Room not found");
        return;
      }
      onRoomJoined(data);
    } catch (err: any) {
      setLoading(false);
      console.error("Join room exception:", err);
      setError(`Error: ${err?.message || "Unknown error"}`);
    }
  };

  return (
    <div className="flex flex-col gap-4 items-center">
      <button
        className="px-4 py-2 rounded bg-blue-500 text-white font-semibold hover:bg-blue-600 w-48"
        onClick={createRoom}
        disabled={loading}
      >
        Create Room
      </button>
      <div className="flex gap-2">
        <input
          className="border rounded px-2 py-1 w-32 text-center"
          placeholder="Room Code"
          value={roomCode}
          onChange={e => setRoomCode(e.target.value.toUpperCase())}
          maxLength={6}
        />
        <button
          className="px-4 py-1 rounded bg-green-500 text-white font-semibold hover:bg-green-600"
          onClick={joinRoom}
          disabled={loading || !roomCode}
        >
          Join
        </button>
      </div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
    </div>
  );
};
