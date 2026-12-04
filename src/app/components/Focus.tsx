import { motion } from "motion/react";
import { Bot, Database, Wrench } from "lucide-react";
import { useTranslation } from "../../i18n/LanguageContext";

const ICONS: Record<string, typeof Wrench> = {
  ops: Wrench,
  ai: Bot,
  data: Database,
};

export function Focus() {
  const { t } = useTranslation();

  return (
    <section id="atuacao" className="relative">
      <div className="ka-container px-5 md:px-0 pt-[clamp(4.5rem,10vw,7.5rem)] pb-[clamp(3rem,8vw,5rem)]">
        <motion.div
          data-scene="atuacao"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14 max-w-3xl"
        >
          <p className="ka-eyebrow mb-4 text-[var(--ka-cobalt)]">{t.focus.eyebrow}</p>
          <h2 className="ka-display text-[clamp(2.2rem,5.5vw,4rem)] text-white mb-4">
            {t.focus.title}
          </h2>
          <p className="text-white/55 text-base md:text-lg leading-relaxed">
            {t.focus.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {t.focus.cards.map((card, i) => {
            const Icon = ICONS[card.id] ?? Wrench;
            return (
              <motion.article
                key={card.id}
                data-scene="atuacao"
                className="ka-glow-card rounded-3xl p-6 md:p-7 flex flex-col"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--local-x", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--local-y", `${e.clientY - rect.top}px`);
                }}
              >
                <div className="relative z-[1] flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[var(--ka-cobalt)]">
                      <Icon size={18} />
                    </span>
                    <span className="ka-eyebrow text-white/40 text-[10px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="ka-display text-2xl md:text-[1.7rem] text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="ka-eyebrow text-[10px] text-white/40 mb-5 normal-case tracking-wide">
                    {card.kicker}
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {card.items.map((item) => (
                      <li key={item} className="text-sm text-white/65 leading-relaxed flex gap-2">
                        <span className="text-[var(--ka-cobalt)] mt-0.5">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-4 border-t border-white/10 ka-eyebrow text-[10px] text-white/45 normal-case tracking-wide">
                    {card.proof}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
