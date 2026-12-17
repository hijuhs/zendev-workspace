"use client";

export default function Menu({ activeTab, setActiveTab }: any) {
  return (
    <div className="border-t border-gray-200 p-2 space-y-1">
      <button
        onClick={() => setActiveTab("chat")}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
          activeTab === "chat" ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        <span>Chat</span>
        <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">4</span>
      </button>

      <button
        onClick={() => setActiveTab("meet")}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
          activeTab === "meet" ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        <span>Meet</span>
      </button>

      <div className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-gray-400">
        <span>Projects</span>
      </div>

      <div className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-gray-400">
        <span>People</span>
        <span className="text-[11px]">Org-wide</span>
      </div>
    </div>
  );
}