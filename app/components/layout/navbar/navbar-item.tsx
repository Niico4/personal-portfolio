'use client';

import { useLinkStatus } from 'next/link';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

import type { NavItem } from './navbar.config';

interface NavbarItemProps {
  item: NavItem;
  ariaCurrent?: 'page' | 'location';
}

const NavbarItemLabel = ({ label }: { label: string }) => {
  const { pending } = useLinkStatus();

  return <span aria-busy={pending}>{label}</span>;
};

export const NavbarItem = ({ item, ariaCurrent }: NavbarItemProps) => {
  const t = useTranslations('Nav');

  return (
    <Link
      href={item.href}
      aria-current={ariaCurrent}
      className={cn(
        'relative inline-flex min-h-11 min-w-11 items-center justify-center text-[0.86rem]',
        'text-muted-foreground hover:text-foreground',
        'after:pointer-events-none after:absolute after:inset-x-[0.2rem] after:bottom-[0.42rem] after:h-px after:bg-primary after:content-[""]',
        item.href === '/' ? 'after:origin-right' : 'after:origin-left',
        'focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:text-primary',
        'motion-safe:after:transition-[scale] motion-safe:after:ease-out',
        ariaCurrent
          ? 'text-foreground after:scale-x-100 motion-safe:after:duration-150'
          : 'after:scale-x-0 hover:after:scale-x-50 focus-visible:after:scale-x-50 active:after:scale-x-50 has-aria-busy:text-foreground has-aria-busy:after:scale-x-50 motion-safe:after:duration-100',
      )}
    >
      <NavbarItemLabel label={t(item.key)} />
    </Link>
  );
};
