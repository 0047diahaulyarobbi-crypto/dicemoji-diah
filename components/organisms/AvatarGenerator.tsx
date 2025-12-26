"use client";

import { useState } from "react";
import Input from "../atoms/input";
import AvatarImage from "../atoms/AvatarImage";
import { getAvatarUrl } from "@/lib/dicebear";

export default function AvatarGenerator() {
  const [seed, setSeed] = useState("Diyah");
  const [format, setFormat] = useState<"svg" | "png">("svg");

  const handleDownload = async () => {
    const url = getAvatarUrl(seed, "png");

    const res = await fetch(url);
    const blob = await res.blob();

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${seed}.png`;
    link.click();

    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="
      w-full max-w-md mx-auto
      bg-white
      rounded-2xl
      shadow
      p-6
      flex flex-col gap-6
    ">

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Nama / Seed
        </label>
        <Input
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
        />
      </div>


      <div className="flex rounded-xl border border-gray-200 overflow-hidden">
        {(["svg", "png"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setFormat(item)}
            className={`
              flex-1 py-2 text-sm font-medium transition
              ${
                format === item
                  ? "bg-gradient-to-r from-sky-400 to-pink-400 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }
            `}
          >
            {item.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="
        w-full aspect-square
        rounded-xl
        border border-gray-200
        flex items-center justify-center
        bg-gradient-to-br from-sky-50 to-pink-50
      ">
        <AvatarImage src={getAvatarUrl(seed, format)} />
      </div>

    
      <button
        onClick={handleDownload}
        className="
          bg-gradient-to-r from-sky-400 to-pink-400
          text-white
          py-3
          rounded-xl
          font-semibold
          hover:from-sky-500 hover:to-pink-500
          transition
        "
      >
        Download PNG
      </button>
    </div>
  );
}
