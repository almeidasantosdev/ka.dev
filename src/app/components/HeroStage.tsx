import { motion } from "motion/react";
import { useTranslation } from "../../i18n/LanguageContext";
import { BrowserFrame, PhoneFrame } from "./DeviceFrame";

const ease = [0.22, 1, 0.36, 1] as const;

function OpsPanel() {
  const { t } = useTranslation();
  const stage = t.hero.stage;

  return (
    <div className="h-full w-full bg-[#070b14] text-white px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col gap-2.5 sm:gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="ka-display text-[1.05rem] sm:text-lg leading-none">{stage.title}</p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[9px] sm:text-[10px] font-medium tracking-wide text-emerald-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-emerald-300/80 animate-ping opacity-70" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-300" />
          </span>
          {stage.live}
        </span>
      </div>

      <div>
        <p className="ka-eyebrow text-[9px] text-white/40 mb-1.5">{stage.servicesLabel}</p>
        <ul className="grid grid-cols-2 gap-1.5">
          {stage.services.map((service, i) => (
            <motion.li
              key={service.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.4, delay: 0.08 * i, ease }}
              className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
            >
              <span className="text-[11px] sm:text-xs text-white/85 leading-tight">{service.name}</span>
              <span className="inline-flex items-center gap-1 shrink-0 text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {service.status}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.45, delay: 0.28, ease }}
        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2"
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="ka-eyebrow text-[9px] text-white/40">{stage.incidentLabel}</p>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 text-[9px] tracking-wide text-emerald-300">
            {stage.incidentStatus}
          </span>
        </div>
        <p className="text-[11px] sm:text-xs text-white/90 leading-snug mb-1">{stage.incidentTitle}</p>
        <p className="text-[10px] sm:text-[11px] text-white/55 leading-snug">
          <span className="text-white/40">{stage.incidentCauseLabel}: </span>
          {stage.incidentCause}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.45, delay: 0.4, ease }}
        className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-2 min-h-0"
      >
        <p className="ka-eyebrow text-[9px] text-white/40 mb-1.5">{stage.sqlLabel}</p>
        <pre className="font-mono text-[9px] sm:text-[10px] leading-relaxed text-[var(--ka-cobalt)] overflow-x-auto whitespace-pre">
          {stage.sql}
        </pre>
      </motion.div>
    </div>
  );
}

function AiFlow() {
  const { t } = useTranslation();
  const stage = t.hero.stage;

  return (
    <div className="h-full w-full bg-[#060a12] text-white px-3 pt-9 pb-3.5 flex flex-col">
      <p className="ka-eyebrow text-[8px] text-[var(--ka-cobalt)] mb-1">{stage.phoneEyebrow}</p>
      <h3 className="text-[12px] font-semibold leading-tight text-white mb-3">{stage.phoneTitle}</h3>
      <ol className="relative flex-1 space-y-0">
        {stage.steps.map((step, i) => (
          <motion.li
            key={step.label}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.12 * i, ease }}
            className="relative flex gap-2.5 pb-2.5 last:pb-0"
          >
            {i < stage.steps.length - 1 && (
              <span
                aria-hidden
                className="absolute left-[7px] top-[16px] bottom-0 w-px bg-white/12"
              />
            )}
            <span className="relative z-[1] mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[var(--ka-cobalt)] bg-[#060a12] text-[7px] font-semibold text-[var(--ka-cobalt)]">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold leading-tight text-white/95">{step.label}</p>
              <p className="mt-0.5 text-[9px] leading-snug text-white/50">{step.detail}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function HeroStage() {
  const { t } = useTranslation();

  return (
    <div className="relative pb-24 lg:pb-4">
      <div className="ka-media-reveal lg:mr-[13.5rem]">
        <BrowserFrame url={t.hero.stage.browserUrl}>
          <OpsPanel />
        </BrowserFrame>
      </div>

      <motion.div
        className="absolute z-10 right-0 -bottom-16 w-fit drop-shadow-[0_0_40px_rgba(43,91,255,0.35)] lg:right-0 lg:bottom-auto lg:top-[16%]"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.2, ease }}
      >
        <PhoneFrame className="ka-phone--hero rotate-[-5deg] lg:rotate-[-6deg]">
          <AiFlow />
        </PhoneFrame>
      </motion.div>
    </div>
  );
}
