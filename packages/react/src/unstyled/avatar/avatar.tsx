import type { DataAttributes } from '@kavo-ui/core';
import {
  getAvatarFallbackProps,
  getAvatarImageProps,
  getAvatarRootProps,
  type AvatarStatus,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { AvatarContext, useAvatarContext, type AvatarContextValue } from './context';

export interface AvatarRootProps extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {
  delayMs?: number;
  onLoadingStatusChange?: (status: AvatarStatus) => void;
}

export const AvatarRoot = React.forwardRef<HTMLSpanElement, AvatarRootProps>(function AvatarRoot(
  { delayMs = 0, onLoadingStatusChange, ...props },
  ref,
) {
  const [status, setStatus] = React.useState<AvatarStatus>('loading');

  React.useEffect(() => {
    if (status !== 'idle') onLoadingStatusChange?.(status);
  }, [status, onLoadingStatusChange]);

  const context = React.useMemo<AvatarContextValue>(
    () => ({ status, setStatus, delayMs }),
    [status, delayMs],
  );

  return (
    <AvatarContext.Provider value={context}>
      <span ref={ref} {...getAvatarRootProps({ status })} {...props} />
    </AvatarContext.Provider>
  );
});

AvatarRoot.displayName = 'Avatar.Root';

export interface AvatarImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'alt'>, DataAttributes {
  alt: string;
  keepMounted?: boolean;
}

export const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  function AvatarImage({ alt, keepMounted = false, onLoad, onError, ...props }, ref) {
    const { status, setStatus } = useAvatarContext('Avatar.Image');

    if (status === 'error' && !keepMounted) return null;

    return (
      <img
        ref={ref}
        alt={alt}
        {...getAvatarImageProps({ status })}
        onLoad={(event) => {
          onLoad?.(event);
          setStatus('loaded');
        }}
        onError={(event) => {
          onError?.(event);
          setStatus('error');
        }}
        {...props}
      />
    );
  },
);

AvatarImage.displayName = 'Avatar.Image';

export interface AvatarFallbackProps
  extends React.HTMLAttributes<HTMLSpanElement>, DataAttributes {}

export const AvatarFallback = React.forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback(props, ref) {
    const { status, delayMs } = useAvatarContext('Avatar.Fallback');
    const [delayPassed, setDelayPassed] = React.useState(delayMs <= 0);

    React.useEffect(() => {
      setDelayPassed(delayMs <= 0);
      if (delayMs <= 0) return;
      const timer = window.setTimeout(() => setDelayPassed(true), delayMs);
      return () => window.clearTimeout(timer);
    }, [delayMs]);

    if (status === 'loaded' || !delayPassed) return null;

    return <span ref={ref} {...getAvatarFallbackProps({ status })} {...props} />;
  },
);

AvatarFallback.displayName = 'Avatar.Fallback';

export const Avatar = {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
};
