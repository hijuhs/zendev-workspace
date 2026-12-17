"use client";
import { useState } from "react";

export default function TopHeader({ workspace }: any) {
  const [role, setRole] = useState("Employee");
  const [checkedIn, setCheckedIn] = useState(false);

  return (
    <div className="flex h-14 items-center justify-end gap-3 border-b border-gray-200 bg-white px-5">
      {/* Search Box */}
      <div className="flex w-52 items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs text-gray-500">
        <span>🔍 {workspace === "ZD" ? "Search Ze..." : "Search Ch..."}</span>
        <span className="rounded bg-white px-1.5 py-0.5 text-[10px] text-gray-400">Ctrl K</span>
      </div>

      {/* Check in Button */}
      <button
        onClick={() => setCheckedIn(!checkedIn)}
        className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
          checkedIn ? "bg-green-600" : "bg-blue-600"
        }`}
      >
        {checkedIn ? "✓ Checked in" : "→ Check in"}
      </button>

      {/* Admin / Employee Toggle */}
      <div className="flex rounded-lg border border-gray-200 p-0.5 text-xs font-medium">
        <button
          onClick={() => setRole("Admin")}
          className={`rounded-md px-2.5 py-1 ${role === "Admin" ? "bg-blue-600 text-white" : "text-gray-600"}`}
        >
          Admin
        </button>
        <button
          onClick={() => setRole("Employee")}
          className={`rounded-md px-2.5 py-1 ${role === "Employee" ? "bg-blue-600 text-white" : "text-gray-600"}`}
        >
          Employee
        </button>
      </div>

      {/* User Farid */}
      <div className="flex items-center gap-2 pl-1 text-xs">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 font-bold text-gray-700">
          FH
        </div>
        <div>
          <p className="font-semibold text-gray-800">Farid</p>
          <p className="text-[10px] text-gray-400">Viewing as {role.toLowerCase()}</p>
        </div>
      </div>
    </div>
  );
}