import { useFavoritesStore } from "../stores/favoritesStore";
import { MOCK_PRODUCTS } from "../data/mockData";
import { Link } from "wouter";
import { Heart, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Favorites() {
  const { favoriteIds, toggleFavorite } = useFavoritesStore();
  
  const favoriteProducts = MOCK_PRODUCTS.filter(p => favoriteIds.includes(p.id));

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto lg:px-8 h-[calc(100vh-80px)] lg:h-screen">
      <div className="px-4 py-6 border-b border-border sticky top-0 bg-background z-10 lg:border-none lg:pt-10">
        <h1 className="text-2xl font-bold text-center text-foreground lg:text-left">Favourite</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2">
        <AnimatePresence>
          {favoriteProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 h-full"
            >
              <div className="w-24 h-24 mb-6 bg-muted/50 rounded-full flex items-center justify-center">
                <Heart size={40} className="text-muted-foreground/50" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">No favourites yet</h2>
              <p className="text-muted-foreground text-center">
                Like products to see them here
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoriteProducts.map((product) => (
                <motion.div 
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-4 py-4 border-b border-border/50 lg:border lg:rounded-xl lg:px-4"
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-16 h-16 object-contain mix-blend-multiply"
                  />
                  
                  <div className="flex flex-col flex-1">
                    <h3 className="font-bold text-base text-foreground leading-tight line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{product.unit}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-lg text-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                    <button 
                      onClick={() => toggleFavorite(product.id)}
                      className="p-2 -mr-2 text-red-500 hover:bg-red-50 rounded-full transition-colors hidden lg:flex"
                    >
                      <X size={20} />
                    </button>
                    <Link href={`/product/${product.id}`}>
                      <button className="p-2 -mr-2 text-foreground hover:bg-muted rounded-full transition-colors lg:hidden">
                        <ChevronRight size={24} />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Mobile Add All button - optional UI enhancement */}
      {favoriteProducts.length > 0 && (
        <div className="p-4 pb-safe lg:hidden border-t border-border mt-auto">
           <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-colors">
            Add All To Cart
          </button>
        </div>
      )}
    </div>
  );
}
