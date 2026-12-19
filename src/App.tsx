import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SearchPage } from './pages/SearchPage';
import { EditorialPolicyPage } from './pages/EditorialPolicyPage';
import { MedicalDisclaimerPage } from './pages/MedicalDisclaimerPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SharkFlexStyleReviewPage } from './pages/SharkFlexStyleReviewPage';
import { SharkCryoGlowReviewPage } from './pages/SharkCryoGlowReviewPage';
import { UlikeAir10ReviewPage } from './pages/UlikeAir10ReviewPage';
import { WhyGainingWeightEatingLessPage } from './pages/WhyGainingWeightEatingLessPage';
import { CommonPeriodSymptomsPage } from './pages/CommonPeriodSymptomsPage';
import { PainfulPeriodCrampsPage } from './pages/PainfulPeriodCrampsPage';
import { WomenBrainFogPage } from './pages/WomenBrainFogPage';
import { BrainHealthMentalClarityPage } from './pages/BrainHealthMentalClarityPage';
import { BeautyWellnessFavoritesPage } from './pages/BeautyWellnessFavoritesPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-brand-lightBg text-brand-lightText dark:bg-brand-darkBg dark:text-brand-darkText transition-colors duration-200">
          {/* Sticky Navigation Header */}
          <Navbar />

          {/* Main Page Content */}
          <main className="flex-1">
            <Routes>
              {/* 1. Homepage */}
              <Route path="/" element={<HomePage />} />

              {/* 2. Dedicated Category Pages */}
              <Route
                path="/womens-health"
                element={<CategoryPage forcedSlug="womens-health" />}
              />
              <Route
                path="/womens-health/period-health-cycle-wellness"
                element={<CategoryPage forcedSlug="period-health-cycle-wellness" />}
              />
              <Route
                path="/period-health-cycle-wellness"
                element={<CategoryPage forcedSlug="period-health-cycle-wellness" />}
              />
              <Route
                path="/womens-health/period-health-cycle-wellness/7-common-period-symptoms-every-woman-should-know"
                element={<CommonPeriodSymptomsPage />}
              />
              <Route
                path="/period-health-cycle-wellness/7-common-period-symptoms-every-woman-should-know"
                element={<CommonPeriodSymptomsPage />}
              />
              <Route
                path="/7-common-period-symptoms-every-woman-should-know"
                element={<CommonPeriodSymptomsPage />}
              />
              <Route
                path="/womens-health/period-health-cycle-wellness/why-are-my-period-cramps-so-painful"
                element={<PainfulPeriodCrampsPage />}
              />
              <Route
                path="/period-health-cycle-wellness/why-are-my-period-cramps-so-painful"
                element={<PainfulPeriodCrampsPage />}
              />
              <Route
                path="/why-are-my-period-cramps-so-painful"
                element={<PainfulPeriodCrampsPage />}
              />
              <Route
                path="/womens-health/brain-nutrition-wellness"
                element={<CategoryPage forcedSlug="brain-nutrition-wellness" />}
              />
              <Route
                path="/brain-nutrition-wellness"
                element={<CategoryPage forcedSlug="brain-nutrition-wellness" />}
              />
              <Route
                path="/womens-health/brain-nutrition-wellness/why-do-women-experience-brain-fog"
                element={<WomenBrainFogPage />}
              />
              <Route
                path="/brain-nutrition-wellness/why-do-women-experience-brain-fog"
                element={<WomenBrainFogPage />}
              />
              <Route
                path="/why-do-women-experience-brain-fog"
                element={<WomenBrainFogPage />}
              />
              <Route
                path="/womens-health/brain-nutrition-wellness/brain-health-mental-clarity"
                element={<BrainHealthMentalClarityPage />}
              />
              <Route
                path="/brain-nutrition-wellness/brain-health-mental-clarity"
                element={<BrainHealthMentalClarityPage />}
              />
              <Route
                path="/brain-health-mental-clarity"
                element={<BrainHealthMentalClarityPage />}
              />
              <Route
                path="/womens-health/why-am-i-gaining-weight-even-when-i-eat-less"
                element={<WhyGainingWeightEatingLessPage />}
              />
              <Route
                path="/why-am-i-gaining-weight-even-when-i-eat-less"
                element={<WhyGainingWeightEatingLessPage />}
              />
              <Route
                path="/weight-loss"
                element={<CategoryPage forcedSlug="weight-loss" />}
              />
              <Route
                path="/weight-loss/why-am-i-gaining-weight-even-when-i-eat-less"
                element={<WhyGainingWeightEatingLessPage />}
              />
              <Route
                path="/nutrition"
                element={<CategoryPage forcedSlug="nutrition" />}
              />
              <Route
                path="/fitness"
                element={<CategoryPage forcedSlug="fitness" />}
              />
              <Route
                path="/beauty"
                element={<CategoryPage forcedSlug="beauty" />}
              />
              <Route
                path="/beauty/shark-cryoglow-review-2026"
                element={<SharkCryoGlowReviewPage />}
              />
              <Route
                path="/shark-cryoglow-review-2026"
                element={<SharkCryoGlowReviewPage />}
              />
              <Route
                path="/beauty/ulike-air-10-review-2026"
                element={<UlikeAir10ReviewPage />}
              />
              <Route
                path="/ulike-air-10-review-2026"
                element={<UlikeAir10ReviewPage />}
              />
              <Route
                path="/beauty/beauty-wellness-favorites"
                element={<BeautyWellnessFavoritesPage />}
              />
              <Route
                path="/beauty-wellness-favorites"
                element={<BeautyWellnessFavoritesPage />}
              />
              <Route
                path="/4-beauty-and-wellness-finds-worth-exploring"
                element={<BeautyWellnessFavoritesPage />}
              />
              <Route
                path="/hair-care"
                element={<CategoryPage forcedSlug="hair-care" />}
              />
              <Route
                path="/hair-care/shark-flexstyle-review-2026"
                element={<SharkFlexStyleReviewPage />}
              />
              <Route
                path="/shark-flexstyle-review-2026"
                element={<SharkFlexStyleReviewPage />}
              />
              <Route
                path="/lifestyle"
                element={<CategoryPage forcedSlug="lifestyle" />}
              />
              <Route path="/category/:slug" element={<CategoryPage />} />

              {/* 3. Search Page */}
              <Route path="/search" element={<SearchPage />} />

              {/* 4. Company & Editorial Pages */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/editorial-policy" element={<EditorialPolicyPage />} />
              <Route path="/medical-disclaimer" element={<MedicalDisclaimerPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />

              {/* 5. 404 Fallback */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Multi-Column Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
