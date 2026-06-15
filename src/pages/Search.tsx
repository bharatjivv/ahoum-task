import { useState, useEffect } from "react";
import { Search as SearchIcon, X, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { ProductCardSkeleton } from "../components/ProductCardSkeleton";
import { MOCK_PRODUCTS } from "../data/mockData";
import { Product } from "../types";
import { useDebounce } from "../hooks/useDebounce";

export function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      const filtered = MOCK_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(debouncedQuery.toLowerCase()) || 
        (p.brand && p.brand.toLowerCase().includes(debouncedQuery.toLowerCase()))
      );
      setResults(filtered);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [debouncedQuery]);

  return (
    <div className="flex flex-col w-full px-4 py-6 gap-6 max-w-7xl mx-auto lg:px-8">
      
      {/* Header & Search Input */}
      <div className="flex items-center gap-4 sticky top-0 bg-background z-10 py-2">
        <div className="flex-1 flex items-center bg-muted rounded-2xl px-4 py-3">
          <SearchIcon className="text-muted-foreground" size={20} />
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none ml-2 text-foreground font-medium placeholder:font-normal"
            placeholder="Search Store"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground">
              <X size={18} />
            </button>
          )}
        </div>
        <button className="p-3 bg-muted rounded-2xl hover:bg-muted/80 text-foreground transition-colors">
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* Results */}
      <div className="flex-1">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : query && results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 mb-4 text-muted border-2 border-dashed border-muted-foreground rounded-full flex items-center justify-center">
              <SearchIcon size={40} className="text-muted-foreground/50" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Item not found</h2>
            <p className="text-muted-foreground text-center">
              We couldn't find any items matching "{query}"
            </p>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {results.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
