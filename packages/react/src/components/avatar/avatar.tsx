import {
  AvatarFallback as PrimitiveAvatarFallback,
  AvatarImage as PrimitiveAvatarImage,
  AvatarRoot as PrimitiveAvatarRoot,
  type AvatarFallbackProps as PrimitiveAvatarFallbackProps,
  type AvatarImageProps as PrimitiveAvatarImageProps,
  type AvatarRootProps as PrimitiveAvatarRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type AvatarRootProps = PrimitiveAvatarRootProps;

export const AvatarRoot = React.forwardRef<HTMLSpanElement, AvatarRootProps>(function AvatarRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveAvatarRoot ref={ref} className={cx('kavo-avatar', className)} {...props} />;
});

AvatarRoot.displayName = 'Avatar.Root';

export type AvatarImageProps = PrimitiveAvatarImageProps;

export const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  function AvatarImage({ className, ...props }, ref) {
    return (
      <PrimitiveAvatarImage ref={ref} className={cx('kavo-avatar-image', className)} {...props} />
    );
  },
);

AvatarImage.displayName = 'Avatar.Image';

export type AvatarFallbackProps = PrimitiveAvatarFallbackProps;

export const AvatarFallback = React.forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ className, ...props }, ref) {
    return (
      <PrimitiveAvatarFallback
        ref={ref}
        className={cx('kavo-avatar-fallback', className)}
        {...props}
      />
    );
  },
);

AvatarFallback.displayName = 'Avatar.Fallback';

export const Avatar = {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
};
