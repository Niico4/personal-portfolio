'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { IconX } from '@tabler/icons-react';
import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { cn, mergeStateClassName } from '@/lib/utils';

const dialogFade = cn(
  'data-starting-style:opacity-0 data-ending-style:opacity-0',
  'motion-safe:transition-opacity',
  'motion-safe:duration-160 motion-safe:ease-out',
  'motion-safe:data-ending-style:duration-100',
);

export type DialogProps<Payload = unknown> =
  DialogPrimitive.Root.Props<Payload>;

export type DialogTriggerProps<Payload = unknown> =
  DialogPrimitive.Trigger.Props<Payload>;

export type DialogPortalProps = DialogPrimitive.Portal.Props;
export type DialogCloseProps = DialogPrimitive.Close.Props;
export type DialogOverlayProps = DialogPrimitive.Backdrop.Props;
export type DialogTitleProps = DialogPrimitive.Title.Props;
export type DialogDescriptionProps = DialogPrimitive.Description.Props;
export type DialogHeaderProps = ComponentProps<'div'>;

export type DialogContentProps = DialogPrimitive.Popup.Props & {
  overlayClassName?: DialogOverlayProps['className'];
} & (
  | { showCloseButton?: boolean; closeLabel: string }
  | { showCloseButton: false; closeLabel?: never }
);

export type DialogFooterProps = ComponentProps<'div'> &
  (
    | { showCloseButton?: false; closeLabel?: never }
    | { showCloseButton: boolean; closeLabel: string }
  );

export const Dialog = DialogPrimitive.Root;

export const DialogTrigger = <Payload = unknown,>(
  props: DialogTriggerProps<Payload>,
) => (
  <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
);

export const DialogPortal = (props: DialogPortalProps) => (
  <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
);

export const DialogClose = (props: DialogCloseProps) => (
  <DialogPrimitive.Close data-slot="dialog-close" {...props} />
);

export const DialogOverlay = ({
  className,
  ...props
}: DialogOverlayProps) => (
  <DialogPrimitive.Backdrop
    data-slot="dialog-overlay"
    className={mergeStateClassName(
      cn(
        'fixed inset-0 isolate z-50',
        'bg-black/10 supports-backdrop-filter:backdrop-blur-xs',
        dialogFade,
      ),
      className,
    )}
    {...props}
  />
);

export const DialogContent = ({
  className,
  children,
  closeLabel,
  showCloseButton = true,
  overlayClassName,
  ...props
}: DialogContentProps) => (
  <DialogPortal>
    <DialogOverlay className={overlayClassName} />

    <DialogPrimitive.Popup
      data-slot="dialog-content"
      className={mergeStateClassName(
        cn(
          'fixed top-1/2 left-1/2 z-50',
          '-translate-x-1/2 -translate-y-1/2',
          'grid w-full max-w-[calc(100%-2rem)] gap-4',
          'rounded-xl bg-popover p-4',
          'text-sm text-popover-foreground',
          'ring-1 ring-foreground/10 outline-none',
          'sm:max-w-sm',
          dialogFade,
        ),
        className,
      )}
      {...props}
    >
      {children}

      {showCloseButton && (
        <DialogClose
          aria-label={closeLabel}
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute top-2 right-2"
            />
          }
        >
          <IconX aria-hidden="true" stroke={1.5} />
        </DialogClose>
      )}
    </DialogPrimitive.Popup>
  </DialogPortal>
);

export const DialogHeader = ({
  className,
  ...props
}: DialogHeaderProps) => (
  <div
    data-slot="dialog-header"
    className={cn('flex flex-col gap-2', className)}
    {...props}
  />
);

export const DialogFooter = ({
  className,
  closeLabel,
  showCloseButton = false,
  children,
  ...props
}: DialogFooterProps) => (
  <div
    data-slot="dialog-footer"
    className={cn(
      '-mx-4 -mb-4 flex flex-col-reverse gap-2',
      'rounded-b-xl border-t bg-muted/50 p-4',
      'sm:flex-row sm:justify-end',
      className,
    )}
    {...props}
  >
    {children}

    {showCloseButton && (
      <DialogClose render={<Button variant="outline" />}>
        {closeLabel}
      </DialogClose>
    )}
  </div>
);

export const DialogTitle = ({
  className,
  ...props
}: DialogTitleProps) => (
  <DialogPrimitive.Title
    data-slot="dialog-title"
    className={mergeStateClassName(
      'text-base leading-none font-medium',
      className,
    )}
    {...props}
  />
);

export const DialogDescription = ({
  className,
  ...props
}: DialogDescriptionProps) => (
  <DialogPrimitive.Description
    data-slot="dialog-description"
    className={mergeStateClassName(
      cn(
        'text-sm text-muted-foreground',
        '[&_a]:underline [&_a]:underline-offset-3',
        '[&_a:hover]:text-foreground',
      ),
      className,
    )}
    {...props}
  />
);