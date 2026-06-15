import { Link } from "wouter";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export function OrderSuccess() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
      
      {/* Confetti effect using simple CSS/Framer motion */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              y: "100%", 
              x: `${Math.random() * 100}%`,
              scale: 0
            }}
            animate={{ 
              opacity: [0, 1, 0],
              y: ["100%", "-20%"],
              x: `${Math.random() * 100}%`,
              scale: [0, Math.random() * 1.5 + 0.5, 0]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            className="absolute bottom-0 w-3 h-3 rounded-full"
            style={{ 
              backgroundColor: ["#53B175", "#F8A44C", "#F7A593"][Math.floor(Math.random() * 3)] 
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-md flex flex-col items-center text-center z-10">
        
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-32 h-32 bg-primary rounded-full flex items-center justify-center mb-10 shadow-[0_4px_20px_rgba(83,177,117,0.4)]"
        >
          <Check size={64} className="text-white" strokeWidth={3} />
        </motion.div>

        <h1 className="text-3xl font-bold text-foreground mb-4 leading-tight">
          Your Order has been<br />accepted
        </h1>
        
        <p className="text-muted-foreground mb-16 max-w-[280px]">
          Your items has been placed and is on it's way to being processed
        </p>

        <div className="w-full flex flex-col gap-4">
          <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-colors">
            Track Order
          </button>
          
          <Link href="/">
            <button className="w-full bg-transparent hover:bg-muted text-foreground font-semibold py-4 rounded-2xl transition-colors">
              Back to home
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}
