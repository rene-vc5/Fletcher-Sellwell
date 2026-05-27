import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useContent } from "@/context/ContentContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export function EngagementsSection() {
  const { content } = useContent();
  const e = content.engagements;

  return (
    <section id="engagements" className="py-24 md:py-32 bg-[#F5F5F3]">
      <div className="stride-container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#E8612D]">
            {e.eyebrow}
          </span>
          <h2 className="text-[36px] md:text-[52px] font-heading font-extrabold tracking-[-0.02em] text-[#1A1A1A] leading-[1.1] mt-3 mb-4 max-w-3xl">
            {e.headline}
          </h2>
          <div className="w-16 h-1 bg-[#E8612D]"></div>
          <p className="text-[18px] text-[#6B7280] leading-[1.6] mt-6 max-w-2xl">
            {e.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {e.items.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }
              }}
              className={`rounded-[8px] p-8 flex flex-col border transition-all duration-300 ${
                item.highlight
                  ? "bg-[#1B4332] border-[#1B4332] text-white"
                  : "bg-white border-[#E5E7EB] hover:border-[#1B4332] hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className={`text-[12px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full ${
                  item.highlight ? "bg-[#E8612D] text-white" : "bg-[#F5F5F3] text-[#E8612D]"
                }`}>
                  {item.label}
                </span>
                <span className={`text-[12px] font-medium ${item.highlight ? "text-[#C8D8C4]" : "text-[#6B7280]"}`}>
                  {item.duration}
                </span>
              </div>

              <h3 className={`text-[22px] font-heading font-bold mb-3 leading-tight ${item.highlight ? "text-white" : "text-[#1A1A1A]"}`}>
                {item.title}
              </h3>

              <p className={`text-[14px] leading-[1.6] mb-6 ${item.highlight ? "text-white/70" : "text-[#6B7280]"}`}>
                <span className={`font-semibold ${item.highlight ? "text-[#C8D8C4]" : "text-[#52796F]"}`}>Ideal for: </span>
                {item.ideal}
              </p>

              <ul className="space-y-2.5 mt-auto">
                {item.includes.map((inc, j) => (
                  <li key={j} className={`flex items-start gap-2.5 text-[14px] ${item.highlight ? "text-white/80" : "text-[#1A1A1A]"}`}>
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E8612D] shrink-0"></span>
                    {inc}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex items-center gap-2 mt-8 text-[13px] font-bold uppercase tracking-[0.08em] group ${
                  item.highlight ? "text-[#E8612D]" : "text-[#1B4332]"
                }`}
                onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              >
                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
