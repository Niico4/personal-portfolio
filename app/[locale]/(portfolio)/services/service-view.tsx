import { ServicesBentoSection } from './sections/services-bento-section';
import { ServicesContactSection } from './sections/services-contact-section';
import { ServicesIntroSection } from './sections/services-intro-section';
import { WorkProcessSection } from './sections/work-process-section';

export const ServicesView = () => (
  <div data-layout="wide" className="leading-relaxed">
    <ServicesIntroSection />
    <ServicesBentoSection />
    <WorkProcessSection />
    <ServicesContactSection />
  </div>
);
