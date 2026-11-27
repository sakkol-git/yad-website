import { z } from "zod";

/** Hidden form field that real visitors leave empty; see <Honeypot />. */
export const honeypotField = z.string().max(0, "Submission rejected").optional();
