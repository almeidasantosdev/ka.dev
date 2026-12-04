import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "../../i18n/LanguageContext";

export function AiPipeline() {
  const { t } = useTranslation();
  const { ai } = t;

  return (
    <section id="ia" className="relative">
      <div className="ka-container px-5 md:px-0 pt-[clamp(3rem,8vw,5rem)] pb-[clamp(3rem,8vw,5rem)]">
        <motion.div
          data-scene="ia"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14 max-w-3xl"
        >
          <p className="ka-eyebrow mb-4 text-[var(--ka-cobalt)]">{ai.eyebrow}</p>
          <h2 className="ka-display text-[clamp(2.2rem,5.5vw,4rem)] text-white mb-4">
            {ai.title}
          </h2>
          <p className="text-white/55 text-base md:text-lg leading-relaxed">{ai.subtitle}</p>
        </motion.div>

        <ol className="grid gap-3 md:gap-4 md:grid-cols-2 lg:grid-cols-5" data-scene="ia">
          {ai.steps.map((step, i) => (
            <motion.li
              key={step.label}
              className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <p className="ka-eyebrow text-[10px] text-[var(--ka-cobalt)] mb-3">
                {ai.stepLabel} {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="ka-display text-xl text-white mb-2">{step.label}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{step.detail}</p>
              {i < ai.steps.length - 1 && (
                <span
                  aria-hidden
                  className="hidden lg:block absolute top-1/2 -right-[0.9rem] z-10 h-px w-3 bg-[var(--ka-cobalt)]/70"
                />
              )}
            </motion.li>
          ))}
        </ol>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-white/10 bg-black/30 p-5 md:p-6">
            <p className="ka-eyebrow text-[10px] text-white/40 mb-4">{ai.resilienceTitle}</p>
            <ul className="flex flex-wrap gap-2">
              {ai.resilience.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs md:text-sm text-white/75"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-dashed border-white/20 p-5 md:p-6">
            <p className="ka-eyebrow text-[10px] text-amber-200/80 mb-3">{ai.roadmapLabel}</p>
            <p className="text-sm md:text-base text-white/70 leading-relaxed">{ai.roadmap}</p>
          </div>
        </div>

        <a
          href="https://github.com/almeidasantosdev/wagoo"
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white"
          data-cursor="hover"
        >
          <span className="border-b border-white/30 group-hover:border-[var(--ka-cobalt)] transition-colors pb-0.5">
            {ai.caseLink}
          </span>
          <ArrowUpRight size={16} className="text-[var(--ka-cobalt)]" />
        </a>
      </div>
    </section>
  );
}
