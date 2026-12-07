import "server-only";
import { guidance } from "@/content/verified/guidance";
import { tool } from "ai";
import { z } from "zod";
import { packages, facts } from "@/content/verified/catalog";
export const conciergeTools = {
  guide: tool({
    description:
      "Choose a verified display for the latest question. Use unknown whenever no listed fact or card answers it. Select package IDs from the catalog only.",
    inputSchema: z.object({
      intro: z
        .array(
          z.enum(
            Object.keys(guidance) as [
              keyof typeof guidance,
              ...(keyof typeof guidance)[],
            ],
          ),
        )
        .min(1)
        .max(2)
        .describe("Select relevant introductory sentences in reading order"),
      view: z.enum([
        "packages",
        "compare",
        "destinations",
        "gallery",
        "video",
        "booking",
        "weather",
        "weight",
        "dubaiLimits",
        "abuLimits",
        "cancellation",
        "unknown",
      ]),
      ids: z
        .array(z.enum(packages.map((p) => p.id) as [string, ...string[]]))
        .max(4),
    }),
    execute: async ({ intro, view, ids }) => ({
      intro,
      view,
      ids,
      text: view in facts ? facts[view as keyof typeof facts] : "",
    }),
  }),
};
