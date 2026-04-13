import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal, LayoutGrid, List, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../components/ui/sheet';
import { ScrollArea } from '../components/ui/scroll-area';
import { Separator } from '../components/ui/separator';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  const searchParam = searchParams.get('search') || '';
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState(searchParam);

  // Sync internal search state with URL param
  React.useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    
    if (categoryParam !== 'All') {
      result = result.filter(p => p.category === categoryParam);
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [categoryParam, sortBy, searchQuery]);

  const updateCategory = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-canvas min-h-screen pt-24">
      {/* Header */}
      <div className="py-12 md:py-20 bg-muted border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12">
            <div className="max-w-4xl">
              <span className="inline-block px-4 py-1 bg-brand text-white text-[10px] font-industrial tracking-[0.3em] uppercase mb-6">
                The Armory
              </span>
              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-industrial leading-[0.8] italic">
                {categoryParam === 'All' ? 'ALL GEAR' : categoryParam.toUpperCase()}
              </h1>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-left md:text-right">
                <p className="text-4xl md:text-6xl font-industrial text-brand leading-none">{filteredProducts.length}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Units Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0 space-y-12">
            <div className="space-y-12 sticky top-32">
              <div>
                <div className="relative mb-12">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    type="text"
                    placeholder="SEARCH GEAR..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-muted border border-border py-4 pl-14 pr-4 text-xs font-industrial tracking-widest focus:outline-none focus:border-brand transition-all"
                  />
                </div>

                <h3 className="text-xs font-black tracking-[0.3em] uppercase text-gray-500 mb-8">Categories</h3>
                <div className="flex flex-col gap-3">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateCategory(cat)}
                      className={`px-6 py-3 text-sm font-industrial tracking-widest uppercase text-left transition-all border-l-2 ${
                        categoryParam === cat 
                          ? 'bg-brand/10 text-brand border-brand' 
                          : 'bg-transparent text-gray-500 border-transparent hover:text-white hover:border-gray-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-black tracking-[0.3em] uppercase text-gray-500 mb-8">Sort By</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { id: 'featured', label: 'Featured' },
                    { id: 'price-low', label: 'Price: Low-High' },
                    { id: 'price-high', label: 'Price: High-Low' },
                    { id: 'rating', label: 'Top Rated' }
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSortBy(option.id)}
                      className={`px-6 py-3 text-sm font-industrial tracking-widest uppercase text-left transition-all border-l-2 ${
                        sortBy === option.id 
                          ? 'bg-white/5 text-white border-white' 
                          : 'bg-transparent text-gray-500 border-transparent hover:text-white hover:border-gray-700'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar (Mobile) */}
            <div className="lg:hidden flex items-center justify-between mb-12">
              <Sheet>
                <SheetTrigger
                  render={
                    <Button className="gym-button scale-75 origin-left">
                      <span>Filters +</span>
                    </Button>
                  }
                />
                <SheetContent side="left" className="w-full sm:max-w-xs bg-muted border-r border-border text-white">
                  <SheetHeader className="border-b border-border pb-8">
                    <SheetTitle className="font-industrial text-4xl tracking-wider text-white">FILTERS</SheetTitle>
                  </SheetHeader>
                  <ScrollArea className="h-[calc(100vh-120px)] py-10">
                    <div className="space-y-12 px-6">
                      <div>
                        <h3 className="text-xs font-black tracking-[0.3em] uppercase text-gray-500 mb-8">Categories</h3>
                        <div className="flex flex-col gap-6">
                          {CATEGORIES.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => updateCategory(cat)}
                              className={`text-left text-4xl font-industrial tracking-wider ${
                                categoryParam === cat ? 'text-brand' : 'text-gray-500'
                              }`}
                            >
                              {cat.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </SheetContent>
              </Sheet>
              <div className="bg-muted border border-border px-6 py-3">
                <p className="text-xs font-industrial tracking-[0.2em] uppercase text-gray-400">
                  {filteredProducts.length} Items
                </p>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="gym-card bg-muted py-32 text-center border-dashed">
                <p className="text-gray-500 font-industrial text-4xl mb-8">NO GEAR FOUND.</p>
                <Button onClick={() => { updateCategory('All'); setSearchQuery(''); }} className="gym-button">
                  <span>Reset Armory</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

