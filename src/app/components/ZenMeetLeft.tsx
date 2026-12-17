"use client";
import Menu from "./Menu";

export default function ZenMeetLeft({ activeTab, setActiveTab }: any) {
  return (
    <div className="flex w-72 flex-col border-r border-gray-200 bg-white">
      <div className="flex-1 p-4">
        <h2 className="text-base font-bold">Zendev</h2>
        <p className="text-xs text-gray-500">Member</p>

        <p className="mt-4 text-xs font-bold uppercase text-gray-400">Meets</p>
        <div className="mt-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
          All meets
        </div>

        <div className="mt-3 rounded-lg p-2 hover:bg-gray-50">
          <p className="text-xs font-bold">Platform standup</p>
          <p className="text-xs text-gray-400">2026-10-14 · 10:00</p>
        </div>

        <p className="mt-5 text-xs font-bold uppercase text-gray-400">Recent</p>
        <div className="mt-1 rounded-lg p-2 hover:bg-gray-50">
          <p className="text-xs font-bold">Ledger freeze sync</p>
          <p className="text-xs text-gray-400">Ended · 2026-10-13</p>
        </div>
      </div>

      <Menu activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}