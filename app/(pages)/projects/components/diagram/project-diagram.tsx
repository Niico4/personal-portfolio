'use client';

import type { Mounted } from 'pele/lazy';
import { useEffect, useRef, useState } from 'react';

import { MAX_DIAGRAM_SOURCE_LENGTH } from '@/lib/diagram';

import styles from './project-diagram.module.css';

interface ProjectDiagramProps {
  source: string | null;
  label: string;
}

export const ProjectDiagram = ({ source, label }: ProjectDiagramProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failedSource, setFailedSource] = useState<string>();

  const diagramSource =
    source && source.length <= MAX_DIAGRAM_SOURCE_LENGTH && source.trim()
      ? source
      : null;

  const isUnavailable = !diagramSource || failedSource === diagramSource;

  useEffect(() => {
    const container = containerRef.current;

    if (!container || !diagramSource) return;

    let cancelled = false;
    let diagram: Mounted | undefined;

    const handleError = () => {
      if (!cancelled) {
        setFailedSource(diagramSource);
      }
    };

    const draw = async () => {
      const { detectType, load, mount } = await import('pele/lazy');

      if (cancelled) return;

      const type = detectType(diagramSource);

      if (!type || !(await load(type))) {
        handleError();
        return;
      }

      if (cancelled) return;

      diagram = mount(container, diagramSource, {
        limit: MAX_DIAGRAM_SOURCE_LENGTH,
        links: false,
        images: false,

        zoom: {
          labels: {
            zoomIn: 'Acercar',
            zoomOut: 'Alejar',
            reset: 'Restablecer zoom',
          },
        },

        onRender: () => {
          if (cancelled) return;

          const svg = container.querySelector<SVGSVGElement>('svg.pele');

          if (svg) {
            const title = svg.querySelector(':scope > title');

            if (title) {
              const accessibleName = title.textContent?.trim() || label;

              svg.setAttribute('aria-label', accessibleName);
              svg.removeAttribute('aria-labelledby');

              title.remove();
            } else if (!svg.hasAttribute('aria-labelledby')) {
              svg.setAttribute('aria-label', label);
            }
          }

          setFailedSource(undefined);
        },

        onError: handleError,
      });
    };

    void draw().catch(handleError);

    return () => {
      cancelled = true;
      diagram?.destroy();
      container.replaceChildren();
    };
  }, [diagramSource, label]);

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-card">
      <div
        ref={containerRef}
        className={styles.canvas}
        aria-hidden={isUnavailable || undefined}
      />

      {isUnavailable && (
        <p role="status" className="px-4 py-5 text-sm text-muted-foreground">
          No se pudo mostrar el diagrama.
        </p>
      )}
    </div>
  );
};
