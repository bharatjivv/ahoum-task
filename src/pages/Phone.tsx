import { useState } from "react";
import { useLocation } from "wouter";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { NumericKeypad } from "../components/NumericKeypad";
import { Link } from "wouter";

export function Phone() {
  const [phone, setPhone] = useState("");
  const [, setLocation] = useLocation();

  const handleKeyPress = (key: string) => {
    if (phone.length < 10) {
      setPhone((prev) => prev + key);
    }
  };

  const handleBackspace = () => {
    setPhone((prev) => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (phone.length >= 10) {
      setLocation("/verify");
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6 bg-background">
      <Link href="/login">
        <button className="w-10 h-10 flex items-center justify-center -ml-2 text-foreground mb-8">
          <ArrowLeft size={24} />
        </button>
      </Link>

      <div className="flex-1 max-w-md mx-auto w-full flex flex-col">
        <h1 className="text-2xl font-bold text-foreground mb-8">Enter your mobile number</h1>

        <div className="flex flex-col gap-2 mb-8">
          <label className="text-sm font-semibold text-muted-foreground">Mobile Number</label>
          <div className="flex items-center border-b border-border py-2">
            <div className="flex items-center gap-2 pr-4 mr-4 border-r border-border">
              <img src="https://flagcdn.com/w20/bd.png" alt="BD" className="w-6 h-4 object-cover rounded-sm" />
              <span className="text-foreground font-medium">+880</span>
            </div>
            <input
              type="tel"
              className="flex-1 bg-transparent focus:outline-none text-foreground font-medium text-lg"
              value={phone}
              readOnly
              placeholder="1700-000000"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
              phone.length >= 10 ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
            disabled={phone.length < 10}
            data-testid="button-submit-phone"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="mt-10 mb-8 flex items-center gap-4">
          <div className="h-px bg-border flex-1" />
          <span className="text-sm text-muted-foreground">Or connect with social media</span>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="mt-auto pb-8">
          <NumericKeypad onKeyPress={handleKeyPress} onBackspace={handleBackspace} />
        </div>
      </div>
    </div>
  );
}
