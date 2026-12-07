import {
  IconBrandFigma,
  IconBrandGit,
  IconBrandNodejs,
  IconBrandReact,
  IconBrandTypescript,
  type IconProps,
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';

import { Collapsible } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

function PostgreSQLMark({ className, size }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block shrink-0 bg-current', className)}
      style={{
        width: size,
        height: size,
        mask: 'url(/postgresql-elephant.svg) center / 30px 30px no-repeat',
      }}
    />
  );
}

const FEATURED_TOOLS = [
  {
    name: 'Figma',
    icon: IconBrandFigma,
    color: '#efaba2',
  },
  {
    name: 'React',
    icon: IconBrandReact,
    color: '#78d6ec',
  },
  {
    name: 'TypeScript',
    icon: IconBrandTypescript,
    color: '#87b5ea',
  },
  {
    name: 'Node.js',
    icon: IconBrandNodejs,
    color: '#a6ce90',
  },
  {
    name: 'PostgreSQL',
    icon: PostgreSQLMark,
    color: '#8cb6dc',
  },
  {
    name: 'Git',
    icon: IconBrandGit,
    color: '#efab97',
  },
] as const;

export type ToolboxVariant = 'featured' | 'grouped';

interface ToolboxGroup {
  id: string;
  name: string;
  technologies: { name: string }[];
}

interface ToolboxProps {
  groups: ToolboxGroup[];
  moreLabel: string;
  variant?: ToolboxVariant;
}

export const Toolbox = ({
  groups,
  moreLabel,
  variant = 'featured',
}: ToolboxProps) => {
  const available = new Set(
    groups.flatMap(({ technologies }) => technologies.map(({ name }) => name)),
  );

  const featured =
    variant === 'featured'
      ? FEATURED_TOOLS.filter(({ name }) => available.has(name))
      : [];

  const seen = new Set<string>(featured.map(({ name }) => name));

  const remaining = groups
    .map(({ id, name, technologies }) => {
      const names: string[] = [];

      for (const tool of technologies) {
        if (seen.has(tool.name)) continue;

        seen.add(tool.name);
        names.push(tool.name);
      }

      return { id, name, names };
    })
    .filter(({ names }) => names.length > 0);

  const remainingCount = available.size - featured.length;

  const remainingContent = (
    <dl className="grid gap-[0.7rem] pt-[0.6rem] pb-[0.2rem]">
      {remaining.map(({ id, name, names }) => (
        <div
          key={id}
          className="grid items-baseline gap-[0.1rem] min-[541px]:grid-cols-[9rem_minmax(0,1fr)] min-[541px]:gap-2"
        >
          <dt className="text-[0.8rem] text-muted-foreground">{name}</dt>

          <dd className="text-[0.9rem] leading-[1.55] text-pretty text-neutral-200">
            {names.join(' · ')}
          </dd>
        </div>
      ))}
    </dl>
  );

  return (
    <>
      {featured.length > 0 && (
        <ul className="mt-5 mb-[0.7rem] grid grid-cols-3 gap-x-2 gap-y-[0.4rem] min-[541px]:grid-cols-6 min-[541px]:gap-y-2">
          {featured.map(({ name, icon: Mark, color }) => (
            <li
              key={name}
              style={{ '--tool-color': color } as CSSProperties}
              className="group/tool flex min-h-20 flex-col items-center justify-center gap-[0.6rem] text-[0.82rem] text-neutral-200"
            >
              <Mark
                aria-hidden="true"
                size={34}
                stroke={1.6}
                className={cn(
                  'text-[color-mix(in_oklch,var(--tool-color)_70%,var(--neutral-300))]',
                  'group-hover/tool:text-(--tool-color)',
                  'motion-safe:transition-[color,translate,rotate] motion-safe:duration-180 motion-safe:ease-out',
                  'motion-safe:group-hover/tool:-translate-y-0.5 motion-safe:group-hover/tool:-rotate-5',
                )}
              />

              <span>{name}</span>
            </li>
          ))}
        </ul>
      )}

      {remainingCount > 0 &&
        (featured.length > 0 ? (
          <Collapsible
            chevronAtStart
            chevronSize={14}
            triggerClassName="min-h-11 w-fit gap-[0.45rem] text-[0.83rem] font-normal text-muted-foreground"
            label={
              <>
                {moreLabel}
                <span className="text-[0.72rem] text-muted-foreground tabular-nums">
                  +{remainingCount}
                </span>
              </>
            }
          >
            {remainingContent}
          </Collapsible>
        ) : (
          remainingContent
        ))}
    </>
  );
};
