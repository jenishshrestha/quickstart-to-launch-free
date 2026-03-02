export function Footer() {
  return (
    <footer className="footer border-zinc-900 border-t bg-[#020202] py-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-6 text-center">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="font-black text-sm text-white uppercase tracking-tighter">
            ADAM ENGINE
          </span>
        </div>
        <p className="max-w-md font-medium text-[13px] text-zinc-600 leading-relaxed">
          The Origin of Architectural Purity. <br /> Built for the AI era. © 2026.
        </p>
      </div>
    </footer>
  );
}
