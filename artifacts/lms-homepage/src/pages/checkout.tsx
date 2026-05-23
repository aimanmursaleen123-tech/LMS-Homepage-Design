import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { CreditCard, Lock, CheckCircle, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

function formatCard(val: string) {
  return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(val: string) {
  const digits = val.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0,2)}/${digits.slice(2)}` : digits;
}

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const discount = Math.round(totalPrice * 0.15);
  const tax = Math.round((totalPrice - discount) * 0.05);
  const total = totalPrice - discount + tax;

  if (!user) {
    setLocation("/login");
    return null;
  }

  if (items.length === 0 && !success) {
    setLocation("/courses");
    return null;
  }

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    const enrolled = JSON.parse(localStorage.getItem("lf_enrolled") || "[]");
    const newEnrolled = [...enrolled, ...items.map(i => ({ ...i, enrolledAt: new Date().toISOString(), progress: 0 }))];
    const unique = newEnrolled.filter((c, idx, arr) => arr.findIndex(x => x.id === c.id) === idx);
    localStorage.setItem("lf_enrolled", JSON.stringify(unique));
    clearCart();
    setLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-20 flex items-center justify-center px-4 py-20">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-emerald-500" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Payment Successful!</h1>
            <p className="text-muted-foreground mb-8 text-base leading-relaxed">
              Your courses are now unlocked. Head to your Student Portal to start learning, track your progress, and download your PDFs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="rounded-full px-8 font-semibold" onClick={() => setLocation("/student-portal")} data-testid="btn-go-portal">
                Go to Student Portal
              </Button>
              <Button variant="outline" className="rounded-full px-8 font-semibold" onClick={() => setLocation("/dashboard")} data-testid="btn-go-dashboard">
                My Dashboard
              </Button>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 md:px-6 py-12 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold mb-1">Checkout</h1>
            <p className="text-muted-foreground mb-10 flex items-center gap-1.5"><Lock size={14} /> Secure encrypted payment</p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Payment form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-3">
              <form onSubmit={handlePay} className="space-y-5">
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                  <h2 className="font-bold text-lg mb-5 flex items-center gap-2"><CreditCard size={20} className="text-primary" />Card Details</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Cardholder Name</label>
                      <input type="text" required value={cardName} onChange={e => setCardName(e.target.value)} placeholder="Full name on card"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm"
                        data-testid="input-card-name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Card Number</label>
                      <input type="text" required value={cardNumber} onChange={e => setCardNumber(formatCard(e.target.value))} placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm font-mono"
                        data-testid="input-card-number" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Expiry Date</label>
                        <input type="text" required value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm"
                          data-testid="input-expiry" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">CVV</label>
                        <input type="text" required value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="123"
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm"
                          data-testid="input-cvv" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                  <h2 className="font-bold text-lg mb-4">Billing Address</h2>
                  <div className="space-y-4">
                    <input type="text" required placeholder="Street address" className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" required placeholder="City" className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm" />
                      <input type="text" required placeholder="ZIP code" className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm" />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full h-13 rounded-xl font-bold text-base" disabled={loading} data-testid="btn-pay">
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Processing payment...</span>
                  ) : (
                    <span className="flex items-center gap-2"><Lock size={16} />Pay ${total} Now</span>
                  )}
                </Button>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Shield size={13} />30-day money-back guarantee. No questions asked.
                </div>
              </form>
            </motion.div>

            {/* Order summary */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm sticky top-28">
                <h2 className="font-bold text-lg mb-5">Order Summary</h2>
                <div className="space-y-3 mb-5">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between gap-2 text-sm">
                      <span className="text-muted-foreground line-clamp-1 flex-1">{item.title}</span>
                      <span className="font-medium shrink-0">${item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice}</span></div>
                  <div className="flex justify-between text-emerald-600"><span>Discount (15%)</span><span>-${discount}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>Tax (5%)</span><span>${tax}</span></div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span className="text-primary">${total}</span></div>
                </div>
                <div className="mt-5 pt-5 border-t border-border space-y-2">
                  {["256-bit SSL encryption", "Instant access after payment", "Downloadable course PDFs", "30-day money-back guarantee"].map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle size={12} className="text-emerald-500 shrink-0" />{f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
