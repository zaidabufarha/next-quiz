import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="h-dvh flex justify-center py-50">
      <Spinner className="w-40 h-40 text-purple-600" />
    </div>
  );
}
