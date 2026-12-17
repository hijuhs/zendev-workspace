"use client";

export default function ZenMeetRight({ setActiveTab }: any) {
  return (
    <div className="flex-1 bg-[#f8fafc] p-8">
      <h1 className="text-2xl font-bold">Meet</h1>
      <p className="mt-1 text-xs text-gray-500">
        Create or schedule a meet in Zendev, then chat inside it like Teams.
      </p>

      {/* Action Buttons */}
      <div className="mt-5 flex gap-3">
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white">
          📹 Meet now
        </button>
        <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-gray-700">
          📅 Schedule meet
        </button>
      </div>

      {/* Upcoming Section */}
      <h2 className="mt-8 text-xs font-bold uppercase text-gray-500">Upcoming</h2>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-600">
              Scheduled
            </span>
            <p className="text-sm font-bold">Platform standup</p>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            2026-10-14 · 10:00–10:30 (30m) · Microsoft Teams · 4 people
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("chat")}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium"
          >
            Chat
          </button>
          <button className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-bold text-white">
            Join
          </button>
        </div>
      </div>

      {/* Recent Section */}
      <h2 className="mt-8 text-xs font-bold uppercase text-gray-500">Recent</h2>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">
              Ended
            </span>
            <p className="text-sm font-bold">Ledger freeze sync</p>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            2026-10-13 · 16:00–16:30 (30m) · 3 people
          </p>
        </div>

        <button
          onClick={() => setActiveTab("chat")}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium"
        >
          Open chat
        </button>
      </div>
    </div>
  );
}