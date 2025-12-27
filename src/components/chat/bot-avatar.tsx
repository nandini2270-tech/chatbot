import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Bot } from "lucide-react";

export function BotAvatar() {
  const botAvatarImage = PlaceHolderImages.find(p => p.id === 'bot-avatar');
  
  return (
    <Avatar className="h-10 w-10 border">
      {botAvatarImage ? (
        <AvatarImage src={botAvatarImage.imageUrl} alt={botAvatarImage.description} data-ai-hint={botAvatarImage.imageHint} />
      ) : null }
      <AvatarFallback>
        <Bot className="h-6 w-6" />
      </AvatarFallback>
    </Avatar>
  );
}
