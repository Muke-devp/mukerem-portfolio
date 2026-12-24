import { useState } from "react";
import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import CaseStudyModal from "./components/CaseStudyModal";
import EngineeringNotes from "./components/EngineeringNotes";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { profileData, projects } from "./data/portfolioData";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div id="top" className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-5xl space-y-20 px-6 py-16">
        {/* Hero */}
        <section className="space-y-5">
          <p className="text-sm font-medium text-amber-400">
            {profileData.role} · {profileData.location}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Shipping practical React &amp; MySQL applications to production.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            {profileData.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              View Case Studies
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
            >
              Get in Touch
            </a>
          </div>
        </section>

        {/* Case Studies */}
        <section id="projects" className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white">
              Featured Case Studies
            </h2>
            <p className="text-sm text-slate-400">
              Click any project for architecture notes, bug fixes, and
              deployment details.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={setSelectedProject}
              />
            ))}
          </div>
        </section>

        <EngineeringNotes />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
