'use client';

import {
  IconMoon,
  IconSun,
  IconSunrise,
  IconSunset,
} from '@tabler/icons-react';
import { useFormatter, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

const TIME_ZONE = 'America/Bogota';
const MINUTE_IN_MS = 60_000;

const hourFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  hourCycle: 'h23',
});

const DAY_PHASES = {
  sunrise: {
    icon: IconSunrise,
    className: 'text-amber-200',
  },
  morning: {
    icon: IconSun,
    className: 'text-amber-300',
  },
  afternoon: {
    icon: IconSun,
    className: 'text-orange-300',
  },
  sunset: {
    icon: IconSunset,
    className: 'text-rose-300',
  },
  night: {
    icon: IconMoon,
    className: 'text-indigo-300',
  },
} as const;

const getDayPhase = (hour: number): keyof typeof DAY_PHASES => {
  if (hour < 6 || hour >= 18) return 'night';
  if (hour < 8) return 'sunrise';
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';

  return 'sunset';
};

export const LocalTime = () => {
  const t = useTranslations('Nav');
  const format = useFormatter();

  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timeoutId: number;

    const update = () => {
      const current = new Date();

      setNow(current);

      timeoutId = window.setTimeout(
        update,
        MINUTE_IN_MS - (current.getTime() % MINUTE_IN_MS),
      );
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        window.clearTimeout(timeoutId);
        update();
      }
    };

    update();

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearTimeout(timeoutId);

      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const phase = now
    ? DAY_PHASES[getDayPhase(Number(hourFormatter.format(now)))]
    : null;

  const Icon = phase?.icon;

  return (
    <p className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap text-neutral-400 md:text-base">
      <span className="sr-only">{t('localTime')}: </span>

      <span>
        Bogotá,{' '}
        {now ? (
          <time dateTime={now.toISOString()} className="tabular-nums">
            {format.dateTime(now, {
              timeZone: TIME_ZONE,
              hour: '2-digit',
              minute: '2-digit',
              hourCycle: 'h23',
            })}
          </time>
        ) : (
          <span className="tabular-nums">--:--</span>
        )}
      </span>

      <span className="inline-flex size-4 shrink-0 items-center justify-center md:size-5">
        {Icon && phase && (
          <Icon
            className={cn(phase.className, 'size-4 md:size-5')}
            strokeWidth={1.2}
            aria-hidden="true"
          />
        )}
      </span>
    </p>
  );
};
