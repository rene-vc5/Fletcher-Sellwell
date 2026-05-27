import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useContent } from "@/context/ContentContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export function ContactSection() {
  const { content } = useContent();
  const c = content.contact;

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#1A1A1A] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E8612D] rounded-full blur-[160px] opacity-15 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1B4332] rounded-full blur-[160px] opacity-30 -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="stride-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#C8D8C4]">
              {c.eyebrow}
            </span>
            <h2 className="text-[40px] md:text-[56px] font-heading font-black tracking-[-0.02em] leading-[1.1] mt-3 mb-6">
              {c.headline}
            </h2>
            <p className="text-[18px] text-white/60 leading-[1.6] mb-10 max-w-lg">
              {c.description}
            </p>
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E8612D] text-white font-bold text-[13px] uppercase tracking-[0.08em] rounded-[4px] hover:bg-[#d65525] transition-colors group"
              data-testid="btn-contact-primary"
            >
              {c.ctaLabel}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="grid grid-cols-1 gap-4"
          >
            {c.points.map((point, i) => (
              <div key={i} className="flex items-start gap-4 p-5 bg-white/5 border border-white/10 rounded-[8px]">
                <span className="w-2 h-2 mt-2 rounded-full bg-[#E8612D] shrink-0"></span>
                <div>
                  <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-white">{point.label}</span>
                  <p className="text-white/50 text-[14px] mt-0.5">{point.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
