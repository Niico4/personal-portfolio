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
  showCloseButton?: boolean;
  overlayClassName?: DialogOverlayProps['className'];
};

export type DialogFooterProps = ComponentProps<'div'> & {
  showCloseButton?: boolean;
};

const Dialog = DialogPrimitive.Root;

function DialogTrigger<Payload = unknown>(
  props: DialogTriggerProps<Payload>,
) {
  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      {...props}
    />
  );
}

function DialogPortal(props: DialogPortalProps) {
  return (
    <DialogPrimitive.Portal
      data-slot="dialog-portal"
      {...props}
    />
  );
}

function DialogClose(props: DialogCloseProps) {
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      {...props}
    />
  );
}

function DialogOverlay({
  className,
  ...props
}: DialogOverlayProps) {
  return (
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
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  overlayClassName,
  ...props
}: DialogContentProps) {
  return (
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
            aria-label="Cerrar"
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
}

function DialogHeader({
  className,
  ...props
}: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn('flex flex-col gap-2', className)}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: DialogFooterProps) {
  return (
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
          Cerrar
        </DialogClose>
      )}
    </div>
  );
}

function DialogTitle({
  className,
  ...props
}: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={mergeStateClassName(
        'text-base leading-none font-medium',
        className,
      )}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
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
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};