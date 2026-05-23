import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { BookOpen, Download, TrendingUp, Award, Clock, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud } from "lucide-react";

const IconMap: Record<string, any> = { Shield, Monitor, Briefcase, BarChart2, Code2, Globe, Cpu, PenTool, Lock, Database, Smartphone, Cloud };

function downloadPDF(courseTitle: string) {
  const content = `LEARNFLOW - COURSE MATERIAL
==============================
Course: ${courseTitle}
Date: ${new Date().toLocaleDateString()}
Student Certificate of Enrollment

This document certifies that you are enrolled in "${courseTitle}" on the LearnFlow platform.

COURSE OUTLINE:
---------------
Module 1: Introduction & Fundamentals
Module 2: Core Concepts & Theory
Module 3: Practical Applications
Module 4: Advanced Techniques
Module 5: Real-World Projects
Module 6: Assessment & Certification

IMPORTANT NOTES:
- Complete all modules to earn your certificate
- Attend all live sessions for attendance credit
- Submit homework on time for full credit
- Take quizzes after each module

Contact: support@learnflow.app
Website: learnflow.app

© ${new Date().getFullYear()} LearnFlow Inc. All rights reserved.`;

  const blob = new Blob([content], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${courseTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}_material.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  if (!user) { setLocation("/login"); return null; }

  const enrolled = JSON.parse(localStorage.getItem("lf_enrolled") || "[]");

  const stats = [
    { icon: BookOpen, label: "Enrolled Courses", value: enrolled.length, color: "text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30" },
    { icon: TrendingUp, label: "Avg. Progress", value: `${enrolled.length > 0 ? Math.round(enrolled.reduce((s: number, c: any) => s + (c.progress ?? 30), 0) / enrolled.length) : 0}%`, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30" },
    { icon: Award, label: "Certificates", value: enrolled.filter((c: any) => (c.progress ?? 30) >= 100).length, color: "text-amber-500 bg-amber-50 dark:bg-amber-900/30" },
    { icon: Clock, label: "Hours Learned", value: `${enrolled.length * 12}h`, color: "text-blue-500 bg-blue-50 dark:bg-blue-900/30" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 md:px-6 py-12 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <h1 className="text-3xl font-bold mb-1">Welcome back, {user.name.split(" ")[0]}.</h1>
            <p className="text-muted-foreground">Here is your learning overview. Keep up the great work.</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-2xl p-5 shadow-sm">
                <div className={`w-11 h-11 rounded-xl ${s.color} flex items-center justify-center mb-4`}>
                  <s.icon size={22} />
                </div>
                <div className="text-2xl font-bold mb-0.5">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Enrolled Courses */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">My Courses</h2>
            <Button variant="outline" className="rounded-full font-semibold" onClick={() => setLocation("/courses")}>Browse More</Button>
          </div>

          {enrolled.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-muted/30 rounded-2xl border border-border">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4"><BookOpen size={28} className="text-muted-foreground" /></div>
              <h3 className="text-xl font-bold mb-2">No courses yet</h3>
              <p className="text-muted-foreground mb-6">Enroll in a course to start your learning journey.</p>
              <Button className="rounded-full px-8 font-semibold" onClick={() => setLocation("/courses")}>Explore Courses</Button>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolled.map((course: any, i: number) => {
                const Icon = IconMap[course.Icon] || BookOpen;
                const progress = course.progress ?? (30 + i * 15);
                return (
                  <motion.div key={course.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <div className={`h-36 ${course.bg} flex items-center justify-center`}>
                      <Icon size={40} className="text-foreground/20" />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{course.category}</span>
                      <h3 className="font-bold mt-2 mb-1 line-clamp-2 leading-snug">{course.title}</h3>
                      <p className="text-xs text-muted-foreground mb-4">by {course.instructor}</p>
                      <div className="mb-4">
                        <div className="flex justify-between text-xs mb-1.5"><span className="text-muted-foreground">Progress</span><span className="font-semibold">{progress}%</span></div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 rounded-xl font-semibold text-xs" onClick={() => setLocation("/student-portal")} data-testid={`btn-continue-${course.id}`}>
                          <Play size={12} className="mr-1" />Continue
                        </Button>
                        <Button size="sm" variant="outline" className="rounded-xl font-semibold text-xs" onClick={() => downloadPDF(course.title)} data-testid={`btn-download-${course.id}`}>
                          <Download size={12} className="mr-1" />PDF
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Quick Actions */}
          <div className="mt-12 grid sm:grid-cols-3 gap-4">
            {[
              { label: "Take a Quiz", desc: "Test your knowledge", icon: Award, href: "/quiz", color: "bg-violet-50 dark:bg-violet-900/20 border-violet-200 dark:border-violet-800" },
              { label: "Student Portal", desc: "View full progress report", icon: TrendingUp, href: "/student-portal", color: "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800" },
              { label: "Browse Courses", desc: "Add more to your plan", icon: BookOpen, href: "/courses", color: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800" },
            ].map((a, i) => (
              <button key={i} onClick={() => setLocation(a.href)}
                className={`${a.color} border rounded-2xl p-5 text-left hover:shadow-sm transition-all group`}>
                <a.icon size={22} className="text-primary mb-3" />
                <p className="font-bold">{a.label}</p>
                <p className="text-sm text-muted-foreground">{a.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
