import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ShoppingCart, Trash2, ArrowRight, BookOpen, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud } from "lucide-react";

const IconMap: Record<string, any> = { Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud };

export default function Cart() {
  const [, setLocation] = useLocation();
  const { items, removeItem, totalPrice, totalItems } = useCart();

  const discount = Math.round(totalPrice * 0.15);
  const tax = Math.round((totalPrice - discount) * 0.05);
  const total = totalPrice - discount + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20">
          <div className="container mx-auto px-4 max-w-2xl py-32 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                <ShoppingCart size={40} className="text-muted-foreground" />
              </div>
              <h1 className="text-3xl font-bold mb-3">Your cart is empty</h1>
              <p className="text-muted-foreground mb-8 text-lg">Looks like you haven't added any courses yet. Start browsing to find something great.</p>
              <Button size="lg" className="rounded-full px-10 font-semibold" onClick={() => setLocation("/courses")}>Browse Courses</Button>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 md:px-6 py-12 max-w-6xl">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-2">
            Your Cart
          </motion.h1>
          <p className="text-muted-foreground mb-10">{totalItems} course{totalItems !== 1 ? "s" : ""} in your cart</p>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => {
                const Icon = IconMap[item.Icon];
                return (
                  <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                    className="bg-card border border-border rounded-2xl p-5 flex gap-4 items-start shadow-sm">
                    <div className={`w-16 h-16 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                      {Icon && <Icon size={28} className="text-foreground/40" />}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between gap-3">
                        <div>
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{item.category}</span>
                          <h3 className="font-bold text-base mt-1.5 leading-snug">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mt-0.5">by {item.instructor}</p>
                        </div>
                        <button onClick={() => removeItem(item.id)}
                          className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0 h-fit"
                          data-testid={`btn-remove-${item.id}`}>
                          <Trash2 size={17} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-xl font-bold">${item.price}</span>
                        <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                          {Math.round((1 - item.price / item.originalPrice) * 100)}% off
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <button onClick={() => setLocation("/courses")} className="text-sm text-primary font-medium hover:underline flex items-center gap-1 mt-2 pl-1">
                <BookOpen size={14} /> Continue Shopping
              </button>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-28">
                <h2 className="font-bold text-lg mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm mb-5">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal ({totalItems} courses)</span>
                    <span className="font-medium">${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600">
                    <span className="flex items-center gap-1"><Tag size={13} />LearnFlow discount (15%)</span>
                    <span>-${discount}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (5%)</span>
                    <span>${tax}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span className="text-primary">${total}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex gap-2">
                    <input type="text" placeholder="Promo code" className="flex-1 px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/25" />
                    <Button variant="outline" size="sm" className="rounded-xl font-semibold px-4">Apply</Button>
                  </div>
                </div>

                <Button className="w-full h-12 rounded-xl font-bold text-base group" onClick={() => setLocation("/checkout")} data-testid="btn-checkout">
                  Proceed to Checkout <ArrowRight size={17} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-3">Secure 256-bit SSL encrypted checkout</p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
