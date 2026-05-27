import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useContent } from "@/context/ContentContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export function ServicesSection() {
  const { content } = useContent();
  const s = content.services;

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="stride-container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#E8612D]">
            {s.eyebrow}
          </span>
          <h2 className="text-[36px] md:text-[52px] font-heading font-extrabold tracking-[-0.02em] text-[#1A1A1A] leading-[1.1] mt-3 mb-4 max-w-3xl">
            {s.headline}
          </h2>
          <div className="w-16 h-1 bg-[#E8612D]"></div>
          <p className="text-[18px] text-[#6B7280] leading-[1.6] mt-6 max-w-2xl">
            {s.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {s.items.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }
              }}
              className="border border-[#E5E7EB] rounded-[8px] p-8 flex flex-col transition-all duration-300 hover:border-[#1B4332] hover:-translate-y-1 hover:bg-[#F5F5F3]"
            >
              <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#E8612D] mb-1">{item.track}</span>
              <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#52796F] mb-5">{item.for}</span>
              <h3 className="text-[22px] font-heading font-bold text-[#1A1A1A] mb-4 leading-tight">{item.title}</h3>
              <p className="text-[#6B7280] leading-[1.7] text-[15px] mb-6">{item.description}</p>
              <ul className="space-y-2 mt-auto">
                {item.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2 text-[14px] text-[#1A1A1A]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E8612D] shrink-0"></span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-12 p-8 bg-[#F5F5F3] rounded-[8px] border border-[#E5E7EB] flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#52796F]">Marketing &amp; Sales, One GTM Spine</span>
            <p className="text-[#1A1A1A] font-medium mt-1 max-w-xl">{s.bottomNote}</p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center shrink-0 gap-2 px-6 py-3 bg-[#E8612D] text-white font-bold text-[13px] uppercase tracking-[0.08em] rounded-[4px] hover:bg-[#d65525] transition-colors"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
          >
            {s.bottomCta} <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
