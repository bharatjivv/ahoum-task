import { useState, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, Heart, Share2, Minus, Plus, ChevronDown, ChevronRight, Star } from "lucide-react";
import { MOCK_PRODUCTS } from "../data/mockData";
import { Product } from "../types";
import { useCartStore } from "../stores/cartStore";
import { useFavoritesStore } from "../stores/favoritesStore";

export function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id || "";
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string>("detail");

  const addItem = useCartStore((state) => state.addItem);
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  
  const isFav = isFavorite(productId);

  useEffect(() => {
    const found = MOCK_PRODUCTS.find(p => p.id === productId);
    if (found) setProduct(found);
  }, [productId]);

  if (!product) return <div className="p-8 text-center">Loading...</div>;

  const handleAddToCart = () => {
    addItem(product, quantity);
    // Add visual feedback here if desired
  };

  return (
    <div className="flex flex-col w-full pb-24 lg:flex-row lg:max-w-7xl lg:mx-auto lg:p-8 lg:gap-12">
      {/* Mobile Header - Hidden on Desktop */}
      <div className="flex items-center justify-between p-4 sticky top-0 bg-background/80 backdrop-blur z-10 lg:hidden">
        <button onClick={() => window.history.back()} className="p-2 -ml-2 rounded-full hover:bg-muted bg-background/50">
          <ArrowLeft size={24} />
        </button>
        <button className="p-2 -mr-2 rounded-full hover:bg-muted bg-background/50">
          <Share2 size={24} />
        </button>
      </div>

      {/* Image Section */}
      <div className="w-full bg-muted/30 rounded-b-3xl lg:rounded-3xl p-8 flex items-center justify-center lg:w-1/2 lg:h-[600px]">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full max-w-[300px] lg:max-w-full h-auto object-contain mix-blend-multiply drop-shadow-xl"
        />
      </div>

      {/* Content Section */}
      <div className="px-4 py-6 lg:w-1/2 flex flex-col">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-2xl lg:text-4xl font-bold text-foreground pr-4 leading-tight">
            {product.name}
          </h1>
          <button 
            onClick={() => toggleFavorite(product.id)}
            className="p-2 -mt-2 text-muted-foreground hover:text-red-500 transition-colors"
          >
            <Heart size={24} fill={isFav ? "#ff4757" : "none"} color={isFav ? "#ff4757" : "currentColor"} />
          </button>
        </div>
        
        <p className="text-muted-foreground font-medium mb-6">
          {product.unit} {product.brand ? `, ${product.brand}` : ""}
        </p>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-muted text-muted-foreground"
            >
              <Minus size={20} />
            </button>
            <span className="w-8 text-center font-semibold text-lg">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-primary hover:bg-primary/10"
            >
              <Plus size={20} />
            </button>
          </div>
          <span className="text-3xl font-bold text-foreground">
            ${(product.price * quantity).toFixed(2)}
          </span>
        </div>

        {/* Expandable Sections */}
        <div className="flex flex-col gap-0 border-t border-border">
          {/* Detail */}
          <div className="border-b border-border">
            <button 
              onClick={() => setExpandedSection(expandedSection === "detail" ? "" : "detail")}
              className="w-full flex items-center justify-between py-4"
            >
              <span className="font-semibold text-foreground">Product Detail</span>
              <ChevronDown 
                size={20} 
                className={`text-foreground transition-transform ${expandedSection === "detail" ? "rotate-180" : ""}`} 
              />
            </button>
            {expandedSection === "detail" && (
              <div className="pb-4 text-sm text-muted-foreground leading-relaxed">
                {product.description || "No description available."}
              </div>
            )}
          </div>

          {/* Nutrition */}
          <div className="border-b border-border">
            <button 
              onClick={() => setExpandedSection(expandedSection === "nutrition" ? "" : "nutrition")}
              className="w-full flex items-center justify-between py-4"
            >
              <span className="font-semibold text-foreground">Nutritions</span>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">100g</span>
                <ChevronRight size={20} className="text-foreground" />
              </div>
            </button>
          </div>

          {/* Reviews */}
          <div className="border-b border-border">
            <button 
              className="w-full flex items-center justify-between py-4"
            >
              <span className="font-semibold text-foreground">Review</span>
              <div className="flex items-center gap-2">
                <div className="flex items-center text-orange-400 gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <ChevronRight size={20} className="text-foreground" />
              </div>
            </button>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-all active:scale-[0.98]"
        >
          Add To Basket
        </button>
      </div>
    </div>
  );
}
