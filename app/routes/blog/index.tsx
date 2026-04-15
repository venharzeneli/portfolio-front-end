import React, { useState } from "react";
import type { Route } from "./+types";
import type { Post } from "~/types";
import { motion } from "framer-motion";
import Pagination from "~/components/Pagination";

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: Post[] }> {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts/?populate=*&sort=date:desc`,
  );

  if (!res.ok) throw new Error("Failed to fetch data");

  const json = await res.json();

  const posts = json.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    excerpt: item.excerpt,
    slug: item.slug,
    date: item.date,
    body: item.body,
    image: item.image?.url || "/images/no-image.png",
  }));

  return { posts };
}

const BlogPage = ({ loaderData }: Route.ComponentProps) => {
  const { posts } = loaderData;

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 4;

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;

  const currentPosts = posts.slice(indexOfFirst, indexOfLast);

  const featured = currentPosts[0];
  const rest = currentPosts.slice(1);

  return (
    <section className="min-h-screen px-6 md:px-12 py-20 bg-[#050816] text-white">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My Blog
        </motion.h1>

        <p className="text-slate-400 mt-4">
          Thoughts, tutorials and things I’m learning 🚀
        </p>
      </div>

      {/* FEATURED POST */}
      {featured && (
        <motion.div
          className="max-w-6xl mx-auto mb-14"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="relative group overflow-hidden rounded-3xl border border-white/10">
            <img
              src={featured.image}
              className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

            <div className="absolute bottom-0 p-8">
              <p className="text-sm text-cyan-400 mb-2">
                {new Date(featured.date).toDateString()}
              </p>

              <h2 className="text-3xl font-bold mb-3">{featured.title}</h2>

              <p className="text-slate-300 max-w-xl">{featured.excerpt}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* GRID POSTS */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {rest.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-lg hover:shadow-xl hover:shadow-cyan-500/10 transition"
          >
            <div className="overflow-hidden">
              <img
                src={post.image}
                className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5">
              <p className="text-xs text-cyan-400 mb-2">
                {new Date(post.date).toDateString()}
              </p>

              <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition">
                {post.title}
              </h3>

              <p className="text-slate-400 text-sm">{post.excerpt}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-16 flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onChangePage={(page) => setCurrentPage(page)}
          />
        </div>
      )}
    </section>
  );
};

export default BlogPage;
