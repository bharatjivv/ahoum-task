import { Link, useLocation } from "wouter";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../stores/authStore";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [, setLocation] = useLocation();
  const login = useAuthStore((state) => state.login);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login({ id: "u1", username: "Demo User", email: "demo@example.com", phone: "+880123456789" });
    setLocation("/");
  };

  return (
    <div className="min-h-screen flex flex-col p-6 bg-background lg:items-center lg:justify-center">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-16 lg:mb-8 mt-10 lg:mt-0">
          <img src="/favicon.svg" alt="Nectar Logo" className="w-12 h-12 text-primary" />
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-2">Loging</h1>
        <p className="text-muted-foreground mb-10">Enter your email and password</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-muted-foreground">Email</label>
            <input
              type="email"
              className="border-b border-border bg-transparent py-2 focus:outline-none focus:border-primary transition-colors text-foreground"
              defaultValue="demo@example.com"
              data-testid="input-email"
            />
          </div>

          <div className="flex flex-col gap-2 relative">
            <label className="text-sm font-semibold text-muted-foreground">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="border-b border-border bg-transparent py-2 pr-10 focus:outline-none focus:border-primary transition-colors text-foreground"
              defaultValue="password123"
              data-testid="input-password"
            />
            <button
              type="button"
              className="absolute right-0 bottom-2 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="flex justify-end">
            <Link href="/phone">
              <span className="text-sm text-foreground cursor-pointer hover:text-primary transition-colors">Forgot Password?</span>
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-colors mt-4"
            data-testid="button-login"
          >
            Log In
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-foreground">Don't have an account? </span>
          <Link href="/signup">
            <span className="text-primary font-semibold cursor-pointer">Signup</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
