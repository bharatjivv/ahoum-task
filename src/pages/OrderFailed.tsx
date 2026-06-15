import { Link } from "wouter";
import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export function OrderFailed() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      
      <div className="w-full max-w-md flex flex-col items-center text-center">
        
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-32 h-32 bg-destructive/10 rounded-full flex items-center justify-center mb-10 text-destructive"
        >
          <XCircle size={64} strokeWidth={2} />
        </motion.div>

        <h1 className="text-3xl font-bold text-foreground mb-4">
          Oops! Order Failed
        </h1>
        
        <p className="text-muted-foreground mb-16 max-w-[280px]">
          Something went terribly wrong. Please check your payment method and try again.
        </p>

        <div className="w-full flex flex-col gap-4">
          <Link href="/checkout">
            <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-colors">
              Please Try Again
            </button>
          </Link>
          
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
