import { z } from "zod";

export const callbackRequest = z.strictObject({
  country: z.string().regex(/^[A-Z]{2}$/),
  dial: z.string().regex(/^\+\d{1,4}$/),
  phone: z
    .string()
    .trim()
    .min(5, "Enter a phone number we can call.")
    .max(24, "That phone number is too long.")
    .regex(/^[0-9()\s.-]+$/, "Use digits, spaces, brackets or dashes only."),
  interest: z.string().trim().max(120).default("Not sure yet"),
  question: z.string().trim().max(1000).default(""),
  consent: z.literal(true, {
    message: "Confirm that we may use your details to call you back.",
  }),
});

export type CallbackRequest = z.infer<typeof callbackRequest>;

export function formatDialPhone(input: Pick<CallbackRequest, "dial" | "phone">) {
  return `${input.dial} ${input.phone.replace(/[^\d]/g, "")}`;
}
