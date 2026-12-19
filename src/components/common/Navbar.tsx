import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, Heart, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { SearchModal } from './SearchModal';
import { MobileBottomBar } from './MobileBottomBar';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lifestyleDropdownOpen, setLifestyleDropdownOpen] = useState(false);
  const [womensHealthDropdownOpen, setWomensHealthDropdownOpen] = useState(false);
  const [weightLossDropdownOpen, setWeightLossDropdownOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setLifestyleDropdownOpen(false);
    setWomensHealthDropdownOpen(false);
    setWeightLossDropdownOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: "Women's Health", path: '/womens-health' },
    { name: 'Weight Loss', path: '/weight-loss' },
    { name: 'Nutrition', path: '/nutrition' },
    { name: 'Fitness', path: '/fitness' },
    { name: 'Beauty & Skincare', path: '/beauty' },
    { name: 'Hair Care', path: '/hair-care' },
    { name: 'Lifestyle & Wellness', path: '/lifestyle' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 dark:bg-brand-darkBg/95 backdrop-blur-md shadow-sm border-b border-brand-sage-200/80 dark:border-brand-sage-800/80 py-2.5 sm:py-3'
            : 'bg-brand-lightBg/95 dark:bg-brand-darkBg/95 backdrop-blur-sm border-b border-brand-sage-200/60 dark:border-brand-sage-800/60 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            {/* Left: Brand Logo */}
            <div className="shrink-0">
              <Logo size="md" showTagline={!isScrolled} />
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-xs xl:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-sage-100 dark:bg-brand-sage-900/60'
                      : 'text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary hover:bg-brand-sage-50 dark:hover:bg-brand-darkBgSecondary'
                  }`
                }
              >
                Home
              </NavLink>

              {/* Women's Health Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setWomensHealthDropdownOpen(true)}
                onMouseLeave={() => setWomensHealthDropdownOpen(false)}
              >
                <NavLink
                  to="/womens-health"
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-full text-xs xl:text-sm font-semibold transition-colors inline-flex items-center gap-1 ${
                      isActive
                        ? 'text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-sage-100 dark:bg-brand-sage-900/60'
                        : 'text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary hover:bg-brand-sage-50 dark:hover:bg-brand-darkBgSecondary'
                    }`
                  }
                >
                  <span>Women&apos;s Health</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </NavLink>

                {womensHealthDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 pt-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                    <div className="rounded-2xl bg-white dark:bg-brand-darkCard shadow-lg border border-brand-sage-200/80 dark:border-brand-sage-800 p-2 space-y-1.5">
                      <Link
                        to="/womens-health"
                        className="flex items-center justify-between px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                      >
                        <span>Women&apos;s Health Guide</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary">
                          Hub
                        </span>
                      </Link>

                      {/* Period Health & Cycle Wellness Submenu */}
                      <div className="rounded-xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary/60 p-1.5 space-y-1 border border-brand-sage-200/50 dark:border-brand-sage-800/60">
                        <Link
                          to="/womens-health/period-health-cycle-wellness"
                          className="flex items-center justify-between px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                        >
                          <span className="flex items-center gap-1.5">
                            <Heart className="w-3.5 h-3.5 text-brand-lightPrimary fill-current shrink-0" />
                            <span>Period Health &amp; Cycle Wellness</span>
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary">
                            Guide
                          </span>
                        </Link>
                        <Link
                          to="/womens-health/period-health-cycle-wellness/7-common-period-symptoms-every-woman-should-know"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">7 Common Period Symptoms 💗</span>
                        </Link>
                        <Link
                          to="/womens-health/period-health-cycle-wellness/why-are-my-period-cramps-so-painful"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Why Are My Period Cramps So Painful?</span>
                        </Link>
                      </div>

                      {/* Brain Nutrition & Wellness Submenu */}
                      <div className="rounded-xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary/60 p-1.5 space-y-1 border border-brand-sage-200/50 dark:border-brand-sage-800/60">
                        <Link
                          to="/womens-health/brain-nutrition-wellness"
                          className="flex items-center justify-between px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                        >
                          <span className="flex items-center gap-1.5">
                            <Heart className="w-3.5 h-3.5 text-brand-lightPrimary fill-current shrink-0" />
                            <span>Brain Nutrition &amp; Wellness</span>
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary">
                            Guide
                          </span>
                        </Link>
                        <Link
                          to="/womens-health/brain-nutrition-wellness/why-do-women-experience-brain-fog"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Why Do Women Experience Brain Fog?</span>
                        </Link>
                        <Link
                          to="/womens-health/brain-nutrition-wellness/brain-health-mental-clarity"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Brain Health &amp; Mental Clarity</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Weight Loss Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setWeightLossDropdownOpen(true)}
                onMouseLeave={() => setWeightLossDropdownOpen(false)}
              >
                <NavLink
                  to="/weight-loss"
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-full text-xs xl:text-sm font-semibold transition-colors inline-flex items-center gap-1 ${
                      isActive
                        ? 'text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-sage-100 dark:bg-brand-sage-900/60'
                        : 'text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary hover:bg-brand-sage-50 dark:hover:bg-brand-darkBgSecondary'
                    }`
                  }
                >
                  <span>Weight Loss</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </NavLink>

                {weightLossDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 pt-2 animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                    <div className="rounded-2xl bg-white dark:bg-brand-darkCard shadow-lg border border-brand-sage-200/80 dark:border-brand-sage-800 p-2 space-y-1.5">
                      <Link
                        to="/weight-loss"
                        className="flex items-center justify-between px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                      >
                        <span>Weight Loss Guide</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary">
                          Hub
                        </span>
                      </Link>

                      <div className="rounded-xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary/60 p-1.5 space-y-1 border border-brand-sage-200/50 dark:border-brand-sage-800/60">
                        <Link
                          to="/weight-loss/why-am-i-gaining-weight-even-when-i-eat-less"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Why Am I Gaining Weight Eating Less?</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <NavLink
                to="/nutrition"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-xs xl:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-sage-100 dark:bg-brand-sage-900/60'
                      : 'text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary hover:bg-brand-sage-50 dark:hover:bg-brand-darkBgSecondary'
                  }`
                }
              >
                Nutrition
              </NavLink>

              <NavLink
                to="/fitness"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full text-xs xl:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-sage-100 dark:bg-brand-sage-900/60'
                      : 'text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary hover:bg-brand-sage-50 dark:hover:bg-brand-darkBgSecondary'
                  }`
                }
              >
                Fitness
              </NavLink>

              {/* Beauty & Lifestyle Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setLifestyleDropdownOpen(true)}
                onMouseLeave={() => setLifestyleDropdownOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={lifestyleDropdownOpen}
                  className="px-3 py-2 rounded-full text-xs xl:text-sm font-semibold text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary hover:bg-brand-sage-50 dark:hover:bg-brand-darkBgSecondary transition-colors inline-flex items-center gap-1"
                >
                  <span>Beauty &amp; Lifestyle</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </button>

                {lifestyleDropdownOpen && (
                  <div className="absolute top-full right-0 w-64 pt-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="rounded-2xl bg-white dark:bg-brand-darkCard shadow-lg border border-brand-sage-200/80 dark:border-brand-sage-800 p-2 space-y-1">
                      {/* Beauty & Skincare Submenu & Review Blog */}
                      <div className="rounded-xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary/60 p-1.5 space-y-1">
                        <Link
                          to="/beauty"
                          className="flex items-center justify-between px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                        >
                          <span>Beauty &amp; Skincare</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary">
                            Guide
                          </span>
                        </Link>
                        <Link
                          to="/beauty/shark-cryoglow-review-2026"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Shark CryoGlow Review 2026</span>
                        </Link>
                        <Link
                          to="/beauty/ulike-air-10-review-2026"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Ulike Air 10 IPL Review 2026</span>
                        </Link>
                        <Link
                          to="/beauty/beauty-wellness-favorites"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">4 Beauty &amp; Wellness Finds</span>
                        </Link>
                      </div>

                      {/* Hair Care Submenu & Review Blog */}
                      <div className="rounded-xl bg-brand-sage-50/80 dark:bg-brand-darkBgSecondary/60 p-1.5 space-y-1">
                        <Link
                          to="/hair-care"
                          className="flex items-center justify-between px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                        >
                          <span>Hair Care</span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary/10 text-brand-lightPrimary dark:text-brand-darkPrimary">
                            Guide
                          </span>
                        </Link>
                        <Link
                          to="/hair-care/shark-flexstyle-review-2026"
                          className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg text-brand-lightPrimary dark:text-brand-darkPrimary hover:bg-white dark:hover:bg-brand-darkCard font-medium transition-all group"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="truncate">Shark FlexStyle Review 2026</span>
                        </Link>
                      </div>

                      <Link
                        to="/lifestyle"
                        className="block px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl text-brand-lightText dark:text-brand-darkText hover:bg-brand-sage-100 dark:hover:bg-brand-sage-900/50 hover:text-brand-lightPrimary dark:hover:text-brand-darkPrimary transition-colors"
                      >
                        Lifestyle &amp; Wellness
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Search Trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search wellness protocols"
                title="Search wellness protocols"
                className="p-2 sm:p-2.5 rounded-full text-brand-lightText dark:text-brand-darkText hover:bg-brand-sage-100 dark:hover:bg-brand-darkCard transition-colors border border-brand-sage-200/80 dark:border-brand-sage-800"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Dark / Light Mode Toggle */}
              <ThemeToggle />

              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden p-2 sm:p-2.5 rounded-full text-brand-lightText dark:text-brand-darkText hover:bg-brand-sage-100 dark:hover:bg-brand-darkCard border border-brand-sage-200/80 dark:border-brand-sage-800 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-brand-lightPrimary" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer - Positioned OUTSIDE header to escape backdrop-filter containing block */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer content sliding in from right */}
          <div className="relative ml-auto w-full max-w-xs sm:max-w-sm bg-white dark:bg-brand-darkBg shadow-2xl flex flex-col justify-between h-full z-10 overflow-y-auto animate-in slide-in-from-right duration-200 p-5 sm:p-6 pb-20">
            <div className="space-y-4">
              {/* Drawer Top Bar with Brand and Close */}
              <div className="flex items-center justify-between pb-3 border-b border-brand-sage-100 dark:border-brand-sage-800">
                <div onClick={() => setMobileMenuOpen(false)}>
                  <Logo size="md" showTagline={true} />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full bg-brand-sage-100 dark:bg-brand-darkCard text-brand-lightText dark:text-brand-darkText hover:text-brand-lightPrimary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-sage-600 dark:text-brand-darkMuted px-2 flex items-center gap-1.5 mb-1.5">
                  <Heart className="w-3.5 h-3.5 text-brand-lightPrimary" />
                  <span>Wellness Navigation</span>
                </span>
                {navLinks.map((link) => (
                  <React.Fragment key={link.path}>
                    <NavLink
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-brand-lightPrimary text-white dark:bg-brand-darkPrimary dark:text-brand-darkBg shadow-sm'
                            : 'text-brand-lightText dark:text-brand-darkText hover:bg-brand-sage-100 dark:hover:bg-brand-darkCard'
                        }`
                      }
                    >
                      <span>{link.name}</span>
                    </NavLink>
                    {link.path === '/womens-health' && (
                      <div className="ml-4 space-y-1.5 pt-1">
                        <Link
                          to="/womens-health/period-health-cycle-wellness"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                        >
                          <span className="flex items-center gap-1.5">
                            <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                            <span>Period Health &amp; Cycle Wellness</span>
                          </span>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary text-white">
                            Guide
                          </span>
                        </Link>
                        <Link
                          to="/womens-health/period-health-cycle-wellness/7-common-period-symptoms-every-woman-should-know"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/5 dark:bg-brand-darkPrimary/10 hover:bg-brand-lightPrimary/15 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0 text-brand-lightSecondary" />
                          <span className="truncate">7 Common Period Symptoms 💗</span>
                        </Link>
                        <Link
                          to="/womens-health/period-health-cycle-wellness/why-are-my-period-cramps-so-painful"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/5 dark:bg-brand-darkPrimary/10 hover:bg-brand-lightPrimary/15 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0 text-brand-lightSecondary" />
                          <span className="truncate">Why Are My Period Cramps So Painful?</span>
                        </Link>
                        <Link
                          to="/womens-health/brain-nutrition-wellness"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                        >
                          <span className="flex items-center gap-1.5">
                            <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
                            <span>Brain Nutrition &amp; Wellness</span>
                          </span>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-lightPrimary text-white">
                            Guide
                          </span>
                        </Link>
                        <Link
                          to="/womens-health/brain-nutrition-wellness/why-do-women-experience-brain-fog"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/5 dark:bg-brand-darkPrimary/10 hover:bg-brand-lightPrimary/15 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0 text-brand-lightSecondary" />
                          <span className="truncate">Why Do Women Experience Brain Fog?</span>
                        </Link>
                        <Link
                          to="/womens-health/brain-nutrition-wellness/brain-health-mental-clarity"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/5 dark:bg-brand-darkPrimary/10 hover:bg-brand-lightPrimary/15 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0 text-brand-lightSecondary" />
                          <span className="truncate">Brain Health &amp; Mental Clarity</span>
                        </Link>
                      </div>
                    )}
                    {link.path === '/weight-loss' && (
                      <div className="ml-4 space-y-1.5 pt-1">
                        <Link
                          to="/weight-loss/why-am-i-gaining-weight-even-when-i-eat-less"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-brand-lightSecondary shrink-0" />
                          <span className="truncate">Why Am I Gaining Weight Eating Less?</span>
                        </Link>
                      </div>
                    )}
                    {link.path === '/beauty' && (
                      <div className="ml-4 space-y-1">
                        <Link
                          to="/beauty/shark-cryoglow-review-2026"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Shark CryoGlow Review 2026</span>
                        </Link>
                        <Link
                          to="/beauty/ulike-air-10-review-2026"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Ulike Air 10 IPL Review 2026</span>
                        </Link>
                        <Link
                          to="/beauty/beauty-wellness-favorites"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">4 Beauty &amp; Wellness Finds</span>
                        </Link>
                      </div>
                    )}
                    {link.path === '/hair-care' && (
                      <Link
                        to="/hair-care/shark-flexstyle-review-2026"
                        onClick={() => setMobileMenuOpen(false)}
                        className="ml-4 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-brand-lightPrimary dark:text-brand-darkPrimary bg-brand-lightPrimary/10 dark:bg-brand-darkPrimary/15 hover:bg-brand-lightPrimary/20 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Shark FlexStyle Review 2026</span>
                      </Link>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Secondary Links */}
              <div className="pt-2 border-t border-brand-sage-100 dark:border-brand-sage-800 space-y-0.5">
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary"
                >
                  About FITNIVO &amp; Philosophy
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary"
                >
                  Contact &amp; Press
                </Link>
                <Link
                  to="/medical-disclaimer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-brand-lightText/80 dark:text-brand-darkMuted hover:text-brand-lightPrimary"
                >
                  Medical Disclaimer
                </Link>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="pt-4 border-t border-brand-sage-200/60 dark:border-brand-sage-800 text-center text-[11px] text-brand-sage-600 dark:text-brand-darkMuted space-y-1">
              <p className="font-serif italic text-brand-lightPrimary dark:text-brand-darkPrimary font-bold">
                Feel Better. Live Healthier.
              </p>
              <p>© 2026 FITNIVO. Dedicated to women&apos;s holistic wellness.</p>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Sticky Mobile Bottom Navigation Bar with direct Menu button */}
      <MobileBottomBar
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        isMenuOpen={mobileMenuOpen}
      />
    </>
  );
};
