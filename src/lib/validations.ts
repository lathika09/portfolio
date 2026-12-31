import { z } from "zod";

/**
 * Shared validation schema for the contact form and POST /api/contact endpoint.
 * Includes an optional honeypot field (`website`) to silently catch spam bots.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message must be 5000 characters or fewer."),
  /** Honeypot trap — must remain empty for legitimate human submissions */
  website: z.string().max(200).optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
