import { z } from "zod";
import { zTextarea } from "@remotion/zod-types";

export const schema = z.object({
  markdown: zTextarea(),
});
