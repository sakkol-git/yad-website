interface BankAccountDetailsProps {
  bankName: string;
  accountName: string;
  accountNumber: string;
  copiedField: string | null;
  copyToClipboard: (text: string, fieldName: string) => void;
}

export function BankAccountDetails({
  bankName,
  accountName,
  accountNumber,
  copiedField,
  copyToClipboard,
}: BankAccountDetailsProps) {
  return (
    <div className="w-full bg-surface border border-outline-variant/50 rounded-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <span aria-hidden="true" className="material-symbols-outlined text-4xl text-primary">
          account_balance
        </span>
        <div className="min-w-0">
          <h2 className="font-bold text-xs uppercase tracking-widest text-on-surface mb-1">
            Bank Transfer
          </h2>
          <p className="text-xs font-normal text-on-surface-variant">
            Perform a direct local bank transfer
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Bank Name */}
        <div className="p-4 bg-transparent rounded-md border border-outline-variant/30 flex flex-wrap justify-between items-center gap-3">
          <div className="min-w-0">
            <span className="kicker-label block text-on-surface-variant mb-1">Bank Name</span>
            <span className="[overflow-wrap:anywhere] text-sm font-normal text-on-surface">
              {bankName}
            </span>
          </div>
          <button
            onClick={() => copyToClipboard(bankName, "bank")}
            className="text-primary hover:text-primary/80 size-11 flex shrink-0 items-center justify-center transition-colors cursor-pointer rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Copy Bank Name"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">
              {copiedField === "bank" ? "check" : "content_copy"}
            </span>
          </button>
        </div>

        {/* Account Name */}
        <div className="p-4 bg-transparent rounded-md border border-outline-variant/30 flex flex-wrap justify-between items-center gap-3">
          <div className="min-w-0">
            <span className="kicker-label block text-on-surface-variant mb-1">Account Name</span>
            <span className="[overflow-wrap:anywhere] text-sm font-normal text-on-surface">
              {accountName}
            </span>
          </div>
          <button
            onClick={() => copyToClipboard(accountName, "name")}
            className="text-primary hover:text-primary/80 size-11 flex shrink-0 items-center justify-center transition-colors cursor-pointer rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Copy Account Name"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">
              {copiedField === "name" ? "check" : "content_copy"}
            </span>
          </button>
        </div>

        {/* Account Number */}
        <div className="p-4 bg-transparent rounded-md border border-outline-variant/30 flex flex-wrap justify-between items-center gap-3">
          <div className="min-w-0">
            <span className="kicker-label block text-on-surface-variant mb-1">Account Number</span>
            <span className="break-all text-lg font-mono font-normal text-on-surface tracking-widest">
              {accountNumber}
            </span>
          </div>
          <button
            onClick={() => copyToClipboard(accountNumber.replace(/\s+/g, ""), "number")}
            className="text-primary hover:text-primary/80 size-11 flex shrink-0 items-center justify-center transition-colors cursor-pointer rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Copy Account Number"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-xl">
              {copiedField === "number" ? "check" : "content_copy"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
