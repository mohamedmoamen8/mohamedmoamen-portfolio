export function LoadingText() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">$ </span>
        Compiling personality
        <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent align-middle" />
      </p>
    </div>
  );
}