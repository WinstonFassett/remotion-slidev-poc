import { Composition } from "remotion";
import { Main } from "./Main";
import { MyVideo } from "./MyVideo";
import { calculateMetadata } from "./calculate-metadata/calculate-metadata";
import { schema } from "./calculate-metadata/schema";

export const RemotionRoot = () => {
  return (
    <Composition
      id="Main"
      component={MyVideo}
      defaultProps={{
        steps: null,
        themeColors: null,
        theme: "dracula" as const,
        codeWidth: null,
        width: { type: "auto" as const },
        markdown:
          '# Daily Routine\n---\ntitle: "Morning Vibes"\naudio: morning-birds.mp3\nduration: 3\ntransition: clockWipe\ntransitionDuration: 30\nemotion: happy\n\n---\n\n# Wake Up!\n\n- Stretch\n- Drink Water\n- Smile 😄\n\n---\ntitle: "Midday Boost"\nduration: 5\ntransition: iris\ntransitionDuration: 20\n---\n\n# Midday Boost\n\n- Take a walk\n- Have a healthy snack\n- Meditate for 5 minutes\n\n---\ntitle: "Evening Relaxation"\nemotion: sad\n\nduration: 5\ntransition: slide\ntransitionDuration: 25\n---\n\n# Evening Relaxation\n\n- Read a book\n- Listen to music\n- Reflect on the day\n\n---\ntitle: "End Slide"\nduration: 5\ntransition: clockWipe\ntransitionDuration: 30\nemotion: happy\n---\n\n# End Slide\n\n- Thank you for watching!',
        defaultTransitionDuration: 30,
      }}
      fps={30}
      height={1080}
      calculateMetadata={calculateMetadata}
      schema={schema}
    />
  );
};
