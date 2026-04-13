import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Zap, Shield, Activity } from 'lucide-react';
import { Button } from '../components/ui/button';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col bg-canvas pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop&grayscale" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand/5 skew-x-[-15deg] translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[2px] w-12 bg-brand" />
                <span className="text-brand font-industrial text-lg md:text-xl tracking-[0.4em] uppercase">
                  Engineered for the Elite
                </span>
              </div>
              
              <h1 className="text-7xl md:text-[10rem] lg:text-[13rem] leading-[0.8] mb-8 font-industrial italic tracking-tighter text-white">
                FORGE <br />
                <span className="text-brand">YOUR</span> <br />
                LEGACY.
              </h1>
              
              <p className="text-lg md:text-2xl max-w-xl font-medium leading-relaxed mb-12 text-gray-400 border-l-2 border-brand/30 pl-8">
                Premium strength equipment designed for those who refuse to settle. Professional grade gear for your home or commercial facility.
              </p>
              
              <div className="flex flex-wrap gap-6">
                <Button asChild className="gym-button group">
                  <Link to="/shop" className="flex items-center gap-4">
                    <span>Explore Armory</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="px-10 py-4 font-industrial text-xl tracking-widest uppercase rounded-none border-2 border-white hover:bg-white hover:text-black transition-all">
                  <Link to="/about">Our Philosophy</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="absolute -inset-10 border border-brand/10 skew-x-[-10deg] animate-pulse" />
              <div className="absolute -inset-20 border border-brand/5 skew-x-[-10deg]" />
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=1000&fit=crop&grayscale" 
                alt="Featured Gear"
                className="relative z-10 w-full aspect-[4/5] object-cover grayscale border border-border shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -right-8 bg-brand p-8 skew-x-[-10deg] z-20">
                <p className="font-industrial text-4xl text-white skew-x-[10deg]">NEW ARRIVALS</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats / Trust Signals */}
      <section className="bg-muted border-y border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: Trophy, label: "Elite Quality", sub: "Pro Tested" },
              { icon: Zap, label: "Express Delivery", sub: "India Wide" },
              { icon: Shield, label: "Lifetime Warranty", sub: "On Steel" },
              { icon: Activity, label: "Performance", sub: "Data Driven" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6">
                <div className="p-4 bg-brand/10 border border-brand/20 flex-shrink-0">
                  <item.icon className="w-8 h-8 text-brand" />
                </div>
                <div>
                  <p className="font-industrial text-xl md:text-2xl leading-none mb-1">{item.label}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative h-[400px] md:h-[500px] gym-card group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&h=800&fit=crop&grayscale" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
              <h2 className="text-4xl md:text-6xl mb-4">Strength Training</h2>
              <Link to="/shop?category=Strength" className="gym-button scale-75 origin-left">
                <span>Explore Gear</span>
              </Link>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative h-[400px] md:h-[500px] gym-card group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=800&fit=crop&grayscale" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
              <h2 className="text-4xl md:text-6xl mb-4">Recovery Tools</h2>
              <Link to="/shop?category=Recovery" className="gym-button scale-75 origin-left">
                <span>Explore Gear</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-brand font-industrial text-xl md:text-2xl tracking-widest mb-4 block">Selected Gear</span>
              <h2 className="text-6xl md:text-9xl leading-none">THE FOUNDATION <br />OF STRENGTH.</h2>
            </div>
            <Link to="/shop" className="gym-button">
              <span>View All Gear</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8 md:space-y-12">
              <h2 className="text-6xl md:text-8xl leading-none">BUILT FOR <br /><span className="text-brand">THE GRIND.</span></h2>
              <div className="space-y-6 text-lg md:text-xl text-gray-400 font-medium leading-relaxed">
                <p>
                  At Iron Grip, we don't believe in shortcuts. We believe in the sweat, the struggle, and the ultimate satisfaction of pushing your limits.
                </p>
                <p>
                  Our equipment is designed in collaboration with professional athletes and engineers to ensure every weld, every knurl, and every bearing is perfect.
                </p>
              </div>
              <Button asChild className="gym-button">
                <Link to="/about"><span>Our Story</span></Link>
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-brand/20 translate-x-8 translate-y-8" />
              <img 
                src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1000&h=1200&fit=crop&grayscale" 
                className="relative z-10 w-full aspect-[4/5] object-cover grayscale border border-border"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

