import { Button } from '@/components/ui/button';

type StartScreenProps = {
  onStart: () => void;
  totalQuestions: number;
};

export default function StartScreen({ onStart, totalQuestions }: StartScreenProps) {
  return (
    <div className="text-center py-10">
      <h2 className="text-3xl text-foreground font-bold mb-4 font-headline">Welcome, Agent.</h2>
      <p className="text-muted-foreground mb-6">
        Your mission: Navigate through {totalQuestions} real-world security scenarios to prove you are worthy of being a CyberGuard.
      </p>
      <p className="text-primary font-mono mb-8">
        Ready to defend the network?
      </p>
      <Button
        onClick={onStart}
        className="px-8 py-3 h-auto bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:bg-primary/80 transition-colors duration-300 transform hover:scale-105"
      >
        [BEGIN SIMULATION]
      </Button>
    </div>
  );
}
