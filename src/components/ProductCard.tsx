import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col gym-card"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-black border-b border-border">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.tags?.map((tag) => (
            <span 
              key={tag} 
              className="bg-brand text-white text-[10px] font-industrial tracking-widest px-3 py-1 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col gap-2 bg-muted">
        <div className="flex justify-between items-start">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">{product.brand}</p>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-brand-yellow text-brand-yellow" />
            <span className="text-[10px] font-black text-gray-400">{product.rating}</span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-industrial text-2xl tracking-wide group-hover:text-brand transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through font-bold">₹{product.originalPrice}</span>
            )}
            <span className="text-3xl font-industrial text-brand">₹{product.price}</span>
          </div>
          
          <Button 
            onClick={() => addToCart(product)}
            size="icon"
            className="w-12 h-12 bg-white text-black hover:bg-brand hover:text-white rounded-none transition-all skew-x-[-10deg]"
          >
            <Plus className="w-6 h-6 skew-x-[10deg]" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
