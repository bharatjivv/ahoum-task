import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "wouter";
import { Product } from "../types";
import { useCartStore } from "../stores/cartStore";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault(); // prevent navigation if wrapped in link
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <Link href={`/product/${product.id}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="flex flex-col h-full p-4 border border-border rounded-xl bg-card cursor-pointer transition-colors hover:border-primary/50"
        data-testid={`product-card-${product.id}`}
      >
        <div className="w-full aspect-square mb-3 flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="object-contain w-full h-full mix-blend-multiply"
          />
        </div>
        
        <div className="flex flex-col flex-1">
          <h3 className="font-bold text-base text-foreground leading-tight line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {product.unit} {product.brand ? `, ${product.brand}` : ""}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-lg text-foreground">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors flex-shrink-0"
            data-testid={`button-add-${product.id}`}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={20} />
          </button>
        </div>
      </motion.div>
    </Link>
  );
}
