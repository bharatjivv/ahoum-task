import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { NumericKeypad } from "../components/NumericKeypad";
import { Link } from "wouter";

export function Verify() {
  const [code, setCode] = useState("");
  const [, setLocation] = useLocation();

  const handleKeyPress = (key: string) => {
    if (code.length < 4 && key !== "*") {
      setCode((prev) => prev + key);
    }
  };

  const handleBackspace = () => {
    setCode((prev) => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (code.length === 4) {
      setLocation("/location");
    }
  };

  useEffect(() => {
    if (code.length === 4) {
      // Auto submit after short delay
      const timer = setTimeout(() => {
        handleSubmit();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [code]);

  return (
    <div className="min-h-screen flex flex-col p-6 bg-background">
      <Link href="/phone">
        <button className="w-10 h-10 flex items-center justify-center -ml-2 text-foreground mb-8">
          <ArrowLeft size={24} />
        </button>
      </Link>

      <div className="flex-1 max-w-md mx-auto w-full flex flex-col">
        <h1 className="text-2xl font-bold text-foreground mb-8">Enter your 4-digit code</h1>

        <div className="flex flex-col gap-2 mb-8">
          <label className="text-sm font-semibold text-muted-foreground">Code</label>
          <div className="flex items-center gap-4 py-4">
            {[0, 1, 2, 3].map((index) => (
              <div 
                key={index}
                className="flex-1 border-b-2 flex justify-center py-2 text-2xl font-medium"
                style={{ borderColor: code.length === index ? "var(--color-primary)" : "var(--color-border)" }}
              >
                {code[index] || "•"}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <button className="text-primary font-medium hover:text-primary/80 transition-colors">
            Resend Code
          </button>
          
          <button
            onClick={handleSubmit}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              code.length === 4 ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
            disabled={code.length < 4}
            data-testid="button-submit-otp"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="mt-auto pb-8">
          <NumericKeypad onKeyPress={handleKeyPress} onBackspace={handleBackspace} />
        </div>
      </div>
    </div>
  );
}
