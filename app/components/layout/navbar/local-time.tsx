'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const TIME_ZONE = 'America/Bogota';

export const LocalTime = () => {
  const t = useTranslations('Nav');
  const format = useFormatter();

  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs whitespace-nowrap text-fg-subtle">
      <span className="sr-only">{t('localTime')}: </span>

      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />

      <span aria-hidden="true">Bogotá, CO</span>

      <span aria-hidden="true">·</span>

      <time dateTime={now?.toISOString()} className="font-mono tabular-nums">
        {now
          ? format.dateTime(now, {
              timeZone: TIME_ZONE,
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hourCycle: 'h23',
            })
          : '--:--:--'}
      </time>
    </div>
  );
};
