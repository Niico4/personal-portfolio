import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { IconChevronDown } from '@tabler/icons-react';
import { cn } from '@/lib/utils';

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={
        typeof className === 'function'
          ? (state) => cn('flex w-full flex-col', className(state))
          : cn('flex w-full flex-col', className)
      }
      {...props}
    />
  );
}

function AccordionItem(props: AccordionPrimitive.Item.Props) {
  return <AccordionPrimitive.Item data-slot="accordion-item" {...props} />;
}

interface AccordionTriggerProps extends AccordionPrimitive.Trigger.Props {
  showIcon?: boolean;
}

function AccordionTrigger({
  className,
  children,
  showIcon = true,
  ...props
}: AccordionTriggerProps) {
  const baseClassName = cn(
    'group/accordion-trigger relative flex min-w-0 flex-1 cursor-pointer',
    'items-center justify-between gap-3 rounded-lg border border-transparent',
    'py-2.5 text-left text-sm font-medium outline-none',
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'motion-safe:transition-[color,background-color]',
    'motion-safe:duration-150 motion-safe:ease-out',
  );

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={
          typeof className === 'function'
            ? (state) => cn(baseClassName, className(state))
            : cn(baseClassName, className)
        }
        {...props}
      >
        {children}

        {showIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none ml-auto flex size-7 shrink-0 items-center justify-center"
          >
            <IconChevronDown
              data-slot="accordion-trigger-icon"
              stroke={1.75}
              className="size-5 text-fg-subtle group-hover/accordion-trigger:text-brand group-focus-visible/accordion-trigger:text-brand group-aria-expanded/accordion-trigger:text-brand group-aria-expanded/accordion-trigger:rotate-180 motion-safe:transition-[rotate,color] motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.22,0.72,0.24,1)]"
            />
          </span>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

type AccordionContentProps = Omit<
  AccordionPrimitive.Panel.Props,
  'className'
> & {
  className?: string;
};

function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(
        'group/accordion-panel h-(--accordion-panel-height) overflow-hidden opacity-100',
        'data-starting-style:h-0 data-starting-style:opacity-0',
        'data-ending-style:h-0 data-ending-style:opacity-0',
        'motion-safe:transition-[height,opacity] motion-safe:duration-250',
        'motion-safe:ease-[cubic-bezier(0.22,0.72,0.24,1)]',
      )}
      {...props}
    >
      <div className={className}>{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };