import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";

type YouTubeSuggestionCardProps = {
  url: string;
};

function getYouTubeVideoId(url: string): string | null {
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === "youtu.be") {
      return urlObj.pathname.slice(1);
    }
    if (urlObj.hostname.includes("youtube.com")) {
      const videoId = urlObj.searchParams.get("v");
      if (videoId) {
        return videoId;
      }
    }
  } catch (error) {
     // Fallback for non-URL strings or invalid URLs
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }
  return null;
}

export function YouTubeSuggestionCard({ url }: YouTubeSuggestionCardProps) {
  const videoId = getYouTubeVideoId(url);

  if (!videoId) {
    return null;
  }

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

  return (
    <Link href={url} target="_blank" rel="noopener noreferrer" className="block group">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-background/50 border">
        <CardContent className="p-0">
          <div className="relative aspect-video">
            <Image
              src={thumbnailUrl}
              alt="YouTube video thumbnail"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-colors duration-300 group-hover:bg-black/20">
              <PlayCircle className="h-12 w-12 text-white/80 transition-all duration-300 group-hover:text-white group-hover:scale-110" />
            </div>
          </div>
          <div className="p-3">
            <p className="text-sm font-medium text-foreground truncate">Related Video</p>
            <p className="text-xs text-muted-foreground truncate">{new URL(url).hostname}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
