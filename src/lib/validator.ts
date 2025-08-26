import { z } from "zod";

/** Accepts: 09********* | 00989********* | +989********* */
export const iranMobileSchema = z
  .string()
  .min(1, { message: "Phone number is required" })
  .trim()
  .regex(/^(09\d{9}|00989\d{9}|\+989\d{9})$/, {
    message: "Enter a valid Iranian mobile number",
  });

export type IranMobileInput = z.infer<typeof iranMobileSchema>;
