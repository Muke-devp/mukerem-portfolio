import { useEffect } from "react";
import { X, ArrowUpRight, Code2 } from "lucide-react";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-amber-400">
              Engineering Breakdown
            </p>
            <h3 className="mt-1 text-xl font-bold text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-slate-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <div>
            <h4 className="font-semibold text-white">Overview</h4>
            <p className="mt-1">{project.summary}</p>
          </div>

          <div>
            <h4 className="font-semibold text-white">
              Deployment &amp; Data Flow
            </h4>
            <p className="mt-1 rounded-lg bg-slate-950/70 p-3 font-mono text-xs text-amber-300 border border-slate-800">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">
              Production Bug Resolved
            </h4>
            <p className="mt-1">{project.keyFix}</p>
          </div>

          {project.backendUrl && (
            <div className="text-xs text-slate-400">
              API Origin:{" "}
              <span className="font-mono text-slate-200">
                {project.backendUrl}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <div className="flex flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300"
              >
                Open Live App
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
              >
                <Code2 className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-slate-400 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
