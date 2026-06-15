import { useState, useEffect } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { ProductCardSkeleton } from "../components/ProductCardSkeleton";
import { MOCK_PRODUCTS } from "../data/mockData";
import { Product } from "../types";

export function Category() {
  const [, params] = useRoute("/category/:id");
  const categoryName = decodeURIComponent(params?.id || "");
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Simulate API fetch
    const timer = setTimeout(() => {
      const filtered = MOCK_PRODUCTS.filter(p => p.category === categoryName);
      setProducts(filtered);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [categoryName]);

  return (
    <div className="flex flex-col w-full px-4 py-6 gap-6 max-w-7xl mx-auto lg:px-8">
      <div className="flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-10 py-2">
        <Link href="/explore">
          <button className="p-2 -ml-2 rounded-full hover:bg-muted text-foreground">
            <ArrowLeft size={24} />
          </button>
        </Link>
        <h1 className="text-xl font-bold text-foreground">{categoryName}</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-muted text-foreground">
          <SlidersHorizontal size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        ) : products.length > 0 ? (
          products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-muted-foreground">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
      
      <div className="h-4 lg:hidden" />
    </div>
  );
}
