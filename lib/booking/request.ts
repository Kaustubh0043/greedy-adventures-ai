import { z } from "zod";
import { packages } from "@/content/verified/catalog";
export const booking = z.strictObject({
  packageId: z.string().refine((id) => packages.some((p) => p.id === id)),
  date: z.iso
    .date()
    .refine((date) => date >= new Date().toISOString().slice(0, 10)),
  name: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  confirmed: z.literal(true),
  key: z.uuid(),
});
