export default function Nav() {
  const link = "rounded-full px-4 py-2 font-medium hover:bg-[#FCE4E8]";

  return (
    <nav className="sticky top-0 py-4 z-20 border-b border-slate-200 bg-white/60 backdrop-blur-xs pt-[env(safe-area-inset-top)] text-slate-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <a href="#top" className="font-serif text-xl font-bold text-[#56703C] sm:text-2xl">
          Kronchie.core
        </a>
        <div className="flex gap-1 text-sm sm:text-base">
          <a href="#top" className={link}>Home</a>
          <a href="#products" className={link}>Shop</a>
        </div>
      </div>
    </nav>
  );
}