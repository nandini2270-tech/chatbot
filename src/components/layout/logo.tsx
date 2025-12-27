import { BotMessageSquare } from 'lucide-react';

export function Logo() {
  return (
    <div className="bg-primary p-2 rounded-lg shadow-md">
      <BotMessageSquare className="h-6 w-6 text-primary-foreground" />
    </div>
  );
}
