import { BotAvatar } from "./bot-avatar";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingIndicator() {
  return (
    <div className="flex items-start gap-4">
      <BotAvatar />
      <div className="max-w-2xl rounded-lg p-4 bg-card shadow-sm w-full">
        <div className="space-y-2">
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    </div>
  );
}
