import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { useFinancing } from '@/hooks/useFinancing';
import { useTheme } from '@/hooks/useTheme';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';
import { ParamSidebar } from '@/components/Sidebar/ParamSidebar';
import { AmortizationSidebar } from '@/components/Sidebar/AmortizationSidebar';
import { HeroResults } from '@/components/Results/HeroResults';
import { EvolutionProjection } from '@/components/Results/EvolutionProjection';
import { IntelligenceReport } from '@/components/Results/IntelligenceReport';
import { AdBanner } from '@/components/ui/AdBanner';
import { CookieConsent } from '@/components/ui/CookieConsent';
import { ContentSection } from '@/components/Layout/ContentSection';

const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const {
    inputs,
    results,
    yearlyEvolution,
    currentInstallmentDisplay,
    currentAnnualRate,
    isInvalidDownPayment,
    aiAnalysis,
    loadingAi,
    showYearly,
    expandedYears,
    setAmortizationSystem,
    setTermInMonths,
    handleCurrencyChange,
    handleRateChange,
    updateAmortization,
    addAmortization,
    removeAmortization,
    getAiInsight,
    toggleYear,
    toggleAllYears,
    setShowYearly
  } = useFinancing();

  const reportRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (loadingAi && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [loadingAi]);

  const isDesktop = useMediaQuery('(min-width: 768px)');
  const hasExtra = inputs.extraAmortizations.length > 0;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-blue-100 dark:selection:bg-blue-900/40 selection:text-blue-900 dark:selection:text-blue-100 transition-colors duration-500">
      <Header
        onAiInsight={getAiInsight}
        loadingAi={loadingAi}
        isValid={results.isValid}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 flex flex-col gap-8">
          <ParamSidebar
            propertyValue={inputs.propertyValue}
            downPayment={inputs.downPayment}
            loanAmount={results.loanAmount}
            amortizationSystem={inputs.amortizationSystem}
            termInMonths={inputs.termInMonths}
            annualInterestRate={inputs.annualInterestRate}
            installmentDisplay={currentInstallmentDisplay}
            mRate={results.monthlyInterestRate}
            lastEdited={inputs.lastEdited}
            isInvalidDownPayment={isInvalidDownPayment}
            onCurrencyChange={handleCurrencyChange}
            onRateChange={handleRateChange}
            onSystemChange={setAmortizationSystem}
            onTermChange={setTermInMonths}
          />

          <AmortizationSidebar
            amortizations={inputs.extraAmortizations}
            loanAmount={results.loanAmount}
            termInMonths={inputs.termInMonths}
            onAdd={addAmortization}
            onRemove={removeAmortization}
            onUpdate={updateAmortization}
          />

          <AdBanner className="mt-4" slot="3162704203" client="ca-pub-4203013113910059" />
        </aside>

        <div className="lg:col-span-8 flex flex-col gap-8">
          <HeroResults
            hasExtra={hasExtra}
            isInvalidDownPayment={isInvalidDownPayment}
            monthsSaved={results.monthsSaved}
            interestSavings={results.interestSavings}
            onAddAmortization={addAmortization}
          />

          {isDesktop && <AdBanner slot="3184405416" client="ca-pub-4203013113910059" label="Dica Estratégica" />}

          <EvolutionProjection
            showYearly={showYearly}
            setShowYearly={setShowYearly}
            yearlyEvolution={yearlyEvolution}
            expandedYears={expandedYears}
            toggleYear={toggleYear}
            toggleAllYears={toggleAllYears}
            results={results}
            hasExtra={hasExtra}
          />

          <div ref={reportRef} className="scroll-mt-24">
            <IntelligenceReport
              analysis={aiAnalysis}
              loading={loadingAi}
            />
          </div>

          <AdBanner className="mt-auto" slot="6740507044" client="ca-pub-4203013113910059" label="Serviços Parceiros" />
        </div>
      </main>

      {/* Content Section for SEO and AdSense - valuable original content on the main page */}
      <ContentSection />

      <Footer
        optimizedTotalPaid={results.optimizedTotalPaid}
        annualInterestRate={results.annualInterestRate}
        optimizedTotalInterest={results.optimizedTotalInterest}
      />

      <CookieConsent />
      <Analytics />
    </div>
  );
};

export default App;
