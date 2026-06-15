import { useCartStore } from "../stores/cartStore";
import { Link } from "wouter";
import { Minus, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Cart() {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();

  const total = getTotal();

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto lg:px-8 h-[calc(100vh-80px)] lg:h-screen relative">
      <div className="px-4 py-6 border-b border-border sticky top-0 bg-background z-10 lg:border-none lg:pt-10">
        <h1 className="text-2xl font-bold text-center text-foreground lg:text-left">My Cart</h1>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-6 lg:pr-8">
          <AnimatePresence>
            {items.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 h-full"
              >
                <div className="w-32 h-32 mb-6 opacity-20">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Your cart is empty</h2>
                <Link href="/">
                  <button className="mt-4 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                    Shop Now
                  </button>
                </Link>
              </motion.div>
            ) : (
              items.map((item) => (
                <motion.div 
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-4 py-4 border-b border-border/50"
                >
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-16 h-16 object-contain mix-blend-multiply rounded-lg bg-muted/30 p-1"
                  />
                  
                  <div className="flex flex-col flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-base text-foreground leading-tight">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{item.product.unit}</p>
                      </div>
                      <button 
                        onClick={() => removeItem(item.product.id)}
                        className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted text-muted-foreground"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-4 text-center font-semibold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-primary hover:bg-primary/10"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="font-bold text-lg text-foreground">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Summary / Mobile Sticky Bottom */}
        {items.length > 0 && (
          <div className="lg:w-96 lg:bg-card lg:border lg:border-border lg:rounded-2xl lg:p-6 lg:h-fit lg:sticky lg:top-24 mt-auto border-t border-border bg-background p-4 pb-8 lg:pb-6 z-20">
            <Link href="/checkout">
              <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 px-6 rounded-2xl transition-colors flex items-center justify-between group">
                <span>Go to Checkout</span>
                <div className="bg-black/10 px-2 py-1 rounded font-bold text-sm group-hover:bg-black/20 transition-colors">
                  ${total.toFixed(2)}
                </div>
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
