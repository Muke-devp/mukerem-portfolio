import { ArrowUpRight, Code2, FileText } from "lucide-react";

export default function ProjectCard({ project, onOpenCaseStudy }) {
  const isArchived = project.statusNote?.toLowerCase().includes("archived");

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-6 transition ${
        isArchived
          ? "border-slate-800/70 bg-slate-900/30 md:col-span-2"
          : "border-slate-800 bg-slate-900/70 hover:border-slate-700"
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          {project.liveUrl && (
            <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 border border-emerald-500/20">
              Live
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-slate-300">
          {project.summary}
        </p>

        <div className="rounded-lg bg-slate-950/70 p-3 text-xs text-slate-400 space-y-1.5 border border-slate-800/80">
          <p>
            <span className="font-semibold text-slate-200">Architecture:</span>{" "}
            {project.architecture}
          </p>
          <p>
            <span className="font-semibold text-slate-200">Key Fix:</span>{" "}
            {project.keyFix}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            <FileText className="h-3.5 w-3.5" />
            Case Study
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-600"
            >
              <Code2 className="h-3.5 w-3.5" />
              Repo
            </a>
          )}
        </div>

        {project.statusNote && (
          <p className="text-[11px] text-slate-500">{project.statusNote}</p>
        )}
      </div>
    </article>
  );
}
