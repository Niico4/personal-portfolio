import Image from 'next/image';

import { cn } from '@/lib/utils';

import styles from '../header/header.module.css';
import inspector from '../inspector/inspector.module.css';
import { InspectorOverlay } from '../inspector/inspector-overlay';
import intro from '../intro/hero-intro.module.css';

const AVATAR_IMAGE = '/avatar-circle-light-512.webp';

interface HeaderProps {
  professionalTitle: string;
}

export const Header = ({ professionalTitle }: HeaderProps) => {
  return (
    <header
      id="header"
      className={cn(styles.identity, intro.identity, inspector.identity)}
    >
      <Image
        src={AVATAR_IMAGE}
        width={72}
        height={72}
        alt=""
        loading="eager"
        className="h-auto w-(--avatar-size) shrink-0"
      />

      <span aria-hidden="true" className={intro.gapMeasure}>
        gap
      </span>

      <div className={cn('min-w-0', intro.typeBlock)}>
        <h1
          id="nombre"
          className="font-display text-[clamp(1.65rem,5.8vw,2.7rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
        >
          Nicolás Garzón
        </h1>

        <p className="mt-1 text-[0.93rem] text-fg-secondary">
          {professionalTitle}
        </p>
      </div>

      <InspectorOverlay />
    </header>
  );
};
