import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, CalendarDays, Check, ChevronDown, Compass, MessageCircle, LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const features = [
  {
    number: "01",
    icon: BookOpen,
    title: "Bring the scattered stuff",
    copy: "Drop in docs, links, and notes. Pathway keeps the useful context close to the work instead of making you hunt for it later.",
    tag: "Sources → context",
  },
  {
    number: "02",
    icon: Compass,
    title: "See the route, not the fog",
    copy: "Turn a learning target into a sequence of milestones with a clear next step and a pace that respects your actual week.",
    tag: "Context → direction",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Ask grounded questions",
    copy: "Chat with the material you collected. Answers stay tied to your sources, so momentum does not require a new tab spiral.",
    tag: "Direction → progress",
  },
];

function RouteMap() {
  return (
    <div className="relative min-h-[500px] w-full" aria-label="A visual preview of a Pathway learning route">
      {/* Grid Background */}
      <div
        className="absolute inset-0 top-[30px] border border-zinc-200 rounded-[30px] opacity-60"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black 45%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 92%)'
        }}
      />

      {/* Orbits */}
      <div className="absolute top-[70px] left-[84px] w-[340px] h-[210px] border border-zinc-200 rounded-full -rotate-12" />
      <div className="absolute bottom-[58px] right-[15px] w-[220px] h-[150px] border border-zinc-200 rounded-full -rotate-12" />

      {/* Today Card */}
      <div className="absolute right-[2%] bottom-[18%] w-[198px] p-4 border border-zinc-200 rounded-2xl bg-white shadow-xl rotate-3 z-10">
        <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
          <span>Today</span>
          <span className="text-emerald-600 font-semibold">in motion</span>
        </div>
        <strong className="block my-3 text-[15px] text-zinc-900 leading-tight">Understand the mental model</strong>
        <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 rounded-full w-[68%]" />
        </div>
        <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-3">
          <span>45 min</span>
          <span>2 of 3</span>
        </div>
      </div>

      {/* Route SVG */}
      <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 520 560" role="presentation" aria-hidden="true">
        <path
          d="M104 452 C102 370 190 360 190 286 C190 208 325 228 312 154 C301 94 385 96 416 58"
          fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"
        />
        <path
          d="M104 452 C102 370 190 360 190 286 C190 208 325 228 312 154 C301 94 385 96 416 58"
          fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="10 12" strokeLinecap="round" strokeLinejoin="round"
          className="animate-[dash_20s_linear_infinite]"
        />
      </svg>

      {/* Nodes */}
      <RouteNode number="01" title="Start with why" subtitle="foundations" position="left-[2%] bottom-[54px]" dotPosition="right-[-20px] top-1/2 -translate-y-1/2" />
      <RouteNode number="02" title="Build the model" subtitle="in progress" position="top-[35%] left-[34%]" dotPosition="left-1/2 bottom-[-20px] -translate-x-1/2" />
      <RouteNode number="03" title="Make it useful" subtitle="next up" position="top-[10%] right-[2%]" dotPosition="left-[-20px] top-1/2 -translate-y-1/2" />


      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -1000; }
        }
      `}</style>
    </div>
  );
}

function RouteNode({ number, title, subtitle, position, dotPosition }: { number: string; title: string; subtitle: string; position: string; dotPosition: string }) {
  return (
    <div className={`absolute flex flex-col gap-1 w-[160px] p-3 border border-zinc-200 rounded-xl bg-white/95 backdrop-blur shadow-lg transition-transform hover:-translate-y-1 z-10 ${position}`}>
      <div className={`absolute w-3 h-3 border-2 border-white rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)] ${dotPosition}`} />
      <span className="text-[10px] font-mono tracking-widest text-zinc-400">{number}</span>
      <strong className="text-[13px] text-zinc-900">{title}</strong>
      <small className="text-[11px] text-zinc-500">{subtitle}</small>
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div 
      ref={ref} 
      className={className}
      style={{
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        opacity: visible ? 1 : 0,
        transition: `transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 1s ease ${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-emerald-200 overflow-x-hidden">

      {/* Navigation */}
      <nav className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between h-20 px-6 mx-auto w-full transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md border-b border-zinc-200 shadow-sm" : "bg-transparent"}`} aria-label="Main navigation">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <a className="flex items-center gap-2.5 font-bold text-lg text-zinc-900" href="#top" aria-label="Pathway home">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white">
              <Compass size={18} strokeWidth={2.4} />
            </span>
            <span>Pathway</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how" className="text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors">How it works</a>
            <a href="#features" className="text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors">What you get</a>
            <a href="#privacy" className="text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors">Your space</a>
          </div>

          <Button onClick={() => navigate("/app")} className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-full px-5 hidden sm:flex">
            Open workspace <ArrowRight size={15} className="ml-2" />
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative grid lg:grid-cols-2 items-center gap-12 pt-32 lg:pt-48 pb-24 px-6 mx-auto max-w-7xl" id="top">
        <Reveal className="relative z-10 max-w-2xl">
          <p className="flex items-center gap-2 mb-6 text-lg font-lobster tracking-widest text-emerald-600 uppercase">
            A learning workspace for curious people
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight leading-[1.05] text-zinc-900 mb-8">
            Turn what you want to learn into a <em className="text-emerald-600 not-italic">path</em> you can actually follow.
          </h1>
          <p className="text-lg text-zinc-600 leading-relaxed mb-10 max-w-xl">
            Pathway gathers your source material, shapes it into a roadmap, and keeps the next useful action in view — even when the topic is anything but simple.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Button size="lg" onClick={() => navigate("/app")} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 h-12 text-base shadow-lg shadow-emerald-500/20">
              Build my path <ArrowRight size={17} className="ml-2" />
            </Button>
            <a className="flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition-colors" href="#how">
              See how it works <ChevronDown size={16} />
            </a>
          </div>
          <div className="flex items-center gap-2 mt-8 text-xs font-medium text-zinc-500">
            <Check size={14} className="text-emerald-600" /> Your sources stay private to your account.
          </div>
        </Reveal>
        <Reveal className="relative w-full h-[500px] lg:h-full mt-12 lg:mt-0" delay={200}>
          <RouteMap />
        </Reveal>
      </section>

      {/* Proof */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-y border-zinc-200 bg-white" aria-label="Pathway benefits">
        {[
          { num: "01", title: "Less tab drift", copy: "Keep the why behind the work." },
          { num: "02", title: "More next steps", copy: "Know what to do when time appears." },
          { num: "03", title: "Grounded momentum", copy: "Learn from what you actually collected." }
        ].map((item, i) => (
          <Reveal key={item.num} delay={i * 100} className={`p-8 flex gap-4 ${i !== 0 ? 'md:border-l border-t md:border-t-0 border-zinc-200' : ''}`}>
            <span className="text-emerald-600 font-mono text-sm tracking-widest">{item.num}</span>
            <div>
              <strong className="block text-zinc-900 mb-1">{item.title}</strong>
              <span className="text-sm text-zinc-500">{item.copy}</span>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Process Section */}
      <section className="py-24 lg:py-32 px-6 max-w-7xl mx-auto" id="how">
        <Reveal className="max-w-3xl mb-20">
          <p className="text-xs font-mono tracking-widest text-emerald-600 uppercase mb-4">01 / From intention to motion</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 mb-6 leading-tight">Less &quot;where do I start?&quot;<br />More &quot;I know what&apos;s next.&quot;</h2>
          <p className="text-lg text-zinc-600 leading-relaxed max-w-xl">Most learning systems give you more to consume. Pathway gives you a shape to move through.</p>
        </Reveal>

        <div className="grid lg:grid-cols-[140px_1fr] gap-12">
          <Reveal className="hidden lg:flex justify-between text-xs font-mono tracking-widest text-zinc-400 uppercase pt-2">
            <span>THE SHIFT</span>
          </Reveal>

          <Reveal delay={150} className="flex flex-col md:flex-row items-center gap-6">
            <ProcessStep icon={BookOpen} title="Collect" copy="Save the docs, videos, repos, and notes you keep reopening." />
            <div className="hidden md:block w-12 h-px bg-zinc-200" />
            <div className="block md:hidden h-8 w-px bg-zinc-200" />
            <ProcessStep icon={Compass} title="Shape" copy="Let a roadmap turn the pile into milestones and study blocks." />
            <div className="hidden md:block w-12 h-px bg-zinc-200" />
            <div className="block md:hidden h-8 w-px bg-zinc-200" />
            <ProcessStep icon={CalendarDays} title="Move" copy="Return to one clear task, with the context still attached." />
          </Reveal>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 lg:py-32 px-6 max-w-7xl mx-auto border-t border-zinc-200" id="features">
        <Reveal className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-widest text-emerald-600 uppercase mb-4">02 / The useful parts</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight">A little structure for the ambitious and easily distracted.</h2>
          </div>
          <p className="text-lg text-zinc-600 max-w-sm pb-2">Not another dashboard to maintain. A quiet layer between your curiosity and the work it deserves.</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Reveal delay={i * 150} key={f.number} className="group relative flex flex-col justify-between p-8 border border-zinc-200 rounded-3xl bg-white hover:border-emerald-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 min-h-[320px]">
              <div className="flex justify-between items-center text-emerald-600">
                <span className="text-xs font-mono text-zinc-400">{f.number}</span>
                <f.icon size={24} />
              </div>
              <div className="mt-8">
                <p className="text-xs font-mono text-emerald-600 mb-4">{f.tag}</p>
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{f.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{f.copy}</p>
              </div>
              <div className="absolute bottom-8 right-8 w-8 h-8 flex items-center justify-center rounded-full border border-zinc-200 text-zinc-400 group-hover:border-emerald-200 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all">
                <ArrowRight size={14} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Privacy Panel */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="privacy">
        <Reveal className="grid lg:grid-cols-2 gap-12 items-center p-12 lg:p-16 rounded-[2.5rem] bg-emerald-700 text-white overflow-hidden relative">
          <div className="relative z-10 max-w-lg">
            <p className="text-xs font-mono tracking-widest text-emerald-200 uppercase mb-4">03 / Yours by default</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">Your learning space should feel like yours.</h2>
            <p className="text-emerald-100 text-lg leading-relaxed mb-10">
              Sign in with Firebase and keep your sources, roadmaps, tasks, and grounded chat scoped to your account. No shared mystery workspace. No public-by-accident study plan.
            </p>
            <Button onClick={() => navigate("/app")} variant="secondary" size="lg" className="bg-white text-emerald-900 hover:bg-zinc-100 rounded-full h-12 px-8 font-bold">
              Open a private workspace <ArrowRight size={17} className="ml-2" />
            </Button>
          </div>

          <div className="relative h-[300px] w-full mt-10 lg:mt-0">
            {/* Abstract Window Illustration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[340px] p-5 border border-white/20 rounded-2xl bg-emerald-800/50 backdrop-blur-md shadow-2xl rotate-3">
              <div className="flex gap-1.5 pb-4 border-b border-white/10">
                <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
              </div>
              <div className="flex flex-col gap-3 py-6 px-2">
                <div className="h-2 w-[85%] rounded-full bg-white/20" />
                <div className="h-2 w-[60%] rounded-full bg-emerald-400/60" />
                <div className="h-2 w-[95%] rounded-full bg-white/20" />
                <div className="h-2 w-[45%] rounded-full bg-white/20" />
              </div>
              <div className="absolute -bottom-5 -right-5 flex items-center justify-center w-14 h-14 bg-white text-emerald-700 rounded-xl shadow-xl rotate-[-6deg]">
                <Check size={24} strokeWidth={3} />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="text-xs font-mono tracking-widest text-emerald-600 uppercase mb-6">A clearer place to begin</p>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-900 mb-6">Make room for the next good question.</h2>
          <p className="text-lg text-zinc-600 mb-10">Bring the topic. Pathway will help you find the path.</p>
          <Button size="lg" onClick={() => navigate("/app")} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-10 h-14 text-lg shadow-xl shadow-emerald-500/20">
            Build my path <ArrowRight size={20} className="ml-2" />
          </Button>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-8 px-6 border-t border-zinc-200 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <AnimatedFooterText />

          <div className="flex w-full items-center justify-between text-xs font-medium text-zinc-500 pt-8 border-t border-zinc-100">
            <a className="flex items-center gap-2 font-bold text-zinc-900 hover:text-emerald-600 transition-colors" href="#top">
              <span className="flex items-center justify-center w-6 h-6 rounded bg-emerald-600 text-white">
                <Compass size={14} />
              </span>
              <span>Back to top</span>
            </a>
            <span>© {new Date().getFullYear()} Pathway</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

function AnimatedFooterText() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-nowrap whitespace-nowrap items-center justify-center mb-8 overflow-hidden py-6 w-full">
      {"PATHWAY".split("").map((letter, i) => (
        <span
          key={i}
          className="text-[14vw] sm:text-[12vw] md:text-[10vw] leading-[0.8] font-black text-zinc-900 tracking-tighter"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(100%)',
            opacity: visible ? 1 : 0,
            transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s, opacity 0.8s ease ${i * 0.08}s`,
            display: 'inline-block'
          }}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}

function ProcessStep({ icon: Icon, title, copy }: { icon: LucideIcon; title: string; copy: string }) {
  return (
    <div className="flex items-start gap-4 flex-1">
      <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-2xl bg-white border border-zinc-200 text-emerald-600 shadow-sm">
        <Icon size={20} />
      </div>
      <div>
        <strong className="block text-lg text-zinc-900 mb-1">{title}</strong>
        <p className="text-sm text-zinc-600 leading-relaxed">{copy}</p>
      </div>
    </div>
  );
}
