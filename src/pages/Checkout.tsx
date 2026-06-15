import { useLocation } from "wouter";
import { ArrowLeft, ChevronRight, CreditCard, Ticket } from "lucide-react";
import { useCartStore } from "../stores/cartStore";

export function Checkout() {
  const [, setLocation] = useLocation();
  const { getTotal, clearCart } = useCartStore();
  const total = getTotal();

  const handlePlaceOrder = () => {
    // 50/50 chance of success/failure
    const isSuccess = Math.random() > 0.5;
    clearCart();
    
    if (isSuccess) {
      setLocation("/order-success");
    } else {
      setLocation("/order-failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background max-w-md mx-auto w-full relative">
      <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-background z-10">
        <button onClick={() => window.history.back()} className="p-2 -ml-2 rounded-full hover:bg-muted">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-foreground absolute left-1/2 -translate-x-1/2">Checkout</h1>
        <div className="w-8" />
      </div>

      <div className="flex-1 p-4 flex flex-col gap-6">
        
        {/* Delivery */}
        <div className="flex items-center justify-between py-4 border-b border-border cursor-pointer hover:bg-muted/50 rounded-lg px-2 -mx-2 transition-colors">
          <span className="font-semibold text-muted-foreground">Delivery</span>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">Select Method</span>
            <ChevronRight size={20} className="text-foreground" />
          </div>
        </div>

        {/* Payment */}
        <div className="flex items-center justify-between py-4 border-b border-border cursor-pointer hover:bg-muted/50 rounded-lg px-2 -mx-2 transition-colors">
          <span className="font-semibold text-muted-foreground">Payment</span>
          <div className="flex items-center gap-2">
            <CreditCard size={24} className="text-foreground" />
            <ChevronRight size={20} className="text-foreground" />
          </div>
        </div>

        {/* Promo */}
        <div className="flex items-center justify-between py-4 border-b border-border cursor-pointer hover:bg-muted/50 rounded-lg px-2 -mx-2 transition-colors">
          <span className="font-semibold text-muted-foreground">Promo Code</span>
          <div className="flex items-center gap-2">
            <Ticket size={20} className="text-foreground" />
            <span className="font-semibold text-foreground">Pick discount</span>
            <ChevronRight size={20} className="text-foreground" />
          </div>
        </div>

        {/* Total */}
        <div className="flex items-center justify-between py-4 border-b border-border">
          <span className="font-semibold text-muted-foreground">Total Cost</span>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-foreground">${total.toFixed(2)}</span>
            <ChevronRight size={20} className="text-foreground" />
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mt-4">
          By placing an order you agree to our <span className="text-foreground font-semibold">Terms</span> And <span className="text-foreground font-semibold">Conditions</span>.
        </p>

      </div>

      <div className="p-4 pb-8 border-t border-border mt-auto">
        <button
          onClick={handlePlaceOrder}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-colors"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
