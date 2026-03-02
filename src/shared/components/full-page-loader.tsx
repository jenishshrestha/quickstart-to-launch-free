import { Loader2 } from "lucide-react";

export function FullPageLoader() {
  return (
    <div className="flex h-[calc(100vh-200px)] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="animate-pulse font-medium text-muted-foreground text-sm">
          Loading ...
        </p>
      </div>
    </div>
  );
}
