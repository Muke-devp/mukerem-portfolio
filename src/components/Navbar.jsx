import { profileData } from "../data/portfolioData";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-white"
        >
          {profileData.name}
        </a>
        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <a href="#projects" className="transition hover:text-amber-400">
            Case Studies
          </a>
          <a href="#engineering" className="transition hover:text-amber-400">
            Engineering
          </a>
          <a href="#skills" className="transition hover:text-amber-400">
            Skills
          </a>
          <a href="#contact" className="transition hover:text-amber-400">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
