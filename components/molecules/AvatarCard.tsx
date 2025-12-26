import Link from "next/link";
import AvatarImage from "../atoms/AvatarImage";
import { getAvatarUrl } from "@/lib/dicebear";

export default function AvatarCard({ seed }: { seed: string }) {
  return (
    <Link href={`/avatar/${seed}`} className="group">
      <div
        className="
          bg-white/70 backdrop-blur
          rounded-3xl
          p-5
          shadow-md
          border border-white/60
          cursor-pointer
          transition
          hover:-translate-y-1
          hover:shadow-xl
          flex justify-center
        "
      >
        <AvatarImage src={getAvatarUrl(seed)} />
      </div>
    </Link>
  );
}
