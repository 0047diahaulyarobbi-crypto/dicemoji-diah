import AvatarGenerator from "@/components/organisms/AvatarGenerator";

export default function HomePage() {
  return (
    <section className="max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-center text-sky-600">
        Generate Dicemoji
      </h2>

      <AvatarGenerator />
    </section>
  );
}
