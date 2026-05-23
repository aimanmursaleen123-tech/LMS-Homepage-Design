import { motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  ArrowRight, PlayCircle, Star, TrendingUp, Target, Users, Award,
  Shield, Monitor, Briefcase, BarChart2, Code2, Globe, CheckCircle, Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

const featuredCourses = [
  { title: "Ethical Hacking & Penetration Testing", category: "Cybersecurity", instructor: "James Carter", rating: "4.9", students: "18k", bg: "bg-red-500/10", Icon: Shield },
  { title: "Information Technology Fundamentals", category: "IT", instructor: "Priya Sharma", rating: "4.8", students: "22k", bg: "bg-blue-500/10", Icon: Monitor },
  { title: "Freelancing Mastery: Launch & Scale", category: "Freelancing", instructor: "Omar Hassan", rating: "4.9", students: "14k", bg: "bg-amber-500/10", Icon: Briefcase },
  { title: "Data Analytics with Python & SQL", category: "Data Science", instructor: "Sarah Chen", rating: "5.0", students: "19k", bg: "bg-emerald-500/10", Icon: BarChart2 },
  { title: "Full-Stack Web Development", category: "Programming", instructor: "Lucas Rivera", rating: "4.8", students: "25k", bg: "bg-purple-500/10", Icon: Code2 },
  { title: "Digital Marketing & SEO", category: "Marketing", instructor: "Aisha Patel", rating: "4.7", students: "11k", bg: "bg-pink-500/10", Icon: Globe },
];

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

export default function Home() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  const handleStart = () => setLocation(user ? "/courses" : "/register");
  const handleCTA = () => setLocation(user ? "/courses" : "/register");

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative pt-16 pb-20 md:pt-28 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6 border border-primary/10">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span>Trusted by 50,000+ learners worldwide</span>
                </motion.div>
                <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6">
                  Master new skills.<br /><span className="gradient-text">Advance your career.</span>
                </motion.h1>
                <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                  LearnFlow is the next-generation learning platform for ambitious professionals. Access world-class courses — from cybersecurity to data science — designed for real results.
                </motion.p>
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="h-14 px-8 rounded-full text-base font-semibold shadow-md group" onClick={handleStart} data-testid="btn-hero-start">
                    Start Learning Free <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-base font-medium group" onClick={() => setLocation("/courses")} data-testid="btn-hero-courses">
                    <PlayCircle size={20} className="mr-2 text-muted-foreground group-hover:text-primary transition-colors" /> Browse Courses
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative mx-auto w-full max-w-lg lg:max-w-none">
                <div className="aspect-[4/3] rounded-2xl bg-card border border-border shadow-2xl overflow-hidden relative">
                  <div className="absolute top-0 inset-x-0 h-12 border-b border-border bg-muted/30 flex items-center px-4 gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400/80" /><div className="w-3 h-3 rounded-full bg-amber-400/80" /><div className="w-3 h-3 rounded-full bg-green-400/80" />
                    </div>
                    <div className="ml-4 text-xs text-muted-foreground font-mono">learnflow.app/dashboard</div>
                  </div>
                  <div className="pt-16 p-6 md:p-8 h-full flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="h-3 w-20 bg-muted rounded mb-2" />
                        <div className="h-7 w-44 bg-foreground/10 rounded" />
                      </div>
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center"><TrendingUp className="text-primary" size={22} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[["Progress", "68%", "bg-primary/10"], ["Courses", "3", "bg-emerald-500/10"]].map(([l, v, bg]) => (
                        <div key={l} className={`${bg} rounded-xl p-4 border border-border/30`}>
                          <div className="h-2.5 w-14 bg-muted-foreground/30 rounded mb-2.5" />
                          <div className="text-xl font-bold text-foreground">{v}</div>
                          <div className="text-xs text-muted-foreground mt-1">{l}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex-grow bg-accent/40 rounded-xl border border-primary/10 p-4 flex flex-col justify-center items-center text-center">
                      <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center mb-3"><Play className="text-primary ml-0.5" size={18} /></div>
                      <div className="h-3.5 w-36 bg-foreground/15 rounded mb-2" />
                      <div className="h-2.5 w-24 bg-muted-foreground/30 rounded" />
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-2xl -z-10" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────────── */}
        <section className="border-y border-border bg-muted/20 py-12">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[{ n: "50,000+", l: "Active Learners" }, { n: "200+", l: "Premium Courses" }, { n: "4.9", l: "Average Rating" }, { n: "98%", l: "Completion Rate" }].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{s.n}</div>
                  <div className="text-sm font-medium text-muted-foreground">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────────── */}
        <section id="features" className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Why LearnFlow</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-5">Everything you need to master your craft.</h2>
              <p className="text-lg text-muted-foreground">Built for focus and results. Our platform removes distractions so you can absorb knowledge effectively.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { Icon: Target, title: "Structured Learning Paths", desc: "Follow curated journeys designed by industry experts to take you from beginner to master." },
                { Icon: Users, title: "Student & Teacher Portals", desc: "Dedicated dashboards for students to track progress and teachers to manage classes — with attendance, quizzes, and homework." },
                { Icon: Award, title: "Verified Certificates", desc: "Earn downloadable, verifiable credentials upon completion to showcase your new skills to employers." },
              ].map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <f.Icon className="text-primary" size={24} />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{f.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Courses ──────────────────────────────────── */}
        <section id="courses" className="py-20 md:py-32 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Top Programs</p>
                <h2 className="text-3xl md:text-4xl font-bold">Featured Courses</h2>
              </div>
              <Button variant="ghost" className="hidden md:flex group font-semibold" onClick={() => setLocation("/courses")} data-testid="btn-view-all-courses">
                View all 12 courses <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col group hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div className={`h-44 ${c.bg} relative flex items-center justify-center`}>
                    <c.Icon size={48} className="text-foreground/20" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-background/85 backdrop-blur text-xs font-semibold rounded-full border border-border">{c.category}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                      <span className="text-sm font-semibold">{c.rating}</span>
                      <span className="text-sm text-muted-foreground">({c.students} learners)</span>
                    </div>
                    <h4 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors leading-snug">{c.title}</h4>
                    <p className="text-sm text-muted-foreground mb-5 flex-grow">By {c.instructor}</p>
                    <Button className="w-full font-semibold" onClick={() => setLocation(user ? "/courses" : "/login")} data-testid={`btn-enroll-home-${i}`}>
                      Enroll Now
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-8 md:hidden font-semibold" onClick={() => setLocation("/courses")}>View all courses</Button>
          </div>
        </section>

        {/* ── How It Works ─────────────────────────────────────── */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="text-center mb-14">
              <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">How It Works</p>
              <h2 className="text-3xl md:text-4xl font-bold">Start learning in 3 steps.</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Create your account", desc: "Sign up free as a student or teacher. No credit card required. Pick your role and get started instantly." },
                { step: "02", title: "Enroll in a course", desc: "Browse 200+ expert courses. Add to cart, pay securely, and get instant access — including downloadable PDFs." },
                { step: "03", title: "Track your progress", desc: "Use your Student Portal to track attendance, quiz scores, homework, and download your certificate." },
              ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="relative text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-5 shadow-md">{s.step}</div>
                  <h4 className="text-xl font-bold mb-3">{s.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonials ─────────────────────────────────────── */}
        <section className="py-20 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">Trusted by ambitious professionals.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Michael T.", role: "Senior Engineer at TechCorp", quote: "The depth of the cybersecurity courses here is unmatched. Practical knowledge I apply daily.", initials: "MT", color: "from-blue-500 to-indigo-500" },
                { name: "Jessica W.", role: "Product Manager", quote: "LearnFlow helped me transition from engineering to product management seamlessly. The portals are incredible.", initials: "JW", color: "from-violet-500 to-purple-500" },
                { name: "Alex K.", role: "Lead Designer", quote: "Finally, a platform that respects my time. High signal, low noise. My UI/UX skills are at a whole new level.", initials: "AK", color: "from-emerald-500 to-teal-500" },
              ].map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                  <div className="flex items-center gap-1 mb-5">{[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-amber-400 text-amber-400" />)}</div>
                  <p className="text-foreground leading-relaxed mb-7 text-base">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>{t.initials}</div>
                    <div><p className="font-bold text-sm">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ───────────────────────────────────────── */}
        <section className="py-20 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.12),transparent_60%)]" />
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-5">Ready to accelerate your growth?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10">Join 50,000+ professionals upgrading their skills with LearnFlow.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="h-14 px-10 rounded-full text-base font-bold shadow-lg" onClick={handleCTA} data-testid="btn-cta-start">
                Get Started for Free
              </Button>
              <Button size="lg" variant="outline"
                className="h-14 px-10 rounded-full text-base font-bold bg-transparent border-primary-foreground/30 hover:bg-primary-foreground/10 text-primary-foreground hover:text-primary-foreground"
                onClick={() => setLocation("/contact")} data-testid="btn-cta-contact">
                Talk to Us
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/50 mt-6">No credit card required. Free to register.</p>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <img src="/logo.svg" alt="LearnFlow" className="h-9" />
              </div>
              <p className="text-muted-foreground max-w-xs mb-4 leading-relaxed text-sm">The premier platform for ambitious learners seeking to upgrade skills and accelerate careers.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2.5">
                {[["Browse Courses", "/courses"], ["Student Portal", "/student-portal"], ["Teacher Portal", "/teacher-portal"], ["Take a Quiz", "/quiz"]].map(([l, h]) => (
                  <li key={l}><button onClick={() => setLocation(h)} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2.5">
                {[["About Us", "/about"], ["Contact", "/contact"]].map(([l, h]) => (
                  <li key={l}><button onClick={() => setLocation(h)} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Account</h4>
              <ul className="space-y-2.5">
                {[["Log In", "/login"], ["Register", "/register"], ["Dashboard", "/dashboard"]].map(([l, h]) => (
                  <li key={l}><button onClick={() => setLocation(h)} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l}</button></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} LearnFlow Inc. All rights reserved.</p>
            <div className="flex gap-4">
              {["Twitter", "LinkedIn", "GitHub"].map(n => (
                <a key={n} href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">{n}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
