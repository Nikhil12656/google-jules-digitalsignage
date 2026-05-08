"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState<unknown[]>([]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Playlists</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Create Playlist
        </button>
      </div>

      {playlists.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No playlists yet</h3>
          <p className="text-gray-500">Group your assets into a playlist to sequence them.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* list of playlists */}
        </div>
      )}
    </div>
  );
}
