import { useEffect } from 'react';
import { UserData } from '@/types/quiz';
import { HeroSection } from './HeroSection';
import { PersonalizationSection } from './PersonalizationSection';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { ValueStack } from './ValueStack';
import { FinalCTA } from './FinalCTA';
import { getUserName } from '@/hooks/useLocalStorage';
import { trackingEvents } from '@/utils/tracking';

interface SalesPageProps {
  userData: UserData;
}

export const SalesPage = ({ userData }: SalesPageProps) => {
  const userName = getUserName() || 'Emprendedora';

  useEffect(() => {
    // Track sales page view
    trackingEvents.pageView('Sales Page');
    trackingEvents.viewContent('Sales Funnel', 6.99);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <HeroSection userName={userName} userData={userData} />
      <PersonalizationSection userData={userData} />
      <TestimonialsCarousel />
      <ValueStack />
      <FinalCTA userName={userName} />
    </div>
  );
};