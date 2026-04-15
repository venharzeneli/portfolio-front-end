import { motion } from "framer-motion";
import { Link } from "react-router";
import type { Post } from "~/types";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const PostCard = ({ post }: { post: Post }) => {
  return (
    <Link to={`/blog/${post.slug}`}>
      {" "}
      <motion.article
        variants={cardVariants}
        whileHover={{ scale: 1.03 }}
        className="p-6 md:p-8 rounded-2xl 
      bg-white/5 backdrop-blur-md 
      border border-white/10 
      hover:border-white/20 
      transition-all duration-300 
      hover:shadow-2xl cursor-pointer"
      >
        {/* Date */}
        <p className="text-sm text-gray-400 mb-2">
          {new Date(post.date).toDateString()}
        </p>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-semibold   mb-3 transition-colors duration-300 hover:text-blue-400">
          {post.title}
        </h3>

        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-48 object-cover rounded mb-4"
          />
        )}
        {/* Excerpt */}
        <p className="text-gray-300 leading-relaxed">{post.excerpt}</p>

        {/* Read More */}
        <Link className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-blue-400 group">
          Read More
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </motion.article>
    </Link>
  );
};

export default PostCard;
