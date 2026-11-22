import { z } from "zod";

/**
 * Validated server environment. Import `env` instead of using `process.env.X!`.
 * Validation is lazy (on first access) so `next build` doesn't need runtime secrets.
 */
const schema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_"),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  RESEND_API_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
  HEALTH_CHECK_TOKEN: z.string().optional(),
});

type Env = z.infer<typeof schema>;
let cached: Env | undefined;

export const env = new Proxy({} as Env, {
  get(_t, key: string) {
    if (!cached) {
      const parsed = schema.safeParse(process.env);
      if (!parsed.success) {
        const missing = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
        throw new Error(`Invalid or missing environment variables: ${missing}`);
      }
      cached = parsed.data;
    }
    return cached[key as keyof Env];
  },
});
