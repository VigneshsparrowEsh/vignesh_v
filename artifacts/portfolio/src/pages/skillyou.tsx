import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowLeft, ArrowRight, ExternalLink, CheckCircle, Cpu, Sparkles,
  Database, Code, BarChart2, BookOpen, Layers, Target, Users,
  MessageSquare, FileText, Award, DollarSign, TrendingUp, HelpCircle,
  Clock, ShieldAlert, Zap, Compass, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import CustomCursor from "@/components/CustomCursor";

const PURPLE  = "#8B5CF6";
const AMBER   = "#F5A623";
const BG      = "#0A0A0A";
const SURFACE = "#111111";
const BORDER  = "rgba(255,255,255,0.08)";
const MUTED   = "#6B6B6B";

export default function SkillYouPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const productEcosystem = [
    {
      Icon: Compass,
      title: "Career goal",
      features: [
        "Start from the role a person wants",
        "Use current experience as the starting point",
        "Keep the path tied to that career goal",
        "Save the goal after sign-in"
      ]
    },
    {
      Icon: BarChart2,
      title: "AI skill assessment",
      features: [
        "Show current skill levels",
        "Highlight the areas to improve",
        "Focus on AI skills that fit the target role",
        "Separate planned skills from completed work"
      ]
    },
    {
      Icon: Layers,
      title: "Personal roadmap",
      features: [
        "A structured learning path with milestones",
        "Weekly focuses with clear objectives",
        "A 90-day programme for deeper work",
        "Progress that stays visible"
      ]
    },
    {
      Icon: BookOpen,
      title: "Practical application",
      features: [
        "Activities that mirror real work",
        "Projects that show what the person can do",
        "Human review on programme projects",
        "A portfolio the person can talk through"
      ]
    },
    {
      Icon: MessageSquare,
      title: "AI tutor",
      features: [
        "Guidance from the named career goal",
        "Next recommended activity",
        "Weekly review agendas in the 90-day programme",
        "Help applying AI in the person's actual profession"
      ]
    },
    {
      Icon: Award,
      title: "Evidence of learning",
      features: [
        "Completed learning kept separate from plans",
        "Three AI-related projects across the programme",
        "Evaluation and a manual baseline",
        "Publishing for members of Career Transformation"
      ]
    }
  ];

  const transitionSteps = [
    {
      step: "Step 1",
      title: "Discover yourself",
      desc: "Share current skills, experience, interests, and the career goal. The path starts from where the person is, not from a generic course list.",
      badge: "Start"
    },
    {
      step: "Step 2",
      title: "Find the direction",
      desc: "Identify the AI skills that matter for the target role, whether that role is technical or not."
    },
    {
      step: "Step 3",
      title: "Follow the learning path",
      desc: "Work through a personal roadmap with milestones, weekly focuses, and a next recommended activity."
    },
    {
      step: "Step 4",
      title: "Apply and show the work",
      desc: "Complete practical activities and projects, track progress, and keep evidence of what was actually finished."
    }
  ];

  return (
    <div style={{ background: BG, color: "#E4E4E4" }} className="min-h-screen overflow-x-hidden font-body selection:bg-[#8B5CF6] selection:text-white">
      {/* ── Custom Cursor ── */}
      <CustomCursor />

      {/* ── Navigation ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 h-20 px-6 md:px-12 flex items-center justify-between glass-nav ${scrolled ? "scrolled" : ""}`}>
        <Link href="/" className="font-display text-2xl font-semibold tracking-wide text-white cursor-none flex items-center gap-3">
          <ArrowLeft className="w-5 h-5 text-[#8B5CF6]" />
          <span>Vignesh V.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium text-zinc-500">
          <Link href="/#portfolio" className="hover:text-[#8B5CF6] transition-colors">Work</Link>
          <Link href="/#experience" className="hover:text-[#8B5CF6] transition-colors">Experience</Link>
          <Link href="/#skills" className="hover:text-[#8B5CF6] transition-colors">Skills</Link>
          <Link href="/#services" className="hover:text-[#8B5CF6] transition-colors">Services</Link>
          <Link href="/#contact" className="hover:text-[#8B5CF6] transition-colors">Contact</Link>
        </div>

        <Link href="/">
          <Button className="border border-[#8B5CF6]/40 text-[#8B5CF6] bg-transparent hover:bg-[#8B5CF6] hover:text-white transition-all text-sm rounded-none px-5 h-9">
            Back to Home
          </Button>
        </Link>
      </nav>

      {/* Nav Accent Line */}
      <div className="fixed top-20 left-0 right-0 z-40 h-px" style={{ background: `${BORDER}` }} />

      {/* ── Hero / Overview ── */}
      <section className="pt-36 pb-16 relative overflow-hidden">
        {/* Deep background mesh purple glow */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[500px] rounded-full blur-[160px] pointer-events-none opacity-20"
          style={{ background: `radial-gradient(circle, ${PURPLE}, transparent)` }} />

        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Hero details left */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full"
                  style={{ background: "rgba(139,92,246,0.18)", color: "#a78bfa" }}>
                  Startup Case Study
                </span>
                <span className="text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full text-zinc-400 border" style={{ borderColor: BORDER }}>
                  Role: Founder &amp; Architect
                </span>
              </div>

              <h1 className="font-display font-semibold text-5xl md:text-7xl text-white leading-none tracking-tight">
                SkillYou
              </h1>
              <p className="font-display text-2xl font-light text-zinc-400 italic">
                AI skill development for career growth
              </p>
              <p className="text-base md:text-lg leading-relaxed text-zinc-400 max-w-3xl">
                Tell the career goal, see the AI skills that matter for that role, follow a personal 90-day plan, and build projects that show the work. The live product is a learning path, not a promise of a job or a promotion.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a href="https://skillyou.in" target="_blank" rel="noreferrer">
                  <Button className="text-white text-sm px-8 py-6 rounded-full font-semibold group transition-all hover:-translate-y-1 hover:shadow-xl"
                    style={{ background: PURPLE }}>
                    Visit Live Site
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Quick Metadata Box Right */}
            <div className="lg:col-span-4 w-full p-8 border flex flex-col gap-6" style={{ borderColor: BORDER, background: SURFACE }}>
              <h3 className="text-xs uppercase tracking-widest font-bold text-white border-b pb-3" style={{ borderColor: BORDER }}>Platform Metadata</h3>
              <div className="flex flex-col gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Status</span>
                  <span className="text-white font-medium">Live</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Business Strategy</span>
                  <span className="text-white font-medium text-right">Freemium + Services</span>
                </div>
                <div className="flex flex-col gap-1.5 pt-2">
                  <span className="text-zinc-500 block">Core Vision</span>
                  <p className="text-xs text-[#a78bfa] leading-relaxed italic">
                    "Help people learn the AI skills that fit their career, then show that learning through real work."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. The Problem ── */}
      <section className="py-20 border-t" style={{ borderColor: BORDER }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-16">
            <div>
              <p className="text-xs uppercase tracking-widest font-medium mb-3" style={{ color: AMBER }}>— Part One</p>
              <h2 className="font-display font-medium text-4xl text-white mb-6">Why SkillYou Exists</h2>
              <p className="text-zinc-400 leading-relaxed">
                Learning AI is easy to start and hard to aim. People can find thousands of tools and courses, and still not know which skills belong in their own job.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Too much information", desc: "Thousands of AI tools and courses make it difficult to know where to start." },
                  { title: "No clear direction", desc: "Generic courses do not consider a person's career goal or professional background." },
                  { title: "Learning without application", desc: "Watching tutorials does not automatically become a skill someone can use at work." }
                ].map((prob, i) => (
                  <div key={i} className="p-6 border flex flex-col gap-3" style={{ borderColor: BORDER, background: SURFACE }}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black" style={{ background: AMBER }}>
                      {i + 1}
                    </div>
                    <h4 className="font-medium text-white text-base">{prob.title}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">{prob.desc}</p>
                  </div>
                ))}
              </div>

              {/* Market Problems Table */}
              <div className="mt-4">
                <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">Current Market Landscape</h4>
                <div className="overflow-x-auto border" style={{ borderColor: BORDER }}>
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b" style={{ borderColor: BORDER, background: "rgba(255,255,255,0.02)" }}>
                        <th className="p-4 font-semibold text-white">Market Challenge</th>
                        <th className="p-4 font-semibold text-white">Existing Competitor Solution</th>
                        <th className="p-4 font-semibold text-zinc-400">Limitation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: BORDER }}>
                      {[
                        { challenge: "One path for everyone", competitor: "Traditional courses", limit: "The same lessons, regardless of role or starting point" },
                        { challenge: "Random tutorials", competitor: "Open video libraries", limit: "No sequence, and no link back to the person's job" },
                        { challenge: "Passive watching", competitor: "Course platforms", limit: "Progress is measured by videos finished, not work done" },
                        { challenge: "Unstructured progress", competitor: "Self-study", limit: "Hard to see what is learned and what is only planned" }
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                          <td className="p-4 font-medium text-white">{row.challenge}</td>
                          <td className="p-4 text-zinc-400">{row.competitor}</td>
                          <td className="p-4 text-xs text-zinc-500">{row.limit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The Solution ── */}
      <section className="py-20 border-t" style={{ borderColor: BORDER, background: SURFACE }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
            <span className="text-xs uppercase tracking-widest font-bold" style={{ color: PURPLE }}>— Part Two</span>
            <h2 className="font-display font-medium text-4xl md:text-5xl text-white">Introducing SkillYou</h2>
            <p className="text-lg text-zinc-400 leading-relaxed font-light">
              SkillYou is a personal AI skill system. It starts from a career goal, shows the skills that matter for that role, and turns the next 90 days into practice and projects.
            </p>
            <div className="w-16 h-px my-2" style={{ background: PURPLE }} />
            <blockquote className="font-display text-2xl md:text-3xl italic font-light text-white leading-relaxed max-w-2xl">
              "Build your future with AI. Learn the skills that fit the role, then show the work."
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── 3. Product Ecosystem ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 mb-16 text-center md:text-left">
            <p className="text-xs uppercase tracking-widest font-medium" style={{ color: PURPLE }}>— Part Three</p>
            <h2 className="font-display font-medium text-4xl text-white">What the product includes</h2>
            <p className="text-sm text-zinc-500 max-w-md">The live product is built around a career goal, a skill path, and evidence of practice.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {productEcosystem.map((module, i) => (
              <div key={i} className="p-8 border flex flex-col gap-6 transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ borderColor: BORDER, background: SURFACE }}>
                <div className="w-12 h-12 border flex items-center justify-center" style={{ borderColor: `${PURPLE}40`, color: PURPLE }}>
                  <module.Icon className="w-5 h-5" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display font-medium text-xl text-white">{module.title}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {module.features.map((feat, idx) => (
                      <li key={idx} className="flex gap-2 text-xs leading-relaxed text-zinc-400">
                        <CheckCircle className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Career Transition Program ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER, background: "#0A0A0E" }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.5fr] gap-16">
            {/* Left intro to program */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: PURPLE }}>— Core Program</span>
              <h2 className="font-display font-medium text-4xl text-white">From AI beginner to career-ready practice</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                The journey is four steps. The 90-day programme then adds weekly learning, projects, and review.
              </p>
              <div className="p-5 border-l-2 text-white italic text-sm font-medium" style={{ borderColor: PURPLE, background: "rgba(139,92,246,0.05)" }}>
                "Make the next 90 days count: guided learning, three projects, and work you can explain."
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Nontechnical roles can practise research, prompting, and workflow automation. Technical roles can build AI applications. Neither path is a job guarantee.
              </p>
            </div>

            {/* Right Steps list */}
            <div className="flex flex-col gap-px" style={{ background: BORDER }}>
              {transitionSteps.map((stepItem, idx) => (
                <div key={idx} className="p-8 flex gap-6 hover:bg-white/[0.01] transition-colors" style={{ background: BG }}>
                  <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 border h-fit text-[#a78bfa] shrink-0" style={{ borderColor: `${PURPLE}40` }}>
                    {stepItem.step}
                  </span>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h4 className="font-display font-medium text-xl text-white">{stepItem.title}</h4>
                      {stepItem.badge && (
                        <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 bg-green-500/20 text-green-400">
                          {stepItem.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{stepItem.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Transition Service Packages ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-bold" style={{ color: AMBER }}>— Monetization</span>
            <h2 className="font-display font-medium text-4xl text-white mt-3">What someone can try</h2>
            <p className="text-sm text-zinc-500 mt-2">The live site separates a free start from the deeper Career Transformation programme.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Free start",
                price: "Free",
                bullets: ["Create an account", "Share a resume and choose a target role", "Get a short AI growth snapshot", "Starter credits for eligible job tools"],
                highlight: false
              },
              {
                title: "Career Transformation",
                price: "90 days",
                bullets: ["Detailed AI career insights", "Nine weekly learning focuses", "Three AI-related projects with review", "Weekly review agendas and portfolio publishing"],
                highlight: true
              },
              {
                title: "Clear limit",
                price: "No guarantee",
                bullets: ["The programme helps people learn and show practical skills", "Career paths are possibilities to explore", "Jobs and promotions depend on experience, practice, and opportunity"],
                highlight: false
              }
            ].map((pkg, i) => (
              <div key={i} className="p-8 border flex flex-col justify-between relative"
                style={{
                  borderColor: pkg.highlight ? PURPLE : BORDER,
                  background: pkg.highlight ? "linear-gradient(180deg, rgba(139,92,246,0.15) 0%, rgba(17,17,17,0.5) 100%)" : SURFACE
                }}>
                {pkg.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-bold px-3 py-1 bg-[#8B5CF6] text-white">
                    Most Popular
                  </span>
                )}
                <div className="space-y-6">
                  <h3 className="font-display font-medium text-2xl text-white">{pkg.title}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-semibold text-white">{pkg.price}</span>
                    <span className="text-xs text-zinc-500">{pkg.price === "Free" ? "" : pkg.price === "90 days" ? "programme" : ""}</span>
                  </div>
                  <ul className="flex flex-col gap-3 pt-4 border-t" style={{ borderColor: BORDER }}>
                    {pkg.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-2.5 text-xs text-zinc-400">
                        <CheckCircle className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="https://skillyou.in/" target="_blank" rel="noreferrer" className="mt-8">
                  <Button className="w-full rounded-none text-xs uppercase tracking-widest font-bold"
                    style={{
                      background: pkg.highlight ? PURPLE : "transparent",
                      border: pkg.highlight ? "none" : `1px solid ${BORDER}`,
                      color: "white"
                    }}>
                    See on SkillYou
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Why I Started SkillYou ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER, background: SURFACE }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: AMBER }}>— The Story</span>
              <h2 className="font-display font-medium text-4xl text-white">Personal Motivation</h2>
              <div className="space-y-4 text-zinc-400 text-sm leading-relaxed">
                <p>
                  While exploring AI, career development, and education technology, I noticed that people often collect courses without a clear reason for the next skill.
                </p>
                <p>
                  SkillYou is built as a growth copilot: name the role, learn the AI skills that fit it, practise them, and keep evidence of the work.
                </p>
                <p className="font-medium text-white italic">
                  "Your future career will work with AI. The useful question is which skills belong in your own work."
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 border" style={{ borderColor: BORDER, background: BG }}>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">Founder Execution MVP Focus</h4>
              <div className="space-y-4 text-xs text-zinc-500 leading-relaxed">
                <p>
                  The live product starts with a career goal, a skill view, and a next activity. The deeper programme adds weekly learning, projects, and review.
                </p>
                <p>
                  Planned skills stay separate from completed work, so progress is based on what was actually done.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Business Model & Target Customers ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Business Model */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest font-bold" style={{ color: PURPLE }}>— Strategy</span>
                <h2 className="font-display font-medium text-4xl text-white">How access works</h2>
              </div>

              <div className="flex flex-col gap-6">
                {[
                  { title: "Free start", desc: "Create an account, share a resume, choose a target role, and get a short AI growth snapshot plus starter credits." },
                  { title: "Career Transformation", desc: "Detailed insights, the 90-day programme, and member publishing sit behind this programme." },
                  { title: "Role-based practice", desc: "The path changes with the target role, from data and business analysis to marketing, operations, software, and business ownership." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <span className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-black" style={{ background: PURPLE }}>
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-medium text-white text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Target Customers */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest font-bold" style={{ color: AMBER }}>— Segment</span>
                <h2 className="font-display font-medium text-4xl text-white">Target Customers</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Career switchers", desc: "Need a path from current experience to a role that uses AI, without starting from a random course list." },
                  { title: "Working professionals", desc: "Need AI skills that fit the job they already do, such as analysis, documentation, or operations." },
                  { title: "Technical learners", desc: "Need a structured way to build and debug with AI, then show that work in projects." },
                  { title: "Business owners", desc: "Need practical AI use for time, decisions, and everyday work, not a catalogue of tools." }
                ].map((cust, idx) => (
                  <div key={idx} className="p-6 border flex flex-col gap-3" style={{ borderColor: BORDER, background: SURFACE }}>
                    <h4 className="font-medium text-white text-sm">{cust.title}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">{cust.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Competitive & Competitive Table ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER, background: SURFACE }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-16">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: PURPLE }}>— Competitive Intel</span>
              <h2 className="font-display font-medium text-4xl text-white mt-3">Competitive Positioning</h2>
              <p className="text-zinc-400 text-sm leading-relaxed mt-4">
                SkillYou is built around a career goal and applied practice, rather than a catalogue of courses.
              </p>
            </div>

            <div className="overflow-x-auto border" style={{ borderColor: BORDER }}>
              <table className="w-full text-left border-collapse text-sm bg-black/20">
                <thead>
                  <tr className="border-b" style={{ borderColor: BORDER, background: "rgba(255,255,255,0.02)" }}>
                    <th className="p-4 font-semibold text-white">Platform</th>
                    <th className="p-4 font-semibold text-white">Career goal</th>
                    <th className="p-4 font-semibold text-white">AI skill path</th>
                    <th className="p-4 font-semibold text-white">Practice</th>
                    <th className="p-4 font-semibold text-white">Progress evidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: BORDER }}>
                  {[
                    { name: "Course catalogue", guidance: "Limited", ai: "No", gap: "No", roadmap: "No" },
                    { name: "Video library", guidance: "No", ai: "No", gap: "No", roadmap: "No" },
                    { name: "Generic AI course", guidance: "Partial", ai: "Partial", gap: "No", roadmap: "No" },
                    { name: "SkillYou", guidance: "Yes", ai: "Yes", gap: "Yes", roadmap: "Yes", highlight: true }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.01] transition-colors"
                      style={{ background: row.highlight ? "rgba(139,92,246,0.05)" : "transparent" }}>
                      <td className="p-4 font-medium text-white flex items-center gap-2">
                        {row.highlight && <Sparkles className="w-3.5 h-3.5 text-[#a78bfa]" />}
                        {row.name}
                      </td>
                      <td className="p-4 text-zinc-400">{row.guidance}</td>
                      <td className="p-4 text-zinc-400">{row.ai}</td>
                      <td className="p-4 text-zinc-400">{row.gap}</td>
                      <td className="p-4 text-zinc-400 font-medium" style={{ color: row.highlight ? "#a78bfa" : "#888" }}>{row.roadmap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Roadmap & Market ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Go-To-Market */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: AMBER }}>— How it is used</span>
              <h2 className="font-display font-medium text-4xl text-white">The learning loop</h2>
              <div className="flex flex-col gap-6">
                {[
                  { phase: "Start with the role", desc: "A person names the role they want, or the job they already do, and sees the AI skills that fit it." },
                  { phase: "Practise in context", desc: "The path uses activities and projects that look like the person's actual work." },
                  { phase: "Show the evidence", desc: "Completed learning and projects stay separate from plans, so the person can explain what they can do." }
                ].map((gtm, i) => (
                  <div key={i} className="border-l-2 pl-4 py-2" style={{ borderColor: AMBER }}>
                    <h4 className="font-medium text-white text-base mb-1">{gtm.phase}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">{gtm.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Roadmap */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: PURPLE }}>— Programme</span>
              <h2 className="font-display font-medium text-4xl text-white">90-day programme</h2>
              <div className="flex flex-col gap-6">
                {[
                  { ver: "Each month", desc: "Three skill-learning weeks, one project week, and four weekly review agendas." },
                  { ver: "Across 90 days", desc: "Nine learning focuses and three distinct AI-related projects." },
                  { ver: "Each project", desc: "AI in the core workflow, human review, a manual baseline, an evaluation method, and safe data handling." },
                  { ver: "At the end", desc: "A portfolio the person can talk through. This is evidence of practice, not a guaranteed job outcome." }
                ].map((rdm, i) => (
                  <div key={i} className="border-l-2 pl-4 py-2" style={{ borderColor: PURPLE }}>
                    <h4 className="font-medium text-white text-base mb-1">{rdm.ver}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">{rdm.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder Takeaways ── */}
      <section className="py-24 border-t" style={{ borderColor: BORDER, background: SURFACE }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: PURPLE }}>— Takeaways</span>
              <h2 className="font-display font-medium text-4xl text-white">Founder Case Study Learnings</h2>
            </div>
            
            <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
              <p>
                The useful product is a path, not another catalogue. People need to know what to learn for their role, then practise it on work that looks like the job.
              </p>
              <p>
                SkillYou keeps planned skills separate from completed work, and it does not promise a job or a promotion. The outcome depends on practice and opportunity.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {["Product Strategy", "Market Research", "AI Engineering", "SaaS Execution"].map((tag) => (
                <div key={tag} className="p-4 border text-center text-xs font-bold uppercase tracking-wider text-white"
                  style={{ borderColor: BORDER, background: BG }}>
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA / Back to home ── */}
      <section className="py-20 border-t text-center" style={{ borderColor: BORDER }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl">
          <h3 className="font-display font-medium text-3xl text-white mb-6">Explore More Showcase Case Studies</h3>
          <div className="flex justify-center gap-4">
            <Link href="/cryptonice">
              <Button variant="outline" className="border-zinc-800 text-zinc-400 hover:text-white rounded-full px-6 py-5">
                Next: CryptoNice
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/">
              <Button className="rounded-full px-6 py-5" style={{ background: PURPLE }}>
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 border-t" style={{ borderColor: BORDER, background: SURFACE }}>
        <div className="container px-6 md:px-12 mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display text-xl font-medium text-white">VV.</div>
          <div className="text-xs text-center" style={{ color: MUTED }}>
            © {new Date().getFullYear()} Vignesh V — AI Business Analyst · Bengaluru, India
          </div>
          <div className="flex items-center gap-6 text-xs uppercase tracking-widest" style={{ color: MUTED }}>
            <a href="https://linkedin.com/in/vignesh-v-051a001b3" target="_blank" rel="noreferrer" className="hover:text-[#8B5CF6] transition-colors">LinkedIn</a>
            <a href="https://github.com/VigneshsparrowEsh"        target="_blank" rel="noreferrer" className="hover:text-[#8B5CF6] transition-colors">GitHub</a>
            <Link href="/" className="hover:text-[#8B5CF6] transition-colors">Home</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
