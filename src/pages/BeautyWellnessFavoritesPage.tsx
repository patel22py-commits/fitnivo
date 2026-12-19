import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Sparkles,
  Clock,
  Calendar,
  Star,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

interface BeautyPick {
  id: string;
  pickNum: string;
  navLabel: string;
  title: string;
  subtitle: string;
  description: string;
  rating: string;
  image: string;
  imageAlt: string;
  affiliateUrl: string;
}

const BEAUTY_PICKS: BeautyPick[] = [
  {
    id: 'p1',
    pickNum: '01',
    navLabel: 'Toothbrush Bundle',
    title: 'AquaSonic Black Series & Vibe Series Bundle',
    subtitle: 'Electric toothbrush bundle · Black and rose gold',
    description:
      'A two-brush bundle featuring the AquaSonic Black Series and Vibe Series. The supplied image shows charging bases and multiple brush heads. Check the listing for exact bundle contents, brushing modes, charging details, and replacement-head compatibility.',
    rating: '4.7 out of 5 stars',
    image: '/beauty-wellness-favorites/product-1.jpg',
    imageAlt: 'AquaSonic Black Series and rose gold Vibe Series electric toothbrush bundle',
    affiliateUrl: 'https://link.amazon/B076nEe5e'
  },
  {
    id: 'p2',
    pickNum: '02',
    navLabel: 'LED Face Mask',
    title: 'NEWKEY 4D LED Red Light Therapy Mask',
    subtitle: 'LED facial light therapy mask · 450 LED chips',
    description:
      'This plug-in LED face mask is listed with red and blue light options and 450 LED chips. Review the product instructions, intended-use guidance, and safety information before use.',
    rating: '4.3 out of 5 · 3,609 reviews',
    image: '/beauty-wellness-favorites/product-2.jpg',
    imageAlt: 'Woman holding a white LED light therapy face mask',
    affiliateUrl: 'https://link.amazon/B0h9rIEOA'
  },
  {
    id: 'p3',
    pickNum: '03',
    navLabel: 'Concealer',
    title: 'tarte Shape Tape Concealer',
    subtitle: 'Full-coverage soft matte concealer · 16-hour wear claim',
    description:
      'A full-coverage concealer from tarte, described in the listing as a soft matte formula for under-eyes and face. Choose a shade that suits your skin tone and check current shade availability and ingredients.',
    rating: '4.5 out of 5 · 17,638 reviews',
    image: '/beauty-wellness-favorites/product-3.jpg',
    imageAlt: 'Tarte Shape Tape concealer tube with purple and gold packaging',
    affiliateUrl: 'https://link.amazon/B0blwrOAH'
  },
  {
    id: 'p4',
    pickNum: '04',
    navLabel: 'Lash Serum',
    title: 'Grande Cosmetics GrandeLASH-MD Lash Enhancing Serum',
    subtitle: 'Peptide and vitamin-infused lash serum',
    description:
      'GrandeLASH-MD is marketed as a lash-enhancing serum with peptides and vitamins. Review the full ingredient list, directions, warnings, and suitability information before deciding whether to use it.',
    rating: '4.2 out of 5 · 60,980 reviews',
    image: '/beauty-wellness-favorites/product-4.jpg',
    imageAlt: 'GrandeLASH-MD lash enhancing serum product and packaging',
    affiliateUrl: 'https://link.amazon/B0h1QfwbK'
  }
];

export const BeautyWellnessFavoritesPage: React.FC = () => {
  useEffect(() => {
    document.title = '4 Beauty and Wellness Finds Worth Exploring – FITNIVO';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const scrollToPick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="min-h-screen pb-16 sm:pb-24">
      {/* 1. Header Banner & Breadcrumbs */}
      <section className="bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary py-8 sm:py-12 border-b border-brand-sage-200/80 dark:border-brand-sage-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Beauty & Skincare', path: '/beauty' },
              { label: '4 Beauty and Wellness Finds Worth Exploring' }
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lightPrimary/15 dark:bg-brand-darkPrimary/15 text-brand-lightPrimary dark:text-brand-darkPrimary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Everyday Care · Beauty Finds</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200/80 dark:border-emerald-800/80">
              <ShieldCheck className="w-3 h-3" />
              <span>Curated Beauty Edit</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Clock className="w-3.5 h-3.5" />
              <span>5 min read</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-sage-600 dark:text-brand-darkMuted">
              <Calendar className="w-3.5 h-3.5" />
              <span>2026 Edit</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-lightPrimary dark:text-brand-darkText leading-tight tracking-tight">
            4 Beauty and Wellness Finds Worth Exploring
          </h1>

          <p className="text-base sm:text-lg text-brand-lightText/85 dark:text-brand-darkMuted font-sans leading-relaxed max-w-3xl">
            Explore four personal-care picks, from everyday oral care to makeup and beauty tools. Compare the details and visit the product listings for current information.
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {BEAUTY_PICKS.map((pick) => (
              <button
                key={pick.id}
                type="button"
                onClick={() => scrollToPick(pick.id)}
                className="px-3.5 py-1.5 rounded-full bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 text-xs font-semibold text-brand-lightText dark:text-brand-darkText hover:border-brand-lightPrimary hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors shadow-xs"
              >
                {pick.pickNum}. {pick.navLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Product Pick Cards */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8 sm:space-y-10">
        {BEAUTY_PICKS.map((pick, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={pick.id}
              id={pick.id}
              className="scroll-mt-24 rounded-3xl overflow-hidden bg-white dark:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 shadow-soft hover:shadow-soft-lg transition-shadow p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                {/* Product Image (Clickable affiliate link) */}
                <a
                  href={pick.affiliateUrl}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={`md:col-span-5 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary border border-brand-sage-200/60 dark:border-brand-sage-800 min-h-[240px] sm:min-h-[280px] flex items-center justify-center p-4 overflow-hidden group ${
                    isEven ? 'md:order-2' : ''
                  }`}
                >
                  <img
                    src={pick.image}
                    alt={pick.imageAlt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-full max-h-[340px] object-contain rounded-xl group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </a>

                {/* Product Details */}
                <div className={`md:col-span-7 space-y-3.5 ${isEven ? 'md:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 px-3 py-1 rounded-full">
                      Beauty &amp; Wellness Pick {pick.pickNum}
                    </span>
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-200/70 dark:border-amber-800/70">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{pick.rating}</span>
                    </div>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-lightText dark:text-brand-darkText leading-snug">
                    {pick.title}
                  </h2>

                  <p className="text-xs sm:text-sm font-semibold text-brand-sage-700 dark:text-brand-darkPrimary">
                    {pick.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-brand-lightText/85 dark:text-brand-darkMuted leading-relaxed">
                    {pick.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href={pick.affiliateUrl}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm hover:shadow-md"
                    >
                      <ShoppingBag className="w-4 h-4 shrink-0" />
                      <span>Check Price on Amazon</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* Affiliate Disclosure */}
        <section className="space-y-4 pt-2">
          <div className="p-5 sm:p-6 rounded-2xl bg-brand-sage-50/70 dark:bg-brand-darkBgSecondary/70 border border-brand-sage-200/70 dark:border-brand-sage-800 text-xs text-brand-sage-700 dark:text-brand-darkMuted leading-relaxed space-y-2">
            <p>
              <strong>Affiliate Disclosure:</strong> This article contains affiliate links. As an Amazon Associate, the publisher may earn from qualifying purchases at no additional cost to you. Product details and ratings are based on information supplied for this article and may change. Check Amazon for current prices, availability, ingredients, specifications, directions, and safety information. Beauty and personal-care products may not be suitable for everyone.
            </p>
            <p className="italic">
              Beauty and wellness inspiration · Always review product labels and instructions.
            </p>
          </div>
        </section>

        {/* Explore More in Beauty & Skincare */}
        <section className="pt-2">
          <div className="p-6 sm:p-8 rounded-3xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary border border-brand-sage-200/80 dark:border-brand-sage-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-lightPrimary dark:text-brand-darkPrimary">
                Beauty &amp; Skincare Hub
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-lightText dark:text-brand-darkText">
                Explore More in Beauty &amp; Skincare
              </h4>
              <p className="text-xs sm:text-sm text-brand-lightText/70 dark:text-brand-darkMuted">
                Discover LED mask reviews, at-home IPL hair removal guides, skin barrier care, and self-care routines.
              </p>
            </div>
            <Link
              to="/beauty"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-lightPrimary text-white hover:bg-brand-lightSecondary text-xs sm:text-sm font-bold tracking-wide transition-colors shrink-0 shadow-sm"
            >
              <span>Back to Beauty &amp; Skincare</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
};

export default BeautyWellnessFavoritesPage;
