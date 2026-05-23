import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Users, Clock, Filter, Search, ShoppingCart, CheckCircle, Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useCart, CartItem } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";

const ALL_COURSES: CartItem[] = [
  { id: "1", title: "Ethical Hacking & Penetration Testing", category: "Cybersecurity", instructor: "James Carter", price: 49, originalPrice: 99, Icon: "Shield", bg: "bg-red-500/10" },
  { id: "2", title: "Information Technology Fundamentals", category: "IT", instructor: "Priya Sharma", price: 29, originalPrice: 79, Icon: "Monitor", bg: "bg-blue-500/10" },
  { id: "3", title: "Freelancing Mastery: Launch & Scale", category: "Freelancing", instructor: "Omar Hassan", price: 39, originalPrice: 89, Icon: "Briefcase", bg: "bg-amber-500/10" },
  { id: "4", title: "Data Analytics with Python & SQL", category: "Data Science", instructor: "Sarah Chen", price: 59, originalPrice: 119, Icon: "BarChart2", bg: "bg-emerald-500/10" },
  { id: "5", title: "Full-Stack Web Development", category: "Programming", instructor: "Lucas Rivera", price: 69, originalPrice: 139, Icon: "Code2", bg: "bg-purple-500/10" },
  { id: "6", title: "Digital Marketing & SEO", category: "Marketing", instructor: "Aisha Patel", price: 35, originalPrice: 75, Icon: "Globe", bg: "bg-pink-500/10" },
  { id: "7", title: "Machine Learning & AI Basics", category: "AI/ML", instructor: "Dr. Wei Zhang", price: 79, originalPrice: 159, Icon: "Cpu", bg: "bg-violet-500/10" },
  { id: "8", title: "UI/UX Design Masterclass", category: "Design", instructor: "Elena Rodriguez", price: 45, originalPrice: 95, Icon: "PenTool", bg: "bg-cyan-500/10" },
  { id: "9", title: "Network Security & Defense", category: "Cybersecurity", instructor: "Marcus Wright", price: 55, originalPrice: 109, Icon: "Lock", bg: "bg-orange-500/10" },
  { id: "10", title: "Database Management & PostgreSQL", category: "Programming", instructor: "Fatima Al-Zahra", price: 42, originalPrice: 89, Icon: "Database", bg: "bg-teal-500/10" },
  { id: "11", title: "Mobile App Development (React Native)", category: "Programming", instructor: "Jake Morrow", price: 65, originalPrice: 129, Icon: "Smartphone", bg: "bg-indigo-500/10" },
  { id: "12", title: "Cloud Computing with AWS", category: "IT", instructor: "Sophia Li", price: 72, originalPrice: 149, Icon: "Cloud", bg: "bg-sky-500/10" },
];

const IconMap: Record<string, any> = { Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud };

const ratings: Record<string, string> = { "1": "4.9", "2": "4.8", "3": "4.9", "4": "5.0", "5": "4.8", "6": "4.7", "7": "4.9", "8": "5.0", "9": "4.8", "10": "4.7", "11": "4.8", "12": "4.9" };
const students: Record<string, string> = { "1": "18k", "2": "22k", "3": "14k", "4": "19k", "5": "25k", "6": "11k", "7": "9k", "8": "16k", "9": "7k", "10": "8k", "11": "12k", "12": "10k" };
const durations: Record<string, string> = { "1": "32h", "2": "24h", "3": "18h", "4": "40h", "5": "55h", "6": "20h", "7": "45h", "8": "28h", "9": "30h", "10": "22h", "11": "38h", "12": "35h" };
const levels: Record<string, string> = { "1": "Intermediate", "2": "Beginner", "3": "All Levels", "4": "Intermediate", "5": "Advanced", "6": "Beginner", "7": "Intermediate", "8": "All Levels", "9": "Advanced", "10": "Intermediate", "11": "Advanced", "12": "Intermediate" };

const categories = ["All", "Cybersecurity", "IT", "Freelancing", "Data Science", "Programming", "Marketing", "AI/ML", "Design"];

export default function Courses() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { addItem, isInCart } = useCart();
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const filtered = ALL_COURSES.filter((c) => {
    const matchCat = activeCategory === "All" || c.category === activeCategory;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAddToCart = (course: CartItem) => {
    if (!user) { setLocation("/login"); return; }
    addItem(course);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-muted/30 border-b border-border py-14 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">Browse All Courses</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-muted-foreground mb-8">
              Explore {ALL_COURSES.length} expert-led courses. From cybersecurity to freelancing — find your path.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative max-w-xl mx-auto">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="search" placeholder="Search courses, topics, instructors..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm"
                data-testid="input-search" />
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10">
          <div className="flex items-center gap-2 flex-wrap mb-8">
            <Filter size={16} className="text-muted-foreground" />
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
                data-testid={`filter-${cat.toLowerCase().replace("/", "-")}`}>
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No courses found for "{search}".</div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((course, i) => {
                const Icon = IconMap[course.Icon];
                const inCart = isInCart(course.id);
                return (
                  <motion.div key={course.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                    className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col group hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                    <div className={`h-40 ${course.bg} relative flex items-center justify-center`}>
                      {Icon && <Icon size={44} className="text-foreground/20" />}
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 bg-background/85 backdrop-blur text-xs font-semibold rounded-full border border-border">{course.category}</span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 bg-background/85 backdrop-blur text-xs font-medium rounded-full border border-border text-muted-foreground">{levels[course.id]}</span>
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                        <Star size={13} className="fill-amber-400 text-amber-400" />
                        <span className="font-semibold text-foreground">{ratings[course.id]}</span>
                        <span>({students[course.id]} learners)</span>
                        <span className="ml-auto flex items-center gap-1"><Clock size={13} />{durations[course.id]}</span>
                      </div>
                      <h3 className="font-bold text-base leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">{course.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">by {course.instructor}</p>
                      <div className="mt-auto">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xl font-bold text-foreground">${course.price}</span>
                          <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
                          <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                            {Math.round((1 - course.price / course.originalPrice) * 100)}% off
                          </span>
                        </div>
                        <Button onClick={() => handleAddToCart(course)} variant={inCart ? "secondary" : "default"}
                          className="w-full rounded-xl font-medium" data-testid={`btn-add-cart-${course.id}`}>
                          {inCart ? (
                            <><CheckCircle size={16} className="mr-2" />Added to Cart</>
                          ) : (
                            <><ShoppingCart size={16} className="mr-2" />Add to Cart</>
                          )}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </section>
      </main>
    </div>
  );
}
