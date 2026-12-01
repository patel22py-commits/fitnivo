import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Sparkles,
  Clock,
  Calendar,
  CheckCircle2,
  Heart,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Flame,
  Activity,
  AlertTriangle,
  Droplets,
  ShieldAlert
} from 'lucide-react';

const AFFILIATE_BEURER_URL = 'https://link.amazon/B0fAFbQvF';
const AFFILIATE_BEURER_TEXT =
  'Make Period Days More Comfortable! Discover the Beurer EM 50 – The Perfect Blend of Soothing Heat & TENS Technology for Your Self-Care Routine!';

export const PainfulPeriodCrampsPage: React.FC = () => {
  useEffect(() => {
    document.title =
      'Why Are My Period Cramps So Painful? 5 Possible Reasons Women Should Know – FITNIVO';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const reasons = [
    {
      num: '01',
      title: 'High Prostaglandin Levels',
      badge: 'Strong Uterine Contractions',
      icon: Flame,
      description:
        'One common reason for painful period cramps is increased prostaglandin production. Prostaglandins are hormone-like substances that help the uterus contract during menstruation. Higher levels can cause stronger contractions, temporarily reducing blood flow to the uterine muscle and increasing pain.',
      listTitle: 'Common symptoms include:',
      bullets: [
        'Intense lower abdominal cramps.',
        'Lower back pain.',
        'Nausea or diarrhea.',
        'Pain that is strongest during the first days of your period.'
      ],
      note: 'A heating pad, gentle movement, and appropriate pain relief recommended by a healthcare professional may help.',
      showCta: true,
      ctaLabel: 'Soothing Heat & TENS Relief',
      ctaContext: 'Looking for targeted, drug-free comfort on your heaviest cramp days?'
    },
    {
      num: '02',
      title: 'Endometriosis',
      badge: 'Tissue Outside Uterus',
      icon: Activity,
      description:
        'Endometriosis is a condition in which tissue similar to the lining of the uterus grows outside the uterus. It can cause significant menstrual pain that may become worse over time.',
      listTitle: 'Possible signs include:',
      bullets: [
        'Extremely painful periods.',
        'Pelvic pain outside menstruation.',
        'Pain during sex.',
        'Pain with bowel movements or urination, particularly around your period.',
        'Difficulty getting pregnant.'
      ],
      callout:
        'If your cramps regularly interfere with daily activities, talk with a healthcare professional about whether endometriosis could be a possible cause.',
      showCta: false
    },
    {
      num: '03',
      title: 'Uterine Fibroids',
      badge: 'Noncancerous Growths',
      icon: Droplets,
      description:
        'Uterine fibroids are noncancerous growths that develop in or around the uterus. Some women have no symptoms, while others experience heavy bleeding, pelvic pressure, and painful periods.',
      listTitle: 'Watch for these symptoms:',
      bullets: [
        'Heavy or prolonged menstrual bleeding.',
        'Strong menstrual cramps.',
        'Pressure or fullness in the lower abdomen.',
        'Frequent urination.',
        'Lower back discomfort.'
      ],
      note: 'A healthcare professional can evaluate symptoms and recommend appropriate tests if fibroids are suspected.',
      showCta: true,
      ctaLabel: 'Gentle Period Comfort Support',
      ctaContext: 'Pair medical evaluation with relaxing warmth and gentle TENS comfort at home:'
    },
    {
      num: '04',
      title: 'Adenomyosis',
      badge: 'Uterine Wall Thickening',
      icon: Heart,
      description:
        'Adenomyosis occurs when tissue similar to the uterine lining grows into the muscular wall of the uterus. This condition can make the uterus enlarged and cause particularly painful menstruation.',
      listTitle: 'Common symptoms may include:',
      bullets: [
        'Severe menstrual cramps.',
        'Heavy menstrual bleeding.',
        'Pelvic pressure.',
        'Pain during sex.',
        'Period pain that becomes progressively worse.'
      ],
      callout:
        'If your periods are becoming increasingly painful or unusually heavy, consider discussing these changes with your doctor.',
      showCta: false
    },
    {
      num: '05',
      title: 'Pelvic Inflammatory Disease (PID)',
      badge: 'Reproductive Infection',
      icon: ShieldAlert,
      description:
        'Pelvic inflammatory disease is an infection involving the female reproductive organs, often associated with sexually transmitted infections. It can cause pelvic pain that may become more noticeable during menstruation or sex.',
      listTitle: 'Possible warning signs include:',
      bullets: [
        'Lower abdominal or pelvic pain.',
        'Unusual vaginal discharge.',
        'Fever or chills.',
        'Pain during sex.',
        'Bleeding between periods.'
      ],
      callout:
        'PID needs medical evaluation and treatment. If you experience pelvic pain with fever, unusual discharge, or other concerning symptoms, seek medical care promptly.',
      showCta: true,
      ctaLabel: 'Everyday Period Care',
      ctaContext: 'For standard menstrual discomfort alongside your routine care:'
    }
  ];

  const redFlags = [
    'Your cramps prevent you from working, studying, or completing daily activities.',
    'Your period pain suddenly becomes worse.',
    'Pain continues outside your menstrual period.',
    'You experience unusually heavy bleeding.',
    'You have pain during sex or bowel movements.',
    'Regular pain relief does not help.'
  ];

  const managementTips = [
    'Apply a warm heating pad to your lower abdomen.',
    'Try gentle walking or stretching.',
    'Drink enough water.',
    'Prioritize sleep and rest.',
    'Track your menstrual cycle and pain symptoms.',
    'Ask your healthcare professional whether an anti-inflammatory pain reliever is suitable for you.'
  ];

  return (
    <article className="min-h-screen pb-16 sm:pb-24">
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary py-8 sm:py-12 border-b border-brand-sage-200/80 dark:border-brand-sage-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            items={[
              { label: "Women's Health", path: '/womens-health' },
              {
                label: 'Period Health & Cycle Wellness',
                path: '/womens-health/period-health-cycle-wellness'
              },
              { label: 'Why Are My Period Cramps So Painful?' }
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lightPrimary/15 dark:bg-brand-darkPrimary/15 text-brand-lightPrimary dark:text-brand-darkPrimary text-xs font-bold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Period Health &amp; Cycle Wellness</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200/80 dark:border-emerald-800/80">
              <ShieldCheck className="w-3 h-3" />
              <span>Evidence-Informed Guide</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Clock className="w-3.5 h-3.5" />
              <span>6 min read</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Calendar className="w-3.5 h-3.5" />
              <span>Published 2026</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight tracking-tight">
            Why Are My Period Cramps So Painful? 5 Possible Reasons Women Should Know
          </h1>

          <p className="text-base sm:text-lg text-brand-lightText/85 dark:text-brand-darkMuted font-sans leading-relaxed">
            Do your period cramps feel so painful that even getting out of bed becomes difficult? You&apos;re not alone. Many women experience menstrual cramps every month, but sometimes the pain can feel much stronger than usual. While mild cramps are common, severe or worsening period pain should never be ignored.
          </p>

          <div className="flex items-center gap-3 pt-2 text-xs text-brand-sage-700 dark:text-brand-darkMuted">
            <div className="w-8 h-8 rounded-full bg-brand-lightPrimary text-white flex items-center justify-center font-bold text-xs shadow-sm">
              FN
            </div>
            <div>
              <p className="font-bold text-brand-lightText dark:text-brand-darkText">
                FITNIVO Women&apos;s Health Desk
              </p>
              <p className="text-[11px] text-brand-sage-600 dark:text-brand-darkMuted">
                Menstrual Pain &amp; Pelvic Health Review
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Top Infographic Poster (Placed at the top of the blog post) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="rounded-3xl overflow-hidden bg-white dark:bg-brand-darkCard border-2 border-brand-lightSecondary/30 dark:border-brand-sage-800 shadow-soft-lg group">
          <div className="p-3 sm:p-4 bg-brand-lightSecondary/10 dark:bg-brand-sage-900/40 border-b border-brand-sage-200/80 dark:border-brand-sage-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/fitnivo-icon.png" alt="FITNIVO" className="w-4 h-4 object-contain" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                Why Are My Period Cramps So Painful? — Visual Infographic
              </span>
            </div>
            <span className="text-[11px] font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 px-2.5 py-0.5 rounded-full">
              Infographic Guide
            </span>
          </div>

          <div className="relative bg-brand-sage-50/50 dark:bg-brand-darkBgSecondary flex items-center justify-center p-3 sm:p-6">
            <img
              src="/why-are-my-period-cramps-so-painful.jpg"
              alt="Why Are My Period Cramps So Painful? Common Reasons & Simple Ways to Ease Cramps - Infographic by FITNIVO"
              className="w-full max-w-xl mx-auto rounded-2xl shadow-md object-contain hover:scale-[1.01] transition-transform duration-300"
              loading="eager"
            />
          </div>

          <div className="p-4 sm:p-5 bg-white dark:bg-brand-darkCard text-center sm:flex sm:items-center sm:justify-between gap-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
            <p className="text-xs text-brand-lightText/70 dark:text-brand-darkMuted italic text-left">
              Visual summary: Prostaglandins, endometriosis, fibroids, hormonal shifts, and soothing comfort strategies.
            </p>
            <Link
              to="/womens-health/period-health-cycle-wellness"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs font-bold tracking-wide transition-all shadow-sm shrink-0 mt-3 sm:mt-0"
            >
              <span>Explore Cycle Wellness</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Blog Body Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10 sm:space-y-14">
        
        {/* Intro Highlight */}
        <section className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
          <p>
            Period cramps happen when the uterus contracts to shed its lining. However, several physiological and medical factors can make these contractions feel dramatically sharper and more painful.
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border-l-4 border-brand-lightPrimary dark:border-brand-darkPrimary my-4">
            <p className="font-serif italic text-base sm:text-lg text-brand-lightPrimary dark:text-brand-darkPrimary font-bold">
              &ldquo;Painful periods are common, but extremely painful cramps should never simply be brushed aside as &lsquo;normal.&rsquo;&rdquo;
            </p>
          </div>

          <p>
            Let&apos;s explore <strong>5 possible reasons why your period cramps are so painful</strong> and when you should consider speaking with a healthcare professional.
          </p>
        </section>

        {/* 5 Reasons Detailed Cards */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
              Root Cause Breakdown
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightText dark:text-brand-darkText">
              5 Possible Reasons Behind Severe Period Cramps
            </h2>
          </div>

          <div className="space-y-6">
            {reasons.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                        {item.num}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-lightText dark:text-brand-darkText">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <IconComp className="w-3 h-3" />
                      <span>{item.badge}</span>
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
                    {item.description}
                  </p>

                  {item.bullets && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                        {item.listTitle}
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
                        {item.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.note && (
                    <p className="text-xs sm:text-sm text-brand-lightText/80 dark:text-brand-darkMuted italic">
                      {item.note}
                    </p>
                  )}

                  {item.callout && (
                    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-300">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <p>{item.callout}</p>
                    </div>
                  )}

                  {/* Affiliate CTA Card */}
                  {item.showCta && (
                    <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-brand-lightSecondary/15 via-brand-sage-50/70 to-brand-lightPrimary/10 dark:from-brand-sage-900/30 dark:to-brand-darkBgSecondary border border-brand-lightSecondary/30 dark:border-brand-sage-800 flex flex-col gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-brand-lightPrimary dark:text-brand-darkPrimary">
                          <Sparkles className="w-4 h-4 shrink-0 text-brand-lightSecondary" />
                          <span>{item.ctaLabel}</span>
                        </div>
                        <p className="text-xs text-brand-lightText/80 dark:text-brand-darkMuted">
                          {item.ctaContext}
                        </p>
                      </div>
                      <a
                        href={AFFILIATE_BEURER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs font-bold transition-all shadow-sm hover:shadow text-center w-full sm:w-auto self-start"
                      >
                        <span>{AFFILIATE_BEURER_TEXT}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* When Are Period Cramps Too Painful to Ignore? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-amber-50/60 dark:bg-amber-950/20 border-2 border-amber-200/80 dark:border-amber-900/40 shadow-soft space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <AlertTriangle className="w-4 h-4" />
            <span>When to See a Doctor</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200">
            When Are Period Cramps Too Painful to Ignore?
          </h3>

          <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-300 leading-relaxed">
            Period discomfort is common, but severe pain is not something you should simply tolerate. Speak with a healthcare professional if:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
            {redFlags.map((redFlag, idx) => (
              <li
                key={idx}
                className="p-3 rounded-xl bg-white/90 dark:bg-brand-darkCard/90 border border-amber-200 dark:border-amber-800/60 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>{redFlag}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 rounded-xl bg-amber-100/90 dark:bg-amber-900/40 text-xs sm:text-sm text-amber-950 dark:text-amber-200 font-semibold flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <span>
              <strong>Urgent Medical Attention:</strong> Seek urgent medical care for sudden severe pelvic pain, fainting, or severe pain with fever. If pregnancy is possible and you have pelvic pain or bleeding, get prompt medical evaluation.
            </span>
          </div>
        </section>

        {/* Simple Ways to Manage Period Cramps */}
        <section className="p-6 sm:p-8 rounded-3xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
            <Heart className="w-4 h-4 fill-current" />
            <span>Self-Care Routine</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
            Simple Ways to Manage Period Cramps
          </h3>

          <p className="text-xs sm:text-sm text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            A few everyday habits may help ease menstrual discomfort:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {managementTips.map((tip, idx) => (
              <li
                key={idx}
                className="p-3.5 rounded-2xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/60 dark:border-brand-sage-800 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-brand-sage-700 dark:text-brand-darkMuted italic">
            Remember, these steps may help manage symptoms, but they do not treat underlying conditions such as endometriosis or fibroids.
          </p>
        </section>

        {/* Final Thoughts 💗 */}
        <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-brand-sage-100/90 via-white to-brand-sage-50/80 dark:from-brand-darkBgSecondary dark:via-brand-darkCard dark:to-brand-darkBg border-2 border-brand-lightPrimary/20 dark:border-brand-darkPrimary/30 shadow-soft-lg space-y-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-brand-lightPrimary text-white text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Final Thoughts 💗</span>
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight">
            Prioritize Comfort &amp; Listen to Your Body
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
            <p>
              Painful periods are common, but extremely painful cramps should not be considered a normal part of being a woman. High prostaglandin levels, endometriosis, uterine fibroids, adenomyosis, and pelvic inflammatory disease are five possible reasons behind significant menstrual pain.
            </p>
            <p>
              Pay attention to your symptoms, track changes in your cycle, and don&apos;t hesitate to seek medical advice.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/90 dark:bg-brand-darkCard/90 border border-brand-sage-200/80 dark:border-brand-sage-800 text-center space-y-2">
            <p className="font-serif italic text-base sm:text-lg text-brand-lightPrimary dark:text-brand-darkPrimary font-bold">
              &ldquo;Your period pain deserves attention. Listen to your body, understand the signs, and prioritize your health!&rdquo;
            </p>
          </div>

          {/* Affiliate Link 4: Closing Banner */}
          <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-brand-lightPrimary to-brand-lightSecondary text-white text-center sm:text-left flex flex-col gap-4 shadow-soft">
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full text-white inline-block">
                Soothing Self-Care Upgrade
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-white pt-1">
                Bring Comfort Back to Your Period Days
              </h4>
              <p className="text-xs sm:text-sm text-white/90 max-w-2xl">
                Combine gentle therapeutic warmth with targeted TENS relaxation to soothe menstrual discomfort right from home.
              </p>
            </div>
            <a
              href={AFFILIATE_BEURER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-brand-lightPrimary hover:bg-brand-sage-100 font-bold text-xs sm:text-sm shadow-md transition-all text-center self-center sm:self-start"
            >
              <span>{AFFILIATE_BEURER_TEXT}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </section>

        {/* Disclosures & Note */}
        <section className="space-y-4 pt-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
          <div className="p-5 rounded-2xl bg-brand-sage-50/60 dark:bg-brand-darkBgSecondary/60 border border-brand-sage-200/60 dark:border-brand-sage-800 text-xs text-brand-sage-700 dark:text-brand-darkMuted leading-relaxed space-y-2">
            <p>
              <strong>Health Disclaimer:</strong> This article is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
            </p>
            <p>
              <strong>Affiliate Disclosure:</strong> This article may contain affiliate links. As an Amazon Associate, we earn from qualifying purchases at no additional cost to you.
            </p>
          </div>
        </section>

        {/* Explore More in Cycle Wellness */}
        <section className="pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border border-brand-sage-200/80 dark:border-brand-sage-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                Period Health Pillar
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-lightText dark:text-brand-darkText">
                Explore More in Period Health &amp; Cycle Wellness
              </h4>
              <p className="text-xs sm:text-sm text-brand-lightText/70 dark:text-brand-darkMuted">
                Discover cycle phase syncing, period symptom tracking, and hormonal harmony guides.
              </p>
            </div>
            <Link
              to="/womens-health/period-health-cycle-wellness"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs sm:text-sm font-bold tracking-wide transition-colors shrink-0 shadow-sm"
            >
              <span>Back to Cycle Wellness Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>
    </article>
  );
};

export default PainfulPeriodCrampsPage;
