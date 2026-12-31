import Image from 'next/image';

import { cn } from '@/lib/utils';

import inspector from '../inspector/inspector.module.css';
import { InspectorOverlay } from '../inspector/inspector-overlay';
import intro from '../intro/hero-intro.module.css';
import styles from './header.module.css';
import { LocalTime } from './local-time';

const AVATAR_IMAGE = '/avatar-circle-light-512.webp';

export const Header = () => {
  return (
    <header
      id="header"
      className={cn(styles.identity, intro.identity, inspector.identity)}
    >
      <Image
        src={AVATAR_IMAGE}
        width={56}
        height={56}
        alt=""
        loading="eager"
        className="size-(--avatar-size) shrink-0 object-cover"
      />

      <span aria-hidden="true" className={intro.gapMeasure}>
        gap
      </span>

      <div className={cn('flex min-w-0 flex-col', intro.typeBlock)}>
        <h2
          id="nombre"
          className="font-display text-xl font-semibold tracking-[-0.053em] text-neutral-200 md:text-2xl"
        >
          Nicolás
        </h2>

        <div className="-mt-1 flex">
          <LocalTime />
        </div>
      </div>

      <InspectorOverlay />
    </header>
  );
};
