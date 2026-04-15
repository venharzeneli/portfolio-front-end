import { useEffect, useState, useRef, useCallback } from "react";

const ContactInfoTerminal = () => {
  const skills = [
    "HTML",
    "CSS",
    "JAVASCRIPT",
    "REACT",
    "TAILWINDCSS",
    "jQuery",
  ];

  const buildTokens = () => {
    const tokens = [];

    const push = (text, className = "text-white") => {
      for (const ch of text) {
        tokens.push({ ch, className });
      }
    };

    push("const", "text-pink-400");
    push(" ");
    push("developer", "text-cyan-300");
    push(" ");
    push("=", "text-white");
    push(" ");
    push("{", "text-white");
    push("\n");

    push("  ");
    push("name", "text-cyan-200");
    push(": ");
    push('"Venhar Zeneli"', "text-yellow-300");
    push(",");
    push("\n");

    push("  ");
    push("role", "text-cyan-200");
    push(": ");
    push('"Frontend Developer"', "text-yellow-300");
    push(",");
    push("\n");

    push("  ");
    push("skills", "text-cyan-200");
    push(": [");
    skills.forEach((skill, index) => {
      push(`"${skill}"`, "text-yellow-300");
      if (index < skills.length - 1) push(", ");
    });
    push("],");
    push("\n");

    push("  ");
    push("email", "text-cyan-200");
    push(": ");
    push('"venhar.zeneli@hotmail.com"', "text-yellow-300");
    push(",");
    push("\n");

    push("  ");
    push("available", "text-cyan-200");
    push(": ");
    push("true", "text-emerald-300");
    push("\n");

    push("};", "text-slate-200");

    return tokens;
  };

  const allTokens = buildTokens();

  const [visibleCount, setVisibleCount] = useState(0);
  const [done, setDone] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef(null);
  const audioContextRef = useRef(null);
  const intervalRef = useRef(null);

  const speed = 45;

  // 👇 INTERSECTION OBSERVER (SCROLL TRIGGER)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.3 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (
        window.AudioContext || window.webkitAudioContext
      )();
    }
    return audioContextRef.current;
  }, []);

  const playTypeSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.setValueAtTime(
        800 + Math.random() * 400,
        ctx.currentTime,
      );
      oscillator.type = "square";

      gainNode.gain.setValueAtTime(0.03, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  }, [soundEnabled, getAudioContext]);

  const playNewlineSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.setValueAtTime(400, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        200,
        ctx.currentTime + 0.08,
      );
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.08);
    } catch (e) {}
  }, [soundEnabled, getAudioContext]);

  const playDoneSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      [523, 659, 784].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
        osc.type = "sine";

        gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + i * 0.12 + 0.3,
        );

        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.3);
      });
    } catch (e) {}
  }, [soundEnabled, getAudioContext]);

  // 👇 TYPING EFFECT (ONLY WHEN VISIBLE)
  useEffect(() => {
    if (!isVisible) return;

    let i = 0;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      if (i >= allTokens.length) {
        clearInterval(intervalRef.current);
        setDone(true);
        playDoneSound();
        return;
      }

      const token = allTokens[i];

      if (token.ch === "\n") {
        playNewlineSound();
      } else if (token.ch !== " ") {
        playTypeSound();
      }

      i++;
      setVisibleCount(i);
    }, speed);

    return () => clearInterval(intervalRef.current);
  }, [isVisible, speed]);

  const visibleTokens = allTokens.slice(0, visibleCount);
  const lines = [[]];

  visibleTokens.forEach((token) => {
    if (token.ch === "\n") {
      lines.push([]);
    } else {
      lines[lines.length - 1].push(token);
    }
  });

  return (
    <div ref={containerRef} className="relative w-full max-w-[500px]">
      <div className="mb-3 flex items-center gap-2">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`px-2 py-1 text-xs rounded font-mono transition-all ${
            soundEnabled
              ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
              : "bg-[#0b1d35] text-slate-500 border border-slate-600/30"
          }`}
        >
          {soundEnabled ? "🔊 Sound On" : "🔇 Sound Off"}
        </button>

        <button
          onClick={() => {
            setVisibleCount(0);
            setDone(false);
            setIsVisible(true);
          }}
          className="px-2 py-1 text-xs rounded font-mono bg-[#0b1d35] text-pink-300 border border-pink-400/30 hover:bg-pink-400/20 transition-all"
        >
          ↻ Replay
        </button>
      </div>

      <div className="relative w-full rounded-2xl border border-cyan-400/60 bg-[#071226] shadow-[0_0_30px_rgba(0,255,255,0.12)]">
        <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_0_40px_rgba(34,211,238,0.18)]" />

        <div className="flex items-center gap-2 rounded-t-2xl border-b border-cyan-400/30 bg-[#0b1d35] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
          <span className="ml-3 text-sm text-cyan-300">contact.js</span>
        </div>

        <div className="p-6 font-mono text-sm leading-8 text-slate-200">
          <div className="flex">
            <div className="mr-4 select-none text-right text-slate-500">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <div className="whitespace-pre-wrap">
              {lines.map((lineTokens, lineIndex) => (
                <div key={lineIndex}>
                  {lineTokens.map((token, charIndex) => (
                    <span key={charIndex} className={token.className}>
                      {token.ch}
                    </span>
                  ))}
                  {lineIndex === lines.length - 1 && !done && (
                    <span className="animate-pulse text-cyan-300">▍</span>
                  )}
                </div>
              ))}
              {visibleCount === 0 && !done && (
                <span className="animate-pulse text-cyan-300">▍</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoTerminal;
