import { z } from "zod";

/** Longest accepted value of each contact field, enforced in the form and in the API. */
export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 };

/** Shared validation of a contact message, used by the form and by `/api/contact`. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(CONTACT_LIMITS.name, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(CONTACT_LIMITS.email, "Email is too long")
    .email("Invalid email"),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(CONTACT_LIMITS.message, "Message is too long"),
});

/** Hidden field that people never see; anything typed into it marks the sender as a bot. */
export const HONEYPOT_FIELD = "hp_extra";
