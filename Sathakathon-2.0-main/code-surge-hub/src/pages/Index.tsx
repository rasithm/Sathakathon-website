import HeroSection from '@/components/HeroSection';
import HeaderSection from '@/components/Header';
import AboutSection from '@/components/AboutSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import PrizesSection from '@/components/PrizesSection';
import JudgingCriteriaSection from '@/components/JudgingCriteriaSection';
import RegistrationSection from '@/components/RegistrationSection';
import MentorshipSection from '@/components/MentorshipSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeaderSection />
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <PrizesSection />
      <JudgingCriteriaSection />
      <RegistrationSection />
      <MentorshipSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
