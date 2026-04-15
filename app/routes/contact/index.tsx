import { useState } from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HiOutlineLocationMarker, HiOutlineDocumentText } from "react-icons/hi";
import ContactInfoTerminal from "~/components/ContactInfoTerminal";

const ContactPage = () => {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");

  // simple but solid email validation
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setEmailError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const email = formData.get("email") as string;

    // ✅ EMAIL VALIDATION
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://formspree.io/f/xqewknkd", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        form.reset();

        setSent(true);
        setLoading(false);

        // remove from browser history state
        window.history.replaceState(null, "", window.location.href);

        // auto hide success after 2.5s
        setTimeout(() => {
          setSent(false);
        }, 2500);
      } else {
        setError("Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch (err) {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-[#070d18] px-6 py-20 text-white"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-20 left-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[140px]" />
        <div className="absolute right-20 top-40 h-72 w-72 rounded-full bg-cyan-400/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto mb-16 flex max-w-3xl flex-col items-center text-center">
          <h2 className="mb-5 text-4xl font-bold md:text-5xl lg:text-6xl">
            Let&apos;s Build Something Amazing
          </h2>

          <p className="max-w-2xl text-slate-300">
            Looking for a developer who can create high-performance web
            experiences?
          </p>

          {/* SUCCESS ANIMATION */}
          {sent && (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-500/10 px-5 py-4 text-green-300 animate-pulse">
              {/* Animated checkmark */}
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white animate-bounce">
                ✓
              </div>
              <span>Message sent successfully!</span>
            </div>
          )}

          {/* EMAIL ERROR */}
          {emailError && (
            <div className="mt-6 rounded-xl bg-yellow-500/10 px-4 py-3 text-yellow-300">
              ⚠ {emailError}
            </div>
          )}

          {/* GENERAL ERROR */}
          {error && (
            <div className="mt-6 rounded-xl bg-red-500/10 px-4 py-3 text-red-300">
              ❌ {error}
            </div>
          )}
        </div>

        {/* GRID */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* FORM */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <div className="mb-8 flex items-center justify-center gap-2 text-sm text-slate-300">
              <HiOutlineLocationMarker />
              <span>Vushtrri,Kosovo</span>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col gap-6"
            >
              {/* Name */}
              <div>
                <label className="mb-3 block text-sm">Name</label>
                <input
                  name="name"
                  required
                  className="h-14 w-full rounded-xl bg-[#172235] px-4 outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-3 block text-sm">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="h-14 w-full rounded-xl bg-[#172235] px-4 outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Message */}
              <div className="flex-1">
                <label className="mb-3 block text-sm">Message</label>
                <textarea
                  name="message"
                  rows={7}
                  required
                  className="min-h-[180px] w-full rounded-xl bg-[#172235] px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="h-14 w-full rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-fuchsia-500 font-semibold transition disabled:opacity-50 hover:scale-[1.02]"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* TERMINAL */}
          <div className="flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <ContactInfoTerminal />
          </div>
        </div>

        {/* RESUME */}
        <div className="mt-10 flex justify-center">
          <a
            href="/resume.pdf"
            target="_blank"
            className="inline-flex items-center gap-3 rounded-xl border px-6 py-4"
          >
            <HiOutlineDocumentText />
            View Resume
          </a>
        </div>

        {/* SOCIALS */}
        <div className="mt-10 flex justify-center gap-6">
          <a className="h-14 w-14 flex items-center justify-center rounded-full border">
            <FaGithub />
          </a>
          <a className="h-14 w-14 flex items-center justify-center rounded-full border">
            <FaLinkedinIn />
          </a>
          <a className="h-14 w-14 flex items-center justify-center rounded-full border">
            <FaXTwitter />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
