import { motion } from "framer-motion";
import { Link } from "react-router";

type Post = {
  id: number;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  image: string;
};

export default function BlogPreview({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) return null;

  const featured = posts[0];
  const rest = posts.slice(1, 3);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
      },
    },
  };

  const featuredVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 25,
        duration: 0.8,
      },
    },
  };

  const imageHover = {
    scale: 1.08,
    transition: { duration: 0.6, ease: "easeOut" },
  };

  const overlayHover = {
    opacity: 0.75,
  };

  return (
    <section className="px-6 md:px-12 py-24 bg-[#050816] text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants}>
            <motion.p
              className="text-cyan-400 uppercase text-sm tracking-widest mb-4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              My Blog
            </motion.p>

            <motion.h2
              className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              Thoughts from my journey
            </motion.h2>

            <motion.p
              className="text-slate-400 leading-7 mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              I write about what I learn while building real-world projects —
              from frontend development and UI design to mistakes, lessons, and
              breakthroughs along the way.
            </motion.p>

            <motion.p
              className="text-slate-500 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              This is where I document my growth as a developer.
            </motion.p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/blog"
                className="inline-block px-6 py-3 rounded-full border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300"
              >
                Explore All Articles →
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={featuredVariants}
            className="relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <Link to={`/blog/${featured.slug}`} className="block">
              <motion.img
                src={featured.image}
                className="h-[380px] w-full object-cover"
                whileHover={imageHover}
              />

              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"
                whileHover={overlayHover}
              />

              <motion.div
                className="absolute bottom-0 p-8 w-full"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-xs text-cyan-400 mb-3 tracking-wide">
                  {new Date(featured.date).toDateString()}
                </p>

                <h3 className="text-3xl font-bold mb-3 leading-tight group-hover:text-cyan-300 transition-colors">
                  {featured.title}
                </h3>

                <p className="text-slate-300 text-[15px] leading-relaxed line-clamp-3">
                  {featured.excerpt}
                </p>
              </motion.div>
            </Link>

            {/* Subtle shine effect on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 pointer-events-none"
              initial={{ x: "-150%" }}
              whileHover={{ x: "150%" }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {rest.map((post, i) => (
            <motion.div
              key={post.slug}
              variants={itemVariants}
              whileHover={{
                y: -12,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="group flex gap-5 items-start rounded-3xl border border-white/10 bg-white/5 p-5 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
            >
              <Link to={`/blog/${post.slug}`} className="flex gap-5 w-full">
                <motion.div
                  className="flex-shrink-0 overflow-hidden rounded-2xl"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                >
                  <img src={post.image} className="w-32 h-28 object-cover" />
                </motion.div>

                <div className="flex-1 pt-1">
                  <p className="text-xs text-cyan-400 mb-2">
                    {new Date(post.date).toDateString()}
                  </p>

                  <h4 className="text-xl font-semibold leading-tight mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {post.title}
                  </h4>

                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
