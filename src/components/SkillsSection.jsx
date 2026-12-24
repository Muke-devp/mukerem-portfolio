import { skillGroups } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Technical Stack</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-400">
              {group.category}
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-300">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
