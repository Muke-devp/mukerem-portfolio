const notes = [
  {
    title: "API Base URL Normalization",
    detail:
      "Standardized Axios instances around a root origin environment variable so endpoint paths stay predictable across local and production builds.",
  },
  {
    title: "SPA Routing & Deep Links",
    detail:
      "Configured client-side fallback rewrites on Vercel so refreshing nested routes never returns a 404.",
  },
  {
    title: "Transactional Stock Integrity",
    detail:
      "Used explicit MySQL transaction boundaries (BEGIN, COMMIT, ROLLBACK) so stock mutations and order records stay consistent.",
  },
  {
    title: "Cold-Start Awareness",
    detail:
      "Accounted for free-tier backend spin-up delays in UI states and documentation rather than hiding them.",
  },
];

export default function EngineeringNotes() {
  return (
    <section id="engineering" className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-white">Engineering Notes</h2>
        <p className="text-sm text-slate-400">
          Practical habits carried across full-stack builds and deployments.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {notes.map((note) => (
          <div
            key={note.title}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-2"
          >
            <h3 className="text-sm font-semibold text-amber-400">
              {note.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {note.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
