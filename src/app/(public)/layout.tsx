export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black">
      <main id="main-content" className="flex h-full w-full flex-col">
        {children}
      </main>
    </div>
  );
}
