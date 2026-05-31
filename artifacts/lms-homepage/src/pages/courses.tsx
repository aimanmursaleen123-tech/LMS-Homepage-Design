import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Users, Clock, Filter, Search, BookOpen, Download, CheckCircle, Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud, FileText, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";

export interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  Icon: string;
  bg: string;
}

export const ALL_COURSES: Course[] = [
  { id: "1",  title: "HTML & CSS — Web Design Basics",          category: "Programming",    instructor: "Ahmad Raza",       Icon: "Code2",      bg: "bg-orange-500/10" },
  { id: "2",  title: "Java Programming — Beginner to Pro",      category: "Programming",    instructor: "Priya Sharma",     Icon: "Coffee",     bg: "bg-red-500/10" },
  { id: "3",  title: "Freelancing Mastery: Launch & Scale",     category: "Freelancing",    instructor: "Omar Hassan",      Icon: "Briefcase",  bg: "bg-amber-500/10" },
  { id: "4",  title: "Full-Stack Web Development",              category: "Programming",    instructor: "Lucas Rivera",     Icon: "Globe",      bg: "bg-purple-500/10" },
  { id: "5",  title: "Data Analytics with Python & SQL",        category: "Data Science",   instructor: "Sarah Chen",       Icon: "BarChart2",  bg: "bg-emerald-500/10" },
  { id: "6",  title: "Ethical Hacking & Penetration Testing",   category: "Cybersecurity",  instructor: "James Carter",     Icon: "Shield",     bg: "bg-red-500/10" },
  { id: "7",  title: "Digital Marketing & SEO",                 category: "Marketing",      instructor: "Aisha Patel",      Icon: "Globe",      bg: "bg-pink-500/10" },
  { id: "8",  title: "Machine Learning & AI Basics",            category: "AI/ML",          instructor: "Dr. Wei Zhang",    Icon: "Cpu",        bg: "bg-violet-500/10" },
  { id: "9",  title: "UI/UX Design Masterclass",                category: "Design",         instructor: "Elena Rodriguez",  Icon: "PenTool",    bg: "bg-cyan-500/10" },
  { id: "10", title: "Database Management & PostgreSQL",        category: "Programming",    instructor: "Fatima Al-Zahra", Icon: "Database",   bg: "bg-teal-500/10" },
  { id: "11", title: "Mobile App Development (React Native)",   category: "Programming",    instructor: "Jake Morrow",      Icon: "Smartphone", bg: "bg-indigo-500/10" },
  { id: "12", title: "Cloud Computing with AWS",                category: "IT",             instructor: "Sophia Li",        Icon: "Cloud",      bg: "bg-sky-500/10" },
  { id: "13", title: "Network Security & Defense",              category: "Cybersecurity",  instructor: "Marcus Wright",    Icon: "Lock",       bg: "bg-orange-500/10" },
  { id: "14", title: "Information Technology Fundamentals",     category: "IT",             instructor: "Dr. Ali Khan",     Icon: "Monitor",    bg: "bg-blue-500/10" },
];

const IconMap: Record<string, any> = { Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud, FileText, Coffee };

const ratings: Record<string, string> = { "1":"4.9","2":"4.8","3":"4.9","4":"4.8","5":"5.0","6":"4.9","7":"4.7","8":"4.9","9":"5.0","10":"4.7","11":"4.8","12":"4.9","13":"4.8","14":"4.8" };
const students: Record<string, string> = { "1":"31k","2":"27k","3":"14k","4":"25k","5":"19k","6":"18k","7":"11k","8":"9k","9":"16k","10":"8k","11":"12k","12":"10k","13":"7k","14":"22k" };
const durations: Record<string, string> = { "1":"20h","2":"35h","3":"18h","4":"55h","5":"40h","6":"32h","7":"20h","8":"45h","9":"28h","10":"22h","11":"38h","12":"35h","13":"30h","14":"24h" };
const levels: Record<string, string> = { "1":"Beginner","2":"Beginner","3":"All Levels","4":"Advanced","5":"Intermediate","6":"Intermediate","7":"Beginner","8":"Intermediate","9":"All Levels","10":"Intermediate","11":"Advanced","12":"Intermediate","13":"Advanced","14":"Beginner" };

const categories = ["All", "Programming", "Freelancing", "Cybersecurity", "Data Science", "Marketing", "AI/ML", "Design", "IT"];

export default function Courses() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const filtered = ALL_COURSES.filter((c) => {
    const matchCat = activeCategory === "All" || c.category === activeCategory;
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleRead = (id: string) => {
    if (!user) { setLocation("/login"); return; }
    setLocation(`/course/${id}`);
  };

  const handleDownload = (course: Course) => {
    if (!user) { setLocation("/login"); return; }
    const content = generatePDFContent(course);
    const blob = new Blob([content], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${course.title.replace(/[^a-z0-9]/gi, "_")}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-muted/30 border-b border-border py-14 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-semibold mb-4">
                100% Free — No Payment Required
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">
              Browse All Courses
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-muted-foreground mb-8">
              {ALL_COURSES.length} expert-led courses — completely free. Login, read online, and download PDF anytime.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative max-w-xl mx-auto">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search courses, topics, instructors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary shadow-sm"
                data-testid="input-search"
              />
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-10">
          <div className="flex items-center gap-2 flex-wrap mb-8">
            <Filter size={16} className="text-muted-foreground" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
                data-testid={`filter-${cat.toLowerCase().replace(/[^a-z]/g, "-")}`}
              >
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
                return (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col group hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                  >
                    <div className={`h-40 ${course.bg} relative flex items-center justify-center`}>
                      {Icon && <Icon size={44} className="text-foreground/20" />}
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 bg-background/85 backdrop-blur text-xs font-semibold rounded-full border border-border">
                          {course.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                          FREE
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2.5 py-1 bg-background/85 backdrop-blur text-xs font-medium rounded-full border border-border text-muted-foreground">
                          {levels[course.id]}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                        <Star size={13} className="fill-amber-400 text-amber-400" />
                        <span className="font-semibold text-foreground">{ratings[course.id]}</span>
                        <span>({students[course.id]})</span>
                        <span className="ml-auto flex items-center gap-1"><Clock size={13} />{durations[course.id]}</span>
                      </div>
                      <h3 className="font-bold text-base leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">by {course.instructor}</p>

                      <div className="mt-auto flex flex-col gap-2">
                        <Button
                          onClick={() => handleRead(course.id)}
                          className="w-full rounded-xl font-medium"
                          data-testid={`btn-read-${course.id}`}
                        >
                          <BookOpen size={16} className="mr-2" />
                          Read Online
                        </Button>
                        <Button
                          onClick={() => handleDownload(course)}
                          variant="outline"
                          className="w-full rounded-xl font-medium"
                          data-testid={`btn-download-${course.id}`}
                        >
                          <Download size={16} className="mr-2" />
                          Download PDF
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

function generatePDFContent(course: Course): string {
  const contents: Record<string, string> = {
    "1": `LearnFlow — HTML & CSS: Web Design Basics
by Ahmad Raza
==============================================

MODULE 1: INTRODUCTION TO HTML
--------------------------------
HTML (HyperText Markup Language) is the foundation of every website.
Every page you see on the internet is built with HTML.

Lesson 1.1 — What is HTML?
HTML uses "tags" to structure content. Example:
  <h1>Hello World</h1>
  <p>This is a paragraph.</p>

Lesson 1.2 — Basic HTML Structure
  <!DOCTYPE html>
  <html>
    <head>
      <title>My First Page</title>
    </head>
    <body>
      <h1>Welcome!</h1>
      <p>This is my website.</p>
    </body>
  </html>

Lesson 1.3 — Common HTML Tags
  <h1> to <h6>  — Headings
  <p>           — Paragraph
  <a href="">   — Link
  <img src="">  — Image
  <ul> <li>     — List
  <div>         — Container
  <form>        — Form

MODULE 2: CSS BASICS
---------------------
CSS (Cascading Style Sheets) makes your HTML beautiful.

Lesson 2.1 — Adding CSS
  <style>
    h1 { color: blue; font-size: 32px; }
    p  { color: gray; }
  </style>

Lesson 2.2 — CSS Properties
  color         — text color
  background    — background color
  font-size     — text size
  margin        — space outside
  padding       — space inside
  border        — border around element
  width/height  — size

Lesson 2.3 — CSS Flexbox (Layout)
  .container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
  }

MODULE 3: BUILDING YOUR FIRST WEBSITE
---------------------------------------
Project: Personal Portfolio Page
- Header with your name and navigation
- About Me section
- Skills list
- Contact form

PRACTICE EXERCISES:
1. Create a webpage with your name, photo, and a short bio
2. Style it with colors and fonts of your choice
3. Add a navigation menu at the top
4. Make it look good on mobile using media queries

RESOURCES:
- MDN Web Docs: developer.mozilla.org
- W3Schools: w3schools.com
- Practice: codepen.io

Congratulations! You've completed HTML & CSS Basics.
Download certificate from your Student Portal.`,

    "2": `LearnFlow — Java Programming: Beginner to Pro
by Priya Sharma
==============================================

MODULE 1: INTRODUCTION TO JAVA
--------------------------------
Java is one of the most popular programming languages in the world.
Used in Android apps, banking systems, and large enterprises.

Lesson 1.1 — What is Java?
Java runs on any computer — "Write Once, Run Anywhere."
It is object-oriented, fast, and secure.

Lesson 1.2 — Your First Java Program
  public class HelloWorld {
    public static void main(String[] args) {
      System.out.println("Hello, World!");
    }
  }

Lesson 1.3 — Variables & Data Types
  int age = 25;
  double price = 99.99;
  String name = "Ali";
  boolean isStudent = true;

MODULE 2: CONTROL FLOW
-----------------------
Lesson 2.1 — If/Else
  if (age >= 18) {
    System.out.println("Adult");
  } else {
    System.out.println("Minor");
  }

Lesson 2.2 — Loops
  for (int i = 1; i <= 10; i++) {
    System.out.println(i);
  }

  while (count < 5) {
    count++;
  }

MODULE 3: OBJECT-ORIENTED PROGRAMMING (OOP)
---------------------------------------------
Lesson 3.1 — Classes & Objects
  public class Student {
    String name;
    int age;

    public void greet() {
      System.out.println("Hello, I am " + name);
    }
  }

  Student s = new Student();
  s.name = "Sara";
  s.greet();

Lesson 3.2 — Four Pillars of OOP
  1. Encapsulation — hide data using private fields
  2. Inheritance   — child class extends parent class
  3. Polymorphism  — same method, different behavior
  4. Abstraction   — hide complexity, show simplicity

MODULE 4: ARRAYS & COLLECTIONS
--------------------------------
  int[] numbers = {1, 2, 3, 4, 5};
  ArrayList<String> list = new ArrayList<>();
  list.add("Apple");
  list.add("Banana");

PRACTICE PROJECTS:
1. Student Grade Calculator
2. Simple Bank Account System
3. Quiz App (console-based)
4. Library Management System

Congratulations! You've completed Java Programming.`,

    "3": `LearnFlow — Freelancing Mastery: Launch & Scale
by Omar Hassan
==============================================

MODULE 1: WHAT IS FREELANCING?
--------------------------------
Freelancing means working for yourself — you choose your clients,
your projects, and your working hours.

Top Freelancing Platforms:
  - Fiverr (fiverr.com)
  - Upwork (upwork.com)
  - Freelancer (freelancer.com)
  - PeoplePerHour

MODULE 2: SETTING UP YOUR PROFILE
-----------------------------------
Lesson 2.1 — Creating a Winning Profile
  - Professional photo (clear, smiling)
  - Strong headline: "Expert Web Developer | 5 Years Experience"
  - Detailed bio explaining your skills and what you offer
  - Portfolio: show your best work (even student projects)

Lesson 2.2 — Choosing Your Niche
  Popular niches:
  - Web Development (HTML, React, WordPress)
  - Graphic Design (Logo, Social Media)
  - Content Writing
  - Video Editing
  - Digital Marketing
  - Data Entry

MODULE 3: FINDING YOUR FIRST CLIENT
-------------------------------------
Lesson 3.1 — Writing Proposals
  - Read the job description carefully
  - Start with the client's problem
  - Explain how YOU will solve it
  - Show relevant work samples
  - Keep it short and clear

Sample Proposal:
  "Hello! I noticed you need a professional website.
   I have built 20+ websites for small businesses.
   I can complete your project in 5 days.
   Here are similar projects I've done: [links]
   Let's discuss your requirements!"

Lesson 3.2 — Pricing Your Work
  Beginner: $5–$25 per project (build reviews)
  Intermediate: $25–$100 per project
  Expert: $100–$500+ per project

MODULE 4: GROWING YOUR BUSINESS
---------------------------------
  - Always deliver on time
  - Ask happy clients for 5-star reviews
  - Raise your prices as you gain experience
  - Offer packages (Basic/Standard/Premium)
  - Learn new skills to expand your services

MODULE 5: PAYMENTS & FINANCES
-------------------------------
  - PayPal (most common)
  - Payoneer (great for Pakistan/India)
  - Bank Transfer
  - Keep 20–30% for taxes
  - Track all income and expenses

TIPS FOR SUCCESS:
  1. Be patient — first client takes time
  2. Never miss a deadline
  3. Communicate clearly and regularly
  4. Always over-deliver on quality
  5. Keep learning new skills

Congratulations! You're ready to start freelancing!`,
  };

  return contents[course.id] || `LearnFlow — ${course.title}
by ${course.instructor}
${"=".repeat(50)}

MODULE 1: INTRODUCTION
------------------------
Welcome to ${course.title}!
This course covers everything from basics to advanced topics.

Instructor: ${course.instructor}
Category: ${course.category}
Level: ${["Beginner","Intermediate","Advanced","All Levels"][parseInt(course.id) % 4]}

MODULE 2: CORE CONCEPTS
-------------------------
This course includes:
- Video lectures and written materials
- Practice exercises and quizzes
- Real-world projects
- Certificate on completion

MODULE 3: PROJECTS & PRACTICE
-------------------------------
Hands-on projects are included to reinforce learning.
Complete all modules to earn your course certificate.

Access your certificate from the Student Portal after completion.

Good luck and happy learning!
— LearnFlow Team
`;
}
