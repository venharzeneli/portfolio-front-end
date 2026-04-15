import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Blog", path: "/blog" },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      href: "https://github.com/yourusername",
      label: "GitHub",
    },
    {
      icon: <FaLinkedinIn />,
      href: "https://linkedin.com/in/yourusername",
      label: "LinkedIn",
    },
    {
      icon: <FaEnvelope />,
      href: "mailto:venhar.zeneli@hotmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#060d1b]">
      {/* Subtle gradient glow at top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 pb-8 pt-16">
        {/* Top section — branding + nav + socials */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-3 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-xl font-bold text-transparent">
              Venhar Zeneli
            </h3>
            <p className="mb-1 text-sm font-medium uppercase tracking-widest text-blue-400">
              Frontend Developer
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Building modern, responsive, and visually polished web experiences
              with clean code and attention to detail.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-300">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-slate-400 transition-colors duration-300 hover:text-blue-400"
                  >
                    <span className="inline-block h-px w-0 bg-blue-400 transition-all duration-300 group-hover:w-4" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-300">
              Connect
            </h4>
            <p className="mb-4 text-sm text-slate-400">
              Feel free to reach out for collaborations or just a friendly chat.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                >
                  <span className="text-base transition-transform duration-300 group-hover:scale-110">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>

            {/* Status badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {currentYear} Venhar Zeneli. Crafted with{" "}
            <span className="text-blue-400">React</span> &{" "}
            <span className="text-cyan-400">TailwindCSS</span>
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs text-slate-500 transition-colors duration-300 hover:text-blue-400"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-blue-400/30 group-hover:bg-blue-500/10 group-hover:-translate-y-0.5">
              <FaArrowUp className="text-[10px]" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
