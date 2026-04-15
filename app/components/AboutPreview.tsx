import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaBriefcase,
  FaGraduationCap,
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaWordpress,
  FaShopify,
  FaGitAlt,
} from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiFramer } from "react-icons/si";
import { motion, useAnimation, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

/* ---------------- TECH STACK ---------------- */

const techStack = [
  { name: "React", icon: FaReact },
  { name: "JavaScript", icon: FaJs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "WordPress", icon: FaWordpress },
  { name: "Shopify", icon: FaShopify },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Git & GitHub", icon: FaGitAlt },
];

/* ---------------- TYPES ---------------- */

type TimelineItem = {
  id: number;
  title: string;
  type: string;
  place: string;
  period: string;
  location?: string;
  description: string;
};

/* ---------------- ICON ---------------- */

function TimelineIcon({ type }: { type: string }) {
  return type === "education" ? <FaGraduationCap /> : <FaBriefcase />;
}

/* ---------------- COMPONENT ---------------- */

export default function AboutPreview({
  timeline,
}: {
  timeline: TimelineItem[];
}) {
  const controls = useAnimation();
  const containerRef = useRef(null);

  /* ---------------- MARQUEE ---------------- */

  useEffect(() => {
    controls.start({
      x: ["0%", "-50%"],
      transition: {
        duration: 22,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [controls]);

  const restartMarquee = () => {
    controls.start({
      x: ["0%", "-50%"],
      transition: {
        duration: 22,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  /* ---------------- SCROLL LINE ---------------- */

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.5,
  });

  /* ---------------- SAFETY ---------------- */

  if (!timeline || timeline.length === 0) return null;

  return (
    <section className="bg-[#0b1220] px-4 py-20">
      <div className="max-w-6xl mx-auto">
        {/* ---------------- ABOUT ---------------- */}
        <div className="grid gap-10 items-center md:grid-cols-2 mb-24">
          <div className="flex justify-center">
            <img
              src="/images/profile-vena.jpg"
              className="rounded-2xl max-w-[360px] border border-white/10"
              alt="About me"
            />
          </div>

          <div>
            <h2 className="text-5xl font-extrabold text-white mb-4">
              ABOUT ME
            </h2>

            <p className="text-cyan-400 uppercase text-sm tracking-widest mb-4">
              Venhar Zeneli · Frontend Developer
            </p>

            <p className="text-slate-300 leading-7 mb-6">
              I build modern, responsive interfaces with strong design and
              smooth interactions.
            </p>

            <div className="flex gap-5 text-xl text-white">
              {[FaGithub, FaLinkedin, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:scale-110 transition"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- TECH STACK ---------------- */}
        <div className="mb-24 overflow-hidden">
          <motion.div
            className="flex w-max gap-4 px-4"
            animate={controls}
            onHoverStart={() => controls.stop()}
            onHoverEnd={restartMarquee}
          >
            {[...techStack, ...techStack].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-full border border-cyan-400/15 bg-cyan-400/10 px-5 py-3 text-sm text-cyan-300"
                >
                  <Icon />
                  {item.name}
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ---------------- TIMELINE ---------------- */}
        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* LINE */}
          <motion.div
            style={{ scaleY: smoothProgress }}
            className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-cyan-400 via-cyan-300/70 to-transparent md:block"
          />

          <div className="space-y-14">
            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative md:grid md:grid-cols-2 md:items-center md:gap-12"
                >
                  <div
                    className={isLeft ? "md:pr-12" : "md:col-start-2 md:pl-12"}
                  >
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-cyan-300 text-xs uppercase">
                          {item.type}
                        </span>
                        <span className="ml-auto text-slate-400 text-sm">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="text-slate-300">{item.place}</p>

                      {item.location && (
                        <p className="text-slate-400 text-sm">
                          {item.location}
                        </p>
                      )}

                      <p className="text-slate-300 mt-3">{item.description}</p>
                    </div>
                  </div>

                  {/* ICON */}
                  <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/20 bg-[#0f172a] text-cyan-400 shadow-lg">
                      <TimelineIcon type={item.type} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
