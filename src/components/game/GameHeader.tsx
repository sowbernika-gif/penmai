import { Separator } from "@/components/ui/separator"

type GameHeaderProps = {
  score: number;
};

export default function GameHeader({ score }: GameHeaderProps) {
  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl font-bold text-primary font-headline tracking-wider">
        <span className="text-foreground">&lt;</span>CyberGuard<span className="text-foreground">&gt;</span>
      </h1>
      <div className="mt-4 text-lg text-muted-foreground font-mono">Score: {score}</div>
      <Separator className="mt-4 bg-primary/30" />
    </header>
  );
}