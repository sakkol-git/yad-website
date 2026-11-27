/**
 * Local (KHQR / bank transfer) payment details.
 *
 * Nothing is hardcoded: a method is offered only when its real details are
 * configured, so donors can never be shown a placeholder account or QR code.
 * Read server-side and pass the result to client components as props.
 */
export interface LocalPaymentConfig {
  khqr: { imagePath: string; accountName: string } | null;
  bank: { bankName: string; accountName: string; accountNumber: string } | null;
}

export function getLocalPaymentConfig(
  env: Record<string, string | undefined> = process.env,
): LocalPaymentConfig | null {
  const accountName = env.LOCAL_PAYMENT_ACCOUNT_NAME?.trim();
  if (!accountName) return null;

  const bankName = env.LOCAL_PAYMENT_BANK_NAME?.trim();
  const accountNumber = env.LOCAL_PAYMENT_ACCOUNT_NUMBER?.trim();
  const khqrImage = env.LOCAL_PAYMENT_KHQR_IMAGE?.trim();

  const bank = bankName && accountNumber ? { bankName, accountName, accountNumber } : null;
  // Only a file served by this site is accepted (img-src and tamper safety).
  const khqr =
    khqrImage && khqrImage.startsWith("/") && !khqrImage.startsWith("//")
      ? { imagePath: khqrImage, accountName }
      : null;

  return bank || khqr ? { bank, khqr } : null;
}
