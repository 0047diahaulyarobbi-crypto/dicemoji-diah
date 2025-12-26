import "./globals.css";

export const metadata = {
  title: "Dicemoji Creator",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 min-h-screen text-gray-800">
        
 
        <header className="flex items-center justify-between px-6 py-4">
          <h1 className="font-bold text-lg text-sky-600">
            Dicemoji Creator
          </h1>


          <a
            href="/gallery"
            className="
              px-4 py-2
              rounded-full
              border border-sky-500
              text-sky-600
              text-sm
              hover:bg-sky-500
              hover:text-white
              transition
            "
          >
            Gallery
          </a>
        </header>

        <main className="px-6 py-6">
          {children}
        </main>

      </body>
    </html>
  );
}
