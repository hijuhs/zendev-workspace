"use client";

export default function LeftBar({ workspace, setWorkspace }: any) {
  return (
    <div className="flex w-16 flex-col items-center justify-between border-r border-gray-200 bg-white py-4">
      {/* W (Black) + ZD & CMC Button*/}
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center font-extrabold text-2xl text-black">
          W
        </div>

        <button
          onClick={() => setWorkspace("ZD")}
          className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold ${
            workspace === "ZD" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"
          }`}
        >
          ZD
        </button>

        <button
          onClick={() => setWorkspace("CMC")}
          className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold ${
            workspace === "CMC" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"
          }`}
        >
          CMC
        </button>
      </div>

      {/* User Profile (FH) */}
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-xs font-bold text-gray-700">
        FH
      </div>
    </div>
  );
}