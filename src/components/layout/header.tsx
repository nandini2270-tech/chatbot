import { Logo } from '@/components/layout/logo';

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-20 flex items-center border-b bg-card shadow-sm shrink-0">
      <div className="flex items-center gap-4">
        <Logo />
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
          EduChat Pro
        </h1>
      </div>
    </header>
  );
}
