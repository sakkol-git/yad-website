import Image from "next/image";

interface KHQRProps {
  amount: number;
  imagePath: string;
  accountName: string;
}

export function KHQR({ amount, imagePath, accountName }: KHQRProps) {
  return (
    <div className="w-full max-w-[280px] bg-white rounded-md overflow-hidden border border-outline-variant/50">
      {/* bg-red-600: intentional KHQR national payment standard brand colour */}
      <div className="bg-red-600 text-white text-center py-3">
        <span className="font-bold text-lg tracking-widest">KHQR</span>
      </div>

      <div className="p-6 flex flex-col items-center gap-4">
        <Image
          src={imagePath}
          alt={`KHQR payment code for ${accountName}`}
          width={220}
          height={220}
          unoptimized
          className="w-full h-auto"
        />
        <div className="text-center">
          <span className="kicker-label block text-on-surface-variant">Enter this amount</span>
          <span className="text-xl font-bold text-neutral-900">USD {amount.toFixed(2)}</span>
        </div>
      </div>

      <div className="border-t border-neutral-200 py-3 text-center">
        <p className="break-words text-xs font-bold text-neutral-700 uppercase">{accountName}</p>
      </div>
    </div>
  );
}
