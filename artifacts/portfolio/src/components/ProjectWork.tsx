import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

const AMBER = "#F5A623";
const BORDER = "rgba(255,255,255,0.08)";
const MUTED = "#6B6B6B";

type Category = "Career" | "Founder tools" | "Markets" | "Business";

type Product = {
  id: string;
  name: string;
  category: Category;
  summary: string;
  audience: string;
  does: string;
  limit: string;
  url: string;
  host: string;
  image: string;
  casePath?: string;
};

const PRODUCTS: Product[] = [
  {
    id: "skillyou",
    name: "SkillYou",
    category: "Career",
    summary: "An AI skill path built around the role a person wants next.",
    audience: "People who want a clear way to learn AI for their current or next role.",
    does: "Sets a career goal, shows current skill levels, and gives a personal 90-day plan with practice activities and projects.",
    limit: "It guides learning and evidence of work. It does not promise a job or a promotion.",
    url: "https://skillyou.in/",
    host: "skillyou.in",
    image: "/projects/skillyou.png",
    casePath: "/skillyou",
  },
  {
    id: "jobharvest",
    name: "JobHarvest",
    category: "Career",
    summary: "A daily shortlist of jobs matched to a résumé, not another endless board.",
    audience: "Job seekers who want a short, ranked list they can actually review.",
    does: "Checks public listings each day, ranks up to ten matches, explains why a role fits, and helps tailor a résumé and track applications.",
    limit: "It does not apply for anyone. The person reviews the role and submits on the employer site.",
    url: "https://jobharvest-rust.vercel.app/#today",
    host: "jobharvest-rust.vercel.app",
    image: "/projects/jobharvest.png",
  },
  {
    id: "proofbuild",
    name: "proof_of_Build",
    category: "Founder tools",
    summary: "Hire builders by reviewing the work they submit for a real challenge.",
    audience: "Founders and builders working in Crypto/Web3, AI, and Robotics.",
    does: "A founder posts a challenge. Builders submit prototypes, repositories, demos, and walkthroughs. The founder shortlists from that evidence.",
    limit: "Posting and review are free. Fees apply only when a milestone is released or a full-time offer is accepted.",
    url: "https://proofbuild.in/",
    host: "proofbuild.in",
    image: "/projects/proofbuild.png",
    casePath: "/proofbuild",
  },
  {
    id: "planz",
    name: "Planz",
    category: "Founder tools",
    summary: "Project boards with an AI partner that proposes the next move and waits.",
    audience: "Founders and teams running a launch, sprint, or multi-step project.",
    does: "Keeps boards, timelines, and calendars together. Planz AI reads the project records and proposes scoped changes, with the reason attached.",
    limit: "The AI changes nothing until a person approves the proposal.",
    url: "https://planok.lovable.app/",
    host: "planok.lovable.app",
    image: "/projects/planz.png",
  },
  {
    id: "youridea",
    name: "Your_idea",
    category: "Founder tools",
    summary: "From a rough idea to a plan a student founder can build and share.",
    audience: "Student founders who need a scored idea and a path to ship it.",
    does: "Generates scored ideas, sharpens them with an AI co-founder, then helps plan, build, and share the work with other founders.",
    limit: "The studio generates, refines, plans, and shares the idea. Building the startup stays with the founder.",
    url: "https://your-idea.lovable.app/",
    host: "your-idea.lovable.app",
    image: "/projects/youridea.png",
  },
  {
    id: "launchfold",
    name: "Launchfold",
    category: "Founder tools",
    summary: "A launch workspace for campaigns, visits, leads, and conversion.",
    audience: "People promoting a product or project and trying to see what brings interest.",
    does: "Stores a project brief, plans campaigns across a calendar, and shows visits, leads, and conversion in one launchpad.",
    limit: "It measures visits and leads from campaigns. The product being launched still lives on its own site.",
    url: "https://launchfold.vercel.app/",
    host: "launchfold.vercel.app",
    image: "/projects/launchfold.png",
  },
  {
    id: "cryptonice",
    name: "CryptoNice",
    category: "Markets",
    summary: "An AI crypto workspace for market research, signals, and paper trading.",
    audience: "People who want crypto analysis in one place, without handing over trading control.",
    does: "Shows live market data, multi-indicator analysis, and AI buy, sell, or hold reasoning, plus a read-only portfolio view.",
    limit: "Access is read-only, and trading stays on paper.",
    url: "https://cryptonice.lovable.app/",
    host: "cryptonice.lovable.app",
    image: "/projects/cryptonice.png",
    casePath: "/cryptonice",
  },
  {
    id: "niftydesk",
    name: "Nifty Desk",
    category: "Markets",
    summary: "A NIFTY workspace for the option chain, research, and a trade journal.",
    audience: "People studying NIFTY options who want the setup, the question, and the decision in one place.",
    does: "Shows the option chain, payoff questions, market research, AI scenario notes, and a journal for reviewing trades.",
    limit: "It does not place orders. Live prices need a FYERS connection, and AI notes are a starting point for research.",
    url: "https://nifty-desk-nine.vercel.app/",
    host: "nifty-desk-nine.vercel.app",
    image: "/projects/niftydesk.png",
  },
  {
    id: "vvmevents",
    name: "VVM Events",
    category: "Business",
    summary: "A booking site for event rentals, decor, sound, and lighting in India.",
    audience: "Families and teams planning weddings, corporate events, and large celebrations.",
    does: "Presents tent and goods supply, sound and lighting, decoration, packages, and a way to check availability.",
    limit: "Visitors can review services and check availability. The events team confirms the booking.",
    url: "https://vvmevents.lovable.app/",
    host: "vvmevents.lovable.app",
    image: "/projects/vvmevents.png",
  },
];

const GROUPS: { id: Category; title: string; blurb: string }[] = [
  {
    id: "Career",
    title: "Career",
    blurb: "Tools that help someone choose a skill path or review a short list of roles.",
  },
  {
    id: "Founder tools",
    title: "Founder tools",
    blurb: "Products for shaping an idea, running the work, launching it, or hiring from evidence.",
  },
  {
    id: "Markets",
    title: "Markets",
    blurb: "Research workspaces for crypto and NIFTY options. Both keep the person in control of any trade.",
  },
  {
    id: "Business",
    title: "Business",
    blurb: "A live site for a real service business, from the offer through to an enquiry.",
  },
];

const ANALYSIS = [
  {
    title: "Heart Attack Prediction",
    kind: "Machine learning",
    problem: "Estimate heart-attack risk from clinical features.",
    method: "Binary classification in Python with a Random Forest model.",
    result: "87% accuracy on the evaluation set.",
    href: "https://github.com/VigneshsparrowEsh/Heart_attack_pred",
    linkLabel: "View on GitHub",
  },
  {
    title: "Customer Retention",
    kind: "MBA capstone",
    problem: "See which e-commerce customers are valuable, loyal, slipping, or already lost.",
    method: "RFM segmentation in Python, with the segments shown in Power BI.",
    result: "Champions 28%, loyal 42%, at risk 18%, lost 12%.",
  },
  {
    title: "Myntra Supply Chain KPI Dashboard",
    kind: "Business intelligence",
    problem: "Give planning and logistics teams a live view of shipment performance.",
    method: "Power BI dashboards for shipment KPIs, delivery SLAs, and fulfilment metrics.",
    result: "Used while tracking 5–8 lakh consignments a day in the Central Control Tower.",
  },
  {
    title: "BSC Client Dashboards",
    kind: "Strategy reporting",
    problem: "Help client teams see ROI and conversion against a Balanced Scorecard.",
    method: "Power BI dashboards aligned to BSC metrics across more than five accounts.",
    result: "Stakeholders could review performance without rebuilding the report each cycle.",
  },
];

const FILTERS: Array<"All" | Category> = ["All", "Career", "Founder tools", "Markets", "Business"];

function UnderstandingRow({ label, text }: { label: string; text: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[7.5rem_1fr] gap-1 sm:gap-4 py-3" style={{ borderTop: `1px solid ${BORDER}` }}>
      <p className="text-[11px] uppercase tracking-widest font-medium pt-0.5" style={{ color: AMBER }}>{label}</p>
      <p className="text-sm leading-relaxed" style={{ color: "#B5B5B5" }}>{text}</p>
    </div>
  );
}

export default function ProjectWork() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const counts = useMemo(() => {
    const next: Record<string, number> = { All: PRODUCTS.length };
    for (const product of PRODUCTS) {
      next[product.category] = (next[product.category] ?? 0) + 1;
    }
    return next;
  }, []);

  const visibleGroups = GROUPS.filter((group) => filter === "All" || group.id === filter);

  return (
    <section id="portfolio" className="py-24" style={{ background: "#111111", borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
      <div className="container px-6 md:px-12 mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-10 reveal-hidden">
          <div>
            <p className="text-xs uppercase tracking-widest font-medium mb-4" style={{ color: AMBER }}>— Work</p>
            <h2 className="font-display font-medium text-4xl md:text-5xl text-white gsap-heading">Selected products</h2>
          </div>
          <p className="text-sm leading-relaxed max-w-md lg:text-right" style={{ color: MUTED }}>
            Nine live products. Each card says who it is for, what it does, and where it stops, so the work is easy to understand before you open it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px mb-10 reveal-hidden" style={{ background: BORDER }}>
          {[
            { step: "01", title: "Who it is for", text: "The person or team with the problem." },
            { step: "02", title: "What it does", text: "The job the product actually performs." },
            { step: "03", title: "Where it stops", text: "The limit, so the claim stays accurate." },
          ].map((item) => (
            <div key={item.step} className="p-5 md:p-6" style={{ background: "#0D0D0D" }}>
              <p className="text-xs tracking-widest mb-3" style={{ color: AMBER }}>{item.step}</p>
              <h3 className="font-display text-2xl text-white mb-2">{item.title}</h3>
              <p className="text-sm" style={{ color: MUTED }}>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-12 reveal-hidden" role="tablist" aria-label="Filter products">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className="px-4 py-2 text-xs uppercase tracking-widest border transition-colors"
                style={{
                  borderColor: active ? `${AMBER}88` : BORDER,
                  color: active ? "#0A0A0A" : "#A3A3A3",
                  background: active ? AMBER : "transparent",
                }}
              >
                {item} <span className="opacity-70">{counts[item]}</span>
              </button>
            );
          })}
        </div>

        <div className="gsap-projects-grid flex flex-col gap-16">
          {visibleGroups.map((group) => {
            const items = PRODUCTS.filter((product) => product.category === group.id);
            return (
              <div key={group.id}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
                  <div>
                    <h3 className="font-display text-3xl text-white mb-2">{group.title}</h3>
                    <p className="text-sm leading-relaxed max-w-2xl" style={{ color: MUTED }}>{group.blurb}</p>
                  </div>
                  <p className="text-xs uppercase tracking-widest" style={{ color: MUTED }}>{items.length} {items.length === 1 ? "product" : "products"}</p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                  {items.map((product) => (
                    <article
                      key={product.id}
                      className="gsap-project-card project-card flex flex-col overflow-hidden"
                      style={{ background: "#0A0A0A", border: `1px solid ${BORDER}` }}
                    >
                      <a href={product.url} target="_blank" rel="noreferrer" className="block overflow-hidden" aria-label={`Open ${product.name}`}>
                        <img
                          src={product.image}
                          alt={`${product.name} homepage`}
                          className="w-full h-52 md:h-60 object-cover object-top"
                          loading="lazy"
                        />
                      </a>
                      <div className="p-6 md:p-7 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <span className="text-[11px] uppercase tracking-widest" style={{ color: AMBER }}>{product.category}</span>
                          <span className="text-[11px] uppercase tracking-widest" style={{ color: MUTED }}>Live</span>
                        </div>
                        <h4 className="font-display text-3xl text-white mb-2">{product.name}</h4>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "#9A9A9A" }}>{product.summary}</p>
                        <UnderstandingRow label="Who it is for" text={product.audience} />
                        <UnderstandingRow label="What it does" text={product.does} />
                        <UnderstandingRow label="Where it stops" text={product.limit} />
                        <div className="flex flex-wrap items-center gap-3 mt-5">
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border transition-colors hover:bg-[#F5A623] hover:text-black hover:border-[#F5A623]"
                            style={{ borderColor: `${AMBER}66`, color: AMBER }}
                          >
                            Visit {product.host}
                            <ArrowUpRight size={14} />
                          </a>
                          {product.casePath ? (
                            <Link
                              href={product.casePath}
                              className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border transition-colors hover:text-white"
                              style={{ borderColor: BORDER, color: "#A3A3A3" }}
                            >
                              Read case study
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-widest font-medium mb-3" style={{ color: AMBER }}>— Analysis work</p>
              <h3 className="font-display text-3xl md:text-4xl text-white">Models, dashboards, and decisions</h3>
            </div>
            <p className="text-sm max-w-sm md:text-right" style={{ color: MUTED }}>
              Work that is not a public product link, shown with the problem, the method, and the result.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: BORDER }}>
            {ANALYSIS.map((item) => (
              <article key={item.title} className="p-6 md:p-8" style={{ background: "#0A0A0A" }}>
                <p className="text-[11px] uppercase tracking-widest mb-3" style={{ color: AMBER }}>{item.kind}</p>
                <h4 className="font-display text-2xl text-white mb-4">{item.title}</h4>
                <UnderstandingRow label="Problem" text={item.problem} />
                <UnderstandingRow label="Method" text={item.method} />
                <UnderstandingRow label="Result" text={item.result} />
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-4 text-xs uppercase tracking-widest" style={{ color: AMBER }}>
                    {item.linkLabel}
                    <ArrowUpRight size={14} />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
