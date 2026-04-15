import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";

const NotFoundPage = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020817] px-6 text-white">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-10 left-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute right-10 top-20 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-[130px]" />
      </div>

      {/* Floating circles */}
      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[15%] top-[20%] h-6 w-6 rounded-full bg-cyan-400/30 blur-sm"
      />
      <motion.div
        animate={{ y: [0, 22, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[18%] top-[28%] h-4 w-4 rounded-full bg-fuchsia-400/30 blur-sm"
      />
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] left-[25%] h-5 w-5 rounded-full bg-blue-400/30 blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center rounded-[32px] border border-white/10 bg-white/5 px-8 py-14 text-center shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        <motion.h1
          animate={{
            textShadow: [
              "0 0 12px rgba(59,130,246,0.25)",
              "0 0 28px rgba(168,85,247,0.35)",
              "0 0 12px rgba(59,130,246,0.25)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mb-4 text-7xl font-extrabold tracking-tight md:text-9xl"
        >
          404
        </motion.h1>

        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">
          Page Not Found
        </p>

        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Oops, this page doesn&apos;t exist.
        </h2>

        <p className="mb-8 max-w-xl text-base leading-7 text-slate-300">
          The page you&apos;re looking for may have been moved, deleted, or the
          link might be broken.
        </p>

        <Link
          to="/"
          className="group inline-flex items-center gap-3 rounded-xl border border-slate-700 bg-[#131d2d] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-slate-500 hover:bg-[#182335] hover:shadow-[0_12px_30px_rgba(59,130,246,0.18)]"
        >
          <FaArrowLeft className="transition duration-300 group-hover:-translate-x-1" />
          Go Back Home
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFoundPage;
