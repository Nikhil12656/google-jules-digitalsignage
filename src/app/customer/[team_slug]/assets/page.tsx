"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Upload, FilePlus2, X, Image as ImageIcon, Video, FileText, AppWindow } from "lucide-react";

type Asset = {
  id: string;
  name: string;
  type: string;
  url?: string;
  content?: string;
};

export default function AssetsPage() {
  const params = useParams();
  const teamSlug = params.team_slug as string;

  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAppsModal, setShowAppsModal] = useState(false);
  const [newWidgetType, setNewWidgetType] = useState("clock");
  const [newWidgetName, setNewWidgetName] = useState("");

  const fetchAssets = async () => {
    const res = await fetch(`/api/assets/list?teamSlug=${teamSlug}`);
    if (res.ok) {
      const data = await res.json();
      setAssets(data.assets);
    }
    setLoading(false);
  };

  useEffect(() => {

    fetchAssets();
  }, [teamSlug]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    // In a real app, upload to S3/Cloudinary. Mocking with base64 for simplicity.
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      let type = "image";
      if (file.type.includes("video")) type = "video";
      else if (file.type.includes("pdf")) type = "pdf";

      const res = await fetch("/api/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: file.name, type, url: base64, teamSlug }),
      });

      if (res.ok) {
        setShowUploadModal(false);

    fetchAssets();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateWidget = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/assets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newWidgetName,
        type: `widget_${newWidgetType}`,
        content: JSON.stringify({ type: newWidgetType }),
        teamSlug
      }),
    });

    if (res.ok) {
      setShowAppsModal(false);
      setNewWidgetName("");

    fetchAssets();
    }
  };

  const renderAssetIcon = (type: string) => {
    if (type === "image") return <ImageIcon className="w-8 h-8 text-blue-500" />;
    if (type === "video") return <Video className="w-8 h-8 text-purple-500" />;
    if (type === "pdf") return <FileText className="w-8 h-8 text-red-500" />;
    if (type.startsWith("widget_")) return <AppWindow className="w-8 h-8 text-green-500" />;
    return <FileText className="w-8 h-8 text-gray-500" />;
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Assets</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <Upload className="w-4 h-4" /> Upload
          </button>
          <button
            onClick={() => setShowAppsModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900"
          >
            <FilePlus2 className="w-4 h-4" /> Apps (Widgets)
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading assets...</p>
      ) : assets.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-gray-200">
          <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No assets yet</h3>
          <p className="text-gray-500">Upload media or create widgets to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {assets.map((asset) => (
            <div key={asset.id} className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-md transition">
              <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center mb-3">
                {asset.type === "image" && asset.url ? (
                  <img src={asset.url} alt={asset.name} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  renderAssetIcon(asset.type)
                )}
              </div>
              <p className="font-medium text-sm text-gray-800 truncate" title={asset.name}>{asset.name}</p>
              <p className="text-xs text-gray-500 capitalize">{asset.type.replace("widget_", "Widget: ")}</p>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Upload Media</h2>
              <button onClick={() => setShowUploadModal(false)}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Click to select files (Images, Videos, PDF)</p>
              <input type="file" className="hidden" id="file-upload" onChange={handleUpload} accept="image/*,video/*,.pdf" />
              <label htmlFor="file-upload" className="px-4 py-2 bg-blue-600 text-white rounded-md cursor-pointer hover:bg-blue-700">
                Browse Files
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Apps/Widgets Modal */}
      {showAppsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Create Widget</h2>
              <button onClick={() => setShowAppsModal(false)}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <form onSubmit={handleCreateWidget} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Widget Type</label>
                <select
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                  value={newWidgetType}
                  onChange={(e) => setNewWidgetType(e.target.value)}
                >
                  <option value="clock">Clock</option>
                  <option value="weather">Weather</option>
                  <option value="newsticker">News Ticker</option>
                  <option value="text">Text / HTML</option>
                  <option value="webpage">Webpage</option>
                  <option value="socialfeed">Social Feed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Widget Name</label>
                <input
                  type="text"
                  required
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                  value={newWidgetName}
                  onChange={(e) => setNewWidgetName(e.target.value)}
                  placeholder="e.g. Main Lobby Clock"
                />
              </div>
              <button type="submit" className="w-full py-2 bg-gray-800 text-white rounded-md mt-4 hover:bg-gray-900">
                Create Widget
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
