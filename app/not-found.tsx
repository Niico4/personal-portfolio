import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';

import { LoaderGhost } from './components/shared/loader-ghost/loader-ghost';

const NotFoundPage = () => {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-5 py-16 sm:px-8">
      <div
        aria-hidden="true"
        className="relative mb-8 flex items-center justify-center"
      >
        <span className="font-display text-[clamp(8rem,30vw,16rem)] leading-none font-semibold tracking-tighter text-fg-muted/5 select-none">
          404
        </span>

        <div className="absolute scale-90 sm:scale-110">
          <LoaderGhost />
        </div>
      </div>

      <section className="flex flex-col items-center text-center">
        <Badge variant="outline">Error 404</Badge>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-fg-strong sm:text-4xl">
          Esta ruta se perdió.
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted sm:text-base">
          No encontré nada por acá. Parece que hasta las rutas necesitan un poco
          de refactoring.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={buttonVariants({
              variant: 'default',
              radius: 'full',
            })}
          >
            <IconArrowLeft
              aria-hidden="true"
              stroke={1.5}
              className="size-4 button-icon-left"
            />
            Volver al inicio
          </Link>

          <Link
            href="/projects"
            className={buttonVariants({
              variant: 'outline',
              radius: 'full',
            })}
          >
            Ver proyectos
            <IconArrowRight
              aria-hidden="true"
              stroke={1.5}
              className="size-4 button-icon-right"
            />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default NotFoundPage;
