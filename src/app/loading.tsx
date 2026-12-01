import { HourglassLoader } from "@/shared/components/ui/HourglassLoader";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div role="status" className="flex flex-col items-center gap-4">
        <HourglassLoader />
        <p className="text-on-surface-variant font-body-md text-body-md">Just a moment...</p>
      </div>
    </div>
  );
}
