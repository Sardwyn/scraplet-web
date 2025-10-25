export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white">
        <header className="p-4 border-b border-gray-800">
          <nav className="flex gap-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/overlays" className="hover:underline">Overlays</a>
            <a href="/widgets" className="hover:underline">Widgets</a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
