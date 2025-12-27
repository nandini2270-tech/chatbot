import { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BotAvatar } from "./bot-avatar";
import { YouTubeSuggestions } from "./youtube-suggestions";

type ChatMessageProps = {
  message: Message;
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={cn("flex items-start gap-4", isUser ? "justify-end" : "")}>
      {!isUser && <BotAvatar />}
      <div
        className={cn(
          "max-w-2xl rounded-lg p-4 shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-card text-card-foreground"
        )}
      >
        <p className="whitespace-pre-wrap text-base">{message.content}</p>
        {!isUser && message.youtubeSuggestions && (
          <YouTubeSuggestions urls={message.youtubeSuggestions} />
        )}
      </div>
      {isUser && (
        <Avatar className="h-10 w-10 border">
          <AvatarFallback className="bg-secondary">
            <User className="h-6 w-6 text-secondary-foreground" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
