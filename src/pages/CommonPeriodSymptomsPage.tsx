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
  Droplets,
  Moon,
  Activity,
  Smile,
  AlertTriangle
} from 'lucide-react';

const AFFILIATE_RING_URL = 'https://link.amazon/B06tHMeJb';
const AFFILIATE_RING_TEXT =
  'Understand Your Body, Track Your Cycle, Elevate Your Wellness – All in One Beautiful Ring!';

export const CommonPeriodSymptomsPage: React.FC = () => {
  useEffect(() => {
    document.title =
      "7 Common Period Symptoms Every Woman Should Know 💗 – FITNIVO";
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const symptoms = [
    {
      num: '01',
      title: 'Menstrual Cramps',
      badge: 'Uterine Contractions',
      icon: Flame,
      color: 'from-rose-500/10 to-red-500/10 text-rose-600 dark:text-rose-400',
      description:
        "Period cramps are among the most common menstrual symptoms. They happen when the uterus contracts to shed its lining. You may experience a dull ache or sharp pain in your lower abdomen, sometimes spreading to your lower back or thighs.",
      actionTitle: 'What may help?',
      tips: [
        'Apply a warm heating pad to your lower abdomen to boost pelvic blood flow.',
        'Try gentle stretching, restorative yoga, or light outdoor walking.',
        'Get enough quality rest and prioritize deep breathing to ease muscle tension.',
        'Ask a healthcare professional about suitable pain relief if needed.'
      ],
      showCta: true,
      ctaContext: 'Track nighttime body temperature & recovery trends effortlessly:'
    },
    {
      num: '02',
      title: 'Bloating and Water Retention',
      badge: 'Fluid Shifts',
      icon: Droplets,
      color: 'from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-blue-400',
      description:
        "Do your clothes feel tighter just before your period? Hormonal fluctuations—especially the surge and fall of estrogen and progesterone—can cause temporary fluid retention and abdominal puffiness. Some women also experience slower digestion or sluggish bowel movements during this phase.",
      actionTitle: 'Gentle ways to reduce bloating:',
      tips: [
        'Drink plenty of fresh water throughout the day to support kidney balance.',
        'Stay gently active with light daily movement to stimulate circulation.',
        'Limit excessive salty foods, ultra-processed snacks, and carbonated sodas.',
        'Sip soothing herbal teas such as peppermint, ginger, or chamomile.'
      ],
      showCta: false
    },
    {
      num: '03',
      title: 'Mood Swings and Irritability',
      badge: 'PMS Neurochemistry',
      icon: Smile,
      color: 'from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-purple-400',
      description:
        "Feeling unusually emotional, anxious, or irritated before your period begins? Shifting hormones alter neurotransmitters like serotonin and GABA in the brain, contributing to premenstrual syndrome (PMS) mood variations.",
      actionTitle: 'Practical self-care tips:',
      tips: [
        'Prioritize 7–9 hours of restorative, consistent sleep each night.',
        'Engage in regular moderate physical activity to naturally stimulate endorphins.',
        'Practice daily stress-management rituals: journaling, mindfulness, or quiet reading.',
        'If mood symptoms feel overwhelming or disrupt your daily life, speak with a healthcare provider.'
      ],
      showCta: false
    },
    {
      num: '04',
      title: 'Breast Tenderness',
      badge: 'Hormonal Sensitivity',
      icon: Heart,
      color: 'from-brand-lightPrimary/10 to-brand-lightSecondary/10 text-brand-lightPrimary dark:text-brand-darkPrimary',
      description:
        "Some women notice swollen, sensitive, heavy, or tender breasts in the days leading up to menstruation. This cyclic mastalgia happens because changing estrogen and progesterone levels stimulate breast glandular tissues.",
      actionTitle: 'Comfort recommendations:',
      tips: [
        'Wear a soft, supportive, non-underwire cotton bra day or night.',
        'Temporarily scale back high-impact jumping or bouncing workouts.',
        'Reduce caffeine intake during the premenstrual week if tenderness is pronounced.',
        'Apply a gentle cool or warm compress for soothing relief.'
      ],
      showCta: true,
      ctaContext: 'Want continuous biometric insights into your cycle phases?'
    },
    {
      num: '05',
      title: 'Fatigue and Low Energy',
      badge: 'Metabolic & Sleep Rhythm',
      icon: Moon,
      color: 'from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400',
      description:
        "Feeling unusually drained or exhausted during your cycle? Natural hormonal shifts, luteal-phase sleep disruptions, and menstrual blood loss can all sap your daily vitality.",
      actionTitle: 'Energy restoration steps:',
      tips: [
        'Give yourself permission to slow down and rest during the heaviest flow days.',
        'Eat iron-rich whole foods like leafy greens, lentils, beans, and seeds.',
        'Stay well hydrated with mineral-rich electrolyte water.',
        'If you experience heavy periods alongside persistent tiredness, dizziness, or weakness, ask your doctor to test your ferritin and screen for anemia.'
      ],
      showCta: false
    },
    {
      num: '06',
      title: 'Headaches',
      badge: 'Estrogen Fluctuations',
      icon: Activity,
      color: 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400',
      description:
        "Some women experience headaches right before or during menstruation. Hormonal drops—particularly the rapid decline in estrogen just before bleeding begins—can trigger menstrual headaches or migraines.",
      actionTitle: 'Soothing relief practices:',
      tips: [
        'Stay consistently hydrated with cool water and electrolyte fluids.',
        'Maintain balanced, regular meal times to prevent low blood sugar triggers.',
        'Keep a steady sleep schedule in a dark, quiet bedroom.',
        'If headaches are severe, recurring, or feel different from your usual symptoms, seek clinical medical advice.'
      ],
      showCta: false
    },
    {
      num: '07',
      title: 'Acne and Skin Breakouts',
      badge: 'Sebum & Hormonal Shifts',
      icon: Sparkles,
      color: 'from-rose-500/10 to-pink-500/10 text-rose-600 dark:text-rose-400',
      description:
        "Noticed unexpected pimples around your chin, jawline, or lower cheeks before your period? Progesterone and androgens can stimulate oil (sebum) production during the late luteal phase, leading to clogged pores and localized breakouts.",
      actionTitle: 'Gentle skin tips:',
      tips: [
        'Maintain a gentle, pH-balanced skincare cleansing routine morning and night.',
        'Avoid picking, popping, or aggressively scrubbing active pimples.',
        'Use non-comedogenic, hydrating moisturizers suitable for your skin type.',
        'Wash pillowcases and clean your smartphone screen regularly.'
      ],
      showCta: true,
      ctaContext: 'Sync your skincare & wellness habits with your menstrual cycle:'
    }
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
              { label: '7 Common Period Symptoms Every Woman Should Know' }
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
            7 Common Period Symptoms Every Woman Should Know 💗
          </h1>

          <p className="text-base sm:text-lg text-brand-lightText/85 dark:text-brand-darkMuted font-sans leading-relaxed">
            Your period is more than just a monthly inconvenience. It&apos;s one way your body communicates with you! From cramps and bloating to mood swings and tiredness, menstrual symptoms can affect your everyday life. While some discomfort is common during menstruation, understanding what&apos;s normal and what may need medical attention is essential for every woman.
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
                Menstrual Health &amp; Female Endocrinology Review
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Top Infographic Poster (Instruction: "aur image ko blog ke top me rakhna") */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="rounded-3xl overflow-hidden bg-white dark:bg-brand-darkCard border-2 border-brand-lightSecondary/30 dark:border-brand-sage-800 shadow-soft-lg group">
          <div className="p-3 sm:p-4 bg-brand-lightSecondary/10 dark:bg-brand-sage-900/40 border-b border-brand-sage-200/80 dark:border-brand-sage-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/fitnivo-icon.png" alt="FITNIVO" className="w-4 h-4 object-contain" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                7 Common Period Symptoms Women Should Know — Visual Infographic
              </span>
            </div>
            <span className="text-[11px] font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 px-2.5 py-0.5 rounded-full">
              Infographic Guide
            </span>
          </div>

          {/* Full Top Image Display */}
          <div className="relative bg-brand-sage-50/50 dark:bg-brand-darkBgSecondary flex items-center justify-center p-3 sm:p-6">
            <img
              src="/7-common-period-symptoms-every-woman-should-know.jpg"
              alt="7 Common Period Symptoms Every Woman Should Know - Complete Infographic by FITNIVO"
              className="w-full max-w-xl mx-auto rounded-2xl shadow-md object-contain hover:scale-[1.01] transition-transform duration-300"
              loading="eager"
            />
          </div>

          <div className="p-4 sm:p-5 bg-white dark:bg-brand-darkCard text-center sm:flex sm:items-center sm:justify-between gap-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
            <p className="text-xs text-brand-lightText/70 dark:text-brand-darkMuted italic text-left">
              Visual roadmap: Period cramps, bloating, mood swings, headaches, fatigue, breast tenderness, and food cravings.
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
        
        {/* Intro Highlight Quote */}
        <section className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
          <p>
            Every month, millions of women navigate the physical and emotional shifts that accompany menstruation. While mild discomfort is a natural part of reproductive physiology, severe symptoms shouldn&apos;t be suffered in silence.
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border-l-4 border-brand-lightPrimary dark:border-brand-darkPrimary my-4">
            <p className="font-serif italic text-base sm:text-lg text-brand-lightPrimary dark:text-brand-darkPrimary font-bold">
              &ldquo;Listen to your body. Your period deserves attention, care, and curiosity—not embarrassment!&rdquo;
            </p>
          </div>

          <p>
            Let&apos;s explore <strong>seven common period symptoms every woman should know</strong> and simple, evidence-informed ways to manage each one:
          </p>
        </section>

        {/* 7 Symptoms Detailed Cards */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
              Symptom Guide
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightText dark:text-brand-darkText">
              7 Common Period Symptoms &amp; Practical Relief
            </h2>
          </div>

          <div className="space-y-6">
            {symptoms.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                        {item.num}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-lightText dark:text-brand-darkText flex items-center gap-2">
                        <span>{item.title}</span>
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

                  {item.tips && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                        {item.actionTitle}
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
                        {item.tips.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Strategic Affiliate Callout embedded cleanly under key symptoms */}
                  {item.showCta && (
                    <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-brand-lightSecondary/15 via-brand-sage-50/70 to-brand-lightPrimary/10 dark:from-brand-sage-900/30 dark:to-brand-darkBgSecondary border border-brand-lightSecondary/30 dark:border-brand-sage-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-brand-lightPrimary dark:text-brand-darkPrimary">
                          <Sparkles className="w-4 h-4 shrink-0 text-brand-lightSecondary" />
                          <span>Smart Cycle Tracking Device</span>
                        </div>
                        <p className="text-xs text-brand-lightText/80 dark:text-brand-darkMuted">
                          {item.ctaContext}
                        </p>
                      </div>
                      <a
                        href={AFFILIATE_RING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs font-bold transition-all shadow-sm hover:shadow shrink-0 text-center"
                      >
                        <span>{AFFILIATE_RING_TEXT}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* When Should You Be Concerned? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-amber-50/60 dark:bg-amber-950/20 border-2 border-amber-200/80 dark:border-amber-900/40 shadow-soft space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <AlertTriangle className="w-4 h-4" />
            <span>Clinical Red Flags</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200">
            When Should You Be Concerned?
          </h3>

          <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-300 leading-relaxed">
            Although mild period symptoms are common, certain changes should never be ignored. Speak with a healthcare professional or gynecologist if you experience:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
            {[
              'Extremely painful cramps that affect everyday activities or work.',
              'Bleeding that soaks through a pad or tampon every hour for several consecutive hours.',
              'Periods lasting longer than seven full days.',
              'Unexplained bleeding or spotting between periods.',
              'Sudden, unexplained changes in your usual menstrual cycle rhythm.',
              'Severe persistent fatigue, dizziness, or fainting episodes.'
            ].map((redFlag, idx) => (
              <li
                key={idx}
                className="p-3 rounded-xl bg-white/90 dark:bg-brand-darkCard/90 border border-amber-200 dark:border-amber-800/60 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>{redFlag}</span>
              </li>
            ))}
          </ul>

          <div className="p-3.5 rounded-xl bg-amber-100/90 dark:bg-amber-900/40 text-xs text-amber-950 dark:text-amber-200 font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
            <span>
              <strong>Immediate Attention:</strong> Sudden severe pelvic pain or fainting requires urgent emergency clinical care.
            </span>
          </div>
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
            Every Woman&apos;s Cycle Is Unique
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
            <p>
              Every woman&apos;s menstrual cycle is different. Some experience mild symptoms, while others deal with significant discomfort every month.
            </p>
            <p>
              Understanding your period symptoms can help you recognize changes early, take better care of yourself, and know exactly when to seek trusted medical advice.
            </p>
            <p>
              Consider tracking your cycle, symptoms, flow, and mood each month. Small steps toward understanding your body can make a meaningful difference in your overall women&apos;s health journey.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/90 dark:bg-brand-darkCard/90 border border-brand-sage-200/80 dark:border-brand-sage-800 text-center space-y-2">
            <p className="font-serif italic text-base sm:text-lg text-brand-lightPrimary dark:text-brand-darkPrimary font-bold">
              &ldquo;Listen to your body. Your period deserves attention, not embarrassment!&rdquo;
            </p>
          </div>

          {/* Affiliate Link 4: High-converting Closing Banner */}
          <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-brand-lightPrimary to-brand-lightSecondary text-white text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-soft">
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full text-white inline-block">
                Holistic Cycle Wisdom
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-white pt-1">
                Elevate Your Period &amp; Cycle Wellness
              </h4>
              <p className="text-xs sm:text-sm text-white/90 max-w-xl">
                Track temperature variations, sleep recovery, and cycle phases seamlessly with wearable smart elegance.
              </p>
            </div>
            <a
              href={AFFILIATE_RING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-brand-lightPrimary hover:bg-brand-sage-100 font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 text-center"
            >
              <span>{AFFILIATE_RING_TEXT}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </section>

        {/* Disclosures & Note */}
        <section className="space-y-4 pt-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
          <div className="p-5 rounded-2xl bg-brand-sage-50/60 dark:bg-brand-darkBgSecondary/60 border border-brand-sage-200/60 dark:border-brand-sage-800 text-xs text-brand-sage-700 dark:text-brand-darkMuted leading-relaxed space-y-2">
            <p>
              <strong>Health Disclaimer:</strong> This article is for educational purposes only and is not a substitute for professional medical advice, clinical diagnosis, or individualized treatment. Always seek the advice of your physician or qualified gynecologist with any questions you may have regarding a medical condition.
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
                Learn cycle phase optimization, cramp relief protocols, and hormone harmony routines.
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

export default CommonPeriodSymptomsPage;
