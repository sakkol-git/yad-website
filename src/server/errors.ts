/**
 * An error whose message is written for the person using the site and is safe to
 * show them. Anything else is logged and replaced with a generic message.
 */
export class UserFacingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UserFacingError";
  }
}

const SAFE_ERROR_NAMES = new Set(["UserFacingError", "PermissionsError"]);

export function toUserMessage(
  error: unknown,
  fallback = "An unexpected error occurred. Please try again.",
): string {
  return error instanceof Error && SAFE_ERROR_NAMES.has(error.name) ? error.message : fallback;
}
