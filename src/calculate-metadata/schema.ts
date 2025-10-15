import { z } from "zod";
import { zTextarea } from "@remotion/zod-types";


export const schema = z.object({
  markdown: zTextarea(),
  // slides: z.array(z.object({
  //   content: z.string(),
  //   frontmatter: z.record(z.any()),
  //   title: z.string().optional(),
  //   durationInFrames: z.number(),
  //   transitionDurationInFrames: z.number().optional(),
  // })),
  // theme is a string enum defined in theme.tsx
  // theme: z.string(),
});
