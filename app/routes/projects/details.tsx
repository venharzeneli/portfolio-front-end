import type { Route } from "./+types/details";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import { Link } from "react-router";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { id } = params;
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects/${id}?populate=*`,
  );
  if (!res.ok) throw new Response("Project not Found", { status: 404 });
  const json: StrapiResponse<StrapiProject> = await res.json();

  const item = json.data;

  const project: Project = {
    id: item.id,
    documentId: item.documentId,
    title: item.Title,
    description: item.Description,
    image: item.Image?.url ? `${item.Image.url}` : "/images/no-image.png",

    // Optional: also save the formats if you want to use smaller versions later
    imageFormats: item.Image?.formats || null,

    url: item.Url,
    date: item.Date,
    category: item.Category,
    featured: item.Feature || false, // Note: it's "Feature", not "Featured"
    github: item.GithubRepository,
  };
  return { project };
}

const ProjectDetailsPage = ({ loaderData }: Route.ComponentProps) => {
  const { project } = loaderData;
  console.log(loaderData);
  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-3 mb-8 rounded-full border border-blue-400/20 bg-white/5 px-5 py-3 text-sm font-medium text-blue-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white hover:shadow-[0_10px_30px_rgba(59,130,246,0.25)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/15 transition-all duration-300 group-hover:bg-blue-500/25 group-hover:-translate-x-1">
            <FaArrowLeft className="text-sm" />
          </span>
          Go Back
        </Link>

        <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md animate-[fadeInUp_0.8s_ease_forwards]">
          <div className="relative h-[300px] overflow-hidden md:h-[460px]">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            <div className="absolute left-5 top-5">
              <span className="rounded-full border border-blue-400/30 bg-blue-500/20 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur-md">
                {project.category}
              </span>
            </div>

            {project.featured && (
              <div className="absolute right-5 top-5">
                <span className="rounded-full border border-purple-400/30 bg-purple-500/20 px-4 py-2 text-sm font-semibold text-purple-200 backdrop-blur-md">
                  Featured
                </span>
              </div>
            )}
          </div>

          <div className="p-8 md:p-10">
            <p className="mb-3 text-sm text-blue-400">
              {new Date(project.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>

            <h1 className="mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-3xl font-bold text-transparent md:text-5xl">
              {project.title}
            </h1>

            <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-300">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(99,102,241,0.35)]"
              >
                Visit Project
                <FaExternalLinkAlt className="text-sm" />
              </a>

              <Link
                to="/projects"
                className="inline-flex items-center rounded-xl border border-white/15 px-6 py-3 font-medium text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
              >
                See More Projects
              </Link>
            </div>
          </div>
        </article>
      </div>

      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(35px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default ProjectDetailsPage;
