import { useMemo, useState } from "react";
import type { Project } from "~/types";
import ProjectCard from "./ProjectCard";
import { motion, AnimatePresence } from "motion/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

type FeaturedProjectsProps = {
  projects: Project[];
  count?: number;
};

const FeaturedProjects = ({ projects, count = 2 }: FeaturedProjectsProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / count);

  const indexOfLast = currentPage * count;
  const indexOfFirst = indexOfLast - count;
  const currentProjects = projects.slice(indexOfFirst, indexOfLast);

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
  };

  return (
    <section className="relative px-6 py-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Selected Work
          </p>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-3xl font-bold text-transparent md:text-5xl">
                Featured Projects
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                A few projects that best represent my work in frontend
                development, clean UI, and polished user experience.
              </p>
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 26, filter: "blur(8px)" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-2"
          >
            {currentProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                currentPage === 1
                  ? "cursor-not-allowed border-white/10 bg-white/5 text-slate-500 opacity-40"
                  : "cursor-pointer border-white/10 bg-white/5 text-slate-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FaChevronLeft />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const page = idx + 1;
              const isActive = currentPage === page;

              return (
                <button
                  key={page}
                  onClick={() => changePage(page)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-blue-400/40 bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-[0_10px_25px_rgba(99,102,241,0.35)]"
                      : "border-white/10 bg-white/5 text-slate-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                currentPage === totalPages
                  ? "cursor-not-allowed border-white/10 bg-white/5 text-slate-500 opacity-40"
                  : "cursor-pointer border-white/10 bg-white/5 text-slate-300 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FaChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProjects;
