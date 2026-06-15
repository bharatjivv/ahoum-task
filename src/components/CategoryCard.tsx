import { Link } from "wouter";
import { ProductCategory } from "../types";

interface CategoryCardProps {
  category: ProductCategory;
  image: string;
  color: string;
  borderColor: string;
}

export function CategoryCard({ category, image, color, borderColor }: CategoryCardProps) {
  return (
    <Link href={`/category/${encodeURIComponent(category)}`}>
      <div 
        className="flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-transform hover:scale-105"
        style={{ backgroundColor: color, borderColor: borderColor }}
        data-testid={`category-card-${category}`}
      >
        <img 
          src={image} 
          alt={category} 
          className="w-20 h-20 object-contain mb-3"
        />
        <h3 className="font-bold text-sm text-center text-foreground leading-tight">
          {category}
        </h3>
      </div>
    </Link>
  );
}
