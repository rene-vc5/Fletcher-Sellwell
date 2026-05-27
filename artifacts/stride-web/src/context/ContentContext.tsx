import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface ServiceItem {
  track: string;
  title: string;
  for: string;
  description: string;
  bullets: string[];
}

export interface StepItem {
  step: string;
  title: string;
  desc: string;
}

export interface EngagementItem {
  label: string;
  title: string;
  duration: string;
  ideal: string;
  includes: string[];
  highlight: boolean;
}

export interface ContactPoint {
  label: string;
  desc: string;
}

export interface SiteContent {
  hero: {
    tag1: string;
    tag2: string;
    headline: string;
    description: string;
    builtForLabel: string;
    builtForDesc: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  services: {
    eyebrow: string;
    headline: string;
    description: string;
    items: ServiceItem[];
    bottomNote: string;
    bottomCta: string;
  };
  howWeWork: {
    eyebrow: string;
    headline: string;
    description: string;
    panelEyebrow: string;
    panelHeadline: string;
    panelTag: string;
    panelDescription: string;
    panelItems: string[];
    panelNote: string;
    steps: StepItem[];
  };
  engagements: {
    eyebrow: string;
    headline: string;
    description: string;
    items: EngagementItem[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    ctaLabel: string;
    points: ContactPoint[];
  };
  navbar: {
    ctaLabel: string;
    links: { name: string; href: string }[];
  };
  footer: {
    copyright: string;
  };
}

export const defaultContent: SiteContent = {
  hero: {
    tag1: "Fractional CMO & CRO for VC-backed growth",
    tag2: "Scalable GTM without full-time overhead",
    headline: "We build repeatable revenue machines for teams that can actually execute.",
    description:
      "Fletcher Sellwell partners with venture-backed companies to design the marketing and sales engines that investors expect and operators can run — without adding headcount you are not ready for.",
    builtForLabel: "Built for VC portfolio companies:",
    builtForDesc: "seed to Series C, B2B SaaS, data, and product-led businesses.",
    ctaPrimary: "Schedule a 30-min GTM Diagnostic",
    ctaSecondary: "See How We Plug In",
  },
  services: {
    eyebrow: "Offerings",
    headline: "Three ways to work together — across Marketing and Sales & Business Development.",
    description:
      "Every engagement starts from the same premise: your GTM spine must be one connected system, not a collection of channels. We choose the right way to plug in based on where you are.",
    items: [
      {
        track: "Track 01",
        title: "Fractional CMO / CRO",
        for: "For Marketing & Sales",
        description:
          "Senior commercial leadership embedded into your team. We own the GTM strategy, align marketing and sales into one revenue motion, and build the systems that scale — without the full-time executive overhead.",
        bullets: [
          "GTM strategy and execution",
          "Marketing and SDR alignment",
          "Pipeline architecture",
          "Investor-ready revenue narrative",
        ],
      },
      {
        track: "Track 02",
        title: "CMO / CRO Coaching",
        for: "For Marketing & Sales",
        description:
          "Structured coaching for founders and commercial leads who are doing the job but need a sharper operating system. We work weekly on strategy, messaging, team structure, and execution cadence.",
        bullets: [
          "Weekly strategic sessions",
          "Messaging and positioning",
          "Team and hiring playbooks",
          "Go-to-market prioritisation",
        ],
      },
      {
        track: "Track 03",
        title: "Scoped GTM Projects",
        for: "For Marketing & Sales",
        description:
          "Defined-scope engagements with clear deliverables. Ideal when you need a specific problem solved fast — a launch plan, an ICP audit, a sales deck, or a channel strategy — without an ongoing retainer.",
        bullets: [
          "ICP and positioning audits",
          "Launch and campaign planning",
          "Sales collateral and decks",
          "Channel strategy sprints",
        ],
      },
    ],
    bottomNote:
      "Fractional leadership, coaching, and project sprints across CMO and CRO. One partner to align story, pipeline, and process — instead of juggling agencies and lone operators.",
    bottomCta: "Book a Session",
  },
  howWeWork: {
    eyebrow: "Commercial Operating System",
    headline: "90-day spine",
    description: "We turn fragmented campaigns and founder selling into one GTM rhythm across marketing, SDR, and AE. From chaos to cadence — in 90 days.",
    panelEyebrow: "Where We Plug In",
    panelHeadline: "3 service tracks",
    panelTag: "From chaos to cadence",
    panelDescription: "All available for Marketing and for Sales & Business Development.",
    panelItems: ["Fractional leadership", "CMO / CRO coaching", "Scoped GTM projects"],
    panelNote:
      "One partner to align story, pipeline, and process — instead of juggling agencies and lone operators.",
    steps: [
      {
        step: "01",
        title: "Diagnostic Audit",
        desc: "We map your current GTM motion — campaigns, pipeline, messaging, team structure. We find where the friction is and name it clearly before recommending anything.",
      },
      {
        step: "02",
        title: "Build the GTM Spine",
        desc: "We design one connected revenue system across marketing and sales: ICP, positioning, pipeline stages, SDR cadence, and AE handoff — all pulling in the same direction.",
      },
      {
        step: "03",
        title: "Execution & Alignment",
        desc: "We run in the business, not above it. Weekly operating rhythms, campaign execution, team coaching, and real-time decisions — alongside your team.",
      },
      {
        step: "04",
        title: "Cadence & Scale",
        desc: "From chaos to cadence. We turn a fragmented effort into a repeatable revenue machine that investors recognise and operators can sustain without us.",
      },
    ],
  },
  engagements: {
    eyebrow: "Engagements",
    headline: "Built for VC portfolio companies.",
    description:
      "Seed to Series C, B2B SaaS, data, and product-led businesses. Scalable GTM without full-time overhead.",
    items: [
      {
        label: "Most popular",
        title: "Fractional CMO/CRO",
        duration: "3–6 month retainer",
        ideal:
          "Seed to Series B companies that need senior commercial leadership without a full-time hire.",
        includes: [
          "Embedded GTM leadership (CMO or CRO function)",
          "Weekly team operating rhythms",
          "Full-funnel campaign and pipeline ownership",
          "Investor-facing GTM narrative and metrics",
          "Hiring and team structure advisory",
        ],
        highlight: true,
      },
      {
        label: "Ongoing",
        title: "GTM Leadership Coaching",
        duration: "Monthly retainer",
        ideal:
          "Founders or commercial hires stepping into a CMO/CRO role for the first time.",
        includes: [
          "Bi-weekly 1:1 coaching sessions",
          "Positioning and messaging review",
          "Prioritisation and operating cadence",
          "Real-time Slack advisory",
          "Quarterly strategy review",
        ],
        highlight: false,
      },
      {
        label: "Project-based",
        title: "Scoped GTM Sprint",
        duration: "4–8 week project",
        ideal:
          "Companies that need a specific output fast — a launch, an audit, or a sales toolkit.",
        includes: [
          "Clear scope and deliverables upfront",
          "ICP audit and segmentation",
          "Go-to-market launch plans",
          "Sales deck and messaging frameworks",
          "Channel strategy and prioritisation",
        ],
        highlight: false,
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    headline: "Ready to build a repeatable revenue machine?",
    description:
      "Schedule a 30-minute GTM Diagnostic. We'll map where your commercial engine is breaking down and what it would take to fix it — no commitment required.",
    ctaLabel: "Schedule a 30-min GTM Diagnostic",
    points: [
      { label: "Fractional CMO & CRO", desc: "For VC-backed growth" },
      { label: "Scalable GTM", desc: "Without full-time overhead" },
      { label: "One GTM Spine", desc: "Marketing & Sales, aligned" },
      {
        label: "Built for",
        desc: "Seed to Series C, B2B SaaS, data, and product-led businesses",
      },
    ],
  },
  navbar: {
    ctaLabel: "Book a Working Session",
    links: [
      { name: "Services", href: "#services" },
      { name: "How We Work", href: "#how-we-work" },
      { name: "Engagements", href: "#engagements" },
      { name: "Contact", href: "#contact" },
    ],
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Fletcher Sellwell. All rights reserved.`,
  },
};

interface ContentContextValue {
  content: SiteContent;
  updateContent: (updated: SiteContent) => void;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextValue | null>(null);

const STORAGE_KEY = "fs_site_content";

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...defaultContent, ...JSON.parse(saved) };
    } catch {}
    return defaultContent;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {}
  }, [content]);

  const updateContent = (updated: SiteContent) => setContent(updated);
  const resetContent = () => {
    localStorage.removeItem(STORAGE_KEY);
    setContent(defaultContent);
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}
