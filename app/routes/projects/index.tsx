import type { Route } from "./+types/index";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import type { ReactNode } from "react";
import ProjectCard from "~/components/ProjectCard";
import { useEffect, useMemo, useState, useRef } from "react";
import Pagination from "~/components/Pagination";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  FaLayerGroup,
  FaCode,
  FaPaintBrush,
  FaReact,
  FaShoppingBag,
  FaMobileAlt,
  FaGlobe,
} from "react-icons/fa";

export async function loader(): Promise<{ projects: Project[] }> {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects?populate=*`,
  );
  const json: StrapiResponse<StrapiProject> = await res.json();

  const projects = json.data.map((item) => ({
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
  }));
  return { projects };
}

// Floating particles background — slow, dreamy movement
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-400/15"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, -20, 0],
            opacity: [0, 0.5, 0],
            scale: [0.5, 1.3, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Animated counter for total projects
const AnimatedCount = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.floor(value / 40));
    const interval = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [value]);

  return <span>{count}</span>;
};

const ProjectPage = ({ loaderData }: Route.ComponentProps) => {
  const { projects } = loaderData;

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hasLoaded, setHasLoaded] = useState(false);
  const gridRef = useRef(null);
  const isGridInView = useInView(gridRef, { once: true, margin: "-50px" });

  const projectsPerPage = 3;

  useEffect(() => {
    const timer = setTimeout(() => setHasLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    [projects],
  );

  const categoryIcons: Record<string, ReactNode> = {
    All: <FaLayerGroup />,
    Frontend: <FaCode />,
    UI: <FaPaintBrush />,
    React: <FaReact />,
    Ecommerce: <FaShoppingBag />,

    Mobile: <FaMobileAlt />,
    Web: <FaGlobe />,
    "Full Stack": <FaCode />,
    Backend: <FaCode />,
  };

  const filteredCategory =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const totalPages = Math.ceil(filteredCategory.length / projectsPerPage);

  const safeCurrentPage =
    totalPages === 0 ? 1 : Math.min(currentPage, totalPages);

  const indexOfLast = safeCurrentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjectsPage = filteredCategory.slice(indexOfFirst, indexOfLast);

  const changePage = (page: number) => {
    if (page === safeCurrentPage) return;
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const changeCategory = (category: string) => {
    if (category === selectedCategory) return;
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && safeCurrentPage < totalPages) {
        changePage(safeCurrentPage + 1);
      }

      if (e.key === "ArrowLeft" && safeCurrentPage > 1) {
        changePage(safeCurrentPage - 1);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [safeCurrentPage, totalPages]);

  // Title letters for stagger animation
  const titleText = "Featured Projects";
  const titleLetters = titleText.split("");

  return (
    <>
      <main className="projects-page relative px-6 py-12">
        {/* Floating particles background */}
        <FloatingParticles />

        {/* Header */}
        <div className="projects-header mx-auto mb-12 max-w-3xl text-center">
          {/* Subtitle — slow tracking animation */}
          <motion.p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400"
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={hasLoaded ? { opacity: 1, letterSpacing: "0.25em" } : {}}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            My Work
          </motion.p>

          {/* Title — slow letter-by-letter reveal with 3D flip */}
          <h1 className="mb-5 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
            {titleLetters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50, rotateX: -90 }}
                animate={hasLoaded ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.3 + i * 0.05,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                style={{ display: "inline-block" }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </h1>

          {/* Description — slow slide up */}
          <motion.p
            className="text-base leading-8 text-slate-300 md:text-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
          >
            A collection of projects I've built with creativity, clean code, and
            attention to detail.
          </motion.p>

          {/* Animated project count badge */}
          <motion.div
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.7, y: 15 }}
            animate={hasLoaded ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 1.8,
              type: "spring",
              stiffness: 150,
              damping: 15,
            }}
          >
            <motion.span
              className="inline-block h-2 w-2 rounded-full bg-blue-400"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <AnimatedCount value={projects.length} /> projects & counting
          </motion.div>

          {/* Decorative animated line — slow expand */}
          <motion.div
            className="mx-auto mt-8 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={hasLoaded ? { width: "80%", opacity: 1 } : {}}
            transition={{ duration: 1.5, delay: 2.1, ease: "easeInOut" }}
          />
        </div>

        {/* Category filters — slow spring pop-in */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-4">
          {categories.map((category, index) => {
            const isActive = selectedCategory === category;

            return (
              <motion.button
                key={category}
                onClick={() => changeCategory(category)}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={hasLoaded ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 1.0 + index * 0.12,
                  type: "spring",
                  stiffness: 180,
                  damping: 18,
                }}
                whileHover={{
                  y: -5,
                  scale: 1.07,
                  boxShadow: isActive
                    ? "0 14px 40px rgba(99,102,241,0.4)"
                    : "0 10px 30px rgba(255,255,255,0.08)",
                  transition: { duration: 0.35 },
                }}
                whileTap={{ scale: 0.93 }}
                className={`group relative cursor-pointer overflow-hidden rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-md transition-colors duration-300 ${
                  isActive
                    ? "border-blue-400/40 bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-[0_10px_30px_rgba(99,102,241,0.35)] ring-2 ring-blue-400/20"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <motion.span
                    className="text-sm"
                    animate={
                      isActive
                        ? { rotate: [0, 360], scale: [1, 1.25, 1] }
                        : { rotate: 0, scale: 1 }
                    }
                    transition={
                      isActive
                        ? { duration: 0.8, ease: "easeOut" }
                        : { duration: 0.3 }
                    }
                    whileHover={!isActive ? { rotate: 15, scale: 1.15 } : {}}
                  >
                    {categoryIcons[category] || <FaCode />}
                  </motion.span>

                  <span>{category}</span>

                  {/* Active indicator dot with layout animation */}
                  {isActive && (
                    <motion.span
                      className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-white"
                      layoutId="activeDot"
                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 22,
                      }}
                    />
                  )}
                </span>

                {!isActive && (
                  <span className="absolute inset-0 -z-0 translate-y-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 transition-transform duration-300 group-hover:translate-y-0" />
                )}

                {/* Shimmer sweep on active button */}
                {isActive && (
                  <motion.span
                    className="absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                      repeatDelay: 1.5,
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Projects grid — slow staggered card entrance */}
        <div ref={gridRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mrow><mi>s</mi><mi>e</mi><mi>l</mi><mi>e</mi><mi>c</mi><mi>t</mi><mi>e</mi><mi>d</mi><mi>C</mi><mi>a</mi><mi>t</mi><mi>e</mi><mi>g</mi><mi>o</mi><mi>r</mi><mi>y</mi></mrow><mo>−</mo></mrow><annotation encoding="application/x-tex">{selectedCategory}-</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">se</span><span class="mord mathnormal" style="margin-right:0.01968em;">l</span><span class="mord mathnormal">ec</span><span class="mord mathnormal">t</span><span class="mord mathnormal">e</span><span class="mord mathnormal">d</span><span class="mord mathnormal" style="margin-right:0.07153em;">C</span><span class="mord mathnormal">a</span><span class="mord mathnormal">t</span><span class="mord mathnormal">e</span><span class="mord mathnormal" style="margin-right:0.03588em;">g</span><span class="mord mathnormal" style="margin-right:0.03588em;">ory</span></span><span class="mord">−</span></span></span></span>{safeCurrentPage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3"
            >
              {currentProjectsPage.length > 0 ? (
                currentProjectsPage.map((project, index) => (
                  <motion.div
                    key={`<span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mrow><mi>s</mi><mi>a</mi><mi>f</mi><mi>e</mi><mi>C</mi><mi>u</mi><mi>r</mi><mi>r</mi><mi>e</mi><mi>n</mi><mi>t</mi><mi>P</mi><mi>a</mi><mi>g</mi><mi>e</mi></mrow><mo>−</mo></mrow><annotation encoding="application/x-tex">{safeCurrentPage}-</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8889em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">s</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.10764em;">f</span><span class="mord mathnormal">e</span><span class="mord mathnormal" style="margin-right:0.07153em;">C</span><span class="mord mathnormal">u</span><span class="mord mathnormal">rre</span><span class="mord mathnormal">n</span><span class="mord mathnormal" style="margin-right:0.13889em;">tP</span><span class="mord mathnormal">a</span><span class="mord mathnormal" style="margin-right:0.03588em;">g</span><span class="mord mathnormal">e</span></span><span class="mord">−</span></span></span></span>{selectedCategory}-${project.id}`}
                    initial={{ opacity: 0, y: 80, scale: 0.88 }}
                    animate={isGridInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.2,
                      type: "spring",
                      stiffness: 80,
                      damping: 14,
                    }}
                    whileHover={{
                      y: -10,
                      scale: 1.02,
                      transition: { duration: 0.4, ease: "easeOut" },
                    }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="col-span-full rounded-3xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-md"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
                >
                  <motion.p
                    className="text-lg font-semibold text-white"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    No projects found in this category.
                  </motion.p>
                  <motion.p
                    className="mt-2 text-slate-400"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    Try another filter to explore more work.
                  </motion.p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination — slow slide up */}
        {currentProjectsPage.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
          >
            <Pagination
              totalPages={totalPages}
              currentPage={safeCurrentPage}
              onChangePage={changePage}
            />
          </motion.div>
        )}
      </main>
    </>
  );
};

export default ProjectPage;
