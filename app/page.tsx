'use client';

import React, { useEffect, useRef, useState } from 'react';

// ============================================
// HOME PAGE — Mars Presentation (Apple-style)
// ============================================

interface StatCardProps {
  value: string;
  label: string;
  delay: number;
}

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

const useIntersectionObserver = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
};

const FadeSection: React.FC<SectionProps> = ({ children, className = '' }) => {
  const { ref, visible } = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        } ${className}`}
    >
      {children}
    </div>
  );
};

const StatCard: React.FC<StatCardProps> = ({ value, label, delay }) => {
  const { ref, visible } = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      style={{ transitionDuration: '800ms', transitionDelay: `${delay}ms` }}
    >
      <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl p-6 text-center shadow-2xl hover:bg-white/10 hover:border-white/25 transition-all duration-300 group">
        <p className="text-4xl font-bold text-white group-hover:scale-110 transition-transform duration-300 origin-center">
          {value}
        </p>
        <p className="mt-2 text-sm text-white/50 uppercase tracking-widest">{label}</p>
      </div>
    </div>
  );
};

const FeatureBlock: React.FC<{
  title: string;
  body: string;
  icon: string;
  delay: number;
}> = ({ title, body, icon, delay }) => {
  const { ref, visible } = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      style={{ transitionDuration: '900ms', transitionDelay: `${delay}ms` }}
    >
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 h-full shadow-xl hover:bg-white/8 hover:border-white/20 transition-all duration-300">
        <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-4">{icon}</p>
        <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{title}</h3>
        <p className="text-white/55 leading-relaxed text-sm">{body}</p>
      </div>
    </div>
  );
};

const Divider: React.FC = () => (
  <div className="w-full flex justify-center py-4">
    <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
  </div>
);

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroOpacity = Math.max(0, 1 - scrollY / 500);
  const heroScale = Math.max(0.85, 1 - scrollY / 4000);

  return (
    <div className="relative w-full text-white">

      {/* ── HERO SECTION ─────────────────────────────── */}
      <section
        className="relative flex flex-col items-center justify-center text-center"
        style={{ minHeight: 'calc(100vh - var(--nav-offset, 74px))' }}
      >
        <div
          className="flex flex-col items-center"
          style={{
            opacity: heroOpacity,
            transform: `scale(${heroScale})`,
            transition: 'transform 0.05s linear',
          }}
        >
          {/* Eyebrow */}
          <p
            className="text-xs uppercase tracking-[0.35em] text-white/50 mb-6"
            style={{ animation: 'fadeInDown 1s ease forwards' }}
          >
            The Red Planet
          </p>

          {/* Title */}
          <h1
            className="text-[clamp(4rem,12vw,10rem)] font-bold leading-none tracking-tighter text-white"
            style={{ animation: 'fadeInUp 1s ease 0.2s both' }}
          >
            Mars.
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 text-[clamp(1rem,2.5vw,1.5rem)] text-white/60 max-w-xl leading-relaxed font-light"
            style={{ animation: 'fadeInUp 1s ease 0.4s both' }}
          >
            The fourth planet from the Sun.<br />
            Rugged. Frozen. Magnificent.
          </p>

          {/* CTA pill */}
          <div
            className="mt-10"
            style={{ animation: 'fadeInUp 1s ease 0.6s both' }}
          >
            <a
              href="#overview"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-lg text-sm text-white/80 hover:bg-white/20 hover:text-white transition-all duration-300 shadow-lg"
            >
              Explore Mars
              <span className="text-base">↓</span>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{ opacity: heroOpacity }}
        >
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── OVERVIEW SECTION ─────────────────────────── */}
      <section id="overview" className="max-w-4xl mx-auto px-6 pb-32">

        <Divider />

        <FadeSection className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4">Overview</p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold leading-tight tracking-tight text-white">
            A world waiting<br />to be explored.
          </h2>
          <p className="mt-6 text-white/55 max-w-2xl mx-auto leading-relaxed text-lg font-light">
            Mars is more than a dot in the night sky. It's a desert world of ancient volcanoes,
            sprawling canyons, and polar ice caps — a place where science meets the frontier
            of human ambition.
          </p>
        </FadeSection>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32">
          <StatCard value="687" label="Days per year" delay={0} />
          <StatCard value="−63°C" label="Avg temperature" delay={100} />
          <StatCard value="2" label="Moons" delay={200} />
          <StatCard value="6,779" label="km diameter" delay={300} />
        </div>

        <Divider />

        {/* Large callout */}
        <FadeSection className="text-center my-24">
          <p className="text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-snug text-white/90 max-w-3xl mx-auto tracking-tight">
            "Mars is the only planet we know of inhabited solely by robots."
          </p>
          <p className="mt-6 text-xs text-white/30 uppercase tracking-widest">— Popular science insight</p>
        </FadeSection>

        <Divider />

        {/* Features grid */}
        <FadeSection className="text-center mt-24 mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4">Key Features</p>
          <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-tight text-white">
            What makes Mars remarkable.
          </h2>
        </FadeSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-32">
          <FeatureBlock
            icon="Geology"
            title="Olympus Mons"
            body="The largest volcano in the solar system, standing 21 km above the Martian surface — nearly three times the height of Mount Everest."
            delay={0}
          />
          <FeatureBlock
            icon="Geography"
            title="Valles Marineris"
            body="A canyon system stretching over 4,000 km — long enough to span the entire width of the United States. Its depths reach 7 km."
            delay={100}
          />
          <FeatureBlock
            icon="Climate"
            title="Polar Ice Caps"
            body="Both poles hold water ice and dry ice. The northern cap alone could cover Texas if melted, hinting at a watery past."
            delay={200}
          />
          <FeatureBlock
            icon="Exploration"
            title="Rover Missions"
            body="From Viking landers to Perseverance rover, humans have sent over 50 missions to Mars, more than to any other planet."
            delay={300}
          />
        </div>

        <Divider />

        {/* Final CTA */}
        <FadeSection className="text-center py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6">The Future</p>
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-tighter text-white leading-none mb-6">
            Humanity's next home.
          </h2>
          <p className="text-white/55 max-w-xl mx-auto leading-relaxed font-light text-lg">
            With plans for crewed missions in the 2030s, Mars is no longer just a destination
            for rovers. It's the next chapter of human civilization.
          </p>
        </FadeSection>

      </section>

      {/* ── KEYFRAME STYLES ─────────────────────────── */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
