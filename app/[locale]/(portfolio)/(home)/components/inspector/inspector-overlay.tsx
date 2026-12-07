import { getTranslations } from 'next-intl/server';

import s from './inspector.module.css';

export const InspectorOverlay = async () => {
  const t = await getTranslations('Home');

  return (
    <div className={s.overlay} aria-hidden="true">
      <span className={s.axisX} />
      <span className={s.axisY} />
      <span className={s.selection} />

      <div className={s.panel}>
        <span className={s.pixelGrid}>
          <span className={s.pixel} />
        </span>

        <span className={s.magnification}>×5</span>

        <span className={s.readout}>
          <span className={s.offset}>Δy +1px</span>
          <span className={s.confirmation}>{t('inspectorOverlay')}</span>
        </span>
      </div>
    </div>
  );
};
