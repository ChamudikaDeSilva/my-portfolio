import { OrbitalSpinner } from "@/components/Loaders";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05060b] px-4 text-[#f4f6fb]">
      <OrbitalSpinner size="lg" label="Loading chamudika.dev..." />
    </div>
  );
}
