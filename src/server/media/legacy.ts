import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { MEDIA_KINDS } from "@/shared/constants/media";
import { UserFacingError } from "../errors";

const MAX_BYTES = MEDIA_KINDS.member.maxBytes;
const MAX_REDIRECTS = 3;

/** True for addresses that must never be fetched from the server (internal networks). */
export function isPrivateAddress(address: string): boolean {
  const v4 = address.startsWith("::ffff:") ? address.slice(7) : address;
  if (isIP(v4) === 4) {
    const [a, b] = v4.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }
  const v6 = address.toLowerCase();
  return v6 === "::" || v6 === "::1" || /^f[cd]/.test(v6) || /^fe[89ab]/.test(v6);
}

async function assertPublicHttps(url: URL) {
  if (url.protocol !== "https:") throw new UserFacingError("Only https links can be copied.");
  if (url.username || url.password) throw new UserFacingError("Links with passwords are refused.");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host) || host === "localhost" || host.endsWith(".local")) {
    throw new UserFacingError("Links to network addresses are refused.");
  }
  const addresses = await lookup(host, { all: true }).catch(() => []);
  if (addresses.length === 0) throw new UserFacingError("The site in this link can't be found.");
  if (addresses.some((a) => isPrivateAddress(a.address))) {
    throw new UserFacingError("Links to internal addresses are refused.");
  }
}

/**
 * Downloads an image from an old link for re-storing. Public https only, redirects checked one by
 * one, size capped, short timeout. Used by administrators for a one-off migration.
 */
export async function fetchLinkedImage(link: string): Promise<Uint8Array> {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    throw new UserFacingError("This isn't a valid link.");
  }

  for (let hop = 0; ; hop++) {
    await assertPublicHttps(url);
    const response = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
      headers: { accept: "image/*" },
    });
    if (response.status >= 300 && response.status < 400) {
      const next = response.headers.get("location");
      if (!next || hop >= MAX_REDIRECTS) throw new UserFacingError("The link redirects too often.");
      url = new URL(next, url);
      continue;
    }
    if (!response.ok) {
      throw new UserFacingError(
        response.status === 403 || response.status === 404
          ? "The image is no longer available at this link (it may have expired)."
          : `The site answered with an error (${response.status}).`,
      );
    }
    if (Number(response.headers.get("content-length") ?? 0) > MAX_BYTES) {
      throw new UserFacingError("The image is too large.");
    }
    const reader = response.body?.getReader();
    if (!reader) throw new UserFacingError("The image couldn't be downloaded.");
    const chunks: Uint8Array[] = [];
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await reader.cancel();
        throw new UserFacingError("The image is too large.");
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return bytes;
  }
}
