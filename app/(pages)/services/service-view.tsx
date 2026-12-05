import { ServicesBentoSection } from './sections/services-bento-section';
import { ServicesContactSection } from './sections/services-contact-section';
import { ServicesIntroSection } from './sections/services-intro-section';
import { WorkProcessSection } from './sections/work-process-section';

export const ServicesView = () => (
  <div className="flex justify-center">
    <div className="w-[calc(100vw-3rem)] max-w-272 shrink-0 leading-relaxed max-[360px]:w-[calc(100vw-2rem)]">
      <ServicesIntroSection />
      <ServicesBentoSection />
      <WorkProcessSection />
      <ServicesContactSection />
    </div>
  </div>
);
