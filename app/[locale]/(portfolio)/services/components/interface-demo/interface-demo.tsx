import { useTranslations } from 'next-intl';

import { DemoStage } from '../demo-stage';
import { InterfaceComparison } from './interface-comparison';

export const InterfaceDemo = () => {
  const t = useTranslations('ServicesDemos.interface');

  return (
    <DemoStage label={t('stageLabel')} note={t('note')}>
      <InterfaceComparison />
    </DemoStage>
  );
};
