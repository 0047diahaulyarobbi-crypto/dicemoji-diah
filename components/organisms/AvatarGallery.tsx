import AvatarCard from "../molecules/AvatarCard";

export default function AvatarGallery({ seeds }: { seeds: string[] }) {
  return (
    <div
      className="
        w-full
        grid
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        gap-6
        mt-10
      "
    >
      {seeds.map((seed) => (
        <AvatarCard key={seed} seed={seed} />
      ))}
    </div>
  );
}

