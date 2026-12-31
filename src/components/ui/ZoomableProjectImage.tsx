import { Image, Modal, UnstyledButton } from '@mantine/core';
import { useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { IconZoomIn } from '@tabler/icons-react';
import { renderLazyImage } from './lazyImage';
import { ClipErrorBoundary } from './ClipErrorBoundary';
import { LoopingClip, type PauseSkip } from './LoopingClip';

interface ZoomableProjectImageProps {
  src: string;
  alt: string;
  fallbackSrc: string;
  /** Width / height. Holds the image's space until it loads, so nothing below it moves. */
  ratio: string;
  /** Load right away; for images at the top of a page. Others wait until they are near the screen. */
  eager?: boolean;
  height?: number;
  imagePosition?: string;
  /** A looping video to show in place of the image, which becomes its still and its fallback. */
  clipSrc?: string;
  clipPauseSkips?: readonly PauseSkip[];
}

/** A self-contained screenshot trigger and full-size viewer for project pages. */
export function ZoomableProjectImage({ src, alt, fallbackSrc, ratio, eager, height, imagePosition, clipSrc, clipPauseSkips }: ZoomableProjectImageProps) {
  const [clipFailed, setClipFailed] = useState(false);
  const clip = clipFailed ? undefined : clipSrc;
  const showStill = () => setClipFailed(true);
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <div style={{ position: 'relative' }}>
        {clip && (
          <ClipErrorBoundary onError={showStill}>
            <LoopingClip src={clip} still={src} alt={alt} ratio={ratio} pauseSkips={clipPauseSkips} onError={showStill} />
          </ClipErrorBoundary>
        )}
        <UnstyledButton
          className={clip ? 'project-image-trigger project-image-trigger--overlay' : 'project-image-trigger'}
          onClick={open}
          aria-label={`Open ${alt} ${clip ? 'clip' : 'screenshot'} at full size`}
        >
          {!clip && (
            <Image
              src={src}
              alt={alt}
              fallbackSrc={fallbackSrc}
              height={height}
              fit={height ? 'contain' : undefined}
              renderRoot={eager ? undefined : renderLazyImage}
              style={height ? { objectPosition: imagePosition ?? 'center' } : { aspectRatio: ratio }}
            />
          )}
          <span className="project-image-trigger__hint" aria-hidden="true"><IconZoomIn size={18} /></span>
        </UnstyledButton>
      </div>

      <Modal
        opened={opened}
        onClose={close}
        title={alt}
        centered
        size="xl"
        padding="md"
        overlayProps={{ backgroundOpacity: 0.8, blur: 5 }}
        styles={{ content: { background: 'var(--surface)' }, header: { background: 'var(--surface)' } }}
      >
        {clip ? (
          <ClipErrorBoundary onError={showStill}>
            <LoopingClip
              src={clip}
              still={src}
              alt={alt}
              ratio={ratio}
              pauseSkips={clipPauseSkips}
              onError={showStill}
              style={{ maxWidth: `calc(78dvh * ${ratio})`, marginInline: 'auto' }}
            />
          </ClipErrorBoundary>
        ) : (
          <Image src={src} alt={alt} fallbackSrc={fallbackSrc} fit="contain" style={{ maxHeight: '78dvh' }} />
        )}
      </Modal>
    </>
  );
}
