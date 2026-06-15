import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { CategoryCard } from "../components/CategoryCard";
import { MOCK_PRODUCTS } from "../data/mockData";
import { ProductCategory } from "../types";
import { useAuthStore } from "../stores/authStore";

export function Home() {
  const [, setLocation] = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/splash");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) return null;

  const exclusiveOffers = MOCK_PRODUCTS.slice(0, 5);
  const bestSelling = MOCK_PRODUCTS.slice(5, 10);
  const groceries = MOCK_PRODUCTS.slice(10, 14);

  return (
    <div className="flex flex-col w-full px-4 lg:px-8 py-6 gap-6 max-w-7xl mx-auto">
      
      {/* Desktop Search Bar (Mobile is in Layout) */}
      <div className="hidden lg:flex items-center bg-muted rounded-2xl px-4 py-3 cursor-pointer" onClick={() => setLocation("/search")}>
        <Search className="text-muted-foreground" size={20} />
        <span className="ml-2 text-muted-foreground font-medium">Search Store</span>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden flex items-center bg-muted rounded-2xl px-4 py-3 cursor-pointer" onClick={() => setLocation("/search")}>
        <Search className="text-muted-foreground" size={20} />
        <span className="ml-2 text-muted-foreground font-medium">Search Store</span>
      </div>

      {/* Hero Banner */}
      <div className="w-full h-40 md:h-64 lg:h-80 bg-orange-100 rounded-2xl overflow-hidden relative group">
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200" 
          alt="Fresh Vegetables" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-md">
            Fresh Vegetables
          </h2>
          <p className="text-white text-sm md:text-lg mt-2 drop-shadow-md">
            Up to 40% OFF
          </p>
        </div>
      </div>

      {/* Exclusive Offer */}
      <div className="flex flex-col gap-4 mt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Exclusive Offer</h2>
          <Link href="/explore">
            <span className="text-primary font-semibold text-sm cursor-pointer hover:underline">See all</span>
          </Link>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 hide-scrollbar snap-x">
          {exclusiveOffers.map(product => (
            <div key={product.id} className="w-[160px] md:w-[200px] lg:w-[240px] flex-shrink-0 snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Best Selling */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Best Selling</h2>
          <Link href="/explore">
            <span className="text-primary font-semibold text-sm cursor-pointer hover:underline">See all</span>
          </Link>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 hide-scrollbar snap-x">
          {bestSelling.map(product => (
            <div key={product.id} className="w-[160px] md:w-[200px] lg:w-[240px] flex-shrink-0 snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Groceries */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Groceries</h2>
          <Link href="/explore">
            <span className="text-primary font-semibold text-sm cursor-pointer hover:underline">See all</span>
          </Link>
        </div>
        
        {/* Category Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <CategoryCard 
            category={ProductCategory.MeatFish}
            image="https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=200"
            color="rgba(248, 164, 76, 0.1)"
            borderColor="rgba(248, 164, 76, 0.3)"
          />
          <CategoryCard 
            category={ProductCategory.FreshFruitsVegetables}
            image="https://images.unsplash.com/photo-1571501679680-de32f1e7aad4?auto=format&fit=crop&q=80&w=200"
            color="rgba(83, 177, 117, 0.1)"
            borderColor="rgba(83, 177, 117, 0.3)"
          />
        </div>

        {/* Grocery Products */}
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 hide-scrollbar snap-x">
          {groceries.map(product => (
            <div key={product.id} className="w-[160px] md:w-[200px] lg:w-[240px] flex-shrink-0 snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Spacer for bottom nav */}
      <div className="h-4 lg:hidden" />
    </div>
  );
}
