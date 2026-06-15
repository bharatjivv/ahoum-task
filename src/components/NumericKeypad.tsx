import { Delete } from "lucide-react";

interface NumericKeypadProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
}

export function NumericKeypad({ onKeyPress, onBackspace }: NumericKeypadProps) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0"];

  return (
    <div className="grid grid-cols-3 gap-y-6 gap-x-4 max-w-xs mx-auto mt-8 w-full">
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => onKeyPress(key)}
          className="h-14 flex items-center justify-center text-2xl font-medium text-foreground rounded-full hover:bg-muted active:bg-muted/80 transition-colors"
          data-testid={`keypad-${key}`}
        >
          {key}
        </button>
      ))}
      <button
        onClick={onBackspace}
        className="h-14 flex items-center justify-center text-foreground rounded-full hover:bg-muted active:bg-muted/80 transition-colors"
        data-testid="keypad-backspace"
        aria-label="Backspace"
      >
        <Delete size={28} className="text-foreground" />
      </button>
    </div>
  );
}
