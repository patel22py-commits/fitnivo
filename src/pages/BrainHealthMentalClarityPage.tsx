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
  Apple,
  Leaf,
  AlertCircle,
  Zap
} from 'lucide-react';

const BRAIN_FORMULA_URL = 'https://39e107mkvbg3kp5ksi2bw3nzat.hop.clickbank.net/';

export const BrainHealthMentalClarityPage: React.FC = () => {
  useEffect(() => {
    document.title =
      'Brain Health & Mental Clarity: Simple Ways to Support Your Memory, Focus & Cognitive Wellness – FITNIVO';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const brainFoods = [
    { name: 'Fatty Fish', detail: 'Provides omega-3 fatty acids.' },
    { name: 'Blueberries', detail: 'Contain antioxidant compounds.' },
    { name: 'Walnuts', detail: 'Provide healthy fats and nutrients.' },
    { name: 'Leafy Greens', detail: 'Contain folate and other important nutrients.' },
    { name: 'Eggs', detail: 'Provide choline and vitamin B12.' },
    { name: 'Olive Oil', detail: 'Contains beneficial monounsaturated fats and antioxidant compounds.' }
  ];

  const formulaIngredients = [
    { name: 'Saffron Extract', desc: 'Contains antioxidant compounds that are being researched for their potential effects on mood and cognitive health.' },
    { name: 'Fucoxanthin', desc: 'A natural carotenoid found in certain brown seaweeds.' },
    { name: 'Fucoidan', desc: 'A naturally occurring compound found in brown seaweed.' },
    { name: 'Oleuropein', desc: 'An antioxidant compound found in olive leaves.' },
    { name: 'Berberine HCl', desc: 'A plant-derived compound researched for metabolic health.' },
    { name: 'Ceylon Cinnamon', desc: 'A botanical ingredient traditionally used in wellness practices.' },
    { name: 'Corosolic Acid', desc: 'A naturally occurring compound found in Banaba leaves.' },
    { name: 'Kudzu Flower Extract', desc: 'Contains plant compounds called isoflavones.' },
    { name: 'Morosil', desc: 'A branded Sicilian red orange extract.' }
  ];

  const renderCtaBanner = (
    title: string,
    subtitle: string,
    buttonText: string,
    variant: 'soft' | 'gradient' = 'soft'
  ) => {
    if (variant === 'gradient') {
      return (
        <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-brand-lightPrimary to-brand-lightSecondary text-white text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-soft">
          <div className="space-y-1">
            <span className="text-[11px] font-bold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full text-white inline-block">
              10-in-1 Brain Wellness
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-bold text-white pt-1">{title}</h4>
            <p className="text-xs sm:text-sm text-white/90 max-w-xl">{subtitle}</p>
          </div>
          <a
            href={BRAIN_FORMULA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-brand-lightPrimary hover:bg-brand-sage-100 font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 text-center"
          >
            <span>{buttonText}</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      );
    }

    return (
      <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-brand-lightSecondary/15 via-brand-sage-50/70 to-brand-lightPrimary/10 dark:from-brand-sage-900/30 dark:to-brand-darkBgSecondary border border-brand-lightSecondary/30 dark:border-brand-sage-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-brand-lightPrimary dark:text-brand-darkPrimary">
            <Sparkles className="w-4 h-4 shrink-0 text-brand-lightSecondary" />
            <span>{title}</span>
          </div>
          <p className="text-xs text-brand-lightText/80 dark:text-brand-darkMuted">{subtitle}</p>
        </div>
        <a
          href={BRAIN_FORMULA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs font-bold transition-all shadow-sm hover:shadow shrink-0 text-center"
        >
          <span>{buttonText}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    );
  };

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
              { label: 'Brain Health & Mental Clarity' }
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lightPrimary/15 dark:bg-brand-darkPrimary/15 text-brand-lightPrimary dark:text-brand-darkPrimary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Brain Nutrition &amp; Wellness</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200/80 dark:border-emerald-800/80">
              <ShieldCheck className="w-3 h-3" />
              <span>Memory &amp; Focus Guide</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Clock className="w-3.5 h-3.5" />
              <span>8 min read</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Calendar className="w-3.5 h-3.5" />
              <span>Published 2026</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight tracking-tight">
            Brain Health &amp; Mental Clarity: Simple Ways to Support Your Memory, Focus &amp; Cognitive Wellness
          </h1>

          <p className="text-base sm:text-lg text-brand-lightText/85 dark:text-brand-darkMuted font-sans leading-relaxed">
            Have you ever walked into a room and completely forgotten why you went there? Do you sometimes struggle to concentrate, remember simple things, or feel mentally exhausted even when you haven&apos;t done much? You&apos;re not alone!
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
                Brain Health &amp; Mental Clarity — Visual Infographic
              </span>
            </div>
            <span className="text-[11px] font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 px-2.5 py-0.5 rounded-full">
              Infographic Guide
            </span>
          </div>

          <div className="relative bg-brand-sage-50/50 dark:bg-brand-darkBgSecondary flex items-center justify-center p-3 sm:p-6">
            <img
              src="/brain-health-mental-clarity.jpg"
              alt="Brain Health & Mental Clarity: Simple Ways to Support Your Memory, Focus & Cognitive Wellness - Infographic by FITNIVO"
              className="w-full max-w-xl mx-auto rounded-2xl shadow-md object-contain hover:scale-[1.01] transition-transform duration-300"
              loading="eager"
            />
          </div>

          <div className="p-4 sm:p-5 bg-white dark:bg-brand-darkCard text-center sm:flex sm:items-center sm:justify-between gap-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
            <p className="text-xs text-brand-lightText/70 dark:text-brand-darkMuted italic text-left">
              Visual roadmap: Key benefits of a healthy brain and 9 simple daily ways to boost focus, memory, sleep, and mental energy.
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8 sm:space-y-10">

        {/* Intro Body */}
        <section className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
          <p>
            Brain fog, forgetfulness, poor concentration, and mental fatigue are concerns many adults experience, especially women navigating hormonal changes, busy lifestyles, stress, and sleep challenges.
          </p>
          <p>
            Your brain plays an important role in almost everything you do. From remembering important moments to making everyday decisions, taking care of your brain health deserves attention. Let&apos;s explore some common brain health concerns and simple ways to support your cognitive wellness.
          </p>
        </section>

        {/* Section 1: Why Do Women Experience Brain Fog? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                01
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                Why Do Women Experience Brain Fog?
              </h2>
            </div>
            <Sparkles className="w-5 h-5 text-brand-lightSecondary shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Brain fog can make you feel mentally slow, distracted, or forgetful. Some possible contributing factors include:
          </p>

          <ul className="space-y-2 p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {[
              'Hormonal fluctuations during menstrual cycles and menopause.',
              'Poor sleep quality.',
              'Chronic stress and mental exhaustion.',
              'Nutritional deficiencies.',
              'Dehydration and unhealthy lifestyle habits.'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>Brain fog isn&apos;t a disease itself. Persistent or worsening symptoms deserve medical evaluation to identify the underlying cause.</p>
          </div>

          {renderCtaBanner(
            'Want to Explore Additional Brain Wellness Support?',
            'Discover a nutritional formula featuring 10 ingredients selected for a brain wellness-focused supplement.',
            'CLICK HERE TO DISCOVER THE 10-IN-1 BRAIN SUPPORT FORMULA'
          )}
        </section>

        {/* Section 2: How to Support Memory Naturally */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                02
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                How to Support Memory Naturally
              </h2>
            </div>
            <Zap className="w-5 h-5 text-brand-lightSecondary shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Memory is an essential part of everyday life. Whether you&apos;re remembering appointments, learning something new, or recalling important information, healthy brain habits matter. Here are some habits worth developing:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {[
              'Get consistent, quality sleep.',
              'Stay physically active.',
              'Eat a balanced diet.',
              'Challenge your brain with reading and learning.',
              'Maintain social connections.',
              'Manage everyday stress.'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-sm text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Nutrition also plays a role in normal brain function. Certain nutrients and plant compounds are being researched for their potential cognitive and antioxidant benefits.
          </p>

          {renderCtaBanner(
            'Curious About a 10-in-1 Brain Wellness Formula?',
            'Explore a supplement combining botanical extracts and other ingredients, including saffron, olive leaf extract, and seaweed-derived compounds.',
            'DISCOVER THE INGREDIENTS HERE'
          )}
        </section>

        {/* Section 3: Why Is It So Hard to Concentrate? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                03
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                Why Is It So Hard to Concentrate?
              </h2>
            </div>
            <Activity className="w-5 h-5 text-brand-lightSecondary shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Do you find yourself checking your phone repeatedly, forgetting what you were doing, or struggling to finish simple tasks? Difficulty concentrating can have several causes:
          </p>

          <ul className="space-y-2 p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {[
              'Sleep deprivation.',
              'Stress and anxiety.',
              'Too many distractions.',
              'Poor nutrition.',
              'Certain medications or underlying health conditions.'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-sm text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Try creating a distraction-free workspace, taking short breaks, drinking enough water, and maintaining a consistent sleep schedule.
          </p>

          {renderCtaBanner(
            'Looking for More Ways to Support Your Brain Wellness?',
            'Learn about an advertised 10-in-1 nutritional formula designed with ingredients associated with cognitive wellness.',
            'TAKE A CLOSER LOOK'
          )}
        </section>

        {/* Section 4: Brain Health and Hormonal Changes in Women */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                04
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                Brain Health and Hormonal Changes in Women
              </h2>
            </div>
            <Heart className="w-5 h-5 text-brand-lightPrimary fill-current shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Women experience different hormonal changes throughout their lives. Menstrual cycles, pregnancy, perimenopause, and menopause can sometimes be accompanied by changes in sleep, mood, concentration, and memory. Some helpful lifestyle habits include:
          </p>

          <ul className="space-y-2 p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {[
              'Prioritizing sleep.',
              'Eating nutrient-rich foods.',
              'Staying physically active.',
              'Managing stress.',
              'Discussing persistent cognitive symptoms with a healthcare professional.'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-sm text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Supporting overall health is an important part of supporting brain wellness.
          </p>

          {renderCtaBanner(
            'Interested in Exploring Nutritional Brain Support?',
            'Discover a multi-ingredient supplement featuring botanical compounds researched for different aspects of health and wellness.',
            'CLICK HERE TO EXPLORE THE FORMULA'
          )}
        </section>

        {/* Section 5: Can Poor Sleep Affect Your Brain? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                05
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                Can Poor Sleep Affect Your Brain?
              </h2>
            </div>
            <Moon className="w-5 h-5 text-indigo-500 shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Sleep is essential for memory, learning, attention, and normal brain function. When you consistently get insufficient sleep, you may notice:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {[
              'Difficulty concentrating.',
              'Forgetfulness.',
              'Low energy.',
              'Mental fatigue.',
              'Reduced productivity.'
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-sm text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Try maintaining a regular bedtime, limiting screen time before bed, and creating a relaxing nighttime routine. <strong>Remember, quality sleep is one of the foundations of good brain health.</strong>
          </p>
        </section>

        {/* Section 6: Foods and Nutrients That Support Brain Health */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                06
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                Foods and Nutrients That Support Brain Health
              </h2>
            </div>
            <Apple className="w-5 h-5 text-emerald-500 shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            Your brain needs a variety of nutrients to function properly. Consider including these foods in your balanced diet:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {brainFoods.map((food) => (
              <div
                key={food.name}
                className="p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary border border-brand-sage-200/60 dark:border-brand-sage-800 space-y-1"
              >
                <p className="font-bold text-sm text-brand-lightPrimary dark:text-brand-darkPrimary">{food.name}</p>
                <p className="text-xs text-brand-lightText/80 dark:text-brand-darkMuted">{food.detail}</p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-brand-sage-700 dark:text-brand-darkMuted italic">
            A balanced diet is a good starting point for long-term brain wellness.
          </p>
        </section>

        {/* Section 7: What Is a 10-in-1 Brain Support Supplement? */}
        <section className="p-6 sm:p-8 rounded-3xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                07
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                What Is a 10-in-1 Brain Support Supplement?
              </h2>
            </div>
            <Leaf className="w-5 h-5 text-brand-lightPrimary shrink-0" />
          </div>

          <div className="space-y-3 text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            <p>
              If you&apos;re interested in exploring nutritional supplements for brain wellness, there&apos;s a multi-ingredient formula worth learning about. This formula is advertised as a <strong>10-in-1 brain support supplement</strong>, developed around ingredients associated with memory, mental clarity, focus, and cognitive wellness.
            </p>
            <p>Some of its advertised ingredients include:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {formulaIngredients.map((ing) => (
              <div
                key={ing.name}
                className="p-3.5 rounded-2xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/70 dark:border-brand-sage-800 space-y-1"
              >
                <p className="font-bold text-xs sm:text-sm text-brand-lightPrimary dark:text-brand-darkPrimary">{ing.name}</p>
                <p className="text-[11px] sm:text-xs text-brand-lightText/80 dark:text-brand-darkMuted leading-relaxed">{ing.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-brand-lightText/90 dark:text-brand-darkText font-medium">
            The formula is marketed as stimulant-free and comes in daily tablet form.
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/70 dark:border-brand-sage-800 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
              Why Are People Interested in This Formula?
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
              {[
                'A combination of 10 advertised ingredients.',
                'Botanical and plant-derived compounds.',
                'A brain wellness-focused supplement.',
                'Designed for convenient daily use.',
                'Marketed around memory, focus, and mental clarity support.'
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>
              It&apos;s important to understand that ingredient research does not prove that the finished supplement improves memory or eliminates brain fog. Individual ingredients, dosages, and product quality matter.
            </p>
          </div>

          {renderCtaBanner(
            "Want to Know Which Formula We're Talking About?",
            "You've learned about brain fog, memory, focus, nutrition, and cognitive wellness. Now you can explore the actual supplement, review its ingredient information, and see the current offer for yourself.",
            'DISCOVER THE 10-IN-1 BRAIN SUPPORT FORMULA NOW',
            'gradient'
          )}
        </section>

        {/* Section 8: Simple Daily Habits for Better Brain Wellness */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary flex items-center justify-center font-bold text-sm shrink-0">
                08
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-lightText dark:text-brand-darkText">
                Simple Daily Habits for Better Brain Wellness
              </h2>
            </div>
            <Droplets className="w-5 h-5 text-cyan-500 shrink-0" />
          </div>

          <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
            You don&apos;t need to completely change your lifestyle overnight. Start with these simple habits:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary text-xs sm:text-sm text-brand-lightText/90 dark:text-brand-darkText">
            {[
              'Get 7–9 hours of sleep when appropriate for your needs.',
              'Walk or exercise regularly.',
              'Eat a balanced, nutrient-rich diet.',
              'Stay hydrated.',
              'Read or learn something new.',
              'Take breaks from screens.',
              'Make time for relaxation.',
              'Maintain meaningful social connections.'
            ].map((habit, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-lightPrimary dark:text-brand-darkPrimary shrink-0 mt-0.5" />
                <span>{habit}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs sm:text-sm text-brand-sage-700 dark:text-brand-darkMuted italic">
            Small, consistent habits can make a meaningful difference in your overall health.
          </p>
        </section>

        {/* Final Thoughts */}
        <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-brand-sage-100/90 via-white to-brand-sage-50/80 dark:from-brand-darkBgSecondary dark:via-brand-darkCard dark:to-brand-darkBg border-2 border-brand-lightPrimary/20 dark:border-brand-darkPrimary/30 shadow-soft-lg space-y-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-brand-lightPrimary text-white text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Final Thoughts</span>
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight">
            Make Your Brain Health a Priority
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-brand-lightText/90 dark:text-brand-darkText leading-relaxed">
            <p>
              Your brain deserves the same attention as the rest of your body. Whether you&apos;re experiencing occasional forgetfulness, struggling with concentration, or simply interested in maintaining cognitive wellness, understanding your brain health is a great place to start.
            </p>
            <p>
              Focus on healthy sleep, balanced nutrition, regular exercise, and stress management. And if you&apos;re curious about additional nutritional support, take a closer look at the 10-in-1 brain wellness formula discussed above.
            </p>
          </div>

          {renderCtaBanner(
            "Want to Explore What's Inside?",
            'Discover its ingredients, learn more about the formula, and review the current offer before making your decision.',
            'YES! SHOW ME THE BRAIN SUPPORT FORMULA',
            'gradient'
          )}
        </section>

        {/* Disclosures & Note */}
        <section className="space-y-4 pt-4 border-t border-brand-sage-200/80 dark:border-brand-sage-800">
          <div className="p-5 rounded-2xl bg-brand-sage-50/60 dark:bg-brand-darkBgSecondary/60 border border-brand-sage-200/60 dark:border-brand-sage-800 text-xs text-brand-sage-700 dark:text-brand-darkMuted leading-relaxed space-y-2">
            <p>
              <strong>Medical Disclaimer:</strong> This article is for educational purposes only and is not medical advice. Dietary supplements are not intended to diagnose, treat, cure, or prevent any disease. Consult a qualified healthcare professional before starting a new supplement, particularly if you take medication or have an existing health condition.
            </p>
            <p>
              <strong>Affiliate Disclosure:</strong> This article contains affiliate links. We may earn a commission if you purchase through our links, at no additional cost to you. Our recommendations are not a substitute for professional medical advice.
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

export default BrainHealthMentalClarityPage;
