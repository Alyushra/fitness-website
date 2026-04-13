import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { motion } from 'motion/react';
import { ChevronLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';

export const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
    } else {
      // Final Order Success
      setStep(3);
      clearCart();
    }
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="container mx-auto px-6 py-48 text-center">
        <div className="gym-card bg-muted p-12 inline-block max-w-lg border-dashed">
          <h1 className="text-6xl font-industrial mb-8">YOUR ARMORY IS EMPTY</h1>
          <Button asChild className="gym-button">
            <Link to="/shop"><span>RETURN TO SHOP</span></Link>
          </Button>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="container mx-auto px-6 py-48 text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="gym-card bg-brand p-12"
        >
          <div className="w-24 h-24 bg-white text-black flex items-center justify-center mx-auto mb-8 skew-x-[-10deg]">
            <ShieldCheck className="w-12 h-12 skew-x-[10deg]" />
          </div>
          <h1 className="text-7xl font-industrial mb-4 text-white">ORDER SECURED</h1>
          <p className="text-xl font-medium mb-10 text-white/80">
            Welcome to the elite. Your order has been placed successfully. 
            We've sent a confirmation email to <span className="font-black text-white underline">{formData.email}</span>.
          </p>
          <Button asChild className="gym-button bg-white text-black hover:bg-black hover:text-white w-full">
            <Link to="/"><span>CONTINUE SHOPPING</span></Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-canvas min-h-screen pb-24 pt-32">
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center gap-6 mb-16">
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} 
            className="w-14 h-14 flex items-center justify-center bg-muted border border-border hover:bg-brand hover:text-white transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-7xl font-industrial tracking-wider italic">CHECKOUT</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="flex gap-12 mb-16">
              <div className={`flex items-center gap-4 pb-6 border-b-2 transition-colors ${step >= 1 ? 'border-brand text-white' : 'border-transparent text-gray-600'}`}>
                <span className={`w-10 h-10 flex items-center justify-center font-industrial text-xl skew-x-[-10deg] ${step >= 1 ? 'bg-brand text-white' : 'bg-muted text-gray-600'}`}>
                  <span className="skew-x-[10deg]">1</span>
                </span>
                <span className="text-sm font-industrial tracking-widest uppercase">Shipping</span>
              </div>
              <div className={`flex items-center gap-4 pb-6 border-b-2 transition-colors ${step >= 2 ? 'border-brand text-white' : 'border-transparent text-gray-600'}`}>
                <span className={`w-10 h-10 flex items-center justify-center font-industrial text-xl skew-x-[-10deg] ${step >= 2 ? 'bg-brand text-white' : 'bg-muted text-gray-600'}`}>
                  <span className="skew-x-[10deg]">2</span>
                </span>
                <span className="text-sm font-industrial tracking-widest uppercase">Payment</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-16">
              {step === 1 && (
                <div className="space-y-12">
                  <div className="space-y-8">
                    <h3 className="text-xs font-black tracking-[0.3em] uppercase text-gray-500">Contact Information</h3>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="EMAIL ADDRESS"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                    />
                  </div>

                  <div className="space-y-8">
                    <h3 className="text-xs font-black tracking-[0.3em] uppercase text-gray-500">Shipping Address</h3>
                    <div className="grid grid-cols-2 gap-8">
                      <input
                        required
                        type="text"
                        name="firstName"
                        placeholder="FIRST NAME"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                      />
                      <input
                        required
                        type="text"
                        name="lastName"
                        placeholder="LAST NAME"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                      />
                    </div>
                    <input
                      required
                      type="text"
                      name="address"
                      placeholder="STREET ADDRESS"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                    />
                    <div className="grid grid-cols-2 gap-8">
                      <input
                        required
                        type="text"
                        name="city"
                        placeholder="CITY"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                      />
                      <input
                        required
                        type="text"
                        name="zipCode"
                        placeholder="ZIP CODE"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                      />
                    </div>
                    <input
                      required
                      type="tel"
                      name="phone"
                      placeholder="PHONE NUMBER"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-12">
                  <div className="gym-card bg-brand/10 p-10 flex items-center justify-between border-brand/30">
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-brand/20">
                        <CreditCard className="w-10 h-10 text-brand" />
                      </div>
                      <div>
                        <p className="font-industrial text-2xl tracking-widest">CREDIT / DEBIT CARD</p>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Secure encrypted payment</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-12 h-8 bg-white/10 border border-white/20" />
                      <div className="w-12 h-8 bg-white/10 border border-white/20" />
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <input
                      required
                      type="text"
                      placeholder="CARD NUMBER"
                      className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                    />
                    <div className="grid grid-cols-2 gap-8">
                      <input
                        required
                        type="text"
                        placeholder="MM / YY"
                        className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                      />
                      <input
                        required
                        type="text"
                        placeholder="CVV"
                        className="w-full bg-muted/50 border border-border/50 py-5 px-6 text-sm font-bold placeholder:text-gray-600 placeholder:font-industrial placeholder:tracking-widest focus:outline-none focus:border-brand focus:bg-brand/5 focus:ring-1 focus:ring-brand/20 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              <Button type="submit" className="gym-button w-full py-10 text-3xl">
                <span>{step === 1 ? 'CONTINUE TO PAYMENT' : 'COMPLETE ORDER'}</span>
              </Button>
            </form>
          </div>

          {/* Summary Side */}
          <div className="lg:col-span-5">
            <div className="gym-card bg-muted p-10 sticky top-32">
              <h3 className="text-xs font-black tracking-[0.3em] uppercase text-gray-500 mb-10">Order Summary</h3>
              <div className="space-y-8 mb-10">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-6">
                    <div className="w-24 h-24 bg-black border border-border overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between">
                        <h4 className="font-industrial text-xl tracking-wide leading-tight">{item.name}</h4>
                        <span className="font-industrial text-2xl text-brand">₹{item.price * item.quantity}</span>
                      </div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-6 border-t border-border pt-10">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-gray-500 uppercase tracking-widest">Subtotal</span>
                  <span className="text-white">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-gray-500 uppercase tracking-widest">Shipping</span>
                  <span className="text-brand uppercase tracking-widest">Free</span>
                </div>
                <div className="flex justify-between items-end pt-6 border-t border-border">
                  <span className="font-industrial text-2xl text-gray-500 tracking-widest">TOTAL</span>
                  <span className="font-industrial text-5xl text-brand">₹{cartTotal}</span>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="flex flex-col items-center gap-3 p-6 bg-black/40 border border-border text-center">
                  <Truck className="w-6 h-6 text-brand" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-6 bg-black/40 border border-border text-center">
                  <ShieldCheck className="w-6 h-6 text-brand" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Secure Pay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
