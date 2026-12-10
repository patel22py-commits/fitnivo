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
  ArrowRight,
  ExternalLink,
  Moon,
  Activity,
  Droplets,
  Pill,
  Leaf
} from 'lucide-react';

const BRAIN_FORMULA_URL = 'https://39e107mkvbg3kp5ksi2bw3nzat.hop.clickbank.net';
const BRAIN_FORMULA_CTA = 'CLICK HERE TO DISCOVER THE 10-IN-1 BRAIN SUPPORT FORMULA';

export const WomenBrainFogPage: React.FC = () => {
  useEffect(() => {
    document.title =
      'Why Do Women Experience Brain Fog? 5 Possible Reasons You Should Know – FITNIVO';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const reasons = [
    {
      num: '01',
      title: 'Hormonal Changes',
      badge: 'Estrogen & Progesterone',
      icon: Heart,
      description:
        'Changes in estrogen and progesterone during menstrual cycles, pregnancy, and menopause may influence memory, neurotransmitter balance, and concentration.'
    },
    {
      num: '02',
      title: 'Poor Sleep Quality',
      badge: 'Restorative Sleep',
      icon: Moon,
      description:
        'Not getting enough quality sleep can make it harder for your brain to consolidate memories, process information, and stay sharp throughout the day.'
    },
    {
      num: '03',
      title: 'Chronic Stress',
      badge: 'Cortisol & Focus',
      icon: Activity,
      description:
        'Constant psychological and physical stress elevates cortisol levels, which can overwhelm mental bandwidth and affect attention, memory, and cognitive performance.'
    },
    {
      num: '04',
      title: 'Nutritional Deficiencies',
      badge: 'Key Micronutrients',
      icon: Pill,
      description:
        'Low levels of essential nutrients such as vitamin B12 and iron may contribute to persistent fatigue, reduced oxygen transport, and concentration difficulties.'
    },
    {
      num: '05',
      title: 'Lifestyle Habits',
      badge: 'Daily Routines',
      icon: Droplets,
      description:
        'Dehydration, irregular meal timing, blood sugar swings, and limited physical activity may all dampen daily energy and affect overall mental clarity.'
    }
  ];

  const botanicalHighlights = [
    'Saffron extract',
    'Olive leaf extract',
    'Fucoxanthin',
    'Fucoidan',
    'Berberine',
    'Ceylon cinnamon'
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
                label: 'Brain Nutrition & Wellness',
                path: '/womens-health/brain-nutrition-wellness'
              },
              { label: 'Why Do Women Experience Brain Fog?' }
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lightPrimary/15 dark:bg-brand-darkPrimary/15 text-brand-lightPrimary dark:text-brand-darkPrimary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Brain Nutrition &amp; Wellness</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200/80 dark:border-emerald-800/80">
              <ShieldCheck className="w-3 h-3" />
              <span>Cognitive Wellness Guide</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Clock className="w-3.5 h-3.5" />
              <span>5 min read</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Calendar className="w-3.5 h-3.5" />
              <span>Published 2026</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight tracking-tight">
            Why Do Women Experience Brain Fog? 5 Possible Reasons You Should Know
          </h1>

          <p className="text-base sm:text-lg text-brand-lightText/85 dark:text-brand-darkMuted font-sans leading-relaxed">
            Have you ever forgotten someone&apos;s name mid-conversation? Struggled to concentrate, or felt mentally exhausted even after a full night&apos;s sleep? You&apos;re not alone! Many women experience brain fog, a feeling of mental confusion that can affect memory, focus, and everyday productivity.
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
                Cognitive Health &amp; Nutritional Wellness Review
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
                Why Do Women Experience Brain Fog? — Visual Infographic
              </span>
            </div>
            <span className="text-[11px] font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 px-2.5 py-0.5 rounded-full">
              Infographic Guide
            </span>
          </div>

          <div className="relative bg-brand-sage-50/50 dark:bg-brand-darkBgSecondary flex items-center justify-center p-3 sm:p-6">
            <img
              src="/why-do-women-experience-brain-fog.jpg"
              alt="Why Do Women Experience Brain Fog? Common Causes, Signs & Ways to Support a Clearer Mind - Infographic by FITNIVO"
              className="w-full max-w-xl mx-auto rounded-2xl shadow-md object-contain hover:scale-[1.01] transition-transform duration-300"
              loading="eager"
            />
          </div>

          <div className="p-4 sm:p-5 bg-white dark:bg-brand-darkCard text-center sm:flex sm:items-center sm:justify-between gap-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
            <p className="text-xs text-brand-lightText/70 dark:text-brand-darkMuted italic text-left">
              Visual roadmap: Hormonal shifts, sleep quality, stress, nutrient deficiencies, common signs of brain fog, and simple daily habits for a clearer mind.
            </p>
            <Link
              to="/womens-health/brain-nutrition-wellness"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs font-bold tracking-wide transition-all shadow-sm shrink-0 mt-3 sm:mt-0"
            >
              <span>Explore Brain Wellness</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Blog Body Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10 sm:space-y-14">

        {/* Intro Highlight */}
        <section className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
          <div className="p-5 sm:p-6 rounded-2xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border-l-4 border-brand-lightPrimary dark:border-brand-darkPrimary">
            <p className="font-serif italic text-base sm:text-lg text-brand-lightPrimary dark:text-brand-darkPrimary font-bold">
              &ldquo;Brain fog isn&apos;t a personal failing—it&apos;s often your body signaling that hormones, sleep, stress, or nutrition need supportive attention.&rdquo;
            </p>
          </div>
        </section>

        {/* 5 Common Reasons Women Experience Brain Fog */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
              Cognitive Root Causes
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightText dark:text-brand-darkText">
              5 Common Reasons Women Experience Brain Fog
            </h2>
          </div>

          <div className="space-y-5">
            {reasons.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-3"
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
                </div>
              );
            })}
          </div>

          {/* CTA 1 */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-brand-lightSecondary/15 via-brand-sage-50/70 to-brand-lightPrimary/10 dark:from-brand-sage-900/30 dark:to-brand-darkBgSecondary border border-brand-lightSecondary/30 dark:border-brand-sage-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-lightPrimary dark:text-brand-darkPrimary">
                <Sparkles className="w-4 h-4 shrink-0 text-brand-lightSecondary" />
                <span>Targeted Nutritional Support</span>
              </div>
              <p className="text-xs text-brand-lightText/80 dark:text-brand-darkMuted">
                Explore a stimulant-free daily blend designed around memory, focus, and mental clarity.
              </p>
            </div>
            <a
              href={BRAIN_FORMULA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs font-bold tracking-wide transition-all shadow-sm hover:shadow shrink-0 text-center"
            >
              <span>{BRAIN_FORMULA_CTA}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </section>

        {/* Could Your Brain Need More Nutritional Support? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
            <Leaf className="w-4 h-4" />
            <span>Nutritional Brain Wellness</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightText dark:text-brand-darkText">
            Could Your Brain Need More Nutritional Support?
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            <p>
              Your brain depends on proper nutrition to support normal cognitive function. That&apos;s why many women are becoming interested in nutritional approaches to brain wellness.
            </p>
            <p>
              There&apos;s an interesting <strong>10-in-1 brain support formula</strong> designed around ingredients associated with cognitive wellness, memory support, and mental clarity.
            </p>
            <p>
              Its advertised blend includes botanical extracts and other compounds such as:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {botanicalHighlights.map((ingredient) => (
              <div
                key={ingredient}
                className="p-3.5 rounded-2xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/60 dark:border-brand-sage-800 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-brand-lightText dark:text-brand-darkText"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0" />
                <span>{ingredient}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3 text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            <p>
              The formula is marketed as <strong>stimulant-free</strong> and comes in convenient daily tablets.
            </p>
            <p>
              If you&apos;ve been curious about nutritional support for memory and focus, this may be worth exploring.
            </p>
          </div>
        </section>

        {/* Don't Ignore Your Brain Health! */}
        <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-brand-sage-100/90 via-white to-brand-sage-50/80 dark:from-brand-darkBgSecondary dark:via-brand-darkCard dark:to-brand-darkBg border-2 border-brand-lightPrimary/20 dark:border-brand-darkPrimary/30 shadow-soft-lg space-y-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-brand-lightPrimary text-white text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Brain Clarity Action</span>
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight">
            Don&apos;t Ignore Your Brain Health!
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
            <p>
              Imagine discovering a brain wellness formula with <strong>10 carefully selected ingredients</strong> in one daily supplement.
            </p>
            <p>
              Want to discover what&apos;s inside this formula and why it&apos;s getting attention from people interested in brain wellness? Take a closer look at the ingredients, product details, and current offer below.
            </p>
          </div>

          {/* CTA 2 */}
          <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-brand-lightPrimary to-brand-lightSecondary text-white text-center sm:text-left flex flex-col gap-4 shadow-soft">
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full text-white inline-block">
                10-in-1 Cognitive Blend
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white pt-1">
                Explore the Ingredients &amp; Current Offer
              </h3>
              <p className="text-xs sm:text-sm text-white/90 max-w-2xl">
                Your journey toward better brain wellness starts with understanding your options. Explore the details and decide whether this supplement is right for you.
              </p>
            </div>
            <a
              href={BRAIN_FORMULA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-brand-lightPrimary hover:bg-brand-sage-100 font-bold text-xs sm:text-sm shadow-md transition-all text-center self-center sm:self-start"
            >
              <span>{BRAIN_FORMULA_CTA}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </section>

        {/* Disclosures & Note */}
        <section className="space-y-4 pt-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
          <div className="p-5 rounded-2xl bg-brand-sage-50/60 dark:bg-brand-darkBgSecondary/60 border border-brand-sage-200/60 dark:border-brand-sage-800 text-xs text-brand-sage-700 dark:text-brand-darkMuted leading-relaxed space-y-2">
            <p>
              <strong>Note:</strong> Dietary supplements are not intended to diagnose, treat, cure, or prevent any disease. Individual results vary. Consult your healthcare professional before starting a supplement.
            </p>
            <p>
              <strong>Affiliate Disclosure:</strong> This article contains affiliate links. If you purchase through links on this page, FITNIVO may earn a commission at no additional cost to you.
            </p>
          </div>
        </section>

        {/* Explore More in Brain Nutrition & Wellness */}
        <section className="pt-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border border-brand-sage-200/80 dark:border-brand-sage-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                Cognitive Wellness Pillar
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-lightText dark:text-brand-darkText">
                Explore More in Brain Nutrition &amp; Wellness
              </h4>
              <p className="text-xs sm:text-sm text-brand-lightText/70 dark:text-brand-darkMuted">
                Discover neuroprotective fats, micronutrient balance, gut-brain harmony, and daily mental clarity rituals.
              </p>
            </div>
            <Link
              to="/womens-health/brain-nutrition-wellness"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs sm:text-sm font-bold tracking-wide transition-colors shrink-0 shadow-sm"
            >
              <span>Back to Brain Wellness Hub</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>
    </article>
  );
};

export default WomenBrainFogPage;
