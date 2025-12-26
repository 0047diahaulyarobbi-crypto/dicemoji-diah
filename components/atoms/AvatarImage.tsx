import Image from "next/image";

export default function AvatarImage({ src }: { src: string }) {
  return (
    <div
      className="
        w-40 h-40
        rounded-2xl
        bg-white
        shadow-md
        flex items-center justify-center
        overflow-hidden
      "
    >
      <Image
        src={src}
        alt="Avatar"
        width={160}
        height={160}
        className="object-contain"
        unoptimized
      />
    </div>
  );
}

