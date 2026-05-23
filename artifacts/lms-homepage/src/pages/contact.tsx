import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

const faqs = [
  { q: "How do I get started?", a: "Register for a free account, browse our 200+ courses, enroll in any course, and start learning immediately." },
  { q: "Can I download course materials?", a: "Yes! Every enrolled course includes downloadable PDFs, notes, and resources available in your dashboard." },
  { q: "What is the refund policy?", a: "We offer a 30-day no-questions-asked money-back guarantee on all paid courses." },
  { q: "How does the Teacher Portal work?", a: "Teachers can manage classes, mark attendance, assign homework, create quizzes, and track student progress all in one place." },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-24 mesh-bg border-b border-border">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6 border border-primary/10">
              <MessageSquare size={14} />Get in Touch
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl font-bold mb-5">
              We'd love to hear from you.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-muted-foreground">
              Whether you have a question, feedback, or need support — our team responds within 24 hours.
            </motion.p>
          </div>
        </section>

        {/* Contact info cards */}
        <section className="py-14 border-b border-border bg-muted/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { icon: Mail, label: "Email Us", value: "hello@learnflow.app", sub: "We reply within 24 hours" },
                { icon: Phone, label: "Call Us", value: "+1 (415) 555-0182", sub: "Mon–Fri, 9AM–6PM PST" },
                { icon: MapPin, label: "Visit Us", value: "San Francisco, CA", sub: "1 Infinite Loop, Suite 100" },
              ].map((c, i) => (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}
                  className="card-premium p-6 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                    <c.icon size={22} className="text-primary" />
                  </div>
                  <p className="font-bold mb-1">{c.label}</p>
                  <p className="text-sm font-semibold text-primary">{c.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1"><Clock size={11} />{c.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Form + FAQ */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <h2 className="text-3xl font-bold mb-2">Send us a message</h2>
                <p className="text-muted-foreground mb-7">Fill in the form and a member of our team will get back to you shortly.</p>

                {sent ? (
                  <div className="text-center py-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle size={44} className="text-emerald-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground">Thank you for reaching out. We'll reply to <strong>{form.email}</strong> within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {[
                      { label: "Your Name", key: "name", type: "text", placeholder: "John Doe" },
                      { label: "Email Address", key: "email", type: "email", placeholder: "you@example.com" },
                      { label: "Subject", key: "subject", type: "text", placeholder: "How can we help?" },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="block text-sm font-medium mb-1.5">{f.label}</label>
                        <input type={f.type} required value={(form as any)[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                          placeholder={f.placeholder}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Message</label>
                      <textarea required rows={5} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        placeholder="Tell us more about your question or feedback..."
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm resize-none" />
                    </div>
                    <Button type="submit" className="w-full h-12 rounded-xl font-bold" disabled={loading} data-testid="btn-send-message">
                      {loading ? "Sending..." : <span className="flex items-center gap-2"><Send size={16} />Send Message</span>}
                    </Button>
                  </form>
                )}
              </motion.div>

              {/* FAQ */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.15 }}>
                <h2 className="text-3xl font-bold mb-2">Frequently Asked</h2>
                <p className="text-muted-foreground mb-7">Quick answers to common questions.</p>
                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <div key={i} className="card-premium p-5">
                      <h4 className="font-bold mb-2">{faq.q}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <img src="/logo.svg" alt="LearnFlow" className="h-8" />
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} LearnFlow Inc.</p>
        </div>
      </footer>
    </div>
  );
}
