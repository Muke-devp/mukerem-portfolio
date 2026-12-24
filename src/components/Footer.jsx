import { profileData } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
      <p>
        {profileData.name} · {profileData.location} · Built with React, Vite
        &amp; Tailwind CSS
      </p>
    </footer>
  );
}
