import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { HowWeWork } from "@/components/HowWeWork";
import { EngagementsSection } from "@/components/EngagementsSection";
import { ContactSection } from "@/components/ContactSection";
import { useContent } from "@/context/ContentContext";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.18 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Home() {
  const { content } = useContent();
  const h = content.hero;
  const f = content.footer;

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white min-h-screen text-[#1A1A1A] font-sans selection:bg-[#E8612D] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section
        className="relative min-h-[100dvh] flex items-center pt-24 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #8BA3BF 0%, #B8A47C 55%, #D4952E 100%)" }}
      >
        <div className="stride-container relative z-10 w-full py-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 mb-8">
              <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-white/90 bg-white/15 border border-white/25 px-4 py-1.5 rounded-full backdrop-blur-sm">
                {h.tag1}
              </span>
              <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-white/90 bg-white/15 border border-white/25 px-4 py-1.5 rounded-full backdrop-blur-sm">
                {h.tag2}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-[48px] md:text-[68px] lg:text-[76px] font-heading font-black leading-[1.05] tracking-[-0.03em] mb-6 text-white"
            >
              {h.headline}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-[18px] md:text-[20px] text-white/80 max-w-2xl leading-[1.65] mb-4 font-medium"
            >
              {h.description}
            </motion.p>

            <motion.p variants={fadeInUp} className="text-[14px] text-white/60 mb-10 font-medium">
              <span className="font-bold text-white/80">{h.builtForLabel}</span>{" "}
              {h.builtForDesc}
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, "#contact")}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1A1A1A] font-bold text-[13px] uppercase tracking-[0.08em] rounded-[4px] hover:bg-white/90 transition-colors group"
                data-testid="btn-hero-primary"
              >
                {h.ctaPrimary}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#how-we-work"
                onClick={(e) => scrollTo(e, "#how-we-work")}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold text-[13px] uppercase tracking-[0.08em] rounded-[4px] hover:bg-white hover:text-[#1A1A1A] transition-colors"
                data-testid="btn-hero-secondary"
              >
                {h.ctaSecondary}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ServicesSection />
      <HowWeWork />
      <EngagementsSection />
      <ContactSection />

      {/* Footer */}
      <footer className="bg-[#1A1A1A] border-t border-white/10 py-12">
        <div className="stride-container flex flex-col md:flex-row items-center justify-between gap-6">
          <img src="/logo.png" alt="Fletcher Sellwell" className="h-8 w-auto object-contain brightness-0 invert opacity-80" />
          <div className="flex items-center gap-8 text-[#C8D8C4] text-[13px] uppercase tracking-[0.08em] font-medium">
            {content.navbar.links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors"
                onClick={(e) => scrollTo(e, link.href)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="text-[#6B7280] text-[13px]">{f.copyright}</div>
        </div>
      </footer>
    </div>
  );
}
