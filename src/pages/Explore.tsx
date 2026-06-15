import { Search } from "lucide-react";
import { useLocation } from "wouter";
import { CategoryCard } from "../components/CategoryCard";
import { ProductCategory } from "../types";

export function Explore() {
  const [, setLocation] = useLocation();

  const categories = [
    {
      id: ProductCategory.FreshFruitsVegetables,
      image: "https://images.unsplash.com/photo-1571501679680-de32f1e7aad4?auto=format&fit=crop&q=80&w=200",
      color: "rgba(83, 177, 117, 0.1)",
      borderColor: "rgba(83, 177, 117, 0.3)",
    },
    {
      id: ProductCategory.CookingOilGhee,
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=200",
      color: "rgba(248, 164, 76, 0.1)",
      borderColor: "rgba(248, 164, 76, 0.3)",
    },
    {
      id: ProductCategory.MeatFish,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=200",
      color: "rgba(247, 165, 147, 0.1)",
      borderColor: "rgba(247, 165, 147, 0.3)",
    },
    {
      id: ProductCategory.BakerySnacks,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200",
      color: "rgba(211, 176, 224, 0.1)",
      borderColor: "rgba(211, 176, 224, 0.3)",
    },
    {
      id: ProductCategory.DairyEggs,
      image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=200",
      color: "rgba(253, 229, 152, 0.1)",
      borderColor: "rgba(253, 229, 152, 0.3)",
    },
    {
      id: ProductCategory.Beverages,
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=200",
      color: "rgba(183, 223, 245, 0.1)",
      borderColor: "rgba(183, 223, 245, 0.3)",
    },
  ];

  return (
    <div className="flex flex-col w-full px-4 py-6 gap-6 max-w-7xl mx-auto lg:px-8">
      <h1 className="text-2xl font-bold text-center text-foreground">Find Products</h1>

      <div 
        className="flex items-center bg-muted rounded-2xl px-4 py-3 cursor-pointer mb-2" 
        onClick={() => setLocation("/search")}
      >
        <Search className="text-muted-foreground" size={20} />
        <span className="ml-2 text-muted-foreground font-medium">Search Store</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat.id}
            image={cat.image}
            color={cat.color}
            borderColor={cat.borderColor}
          />
        ))}
      </div>
      
      <div className="h-4 lg:hidden" />
    </div>
  );
}
