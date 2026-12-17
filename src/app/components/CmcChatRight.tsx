"use client";
import { useState } from "react";

export default function CmcChatRight({ selected }: any) {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");

  function handleSend() {
    if (text === "") return;
    setMsg(text);
    setText("");
  }

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#f8fafc]">
      {/* Top Header */}
      <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
        <div>
          <h3 className="text-sm font-bold">{selected}</h3>
          <p className="text-xs text-gray-500">4 members · Choose My Career</p>
        </div>
        <div className="flex gap-4 text-sm text-gray-500">
          <span>📞</span>
          <span>📹</span>
          <span>👥</span>
          <span>•••</span>
        </div>
      </div>

      {/* Middle Message Area */}
      <div className="flex flex-1 flex-col items-center justify-center p-6">
        <span className="mb-4 rounded-full bg-gray-200 px-3 py-0.5 text-xs text-gray-600">
          Today
        </span>

        {msg === "" ? (
          <p className="text-sm text-gray-400">
            No messages here yet. Say something to start the conversation.
          </p>
        ) : (
          <div className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white">
            {msg}
          </div>
        )}
      </div>

      {/* Bottom Input Box */}
      <div className="border-t border-gray-200 bg-white p-4">
        <div className="flex gap-2 rounded-xl border border-gray-300 px-3 py-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Message ${selected}`}
            className="flex-1 text-sm outline-none"
          />
          <button
            onClick={handleSend}
            className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-bold text-white"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}