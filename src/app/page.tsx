"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import {
  ArrowRight, Shield, Brain, Coins, Users, Wrench, Globe, Lock, Zap, Star, ChevronDown,
} from "lucide-react";
import Footer from "@/components/Footer";

/* ═══════════════════════════════════════
   CURSOR GLOW
   ═══════════════════════════════════════ */
function CursorGlow() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 25, stiffness: 200 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 200 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 150);
      cursorY.set(e.clientY - 150);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-0 w-[300px] h-[300px] rounded-full opacity-20"
      style={{
        x: springX,
        y: springY,
        background: "radial-gradient(circle, rgba(0,189,125,0.4) 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
    />
  );
}

/* ═══════════════════════════════════════
   PARTICLE FIELD
   ═══════════════════════════════════════ */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 189, 125, ${p.opacity})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 189, 125, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

/* ═══════════════════════════════════════
   SCROLL PROGRESS BAR
   ═══════════════════════════════════════ */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #00BD7D, #7c3aed, #D97706)",
      }}
    />
  );
}

/* ═══════════════════════════════════════
   ARK LOGO SVG
   ═══════════════════════════════════════ */
function ArkLogo({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring */}
      <circle cx="50" cy="50" r="46" stroke="url(#arkGrad)" strokeWidth="2" opacity="0.6">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 50 50"
          to="360 50 50"
          dur="30s"
          repeatCount="indefinite"
        />
      </circle>
      {/* Inner ring */}
      <circle cx="50" cy="50" r="38" stroke="url(#arkGrad)" strokeWidth="1" opacity="0.3">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="360 50 50"
          to="0 50 50"
          dur="20s"
          repeatCount="indefinite"
        />
      </circle>
      {/* Ark shape — stylized "A" with horizon */}
      <path
        d="M50 18 L78 72 L68 72 L61 56 L39 56 L32 72 L22 72 Z M50 32 L43 48 L57 48 Z"
        fill="url(#arkGrad)"
        opacity="0.9"
      />
      {/* Horizon line */}
      <line x1="25" y1="64" x2="75" y2="64" stroke="#00BD7D" strokeWidth="1.5" opacity="0.5" />
      {/* Glow dot */}
      <circle cx="50" cy="80" r="2" fill="#00BD7D" opacity="0.8">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
      <defs>
        <linearGradient id="arkGrad" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#00BD7D" />
          <stop offset="50%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ═══════════════════════════════════════
   COUNTER ANIMATION
   ═══════════════════════════════════════ */
function Counter({ target, duration = 2000 }: { target: string; duration?: number }) {
  const [count, setCount] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const num = parseFloat(target.replace(/[^0-9.]/g, ""));
          const suffix = target.replace(/[0-9.]/g, "");
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(num * eased) + suffix + (target.includes("+") ? "+" : ""));
            if (progress < 1) requestAnimationFrame(tick);
          };
          tick();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <div ref={ref}>{count}</div>;
}

/* ═══════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════ */
export default function HomePage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="min-h-screen noise">
      <CursorGlow />
      <ScrollProgress />

      {/* ═══════ HERO — VANISHING POINT ═══════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ParticleField />
        <div className="absolute inset-0 vanishing-lines opacity-80" />
        <div className="absolute inset-0 isometric-grid" />

        {/* Orb layers */}
        <motion.div
          className="absolute top-[10%] left-[15%] w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0,189,125,0.08) 0%, transparent 70%)",
            filter: "blur(80px)",
            y: useTransform(scrollY, [0, 600], [0, -100]),
          }}
        />
        <motion.div
          className="absolute bottom-[5%] right-[10%] w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
            y: useTransform(scrollY, [0, 600], [0, -80]),
          }}
        />

        <motion.div className="relative z-10 max-w-5xl mx-auto px-4 text-center" style={{ y: heroY, opacity: heroOpacity }}>
          {/* Logo entrance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="mb-8"
          >
            <div className="inline-block relative">
              <div className="absolute -inset-8 rounded-full bg-[#00BD7D]/10 blur-2xl animate-glow-pulse" />
              <ArkLogo size={80} className="relative mx-auto" />
            </div>
          </motion.div>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-10 glass"
          >
            <div className="w-2 h-2 rounded-full bg-[#00BD7D] animate-pulse shadow-[0_0_8px_rgba(0,189,125,0.6)]" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-medium" style={{ fontFamily: 'var(--font-poppins)' }}>
              Civilization Engine Active
            </span>
            <div className="w-2 h-2 rounded-full bg-[#7c3aed] animate-pulse" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="text-7xl sm:text-[110px] lg:text-[150px] font-black tracking-[-0.05em] leading-[0.82] mb-8 relative"
            style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}
          >
            <span className="gradient-text">THE</span>
            <br />
            <span className="gradient-text">ARK</span>
            <span className="absolute inset-0 gradient-text opacity-20 blur-3xl pointer-events-none select-none">THE ARK</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-lg sm:text-xl text-white/50 max-w-xl mx-auto mb-3 leading-relaxed"
            style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}
          >
            A Digital Civilization. Built by many, owned by all.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="text-sm text-white/25 max-w-lg mx-auto mb-14 leading-relaxed"
            style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}
          >
            Where identity is sovereign, treasury is transparent, intelligence is collective, and governance is code.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/register" className="ark-btn-primary inline-flex items-center justify-center gap-3 group">
              <span>Become a Citizen</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/manifesto" className="ark-btn inline-flex items-center justify-center gap-3">
              Read the Manifesto
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center p-1">
            <motion.div
              className="w-1 h-2 rounded-full bg-[#00BD7D]/60"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/15" style={{ fontFamily: 'var(--font-poppins)' }}>Scroll</span>
        </motion.div>
      </section>

      <div className="section-divider" />

      {/* ═══════ SECTION: The Collapse ═══════ */}
      <AnimateSection number="01" title="The Collapse" subtitle="The old internet is dying">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-base text-white/50 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              For decades, the internet grew as an open frontier. Then the gates closed. A handful of corporations turned the world's information highway into a walled garden of surveillance, extraction, and control.
            </p>
            <p className="text-sm text-white/30 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              Your data became their product. Your attention became their currency. Your identity became their hostage. The platforms you built your life on can erase you with a single algorithm update.
            </p>
            <div className="flex items-center gap-8 pt-6">
              {[
                { value: "5", label: "Tech Giants Control 90% of Data", color: "#00BD7D" },
                { value: "$2.4T", label: "Data Economy Value", color: "#7c3aed" },
                { value: "0%", label: "User Ownership", color: "#DC2626" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                  className="text-center"
                >
                  <div className="text-3xl font-black" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900, color: stat.color }}>
                    <Counter target={stat.value} />
                  </div>
                  <div className="text-[10px] text-white/25 mt-1 max-w-[110px]" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="perspective-card-layered">
            <div className="perspective-card rounded-2xl p-8">
              <div className="space-y-4">
                {[
                  { label: "Data Harvesting", width: 97, color: "#DC2626" },
                  { label: "User Tracking", width: 88, color: "#D97706" },
                  { label: "Platform Lock-in", width: 76, color: "#7c3aed" },
                  { label: "Content Censorship", width: 62, color: "#00BD7D" },
                ].map((bar, i) => (
                  <motion.div
                    key={bar.label}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                  >
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-white/40" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>{bar.label}</span>
                      <span style={{ color: bar.color, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{bar.width}%</span>
                    </div>
                    <div className="h-2.5 rounded-full overflow-hidden bg-white/[0.04]">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${bar.color}, ${bar.color}88)` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.width}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 text-center pt-6 border-t border-white/[0.06]">
                <div className="text-[10px] uppercase tracking-[0.15em] text-white/20 mb-2" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>Centralization Index</div>
                <motion.div
                  className="text-6xl font-black text-[#DC2626] text-glow"
                  style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                >
                  97%
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ SECTION: The Flood ═══════ */}
      <AnimateSection number="02" title="The Flood" subtitle="Data exploitation at planetary scale">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <p className="text-base text-white/45 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
            Every click, every scroll, every heartbeat tracked by your watch — harvested, packaged, and sold. The flood of data exploitation reached a point where privacy became a luxury good.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Lock, label: "Data Breaches", value: "15B+", color: "#DC2626" },
              { icon: Brain, label: "AI Models Trained", value: "10K+", color: "#7c3aed" },
              { icon: Users, label: "Users Tracked", value: "4.9B", color: "#00BD7D" },
              { icon: Globe, label: "Data Points/Person", value: "1.7K", color: "#D97706" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, type: "spring", stiffness: 100 }}
                className="perspective-card rounded-xl p-6 text-center group"
              >
                <stat.icon className="w-7 h-7 mx-auto mb-4 transition-all duration-300" style={{ color: stat.color }} />
                <div className="text-2xl font-black" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700, color: stat.color }}>
                  <Counter target={stat.value} />
                </div>
                <div className="text-[10px] text-white/25 mt-1.5" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ SECTION: Discovery ═══════ */}
      <AnimateSection number="03" title="Discovery" subtitle="A new architecture for digital civilization">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-base text-white/45 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                In the depths of the collapse, a group of builders, researchers, and dreamers discovered something: the technology for a truly decentralized civilization already existed.
              </p>
              <p className="text-sm text-white/30 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                The Ark is that assembly. Not a company. Not a protocol. A civilization engine — an open, transparent, collectively-owned infrastructure for the next era of human coordination.
              </p>
            </div>
            <div className="perspective-card-layered">
              <div className="perspective-card rounded-2xl p-8 text-center glow-primary">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[#00BD7D] to-[#7c3aed] flex items-center justify-center mb-6"
                  style={{ boxShadow: "0 8px 40px rgba(0,189,125,0.3)" }}
                >
                  <Star className="w-10 h-10 text-white" />
                </motion.div>
                <div className="text-xl font-bold gradient-text mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>The Discovery</div>
                <p className="text-sm text-white/35 italic leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  "The pieces were always there. We just needed the courage to assemble them."
                </p>
                <div className="text-[10px] text-white/15 mt-4" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>— The Founding Architects</div>
              </div>
            </div>
          </div>
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ SECTION: Boarding ═══════ */}
      <AnimateSection number="04" title="Boarding" subtitle="Join the civilization">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <p className="text-base text-white/45 leading-relaxed max-w-xl mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
            Boarding The Ark is not just creating an account. It is claiming your seat in a new form of civilization. Every citizen gets identity, voice, and stake.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { step: "01", title: "Create Identity", desc: "Your sovereign digital identity, owned by you alone." },
              { step: "02", title: "Connect Wallet", desc: "Link your wallet to establish your on-chain presence." },
              { step: "03", title: "Become Citizen", desc: "Complete onboarding and receive your Citizen credentials." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6, type: "spring", stiffness: 80 }}
                className="perspective-card rounded-xl p-7 text-left group"
              >
                <div className="text-5xl font-black text-white/[0.06] mb-4 group-hover:text-white/[0.1] transition-colors duration-500" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>{item.step}</div>
                <h3 className="text-lg font-bold mb-2 text-white/80" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>{item.title}</h3>
                <p className="text-xs text-white/30 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <Link href="/register" className="ark-btn-primary inline-flex items-center justify-center gap-3 mt-6 group">
            <span>Start Boarding</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ SECTION: Districts ═══════ */}
      <AnimateSection number="05" title="Districts" subtitle="Five pillars of civilization">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Shield, title: "Identity", desc: "Sovereign digital identity. Self-owned, self-controlled, universally recognized.", gradient: "from-[#00BD7D] to-[#006E4A]", href: "/systems/identity" },
            { icon: Coins, title: "Treasury", desc: "Transparent collective treasury. Every allocation visible, every transaction auditable.", gradient: "from-[#D97706] to-[#92400E]", href: "/systems/treasury" },
            { icon: Brain, title: "Intelligence", desc: "Collective AI layer. Agents that research, analyze, and advise the civilization.", gradient: "from-[#7c3aed] to-[#4c1d95]", href: "/systems/intelligence" },
            { icon: Users, title: "Governance", desc: "DAO-powered decision making. Proposals, voting, and execution — all on-chain.", gradient: "from-[#16A34A] to-[#166534]", href: "/systems/governance" },
            { icon: Wrench, title: "Builders", desc: "Developer infrastructure. Grants, APIs, SDKs, and tools for ecosystem builders.", gradient: "from-[#DC2626] to-[#991B1B]", href: "/systems/builders" },
          ].map((district, i) => (
            <motion.div
              key={district.title}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, type: "spring", stiffness: 100 }}
            >
              <Link href={district.href} className="perspective-card rounded-2xl p-7 h-full block group">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${district.gradient} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <district.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white/80 group-hover:text-white transition-colors" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>{district.title}</h3>
                <p className="text-xs text-white/30 leading-relaxed mb-5" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>{district.desc}</p>
                <div className="text-[11px] text-[#00BD7D] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>
                  Explore <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ SECTION: Civilization Engine ═══════ */}
      <AnimateSection number="06" title="Civilization Engine" subtitle="The operating system for a new world">
        <div className="max-w-5xl mx-auto">
          <div className="perspective-card rounded-2xl p-8 md:p-12 glow-primary">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white/90" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>How It Works</h3>
                <div className="space-y-4">
                  {[
                    { label: "Identity Layer", desc: "DID-based identity with reputation scoring", color: "#00BD7D" },
                    { label: "Treasury Layer", desc: "Multi-sig wallets with transparent allocation", color: "#D97706" },
                    { label: "Intelligence Layer", desc: "AI agents for research, analysis, and automation", color: "#7c3aed" },
                    { label: "Governance Layer", desc: "Proposal creation, voting, and execution engine", color: "#16A34A" },
                    { label: "Builder Layer", desc: "Grants, APIs, and SDKs for ecosystem development", color: "#DC2626" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-transform group-hover:scale-110" style={{ background: `${item.color}20` }}>
                        <span className="text-xs font-bold" style={{ color: item.color, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{i + 1}</span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white/70 group-hover:text-white/90 transition-colors" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600 }}>{item.label}</div>
                        <div className="text-[11px] text-white/25" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{item.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {[4, 5, 6].map((duration, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full border"
                      style={{
                        inset: `${i * 24}px`,
                        borderColor: `rgba(0,189,125,${0.2 - i * 0.04})`,
                      }}
                      animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                    />
                  ))}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
                  >
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00BD7D] via-[#7c3aed] to-[#D97706] flex items-center justify-center glow-primary-lg">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ SECTION: The Future ═══════ */}
      <AnimateSection number="07" title="The Future" subtitle="What we are building toward">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <p className="text-base text-white/45 leading-relaxed max-w-xl mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
            The Ark is not a destination. It is a vessel. A living, evolving digital civilization that grows with every citizen who boards.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { era: "Era 1", title: "Foundation", status: "Active", active: true },
              { era: "Era 2", title: "Expansion", status: "Coming", active: false },
              { era: "Era 3", title: "Autonomy", status: "Roadmap", active: false },
              { era: "Era 4", title: "Civilization", status: "Vision", active: false },
            ].map((era, i) => (
              <motion.div
                key={era.era}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5, type: "spring", stiffness: 100 }}
                className={`perspective-card rounded-xl p-5 ${era.active ? "glow-primary border-[#00BD7D]/30" : ""}`}
              >
                <div className="text-[10px] uppercase tracking-[0.15em] text-white/20 mb-2" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>{era.era}</div>
                <div className="text-base font-bold text-white/70 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>{era.title}</div>
                <div className={`text-[10px] px-2.5 py-1 rounded-full inline-block ${era.active ? "bg-[#00BD7D]/15 text-[#00BD7D]" : "bg-white/[0.04] text-white/25"}`} style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>
                  {era.status}
                </div>
              </motion.div>
            ))}
          </div>
          <Link href="/roadmap" className="ark-btn inline-flex items-center gap-2 mt-4">
            View Full Roadmap <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </AnimateSection>

      <div className="section-divider" />

      {/* ═══════ FINAL CTA ═══════ */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(0,189,125,0.08) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl sm:text-7xl font-black tracking-tight mb-6" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>
              <span className="gradient-text text-glow-lg">Become a Citizen</span>
            </h2>
            <p className="text-base text-white/35 max-w-md mx-auto mb-10 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              The Ark is not built for spectators. It is built for those willing to shape the future of digital civilization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="ark-btn-primary inline-flex items-center justify-center gap-3 text-base px-10 py-5 group">
                <span>Board The Ark</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/civilization" className="ark-btn inline-flex items-center justify-center gap-3 text-base px-10 py-5">
                Explore the Ecosystem
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════
   ANIMATED SECTION WRAPPER
   ═══════════════════════════════════════ */
function AnimateSection({
  number, title, subtitle, children,
}: {
  number: string; title: string; subtitle: string; children: React.ReactNode;
}) {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] font-mono text-[#00BD7D]/40 tracking-wider" style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{number}</span>
            <div className="w-8 h-px bg-[#00BD7D]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-2 text-white/90" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>{title}</h2>
          <p className="text-sm text-white/25" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{subtitle}</p>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
