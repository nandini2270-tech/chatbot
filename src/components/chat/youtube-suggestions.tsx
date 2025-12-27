import { YouTubeSuggestionCard } from "./youtube-suggestion-card";

type YouTubeSuggestionsProps = {
  urls: string[];
};

export function YouTubeSuggestions({ urls }: YouTubeSuggestionsProps) {
  if (!urls || urls.length === 0) {
    return null;
  }

  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold mb-3 text-card-foreground/80">
        Related Videos:
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {urls.slice(0, 3).map((url, index) => (
          <YouTubeSuggestionCard key={index} url={url} />
        ))}
      </div>
    </div>
  );
}
