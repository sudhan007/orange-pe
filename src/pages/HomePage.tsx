import { DownloadCta } from '../components/common/DownloadCta';
import { AppBenefits } from '../components/home/AppBenefits';
import { CreditCardBenefits } from '../components/home/CreditCardBenefits';
import { HeroSection } from '../components/home/HeroSection';
import { HomeFaqSection } from '../components/home/HomeFaqSection';
import { HowItWorks } from '../components/home/HowItWorks';
import { PossibilitiesBand } from '../components/home/PossibilitiesBand';
import { WhySection } from '../components/home/WhySection';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface HomePageProps {
  onScrollTo: (targetId: string) => void;
}

export function HomePage({ onScrollTo }: HomePageProps) {
  useScrollReveal('home');

  return (
    <div className="animate-fade">
      <HeroSection />
      <WhySection />
      <PossibilitiesBand onScrollTo={onScrollTo} />
      <CreditCardBenefits />
      <HowItWorks onScrollTo={onScrollTo} />
      <AppBenefits />
      <HomeFaqSection />
      <DownloadCta
        id="download"
        title={
          <>
            Pay Smart. Stay Secure.{' '}
            <span className="grad-text">Earn More.</span>
          </>
        }
        description="Download Orange Pe and start making eligible education fee and rent payments with your credit card today."
      />
    </div>
  );
}
