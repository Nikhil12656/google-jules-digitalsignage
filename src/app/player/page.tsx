"use client";

import { useEffect, useState } from "react";

export default function PlayerPage() {
  const [pairingCode, setPairingCode] = useState("");
  const [paired, setPaired] = useState(false);

  useEffect(() => {
    // Generate random 6-character alphanumeric pairing code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    setPairingCode(code);

    // Mock polling: wait for display to be paired via CMS
    const interval = setInterval(async () => {
      // In a real app, this would poll an endpoint or use WebSockets
      const res = await fetch(`/api/player/status?code=${code}`);
      if (res.ok) {
        const data = await res.json();
        if (data.paired) {
          setPaired(true);
          clearInterval(interval);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (paired) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-4xl">
        Content playing (Paired)...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">NuExis Player</h1>
      <div className="bg-white text-black p-8 rounded-2xl shadow-2xl text-center">
        <p className="text-xl mb-4 text-gray-600">Your Pairing Code</p>
        <div className="text-6xl font-mono tracking-widest font-bold mb-6">
          {pairingCode || "------"}
        </div>
        <p className="text-gray-500 max-w-sm">
          Enter this code in the NuExis CMS to pair this display.
        </p>
      </div>
    </div>
  );
}
