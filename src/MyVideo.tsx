import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { flip } from '@remotion/transitions/flip';
import { clockWipe } from '@remotion/transitions/clock-wipe';
import { iris } from '@remotion/transitions/iris';
import { none } from '@remotion/transitions/none';
import { parse } from '@slidev/parser';

const getEmotionColor = (emotion: string) => {
  switch (emotion) {
    case 'happy':
      return 'lightgreen';
    case 'sad':
      return 'lightblue';
    default:
      return 'lightyellow';
  }
};

const SlideBlock = ({ block }: {
  block: string;
}) => {
  if (block.startsWith('# ')) {
    return <h1 style={{ fontSize: '3em', fontFamily: 'Arial, sans-serif' }}>{block.replace('# ', '')}</h1>;
  }
  if (block.startsWith('- ')) {
    return (
      <ul style={{ fontSize: '2em', fontFamily: 'Arial, sans-serif' }}>
        {block.split('\n').map((item, idx) => (
          <li key={idx}>{item.replace('- ', '')}</li>
        ))}
      </ul>
    );
  }
  return null;
};

const Slide = ({ slide, durationInFrames, fps }:{
  slide: { content: string; frontmatter: { [key: string]: any }; title?: string };
  durationInFrames: number;
  fps: number;
}) => {
  const frame = useCurrentFrame();
  const slideContent = slide.content.split('\n\n');

  return (
    <AbsoluteFill style={{ backgroundColor: getEmotionColor(slide.frontmatter.emotion), justifyContent: 'center', alignItems: 'center', display: 'flex', flexDirection: 'column' }}>
      {slideContent.map((block, idx) => (
        <SlideBlock key={idx} block={block} />
      ))}
    </AbsoluteFill>
  );
};

const getTransition = (type: string, width: number, height: number) => {
  switch (type) {
    case 'fade':
      return fade();
    case 'slide':
      return slide();
    case 'wipe':
      return wipe();
    case 'flip':
      return flip();
    case 'clockWipe':
      return clockWipe({ width, height });
    case 'iris':
      return iris({ width, height });
    case 'none':
      return none();
    default:
      return fade();
  }
};

export const MyVideo = (props: any) => {
  console.log('MyVideo props:', props);
  const { markdown, slides: slidesProp, defaultDuration = 5, defaultTransitionDuration = 30 } = props
  const { width, height, fps } = useVideoConfig();

  // If markdown prop is provided, parse it to derive slides. Otherwise, fall back to slidesProp.
  const slides = useMemo(() => {
    if (typeof markdown === 'string' && markdown.trim() !== '') {
      try {
        const parsed = parse(markdown);
        // Filter out empty slides
        return parsed.slides.filter((s) => s.content.trim() !== '' || Object.keys(s.frontmatter).length > 0);
      } catch (err) {
        console.warn('Failed to parse markdown, falling back to slides prop', err);
        return slidesProp || [];
      }
    }

    return slidesProp || [];
  }, [markdown, slidesProp]);

  console.log('Rendering MyVideo with slides derived from markdown:', slides, { markdown });

  return (
    <TransitionSeries>
      {slides.map((slide: { frontmatter: any; title: any; content?: string; }, index: number) => {
        const durationInFrames = (slide.frontmatter.duration || defaultDuration) * fps;
        const transitionType = slide.frontmatter.transition || 'fade';
        const transitionDuration = slide.frontmatter.transitionDuration || defaultTransitionDuration;

        console.log(`Rendering slide ${index + 1}:`, {
          title: slide.title,
          durationInFrames,
          transitionType,
          transitionDuration,
          slide, fps, defaultDuration, defaultTransitionDuration
        });

        return (
          <React.Fragment key={index}>
            <TransitionSeries.Sequence durationInFrames={durationInFrames}>
              <Slide slide={slide} durationInFrames={durationInFrames} fps={fps} />
            </TransitionSeries.Sequence>
            {index < slides.length - 1 && (
              <TransitionSeries.Transition
                presentation={getTransition(transitionType, width, height)}
                timing={linearTiming({ durationInFrames: transitionDuration })}
              />
            )}
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  );
};
