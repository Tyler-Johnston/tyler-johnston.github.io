import type { ComponentPropsWithRef } from 'react';

/**
 * For Mantine's `renderRoot`: an image that loads only when it is near the screen.
 * `loading` has to come before `src`, or Safari starts the download right away.
 */
export const renderLazyImage = (props: ComponentPropsWithRef<'img'>) => <img loading="lazy" {...props} />;
