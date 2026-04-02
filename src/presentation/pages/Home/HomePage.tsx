import { HeroSection } from '../../components/home/HeroSection/HeroSection';
import { ParkPreview } from '../../components/home/ParkPreview/ParkPreview';
import { CompanyPreview } from '../../components/home/CompanyPreview/CompanyPreview';
import { HistoryPreview } from '../../components/home/HistoryPreview/HistoryPreview';
import { TechSection } from '../../components/home/TechSection/TechSection';
import { ServicesPreview } from '../../components/home/ServicesPreview/ServicesPreview';
import { PartnersSection } from '../../components/home/PartnersSection/PartnersSection';
import { NewsSection } from '../../components/home/NewsSection/NewsSection';

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <ParkPreview />
      <CompanyPreview />
      <HistoryPreview />
      <TechSection />
      <ServicesPreview />
      <PartnersSection />
      <NewsSection />
    </>
  );
};
