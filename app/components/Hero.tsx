import { NavLink } from "react-router";
import { useMemo } from "react";
import {
  FaArrowRight,
  FaGithub,
  FaLinkedinIn,
  FaChevronDown,
} from "react-icons/fa";
import { motion } from "motion/react";
import heroVideo from "../assets/hero-video.mp4";
import resumeFile from "../assets/VenharZeneliCV.pdf";
import reactBg from "../assets/react-bg.jpg";

const Hero = () => {
  const stats = useMemo(
    () => [
      { label: "Role", value: "Frontend Developer" },
      { label: "Focus", value: "React • UI • Motion" },
      { label: "Based In", value: "Kosovo" },
    ],
    [],
  );

  const heroContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const heroItem = {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const clipReveal = {
    hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
    show: {
      opacity: 1,
      clipPath: "inset(0 0 0% 0)",
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const glassLiftParent = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.12,
      },
    },
  };

  const glassLiftItem = {
    hidden: {
      opacity: 0,
      y: 90,
      scale: 0.94,
      filter: "blur(14px)",
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative block w-full overflow-hidden text-white">
      <div className="absolute inset-0 h-full w-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.14),rgba(0,0,0,0.84))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_32%)]" />
      </div>

      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute left-[8%] top-[10%] h-px w-[84%] overflow-hidden bg-white/20">
          <span className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[lineSweepX_5s_linear_infinite]" />
        </div>

        <div className="absolute left-[8%] top-[10%] h-[72%] w-px overflow-hidden bg-white/10">
          <span className="absolute left-0 top-0 h-24 w-full bg-gradient-to-b from-transparent via-blue-300 to-transparent animate-[lineSweepY_4.5s_linear_infinite]" />
        </div>

        <div className="absolute right-[8%] top-[10%] h-[72%] w-px overflow-hidden bg-white/10">
          <span className="absolute left-0 top-0 h-24 w-full bg-gradient-to-b from-transparent via-white to-transparent animate-[lineSweepY_5.2s_linear_infinite]" />
        </div>

        <div className="absolute left-[8%] bottom-[16%] h-px w-[84%] overflow-hidden bg-white/10">
          <span className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-blue-300/80 to-transparent animate-[lineSweepX_6s_linear_infinite]" />
        </div>

        <div className="absolute left-1/2 bottom-[16%] h-[16%] w-px -translate-x-1/2 overflow-hidden bg-white/10">
          <span className="absolute left-0 top-0 h-16 w-full bg-gradient-to-b from-transparent via-white to-transparent animate-[lineSweepY_3.8s_linear_infinite]" />
        </div>

        <div className="absolute left-[22%] top-[10%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)] animate-pulse" />
        <div className="absolute right-[22%] top-[10%] h-3 w-3 translate-x-1/2 -translate-y-1/2 bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)] animate-pulse" />
        <div className="absolute left-1/2 bottom-[16%] h-3 w-3 -translate-x-1/2 translate-y-1/2 bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)] animate-pulse" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="w-full max-w-[1180px] border border-white/10 bg-black/20 backdrop-blur-[3px]">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="relative flex min-h-[95vh] flex-col justify-center px-6 pb-24 pt-40 text-center md:px-14 md:pb-32 md:pt-52 md:text-left"
          >
            <motion.div
              variants={heroItem}
              className="absolute right-6 top-8 hidden text-right md:block"
            >
              <div className="inline-flex items-start gap-2 text-white/70">
                <motion.span
                  animate={{ y: [0, -3, 0], opacity: [0.75, 1, 0.75] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-1 text-sm"
                >
                  ↗
                </motion.span>
                <div className="text-xs leading-4 text-white/55">
                  Build Interfaces
                  <br />
                  That Feel Smooth
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mb-5 flex justify-center md:justify-start"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/70 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]" />
                Available for work
              </div>
            </motion.div>

            <motion.h2
              variants={heroItem}
              className="font-serif text-[2rem] italic leading-none text-white/90 sm:text-[2.6rem] md:text-[3rem]"
            >
              Hi, I am
            </motion.h2>

            <motion.div variants={clipReveal} className="overflow-hidden">
              <h1 className="font-serif text-[3.5rem] italic leading-[0.92] tracking-[-0.04em] text-white sm:text-[4.8rem] md:text-[5.8rem] lg:text-[6.8rem]">
                Venhar Zeneli
              </h1>
            </motion.div>

            <motion.div variants={heroItem} className="mt-6">
              <div className="flex flex-col items-center md:items-start">
                <motion.p
                  animate={{ y: [0, -2, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hero-shimmer-text text-sm font-semibold uppercase tracking-[0.38em] md:text-base"
                >
                  FRONTEND DEVELOPER
                </motion.p>

                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 112, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  className="mt-4 h-px bg-gradient-to-r from-blue-300 via-white/80 to-transparent"
                />
              </div>
            </motion.div>

            <motion.div variants={clipReveal} className="mt-6 overflow-hidden">
              <p className="max-w-[640px] text-sm leading-7 text-white/72 md:text-lg md:leading-9">
                I create responsive, modern, and visually polished web
                experiences with React, Tailwind CSS, and JavaScript — focused
                on clean structure, strong UI, and smooth interaction.
              </p>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <NavLink
                  to="/projects"
                  className="group inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:shadow-[0_10px_35px_rgba(255,255,255,0.15)]"
                >
                  View Projects
                  <motion.span
                    whileHover={{ x: 3 }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white"
                  >
                    <FaArrowRight size={12} />
                  </motion.span>
                </NavLink>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }}>
                <NavLink
                  to="/contact"
                  className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Get In Touch
                </NavLink>
              </motion.div>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-8 flex items-center justify-center gap-3 md:justify-start"
            >
              <motion.a
                href="https://github.com/venharzeneli"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, rotate: 6, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <FaGithub />
              </motion.a>

              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, rotate: -6, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <FaLinkedinIn />
              </motion.a>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-10 flex flex-wrap justify-center gap-3 md:justify-start"
            >
              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 backdrop-blur-md"
                >
                  <span className="mr-2 text-white/40">{item.label}</span>
                  <span className="font-medium text-white/90">
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={heroItem}
              className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/55 md:bottom-10"
            >
              <span className="text-[10px] uppercase tracking-[0.35em]">
                Scroll
              </span>
              <motion.span
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-sm"
              >
                <FaChevronDown />
              </motion.span>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={glassLiftParent}
            className="col-span-12 grid border-t border-white/10 md:grid-cols-3"
          >
            <motion.div
              variants={glassLiftItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative overflow-hidden border-b border-white/10 p-6 md:border-b-0 md:border-r md:border-white/10 md:p-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <span className="pointer-events-none absolute -inset-x-12 -top-16 h-28 rotate-[-10deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)] opacity-0 blur-xl transition-opacity duration-700 group-[.motion-safe]:opacity-100 animate-[glassSweep_1.6s_ease-out_1]" />
                <span className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/8" />
                <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/10" />
                <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white/10" />
                <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white to-transparent animate-[lineSweepY_4s_linear_infinite]" />
                <span className="pointer-events-none absolute bottom-0 left-0 h-px w-20 bg-gradient-to-r from-transparent via-blue-300 to-transparent animate-[lineSweepX_5s_linear_infinite]" />

                <p className="text-[11px] uppercase tracking-[0.35em] text-white/40">
                  Role
                </p>

                <h3 className="mt-4 text-3xl font-semibold uppercase leading-[1.05] text-white md:text-[3rem]">
                  Frontend
                  <br />
                  Developer
                </h3>

                <p className="mt-5 max-w-[280px] text-sm leading-7 text-white/65">
                  Building clean, responsive interfaces with strong focus on
                  usability, visual rhythm, and polished interaction.
                </p>

                <motion.a
                  href={resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 4 }}
                  className="mt-10 inline-flex items-center gap-2 text-sm italic text-white/75 underline underline-offset-4 transition-all duration-300 hover:text-white"
                >
                  Download Resume
                  <span className="translate-y-[1px]">↓</span>
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              variants={glassLiftItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative overflow-hidden border-b border-white/10 p-6 md:border-b-0 md:border-r md:border-white/10 md:p-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <span className="pointer-events-none absolute -inset-x-12 -top-16 h-28 rotate-[-10deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)] opacity-0 blur-xl transition-opacity duration-700 group-[.motion-safe]:opacity-100 animate-[glassSweep_1.6s_ease-out_1]" />
                <span className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/8" />
                <span className="pointer-events-none absolute right-0 top-0 h-full w-px bg-white/10" />
                <span className="pointer-events-none absolute top-0 left-0 h-px w-full bg-white/10" />
                <span className="pointer-events-none absolute right-0 top-0 h-24 w-px bg-gradient-to-b from-transparent via-white to-transparent animate-[lineSweepY_4.8s_linear_infinite]" />
                <span className="pointer-events-none absolute top-0 left-0 h-px w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[lineSweepX_6.2s_linear_infinite]" />

                <p className="max-w-[360px] text-lg leading-9 text-white/85 md:text-[1.05rem]">
                  Passionate about building elegant interfaces, responsive
                  layouts, and user-focused web experiences with smooth
                  animation and clean structure.
                </p>

                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                  <NavLink
                    to="/contact"
                    className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300"
                  >
                    Get In Touch
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white"
                    >
                      <FaArrowRight size={11} />
                    </motion.span>
                  </NavLink>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={glassLiftItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group p-6 md:p-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: 0.36,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ scale: 1.015 }}
                className="relative h-full min-h-[220px] overflow-hidden rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <span className="pointer-events-none absolute -inset-x-12 top-0 h-28 rotate-[-10deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)] opacity-0 blur-xl transition-opacity duration-700 group-hover:opacity-100 animate-[glassSweep_1.8s_ease-out_infinite]" />

                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${reactBg})` }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />

                <div className="absolute inset-0 bg-black/65 transition-all duration-500 group-hover:bg-black/50" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.22),transparent_32%),radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.08),transparent_22%)]" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.16)_40%,transparent_58%)] animate-none group-hover:animate-[shine_1.6s_ease-in-out_infinite]" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-1000 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_55%)]" />
                <div className="absolute inset-0 opacity-80 backdrop-blur-[1px] transition-all duration-500 group-hover:backdrop-blur-[2px]" />

                <div className="relative flex h-full flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-white/45">
                      Focus
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      React, UI & Motion
                    </h3>

                    <p className="mt-4 max-w-[280px] text-sm leading-7 text-white/68">
                      Thoughtful interfaces with subtle transitions, better
                      hierarchy, and premium visual detail.
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
                      2026
                    </span>

                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="text-white/70"
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-shimmer-text {
          background: linear-gradient(
            90deg,
            rgba(191,219,254,0.55) 0%,
            rgba(255,255,255,1) 30%,
            rgba(147,197,253,0.95) 55%,
            rgba(255,255,255,1) 75%,
            rgba(191,219,254,0.55) 100%
          );
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmerText 6s linear infinite;
          text-shadow: 0 0 18px rgba(125, 211, 252, 0.08);
        }

        @keyframes shimmerText {
          0% {
            background-position: 200% center;
          }
          100% {
            background-position: -200% center;
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(120%);
          }
        }

        @keyframes glassSweep {
          0% {
            transform: translateY(60px) translateX(-120%);
            opacity: 0;
          }
          18% {
            opacity: 1;
          }
          55% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(-20px) translateX(120%);
            opacity: 0;
          }
        }

        @keyframes lineSweepX {
          0% {
            transform: translateX(-140%);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateX(1200%);
            opacity: 0;
          }
        }

        @keyframes lineSweepY {
          0% {
            transform: translateY(-140%);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateY(1200%);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
