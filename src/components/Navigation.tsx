import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, Search, X, Dumbbell, Trash2, Plus, Minus, Instagram, Twitter, Facebook } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const { cart, cartCount, cartTotal, removeFromCart, updateQuantity } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isHomePage = location.pathname === '/';

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Strength', path: '/shop?category=Strength' },
    { name: 'Cardio', path: '/shop?category=Cardio' },
    { name: 'About', path: '#' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navBgClass = isScrolled ? 'bg-black/95 border-b border-border' : 'bg-transparent';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBgClass} backdrop-blur-sm`}>
      <div className="container mx-auto px-6">
        <div className="flex h-24 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="p-2 bg-brand text-white skew-x-[-10deg]">
              <Dumbbell className="w-6 h-6 skew-x-[10deg] group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-3xl font-industrial tracking-wider italic text-white">IRON <span className="text-brand">GRIP</span></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-industrial tracking-[0.2em] transition-all duration-300 hover:text-brand ${
                  location.pathname === link.path || location.search.includes(link.name) 
                    ? 'text-brand' 
                    : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: window.innerWidth < 768 ? 150 : 250, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    onSubmit={handleSearch}
                    className="absolute right-full mr-4"
                  >
                    <input
                      autoFocus
                      type="text"
                      placeholder="SEARCH..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-muted border border-border py-2 px-4 text-[10px] font-industrial tracking-widest focus:outline-none focus:border-brand"
                    />
                  </motion.form>
                )}
              </AnimatePresence>
              <button 
                className="text-white hover:text-brand transition-colors"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                {isSearchOpen ? <X className="w-5 h-5 md:w-6 md:h-6" /> : <Search className="w-5 h-5 md:w-6 md:h-6" />}
              </button>
            </div>

            <Sheet>
              <SheetTrigger
                render={
                  <button className="relative group text-white hover:text-brand transition-colors">
                    <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-brand text-white text-[8px] md:text-[10px] font-black w-4 h-4 md:w-5 md:h-5 flex items-center justify-center border border-black">
                        {cartCount}
                      </span>
                    )}
                  </button>
                }
              />
              <SheetContent className="w-full sm:max-w-md flex flex-col bg-muted border-l border-border text-white">
                <SheetHeader className="border-b border-border pb-6">
                  <SheetTitle className="font-industrial text-4xl tracking-wider text-white">YOUR ARMORY</SheetTitle>
                </SheetHeader>
                
                <ScrollArea className="flex-1 -mx-6 px-6">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                      <Dumbbell className="w-20 h-20 text-brand mb-6 opacity-20" />
                      <p className="font-industrial tracking-widest text-xl text-gray-500">Your bag is empty</p>
                      <Button asChild className="gym-button mt-8 scale-75">
                        <Link to="/shop"><span>Start Training</span></Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="py-8 space-y-8">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-6">
                          <div className="w-24 h-24 bg-black border border-border overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="font-industrial text-xl leading-tight tracking-wide">{item.name}</h4>
                                <button 
                                  className="text-gray-500 hover:text-brand transition-colors"
                                  onClick={() => removeFromCart(item.id)}
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                              <p className="text-[10px] text-brand font-black uppercase tracking-widest mt-1">{item.brand}</p>
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center border border-border bg-black">
                                <button 
                                  className="h-8 w-8 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-10 text-center text-xs font-bold">{item.quantity}</span>
                                <button 
                                  className="h-8 w-8 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <p className="font-industrial text-2xl">₹{item.price * item.quantity}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                {cart.length > 0 && (
                  <div className="border-t border-border pt-8 space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="font-industrial text-2xl text-gray-500 tracking-widest">SUBTOTAL</span>
                      <span className="font-industrial text-4xl text-brand">₹{cartTotal}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
                      Shipping and taxes calculated at checkout. Free shipping on orders over ₹999.
                    </p>
                    <Button 
                      onClick={() => navigate('/checkout')}
                      className="gym-button w-full py-8 text-2xl"
                    >
                      <span>PROCEED TO CHECKOUT</span>
                    </Button>
                  </div>
                )}
              </SheetContent>
            </Sheet>

            <Sheet>
              <SheetTrigger
                render={
                  <button 
                    className="md:hidden text-white hover:text-brand transition-colors"
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                }
              />
              <SheetContent side="left" className="w-full bg-black border-r border-border p-0">
                <div className="flex flex-col h-full pt-24 px-6">
                  <div className="space-y-8">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-4xl font-industrial tracking-widest text-white hover:text-brand transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-auto pb-12 space-y-6">
                    <div className="flex gap-6">
                      <Instagram className="w-6 h-6 text-white hover:text-brand transition-colors" />
                      <Twitter className="w-6 h-6 text-white hover:text-brand transition-colors" />
                      <Facebook className="w-6 h-6 text-white hover:text-brand transition-colors" />
                    </div>
                    <p className="text-[10px] font-industrial tracking-widest text-gray-600">
                      © 2026 IRON GRIP FITNESS
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-border text-white py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="p-2 bg-brand text-white skew-x-[-10deg]">
                <Dumbbell className="w-6 h-6 skew-x-[10deg]" />
              </div>
              <span className="text-3xl font-industrial tracking-wider italic text-white">IRON <span className="text-brand">GRIP</span></span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              Professional grade strength equipment and performance gear for the modern athlete. Engineered for durability, designed for the elite.
            </p>
            <div className="flex gap-4">
              <Link to="#" className="p-3 bg-muted hover:bg-brand transition-colors border border-border group">
                <Instagram className="w-5 h-5 text-white group-hover:text-white" />
              </Link>
              <Link to="#" className="p-3 bg-muted hover:bg-brand transition-colors border border-border group">
                <Twitter className="w-5 h-5 text-white group-hover:text-white" />
              </Link>
              <Link to="#" className="p-3 bg-muted hover:bg-brand transition-colors border border-border group">
                <Facebook className="w-5 h-5 text-white group-hover:text-white" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-bold mb-8 tracking-widest text-sm">EQUIPMENT</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/shop?category=Strength" className="hover:text-brand transition-colors">Strength Training</Link></li>
              <li><Link to="/shop?category=Cardio" className="hover:text-brand transition-colors">Cardio Equipment</Link></li>
              <li><Link to="/shop?category=Recovery" className="hover:text-brand transition-colors">Recovery Tools</Link></li>
              <li><Link to="/shop?category=Apparel" className="hover:text-brand transition-colors">Performance Apparel</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-8 tracking-widest text-sm">ATHLETE SUPPORT</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-brand transition-colors">Track Your Order</Link></li>
              <li><Link to="#" className="hover:text-brand transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="#" className="hover:text-brand transition-colors">Returns & Warranty</Link></li>
              <li><Link to="#" className="hover:text-brand transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-8 tracking-widest text-sm">NEWSLETTER</h4>
            <p className="text-sm text-gray-400 mb-6 font-light">Join the elite. Get training tips and exclusive gear drops.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-brand transition-colors"
              />
              <Button className="bg-brand hover:bg-white hover:text-dark text-white font-bold text-xs tracking-widest py-6 rounded-none transition-colors">
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </div>
        
        <Separator className="my-16 bg-white/10" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-gray-500 font-bold tracking-[0.2em]">
          <p>© 2026 IRON GRIP FITNESS INDIA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <Link to="#" className="hover:text-white transition-colors">PRIVACY POLICY</Link>
            <Link to="#" className="hover:text-white transition-colors">TERMS OF SERVICE</Link>
            <Link to="#" className="hover:text-white transition-colors">COOKIE POLICY</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

