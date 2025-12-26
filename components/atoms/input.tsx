type Props = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Input({ value, onChange }: Props) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder="Masukkan nama kamu ✨"
      className="
        w-full
        bg-white/70 backdrop-blur
        border border-pink-300
        rounded-full
        px-6 py-3
        text-center
        text-sm
        text-gray-700
        placeholder-pink-300
        shadow-sm
        focus:outline-none
        focus:ring-4 focus:ring-pink-200
        transition
      "
    />
  );
}
