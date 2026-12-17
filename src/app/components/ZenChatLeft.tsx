"use client";
import { useState } from "react";
import Menu from "./Menu";

export default function ZenChatLeft({ selected, setSelected, activeTab, setActiveTab }: any) {
  const [tab, setTab] = useState("All");

  return (
    <div className="flex w-72 flex-col border-r border-gray-200 bg-white">
      <div className="p-4">
        <h2 className="text-base font-bold">Zendev</h2>
        <p className="text-xs text-gray-500">Member</p>

        {/* Tabs Buttons */}
        <div className="mt-3 flex gap-1 text-xs font-medium">
          <button onClick={() => setTab("All")} className={`rounded px-2 py-1 ${tab === "All" ? "bg-blue-100 text-blue-700" : "text-gray-500"}`}>All</button>
          <button onClick={() => setTab("Unread")} className={`rounded px-2 py-1 ${tab === "Unread" ? "bg-blue-100 text-blue-700" : "text-gray-500"}`}>Unread</button>
          <button onClick={() => setTab("DMs")} className={`rounded px-2 py-1 ${tab === "DMs" ? "bg-blue-100 text-blue-700" : "text-gray-500"}`}>DMs</button>
          <button onClick={() => setTab("Channels")} className={`rounded px-2 py-1 ${tab === "Channels" ? "bg-blue-100 text-blue-700" : "text-gray-500"}`}>Channels</button>
        </div>
      </div>

      {/* Channels & DMs List */}
      <div className="flex-1 space-y-1 overflow-y-auto px-2">
        {/* 1. Zendev Team (Channel - Read) */}
        {(tab === "All" || tab === "Channels") && (
          <button onClick={() => setSelected("Zendev Team")} className={`flex w-full items-center gap-3 rounded-lg p-2 text-left ${selected === "Zendev Team" ? "bg-gray-100" : ""}`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-xs font-bold">ZT</div>
            <div>
              <p className="text-xs font-bold">Zendev Team</p>
              <p className="text-xs text-gray-500">Welcome to the team chat</p>
            </div>
          </button>
        )}

        {/* 2. Announcements (Channel - Unread 2) */}
        {(tab === "All" || tab === "Unread" || tab === "Channels") && (
          <button onClick={() => setSelected("Announcements")} className={`flex w-full items-center gap-3 rounded-lg p-2 text-left ${selected === "Announcements" ? "bg-gray-100" : ""}`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-xs font-bold">AA</div>
            <div className="flex-1">
              <div className="flex justify-between">
                <p className="text-xs font-bold">Announcements</p>
                <span className="rounded bg-blue-600 px-1.5 text-[10px] font-bold text-white">2</span>
              </div>
              <p className="text-xs text-gray-500">Pune office closed Monday...</p>
            </div>
          </button>
        )}

        {/* 3. Platform Eng (Channel - Unread 7) */}
        {(tab === "All" || tab === "Unread" || tab === "Channels") && (
          <button onClick={() => setSelected("Platform Eng")} className={`flex w-full items-center gap-3 rounded-lg p-2 text-left ${selected === "Platform Eng" ? "bg-gray-100" : ""}`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-xs font-bold">PE</div>
            <div className="flex-1">
              <div className="flex justify-between">
                <p className="text-xs font-bold">Platform Eng</p>
                <span className="rounded bg-blue-600 px-1.5 text-[10px] font-bold text-white">7</span>
              </div>
              <p className="text-xs text-gray-500">You: It does as long as...</p>
            </div>
          </button>
        )}

        {/* 4. Lucia Moreno (DM - Unread 1) */}
        {(tab === "All" || tab === "Unread" || tab === "DMs") && (
          <button onClick={() => setSelected("Lucia Moreno")} className={`flex w-full items-center gap-3 rounded-lg p-2 text-left ${selected === "Lucia Moreno" ? "bg-gray-100" : ""}`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-xs font-bold">LM</div>
            <div className="flex-1">
              <div className="flex justify-between">
                <p className="text-xs font-bold">Lucia Moreno</p>
                <span className="rounded bg-blue-600 px-1.5 text-[10px] font-bold text-white">1</span>
              </div>
              <p className="text-xs text-gray-500">Can you take the careers...</p>
            </div>
          </button>
        )}

        {/* 5. Priyanka Nair (DM - Read) */}
        {(tab === "All" || tab === "DMs") && (
          <button onClick={() => setSelected("Priyanka Nair")} className={`flex w-full items-center gap-3 rounded-lg p-2 text-left ${selected === "Priyanka Nair" ? "bg-gray-100" : ""}`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-xs font-bold">PN</div>
            <div>
              <p className="text-xs font-bold">Priyanka Nair</p>
              <p className="text-xs text-gray-500">You: Sent the checklist...</p>
            </div>
          </button>
        )}
      </div>

      <Menu activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}