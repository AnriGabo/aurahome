import React, { useContext, useRef } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import { useCountUp } from '../../../hooks/useCountUp';
import type { TranslationKey } from '../../../types/i18n.types';

// CSS values from styles.css:
// .metrics: padding var(--sp-xl) var(--gutter), background var(--c-dark-2)
// .metrics__grid: grid repeat(3,1fr), gap 0, max-width var(--content)
// .metric: padding 3rem 2rem, border-top 1px solid rgba(255,255,255,0.06), border-right same
// .metric:nth-child(3n): border-right none
// .metric__num: font-serif, clamp(2.8rem,5vw,4.5rem), weight 300, color var(--c-white), letter-spacing -0.02em
// .metric__unit: 0.55em, color var(--c-accent), weight 400, letter-spacing 0.05em, margin-left 0.1em
// .metric__label: 0.75rem, letter-spacing 0.1em, uppercase, color rgba(255,255,255,0.35)
// .metrics .section-label: color rgba(138,115,85,0.75)
// .metrics .section-headline: color var(--c-white)

interface MetricData {
  target:   number;
  decimals: number;
  suffix:   string;
  labelKey: TranslationKey;
  delay:    number;
}

const METRICS: MetricData[] = [
  { target: 80,   decimals: 0, suffix: '%',  labelKey: 'metrics.green'      as TranslationKey, delay: 0   },
  { target: 3,    decimals: 0, suffix: 'm',  labelKey: 'metrics.balcony'    as TranslationKey, delay: 100 },
  { target: 3.5,  decimals: 1, suffix: 'm',  labelKey: 'metrics.ceiling'    as TranslationKey, delay: 200 },
  { target: 0,    decimals: 0, suffix: '',   labelKey: 'metrics.cars'       as TranslationKey, delay: 100 },
  { target: 24,   decimals: 0, suffix: '/7', labelKey: 'metrics.security'   as TranslationKey, delay: 200 },
  { target: 2028, decimals: 0, suffix: '',   labelKey: 'metrics.completion' as TranslationKey, delay: 300 },
];

interface MetricItemProps {
  metric: MetricData;
  t: (key: TranslationKey) => string;
}

const MetricItem: React.FC<MetricItemProps> = ({ metric, t }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const valRef  = useRef<HTMLSpanElement>(null);

  useScrollReveal(cardRef as React.RefObject<Element>, { delay: metric.delay });
  useCountUp(valRef, { target: metric.target, decimals: metric.decimals });

  const delayClass = metric.delay > 0 ? ` reveal--d${metric.delay / 100}` : '';

  return (
    <div ref={cardRef} className={`metric reveal${delayClass}`}>
      <div className="metric__num">
        <span ref={valRef} className="metric__val" aria-live="polite">
          {metric.target.toFixed(metric.decimals)}
        </span>
        {metric.suffix && (
          <span className="metric__unit">{metric.suffix}</span>
        )}
      </div>
      <p className="metric__label">{t(metric.labelKey)}</p>
    </div>
  );
};

const Metrics: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef  = useRef<HTMLHeadingElement>(null);

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });

  return (
    <section id="metrics" className="metrics" aria-labelledby="metrics-heading">
      <div className="metrics__header">
        <p ref={labelRef} className="section-label reveal">
          {t('metrics.label' as TranslationKey)}
        </p>
        <h2
          ref={headRef}
          id="metrics-heading"
          className="section-headline reveal reveal--d1"
          dangerouslySetInnerHTML={{ __html: t('metrics.headline' as TranslationKey) }}
        />
      </div>

      <div className="metrics__grid">
        {METRICS.map((m) => (
          <MetricItem key={m.labelKey} metric={m} t={t} />
        ))}
      </div>
    </section>
  );
};

export default Metrics;
