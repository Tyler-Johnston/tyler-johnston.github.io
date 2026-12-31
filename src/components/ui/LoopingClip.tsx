import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { UnstyledButton } from '@mantine/core';
import { IconPlayerPauseFilled, IconPlayerPlayFilled, IconVolume, IconVolumeOff } from '@tabler/icons-react';

export interface PauseSkip {
  from: number;
  until: number;
  to: number;
}

/** Missing before Safari 15.4 and Firefox 132: there the plain video shows, and pausing never jumps. */
const canTrackFrames = 'requestVideoFrameCallback' in HTMLVideoElement.prototype;

interface LoopingClipProps {
  src: string;
  /** The clip's first frame: shown while it loads, and to visitors who prefer reduced motion. */
  still: string;
  alt: string;
  /** Width / height. */
  ratio: string;
  /** Busy moments, in seconds: pausing inside one jumps to the calm frame at `to`. */
  pauseSkips?: readonly PauseSkip[];
  /** The clip has sound: adds a button to turn it on. */
  hasSound?: boolean;
  /** The browser cannot load or play the clip. */
  onError: () => void;
  style?: CSSProperties;
}

/** A looping clip with a pause button. It starts silent, and plays only while on screen. */
export function LoopingClip({ src, still, alt, ratio, pauseSkips = [], hasSound = false, onError, style }: LoopingClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [soundOn, setSoundOn] = useState(false);

  // Chrome on macOS can hand a bare video to the display hardware, which tints it blue
  // depending on scroll position. Painting the frames on a canvas keeps the colors right.
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canTrackFrames || !video || !canvas || !context) return;

    let handle = 0;
    const paint = () => {
      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      context.drawImage(video, 0, 0);
      handle = video.requestVideoFrameCallback(paint);
    };
    handle = video.requestVideoFrameCallback(paint);
    return () => video.cancelVideoFrameCallback(handle);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playing) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Autoplay refused, e.g. in low-power mode: show the play button instead.
        video.play().catch((error: DOMException) => {
          if (error.name === 'NotAllowedError') setPlaying(false);
        });
      } else {
        video.pause();
      }
    });
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [playing]);

  const toggle = () => {
    const video = videoRef.current;
    const skip = canTrackFrames && playing && video && pauseSkips.find(({ from, until }) => video.currentTime >= from && video.currentTime < until);
    if (skip) {
      // Pause only once a frame from before the busy moment is showing: WebKit does not
      // redraw after a backward jump while paused, and reports the jump done too early.
      const pauseOnceShown: VideoFrameRequestCallback = (_now, { mediaTime }) => {
        if (mediaTime < skip.from) setPlaying(false);
        else video.requestVideoFrameCallback(pauseOnceShown);
      };
      video.requestVideoFrameCallback(pauseOnceShown);
      video.currentTime = skip.to;
    } else {
      setPlaying(!playing);
    }
  };

  const toggleSound = () => {
    if (!soundOn) setPlaying(true);
    setSoundOn(!soundOn);
  };

  const Icon = playing ? IconPlayerPauseFilled : IconPlayerPlayFilled;

  return (
    <div className="looping-clip" style={style}>
      <video ref={videoRef} src={src} poster={still} aria-label={alt} style={{ aspectRatio: ratio }} muted={!soundOn} loop playsInline preload="none" onError={onError} />
      <canvas ref={canvasRef} aria-hidden="true" />
      <UnstyledButton
        className="looping-clip__toggle"
        onClick={toggle}
        aria-label={playing ? 'Pause animation' : 'Play animation'}
      >
        <Icon size={14} aria-hidden="true" />
      </UnstyledButton>
      {hasSound && (
        <UnstyledButton className="looping-clip__sound" onClick={toggleSound}>
          {soundOn ? <IconVolume size={16} aria-hidden="true" /> : <IconVolumeOff size={16} aria-hidden="true" />}
          {soundOn ? 'Turn sound off' : 'Turn sound on'}
        </UnstyledButton>
      )}
    </div>
  );
}
