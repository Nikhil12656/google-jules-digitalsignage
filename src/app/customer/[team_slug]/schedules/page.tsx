"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<unknown[]>([]);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Schedules</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" /> Create Schedule
        </button>
      </div>

      {schedules.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No schedules found</h3>
          <p className="text-gray-500">Plan when your content runs by creating a schedule.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {/* list of schedules */}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-6">Create New Schedule</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Apply to</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>Device</option>
                    <option>Group</option>
                    <option>Screen</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Playlist override</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>- No playlist override -</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Layout override</label>
                <select className="w-full p-2 border border-gray-300 rounded-md">
                  <option>- No layout override -</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content (single item, optional)</label>
                <select className="w-full p-2 border border-gray-300 rounded-md">
                  <option>- None -</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title (optional)</label>
                <input type="text" placeholder="e.g., Morning Playlist" className="w-full p-2 border border-gray-300 rounded-md" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input type="time" defaultValue="09:00" className="w-full p-2 border border-gray-300 rounded-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input type="time" defaultValue="17:00" className="w-full p-2 border border-gray-300 rounded-md" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Repeat</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option>No repeat</option>
                    <option>Daily</option>
                    <option>Weekly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <input type="number" defaultValue="0" className="w-full p-2 border border-gray-300 rounded-md" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                <input type="color" defaultValue="#3b82f6" className="w-full h-10 p-1 border border-gray-300 rounded-md cursor-pointer" />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Schedule</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
