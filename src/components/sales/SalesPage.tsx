import { UserData } from '@/types/quiz';
import { HeroSection } from './HeroSection';
import { PersonalizationSection } from './PersonalizationSection';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { ValueStack } from './ValueStack';
import { FinalCTA } from './FinalCTA';

interface SalesPageProps {
  userData: UserData;
}

export const SalesPage = ({ userData }: SalesPageProps) => {
  const userName = userData.answers.userName || 'Mujer Emprendedora';

  return (
    <div className="min-h-screen bg-background">
      <HeroSection userName={userName} userData={userData} />
      <PersonalizationSection userData={userData} />
      <TestimonialsCarousel />
      <ValueStack />
      <FinalCTA userName={userName} />
    </div>
  );
};