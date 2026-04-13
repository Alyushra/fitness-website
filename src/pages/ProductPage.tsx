import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, RotateCcw, Zap, Minus, Plus, ChevronRight, Share2, Heart, Shield, Trophy } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = PRODUCTS.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="container mx-auto px-6 py-32 text-center">
        <h1 className="text-4xl mb-6 font-heading">GEAR NOT FOUND</h1>
        <Button asChild variant="link" className="text-brand font-bold uppercase tracking-widest">
          <Link to="/shop">BACK TO SHOP</Link>
        </Button>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-canvas min-h-screen pb-24 pt-24">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
          <Link to="/" className="hover:text-brand transition-colors">HOME</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-brand transition-colors">SHOP</Link>
          <span>/</span>
          <span className="text-white">{product.name.toUpperCase()}</span>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Product Images */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[4/5] bg-muted overflow-hidden border border-border"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <div key={i} className="aspect-[4/5] bg-muted overflow-hidden border border-border">
                  <img 
                    src={i === 1 ? `${product.image}&crop=entropy` : `${product.image}&crop=top`} 
                    alt={`${product.name} view ${i}`} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 flex flex-col pt-4">
            <div className="sticky top-32">
              <div className="mb-12">
                <span className="text-brand font-industrial text-xl tracking-[0.4em] uppercase mb-4 block">{product.brand}</span>
                <h1 className="text-6xl md:text-8xl mb-8 font-industrial leading-[0.9] italic">{product.name}</h1>
                
                <div className="flex items-center gap-6 mb-10">
                  <span className="text-5xl font-industrial text-brand">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-600 line-through font-bold">₹{product.originalPrice}</span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-10">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-4 h-4 ${s <= product.rating ? 'fill-brand text-brand' : 'fill-gray-800 text-gray-800'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">({product.reviews} Reviews)</span>
                </div>

                <p className="text-gray-400 font-medium leading-relaxed text-lg mb-12 border-l-2 border-brand/30 pl-8">
                  {product.description}
                </p>

                <div className="space-y-8 mb-16">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center border border-border bg-muted h-16 px-6">
                      <button 
                        className="text-gray-500 hover:text-brand transition-colors"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="w-16 text-center font-industrial text-2xl">{quantity}</span>
                      <button 
                        className="text-gray-500 hover:text-brand transition-colors"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <Button 
                      onClick={() => {
                        for(let i=0; i<quantity; i++) addToCart(product);
                      }}
                      className="gym-button flex-1 h-16"
                    >
                      <span>ADD TO TRAINING BAG</span>
                    </Button>
                  </div>
                </div>

                <Separator className="bg-border" />

                <div className="py-12 space-y-12">
                  <div>
                    <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-500 mb-8">Specifications</h3>
                    <div className="space-y-4">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center text-xs py-4 border-b border-border last:border-0">
                          <span className="text-gray-500 font-black uppercase tracking-widest">{key}</span>
                          <span className="font-industrial text-xl tracking-wider">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                    <div className="flex flex-col gap-3">
                      <Shield className="w-6 h-6 text-brand" />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">2 Year Warranty</span>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Trophy className="w-6 h-6 text-brand" />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Competition Grade</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="container mx-auto px-6 mt-32">
          <div className="flex flex-col items-center text-center mb-20">
            <span className="text-brand font-industrial text-2xl tracking-[0.4em] uppercase mb-4">Complete Your Setup</span>
            <h2 className="text-6xl md:text-8xl font-industrial italic">RELATED GEAR</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

