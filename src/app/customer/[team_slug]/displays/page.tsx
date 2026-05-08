"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Search, Grid, List as ListIcon, Plus, X } from "lucide-react";

type Display = {
  id: string;
  name: string;
  status: string;
  pairingCode: string;
};

export default function DisplaysPage() {
  const params = useParams();
  const teamSlug = params.team_slug as string;

  const [displays, setDisplays] = useState<Display[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"grid" | "table">("grid");
  const [filter, setFilter] = useState<"all" | "online" | "offline">("all");
  const [search, setSearch] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState("");
  const [newPairingCode, setNewPairingCode] = useState("");

  const [selectedDisplay, setSelectedDisplay] = useState<Display | null>(null);

  const fetchDisplays = async () => {
    // We can fetch via an API route that gets displays for a team
    const res = await fetch(`/api/displays/list?teamSlug=${teamSlug}`);
    if (res.ok) {
      const data = await res.json();
      setDisplays(data.displays);
    }
    setLoading(false);
  };

  useEffect(() => {

    fetchDisplays();
  }, [teamSlug]);

  const handleAddDisplay = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/displays", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newDisplayName, pairingCode: newPairingCode, teamSlug }),
    });

    if (res.ok) {
      setShowAddModal(false);
      setNewDisplayName("");
      setNewPairingCode("");

    fetchDisplays();
    } else {
      alert("Failed to pair display. Ensure the pairing code is correct.");
    }
  };

  const filteredDisplays = displays.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true : d.status === filter;
    return matchesSearch && matchesFilter;
  });

  const totalOnline = displays.filter((d) => d.status === "online").length;
  const totalOffline = displays.filter((d) => d.status === "offline").length;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Displays</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" /> Add Display
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-500">Total Displays</p>
            <p className="text-2xl font-bold">{displays.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-500">Online</p>
            <p className="text-2xl font-bold text-green-600">{totalOnline}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-500">Offline</p>
            <p className="text-2xl font-bold text-red-600">{totalOffline}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search displays..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as "all" | "online" | "offline")}
            className="border border-gray-300 rounded-md px-4 py-2"
          >
            <option value="all">All Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView("grid")}
            className={`p-2 rounded-md ${view === "grid" ? "bg-gray-100" : "hover:bg-gray-50"}`}
          >
            <Grid className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => setView("table")}
            className={`p-2 rounded-md ${view === "table" ? "bg-gray-100" : "hover:bg-gray-50"}`}
          >
            <ListIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading displays...</p>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredDisplays.map((d) => (
            <div
              key={d.id}
              onClick={() => setSelectedDisplay(d)}
              className="bg-white p-4 rounded-xl border border-gray-200 cursor-pointer hover:shadow-md transition group"
            >
              <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400 font-medium">Screen Preview</span>
              </div>
              <h3 className="font-semibold text-gray-800">{d.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                <div className={`w-2 h-2 rounded-full ${d.status === "online" ? "bg-green-500" : "bg-red-500"}`} />
                <span className="text-sm text-gray-500 capitalize">{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-sm font-medium text-gray-600">Name</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-600">Status</th>
                <th className="px-6 py-3 text-sm font-medium text-gray-600">Pairing Code</th>
              </tr>
            </thead>
            <tbody>
              {filteredDisplays.map((d) => (
                <tr
                  key={d.id}
                  onClick={() => setSelectedDisplay(d)}
                  className="border-b border-gray-100 cursor-pointer hover:bg-gray-50"
                >
                  <td className="px-6 py-4">{d.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${d.status === "online" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {d.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-gray-500">{d.pairingCode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Display Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Pair New Display</h2>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <p className="text-sm text-gray-500 mb-6">Enter the pairing code shown on your display player.</p>
            <form onSubmit={handleAddDisplay} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Display Name</label>
                <input
                  type="text"
                  required
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Pairing Code</label>
                <input
                  type="text"
                  required
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md uppercase font-mono"
                  value={newPairingCode}
                  onChange={(e) => setNewPairingCode(e.target.value.toUpperCase())}
                />
              </div>
              <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-md mt-4">
                Pair Display
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Push Content Modal */}
      {selectedDisplay && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Push Content to {selectedDisplay.name}</h2>
              <button onClick={() => setSelectedDisplay(null)}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content Type</label>
                <select className="w-full p-2 border border-gray-300 rounded-md">
                  <option value="asset">Asset (Single Image/Video/Widget)</option>
                  <option value="playlist">Playlist</option>
                  <option value="schedule">Schedule</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Content</label>
                <div className="flex gap-2">
                  <input type="text" readOnly placeholder="No content selected" className="w-full p-2 border border-gray-300 rounded-md bg-gray-50" />
                  <button className="px-4 py-2 bg-gray-200 rounded-md font-medium text-gray-700 hover:bg-gray-300">Browse</button>
                </div>
              </div>
              <button className="w-full py-2 bg-blue-600 text-white rounded-md mt-4" onClick={() => {
                alert("Content pushed to " + selectedDisplay.name);
                setSelectedDisplay(null);
              }}>
                Push to Display
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
