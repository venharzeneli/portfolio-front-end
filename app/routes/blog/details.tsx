import ReactMarkdown from "react-markdown";
import type { Route } from "./+types/details";
import type { Post, StrapiPost, StrapiResponse } from "~/types";
import { Link } from "react-router";
import { motion } from "framer-motion";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${slug}&populate=image`,
  );

  if (!res.ok) throw new Error("Failed to fetch the data");
  const json: StrapiResponse<StrapiPost> = await res.json();
  if (!json.data.length) throw new Response("Not Found", { status: 404 });

  const item = json.data[0];
  const post = {
    id: item.id,
    slug: item.slug,
    excerpt: item.excerpt,
    title: item.title,
    date: item.date,
    body: item.body,
    image: item.image.url ? `${item.image.url}` : "/images/no-image.png",
  };
  return { post };
}

const BlogDetailsPage = ({ loaderData }: Route.ComponentProps) => {
  const { post } = loaderData;

  return (
    <motion.section
      className="min-h-screen px-6 md:px-12 py-16 bg-gradient-to-b from-black via-gray-900 to-black text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="max-w-3xl mx-auto mb-10">
        <motion.h1
          className="text-3xl md:text-5xl font-bold mb-4 leading-tight"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {post.title}
        </motion.h1>

        <motion.p
          className="text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {new Date(post.date).toDateString()}
        </motion.p>
      </div>

      {/* Content */}
      <motion.div
        className="max-w-3xl mx-auto 
        bg-white/5 backdrop-blur-md 
        border border-white/10 
        rounded-2xl p-6 md:p-10 
        prose prose-invert prose-lg 
        prose-headings:text-white 
        prose-p:text-gray-300 
        prose-a:text-blue-400 
        prose-strong:text-white
        hover:border-white/20 transition-all duration-300"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-auto aspect-video object-cover transition-transform duration-700 hover:scale-[1.03] rounded-2xl"
        />
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </motion.div>

      {/* Back Button */}
      <motion.div
        className="max-w-3xl mx-auto mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 group"
        >
          ← Back To Posts
        </Link>
      </motion.div>
    </motion.section>
  );
};

export default BlogDetailsPage;
