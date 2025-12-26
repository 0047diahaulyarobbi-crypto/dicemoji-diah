import AvatarGallery from "@/components/organisms/AvatarGallery";

function generateRandomSeeds(count: number) {
  return Array.from({ length: count }, () =>
    Math.random().toString(36).substring(2, 10)
  );
}

export default function GalleryPage() {
  const seeds = generateRandomSeeds(12);

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-sky-600 mb-8 text-center">
        Avatar Gallery
      </h2>

      <AvatarGallery seeds={seeds} />
    </div>
  );
}
