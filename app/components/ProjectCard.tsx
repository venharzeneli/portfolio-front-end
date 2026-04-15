import type { Project } from "~/types";
import { Link } from "react-router";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiStripe,
  SiRedux,
} from "react-icons/si";
import { useState } from "react";

type ProjectCardProps = {
  project: Project;
};

// 🔥 Map tech to icons
const techIcons: Record<string, JSX.Element> = {
  React: <SiReact />,
  JavaScript: <SiJavascript />,
  TailwindCSS: <SiTailwindcss />,
  NodeJS: <SiNodedotjs />,
  MongoDB: <SiMongodb />,
  Stripe: <SiStripe />,
  Redux: <SiRedux />,
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_70px_rgba(59,130,246,0.25)]">
      {/* 🔥 Glow animation */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-xl animate-pulse" />
      </div>

      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover brightness-[0.72] transition-transform duration-700 group-hover:scale-110 group-hover:brightness-[0.9]"
        />

        {/* overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.95),rgba(2,6,23,0.45),rgba(2,6,23,0.2))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,6,23,0.7),rgba(2,6,23,0.15),transparent)]" />

        {/* category */}
        <div className="absolute left-4 top-4 z-10">
          <span className="rounded-full border border-blue-300/40 bg-slate-900/70 px-3 py-1 text-xs font-semibold text-blue-100 backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* featured */}
        {project.featured && (
          <div className="absolute right-4 top-4 z-10">
            <span className="rounded-full border border-purple-300/40 bg-slate-900/70 px-3 py-1 text-xs font-semibold text-purple-100 backdrop-blur-md">
              ⭐ Featured
            </span>
          </div>
        )}

        {/* hover actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-slate-950/70 opacity-0 transition-all duration-500 group-hover:opacity-100">
          <Link
            to={`/projects/${project.documentId}`}
            className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:scale-110 hover:bg-white/20"
          >
            View Details
          </Link>

          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-110"
          >
            Live
            <FaExternalLinkAlt className="text-xs" />
          </a>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4">
          <p className="mb-2 text-sm text-blue-400">
            {new Date(project.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>

          <h2 className="mb-3 min-h-[64px] text-2xl font-bold text-white transition duration-300 group-hover:text-blue-300">
            {project.title}
          </h2>

          <p
            className={`text-sm leading-7 text-slate-300 transition-all duration-300 ${
              expanded ? "max-h-[500px]" : "max-h-[112px] overflow-hidden"
            }`}
          >
            {project.description}
          </p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-3 cursor-pointer text-sm font-semibold text-blue-400 transition hover:text-blue-300"
          >
            {expanded ? "Show Less" : "Read More"}
          </button>
        </div>

        {/* 🔥 TECH STACK WITH ICONS */}
        {project.stack && project.stack.length > 0 && (
          <div className="mb-5 flex min-h-[64px] flex-wrap gap-3">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                <span className="text-lg text-blue-400">
                  {techIcons[tech] || "⚡"}
                </span>
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* BUTTONS */}
        <div className="mt-auto flex flex-wrap gap-3">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(99,102,241,0.35)]"
          >
            Live Demo
            <FaExternalLinkAlt className="text-xs" />
          </a>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
            >
              <FaGithub />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
