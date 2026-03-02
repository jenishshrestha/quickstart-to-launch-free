'use client';

import type * as LabelPrimitive from '@radix-ui/react-label';
import { Slot } from '@radix-ui/react-slot';
import type * as React from 'react';
import { Label } from '@/shared/components/ui/label';
import { cn } from '@/shared/lib/utils';

const FieldSet = ({ className, ref, ...props }: React.ComponentProps<'fieldset'>) => (
  <fieldset ref={ref} className={cn('grid gap-6', className)} {...props} />
);
FieldSet.displayName = 'FieldSet';

const FieldLegend = ({
  className,
  variant = 'legend',
  ref,
  ...props
}: React.ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) => (
  <legend
    ref={ref}
    className={cn(
      variant === 'label'
        ? 'font-medium text-sm leading-none tracking-tight'
        : 'font-semibold text-lg leading-none tracking-tight',
      className,
    )}
    {...props}
  />
);
FieldLegend.displayName = 'FieldLegend';

const FieldGroup = ({ className, ref, ...props }: React.ComponentProps<'div'>) => (
  <div
    ref={ref}
    className={cn('@container/field-group flex flex-col gap-6', className)}
    {...props}
  />
);
FieldGroup.displayName = 'FieldGroup';

const Field = ({
  className,
  orientation = 'vertical',
  ref,
  ...props
}: React.ComponentProps<'div'> & {
  orientation?: 'vertical' | 'horizontal' | 'responsive';
}) => {
  return (
    <div
      ref={ref}
      data-orientation={orientation}
      className={cn(
        'group/field flex flex-col gap-2',
        orientation === 'horizontal' && 'flex-row items-center justify-between gap-4',
        orientation === 'responsive' &&
          'flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4',
        className,
      )}
      {...props}
    />
  );
};
Field.displayName = 'Field';

const FieldContent = ({ className, ref, ...props }: React.ComponentProps<'div'>) => (
  <div ref={ref} className={cn('flex flex-col gap-1.5', className)} {...props} />
);
FieldContent.displayName = 'FieldContent';

const FieldLabel = ({
  className,
  ref,
  ...props
}: React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & {
  ref?: React.Ref<React.ElementRef<typeof LabelPrimitive.Root>>;
}) => {
  return <Label ref={ref} className={cn(className)} {...props} />;
};
FieldLabel.displayName = 'FieldLabel';

const FieldTitle = ({ className, ref, ...props }: React.ComponentProps<'div'>) => (
  <div
    ref={ref}
    className={cn('font-medium text-sm leading-none tracking-tight', className)}
    {...props}
  />
);
FieldTitle.displayName = 'FieldTitle';

const FieldControl = ({
  ref,
  ...props
}: React.ComponentPropsWithoutRef<typeof Slot> & {
  ref?: React.Ref<React.ElementRef<typeof Slot>>;
}) => {
  return <Slot ref={ref} {...props} />;
};
FieldControl.displayName = 'FieldControl';

const FieldDescription = ({ className, ref, ...props }: React.ComponentProps<'p'>) => {
  return (
    <p ref={ref} className={cn('text-[0.8rem] text-muted-foreground', className)} {...props} />
  );
};
FieldDescription.displayName = 'FieldDescription';

const FieldError = ({
  className,
  children,
  errors,
  ref,
  ...props
}: React.ComponentProps<'div'> & {
  errors?: Array<{ message?: string } | undefined>;
}) => {
  const messages =
    errors
      ?.filter(Boolean)
      .map((e) => e?.message)
      .filter(Boolean) || [];
  const body = messages.length > 0 ? messages : children ? [children] : [];

  if (body.length === 0) {
    return null;
  }

  return (
    <div
      ref={ref}
      className={cn(
        'fade-in slide-in-from-top-1 animate-in space-y-1 font-medium text-destructive text-xs',
        className,
      )}
      {...props}
    >
      {body.map((msg, i) => (
        <p key={i}>{String(msg)}</p>
      ))}
    </div>
  );
};
FieldError.displayName = 'FieldError';

const FieldSeparator = ({ className, children, ref, ...props }: React.ComponentProps<'div'>) => (
  <div
    ref={ref}
    className={cn('flex items-center gap-4 font-medium text-muted-foreground text-sm', className)}
    {...props}
  >
    <div className="h-px flex-1 bg-border" />
    {children}
    <div className="h-px flex-1 bg-border" />
  </div>
);
FieldSeparator.displayName = 'FieldSeparator';

export {
  FieldSet,
  FieldLegend,
  FieldGroup,
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldSeparator,
};
