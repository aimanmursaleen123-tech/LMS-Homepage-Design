import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Download, BookOpen, Clock, Users, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { ALL_COURSES } from "./courses";

const COURSE_CONTENT: Record<string, { modules: { title: string; lessons: { title: string; body: string; code?: string }[] }[] }> = {
  "1": {
    modules: [
      {
        title: "Introduction to HTML",
        lessons: [
          {
            title: "What is HTML?",
            body: "HTML (HyperText Markup Language) is the building block of every website. Every page you visit — Google, YouTube, Facebook — uses HTML. HTML uses tags to tell the browser what to display.",
            code: `<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Hello World!</h1>\n    <p>Welcome to my website.</p>\n  </body>\n</html>`,
          },
          {
            title: "Important HTML Tags",
            body: "These are the most-used tags. Learn these first and you can build any webpage:",
            code: `<h1> to <h6>    — Headings\n<p>              — Paragraph\n<a href="...">   — Link\n<img src="...">  — Image\n<ul> + <li>      — Bullet list\n<div>            — Container\n<form>           — Form\n<input>          — Text box`,
          },
        ],
      },
      {
        title: "CSS Styling",
        lessons: [
          {
            title: "What is CSS?",
            body: "CSS (Cascading Style Sheets) makes your HTML beautiful — colors, fonts, layout, spacing. Without CSS, websites look like plain text documents.",
            code: `h1 {\n  color: #6c47ff;\n  font-size: 36px;\n  font-weight: bold;\n}\n\np {\n  color: #475569;\n  font-size: 16px;\n  line-height: 1.7;\n}`,
          },
          {
            title: "CSS Flexbox Layout",
            body: "Flexbox is the easiest way to arrange items in a row or column. Used in almost every modern website:",
            code: `.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n\n/* Responsive: stack on mobile */\n@media (max-width: 768px) {\n  .container { flex-direction: column; }\n}`,
          },
        ],
      },
      {
        title: "Your First Website Project",
        lessons: [
          {
            title: "Build a Personal Portfolio",
            body: "Now let's build a real website! Your portfolio will have: Navbar, Hero section, About, Skills, Projects, Contact form, and Footer.",
            code: `/* File structure */\nindex.html   — Main HTML page\nstyle.css    — All your styles\nscript.js    — Small interactions\nimages/      — Your photos`,
          },
        ],
      },
    ],
  },
  "2": {
    modules: [
      {
        title: "Getting Started with Java",
        lessons: [
          {
            title: "What is Java & Why Learn It?",
            body: "Java is used in billions of devices — Android apps, banking systems, enterprise software. Java's motto: Write Once, Run Anywhere. It's one of the highest-paying skills in the market.",
            code: `public class HelloWorld {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n    System.out.println("I am learning Java!");\n  }\n}`,
          },
          {
            title: "Variables and Data Types",
            body: "Variables store data. Java requires you to declare the type before using a variable:",
            code: `int age = 22;               // whole number\ndouble price = 299.99;      // decimal number\nString name = "Ali Khan";   // text\nboolean isLoggedIn = true;  // true or false\nchar grade = 'A';           // single character\n\nSystem.out.println(name + " is " + age + " years old.");`,
          },
        ],
      },
      {
        title: "Control Flow & Logic",
        lessons: [
          {
            title: "If / Else Conditions",
            body: "Conditions let your program make decisions based on data — like a traffic light deciding when to show red or green:",
            code: `int marks = 87;\n\nif (marks >= 90) {\n  System.out.println("Grade: A+ Excellent!");\n} else if (marks >= 80) {\n  System.out.println("Grade: A  Very Good!");\n} else if (marks >= 70) {\n  System.out.println("Grade: B  Good");\n} else {\n  System.out.println("Grade: F  Try Again");\n}`,
          },
          {
            title: "Loops — Repeat Actions",
            body: "Loops run code multiple times automatically — saving you from writing the same thing 100 times:",
            code: `// For loop — runs exactly 10 times\nfor (int i = 1; i <= 10; i++) {\n  System.out.println(i + " x 5 = " + (i * 5));\n}\n\n// For-each — loop through a list\nString[] names = {"Ali", "Sara", "Omar"};\nfor (String name : names) {\n  System.out.println("Hello, " + name);\n}`,
          },
        ],
      },
      {
        title: "Object-Oriented Programming (OOP)",
        lessons: [
          {
            title: "Classes and Objects",
            body: "OOP is the heart of Java. A Class is a blueprint (like a house plan). An Object is something created from that blueprint (the actual house).",
            code: `public class Student {\n  String name;\n  int age;\n  double cgpa;\n\n  public void printReport() {\n    System.out.println("Name: " + name);\n    System.out.println("CGPA: " + cgpa);\n  }\n}\n\n// Create objects:\nStudent s1 = new Student();\ns1.name = "Sara Ali";\ns1.cgpa = 3.8;\ns1.printReport();`,
          },
        ],
      },
    ],
  },
  "3": {
    modules: [
      {
        title: "Understanding Freelancing",
        lessons: [
          {
            title: "What is Freelancing?",
            body: "Freelancing means working independently — you are your own boss. You choose clients, set prices, and work from anywhere. Pakistan and India have millions of successful freelancers earning in dollars!",
            code: `TOP PLATFORMS:\nFiverr        — fiverr.com      (best for beginners)\nUpwork        — upwork.com     (higher paying)\nFreelancer    — freelancer.com\nPeoplePerHour — peopleperhour.com\n\nIN-DEMAND SKILLS:\nWeb Dev · Design · Video Editing\nContent Writing · Data Entry · SEO`,
          },
          {
            title: "Choose Your Niche",
            body: "Focus on ONE skill first. Master it. Then expand. Beginners who try to do everything succeed at nothing.",
            code: `WEB DEVELOPMENT    $15-$80/hour\nGRAPHIC DESIGN     $10-$50/hour\nVIDEO EDITING      $15-$60/hour\nCONTENT WRITING    $10-$40/hour\nDATA ENTRY         $5-$20/hour  (easy start!)`,
          },
        ],
      },
      {
        title: "Profile & Winning Proposals",
        lessons: [
          {
            title: "Building a Professional Profile",
            body: "Your profile is your online shop. First impressions matter — make it professional, clear, and specific.",
            code: `HEADLINE FORMULA:\n[Skill] + [Specialization] + [Credibility]\n\nEXAMPLES:\n"Expert WordPress Developer | 200+ Sites Built"\n"Professional Logo Designer | Fast Delivery"\n"Video Editor | YouTube & Instagram Reels"`,
          },
          {
            title: "Writing Proposals That Win",
            body: "90% of beginners write bad proposals. Follow this exact template to stand out:",
            code: `Line 1: Show you READ the job description\n"I see you need a modern e-commerce website."\n\nLine 2: Prove you CAN do it\n"I have built 30+ WooCommerce stores."\n\nLine 3: Timeline\n"Your website will be ready in 5 days."\n\nLine 4: Ask a smart question\n"Do you have a logo ready, or shall I create one?"\n\nRULE: Keep it under 150 words!`,
          },
        ],
      },
      {
        title: "Pricing & Getting Paid",
        lessons: [
          {
            title: "How to Price Your Work",
            body: "Start low to get reviews, then raise prices as your reputation grows:",
            code: `BEGINNER  (0-5 reviews)  :  $5  - $25\nGROWING   (5-20 reviews) :  $25 - $150\nEXPERT    (20+ reviews)  :  $150 - $1000+`,
          },
          {
            title: "Getting Paid in Pakistan & India",
            body: "Best payment methods for South Asian freelancers:",
            code: `PAYONEER   payoneer.com  — Best for PK/IN\nPAYPAL     paypal.com    — Widely accepted\nSKRILL     skrill.com    — Good alternative\n\nTIP: Open Payoneer first!\nKeep 20% of every earning as savings.`,
          },
        ],
      },
    ],
  },
};

const DEFAULT_CONTENT = {
  modules: [
    {
      title: "Introduction",
      lessons: [
        {
          title: "Welcome to this Course",
          body: "This course covers everything from basics to advanced topics. Work through each module at your own pace. All content is 100% free.",
          code: `// Full course content is being prepared.\n// Check back soon for complete lessons!`,
        },
      ],
    },
  ],
};

const durations: Record<string, string> = { "1":"20h","2":"35h","3":"18h","4":"55h","5":"40h","6":"32h","7":"20h","8":"45h","9":"28h","10":"22h","11":"38h","12":"35h","13":"30h","14":"24h" };
const students: Record<string, string> = { "1":"31k","2":"27k","3":"14k","4":"25k","5":"19k","6":"18k","7":"11k","8":"9k","9":"16k","10":"8k","11":"12k","12":"10k","13":"7k","14":"22k" };

export default function CourseReader() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const id = params.id ?? "1";

  const course = ALL_COURSES.find((c) => c.id === id);
  const content = COURSE_CONTENT[id] ?? DEFAULT_CONTENT;

  if (!user) {
    setLocation("/login");
    return null;
  }

  if (!course) {
    setLocation("/courses");
    return null;
  }

  const handleDownload = () => {
    const modules = content.modules
      .map((m, mi) => {
        const lessons = m.lessons
          .map((l) => `  Lesson: ${l.title}\n  ${l.body}${l.code ? "\n\n  Code Example:\n  " + l.code.split("\n").join("\n  ") : ""}`)
          .join("\n\n");
        return `MODULE ${mi + 1}: ${m.title}\n${"─".repeat(50)}\n${lessons}`;
      })
      .join("\n\n");

    const text = `LearnFlow Academy\n${"═".repeat(60)}\nCOURSE: ${course.title}\nINSTRUCTOR: ${course.instructor}\nCATEGORY: ${course.category}\n${"═".repeat(60)}\n\n${modules}\n\n${"═".repeat(60)}\nCongratulations on completing this course!\nLearnFlow Academy — Learn · Grow · Succeed\n${"═".repeat(60)}`;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${course.title.replace(/[^a-z0-9]/gi, "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="bg-gradient-to-br from-primary via-primary/90 to-blue-600 text-primary-foreground py-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <button
              onClick={() => setLocation("/courses")}
              className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground text-sm mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Courses
            </button>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-3">
                  {course.category}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-snug">{course.title}</h1>
                <p className="text-primary-foreground/80 text-sm mb-4">by {course.instructor}</p>
                <div className="flex flex-wrap gap-4 text-sm text-primary-foreground/90">
                  <span className="flex items-center gap-1.5"><Star size={14} className="fill-amber-300 text-amber-300" /> 4.9 rating</span>
                  <span className="flex items-center gap-1.5"><Users size={14} /> {students[id]} learners</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {durations[id]}</span>
                  <span className="flex items-center gap-1.5 bg-green-500/90 px-2.5 py-0.5 rounded-full font-bold text-white text-xs">FREE</span>
                </div>
              </div>
              <Button onClick={handleDownload} variant="secondary" className="flex items-center gap-2 shrink-0">
                <Download size={16} /> Download PDF
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto max-w-4xl px-4 py-10">
          <div className="flex gap-8">
            <div className="hidden md:block w-60 shrink-0">
              <div className="sticky top-24 bg-card border border-border rounded-2xl p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Course Modules</p>
                {content.modules.map((m, mi) => (
                  <a
                    key={mi}
                    href={`#module-${mi}`}
                    className="flex items-center gap-2 text-sm py-2 px-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                  >
                    <span className="w-5 h-5 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-bold shrink-0">{mi + 1}</span>
                    <span className="line-clamp-1">{m.title}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              {content.modules.map((mod, mi) => (
                <motion.div
                  key={mi}
                  id={`module-${mi}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: mi * 0.1 }}
                  className="mb-8 bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
                >
                  <div className="bg-primary/5 border-b border-border px-6 py-4 flex items-center gap-3">
                    <span className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shrink-0">{mi + 1}</span>
                    <h2 className="font-bold text-base">{mod.title}</h2>
                  </div>
                  <div className="p-6 space-y-6">
                    {mod.lessons.map((lesson, li) => (
                      <div key={li} className="border-b border-border last:border-none pb-6 last:pb-0">
                        <div className="flex items-center gap-2 mb-2">
                          <ChevronRight size={14} className="text-primary" />
                          <h3 className="font-semibold text-base">{lesson.title}</h3>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-3">{lesson.body}</p>
                        {lesson.code && (
                          <pre className="bg-slate-950 text-cyan-300 text-xs p-4 rounded-xl overflow-x-auto leading-relaxed font-mono whitespace-pre-wrap">
                            {lesson.code}
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}

              <div className="bg-gradient-to-r from-primary to-blue-600 text-primary-foreground rounded-2xl p-6 text-center">
                <BookOpen size={32} className="mx-auto mb-3 opacity-80" />
                <h3 className="font-bold text-lg mb-1">Course Completed!</h3>
                <p className="text-sm opacity-80 mb-4">Go to your Student Portal to view your certificate.</p>
                <Button variant="secondary" onClick={() => setLocation("/student-portal")}>
                  View Student Portal
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
