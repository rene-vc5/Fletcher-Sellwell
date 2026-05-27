import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export function HowWeWork() {
  const { content } = useContent();
  const h = content.howWeWork;

  return (
    <section id="how-we-work" className="py-24 md:py-32 bg-[#1B4332] text-white overflow-hidden">
      <div className="stride-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#C8D8C4]">
              {h.eyebrow}
            </span>
            <h2 className="text-[36px] md:text-[52px] font-heading font-extrabold tracking-[-0.02em] leading-[1.1] mt-3 mb-4">
              {h.headline}
            </h2>
            <div className="w-16 h-1 bg-[#E8612D] mb-6"></div>
            <p className="text-[18px] text-white/70 leading-[1.6] max-w-lg">
              {h.description}
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-white/10 rounded-[16px] p-8 border border-white/10"
          >
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#C8D8C4]">{h.panelEyebrow}</span>
            <h3 className="text-[28px] font-heading font-bold mt-2 mb-4">{h.panelHeadline}</h3>
            <p className="text-white/60 text-[15px] mb-6">{h.panelDescription}</p>
            <ul className="space-y-3">
              {h.panelItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[15px]">
                  <span className="w-2 h-2 rounded-full bg-[#E8612D] shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-white/50 text-[14px] mt-6 italic border-t border-white/10 pt-5">
              {h.panelNote}
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {h.steps.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }
              }}
              className="bg-white/5 border border-white/10 rounded-[8px] p-7 flex flex-col hover:bg-white/10 transition-all duration-300"
            >
              <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#E8612D] mb-4">{item.step}</span>
              <h3 className="text-[19px] font-heading font-bold text-white mb-3 leading-tight">{item.title}</h3>
              <p className="text-white/60 leading-[1.7] text-[14px]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
