import { motion } from "framer-motion";
import { Target, Users, Award, Globe, Heart, Zap, BookOpen, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

const team = [
  { name: "Sarah Chen", role: "CEO & Co-Founder", initials: "SC", color: "from-violet-500 to-indigo-500", bio: "Former Google engineer passionate about democratizing education." },
  { name: "James Carter", role: "CTO & Co-Founder", initials: "JC", color: "from-indigo-500 to-blue-500", bio: "10+ years building scalable EdTech platforms." },
  { name: "Priya Sharma", role: "Head of Curriculum", initials: "PS", color: "from-blue-500 to-cyan-500", bio: "PhD in Education Technology, curriculum expert." },
  { name: "Omar Hassan", role: "Head of Product", initials: "OH", color: "from-emerald-500 to-teal-500", bio: "Product leader focused on learner outcomes." },
  { name: "Elena Rodriguez", role: "Lead Designer", initials: "ER", color: "from-pink-500 to-rose-500", bio: "Award-winning UX designer with 8 years in EdTech." },
  { name: "Lucas Rivera", role: "Head of Engineering", initials: "LR", color: "from-amber-500 to-orange-500", bio: "Full-stack expert, loves building fast and reliable systems." },
];

const values = [
  { icon: Heart, title: "Learner First", desc: "Every decision starts with the learner. We obsess over learning outcomes, not vanity metrics." },
  { icon: Globe, title: "Accessible to All", desc: "Quality education should not be a privilege. We work to make world-class learning affordable." },
  { icon: Zap, title: "Results Driven", desc: "We measure success by what learners can do after completing a course, not during it." },
  { icon: Users, title: "Community Powered", desc: "Learning is social. We build spaces where students and instructors grow together." },
];

const milestones = [
  { year: "2020", event: "LearnFlow founded in San Francisco" },
  { year: "2021", event: "Reached 5,000 enrolled students" },
  { year: "2022", event: "Launched Ethical Hacking & IT tracks" },
  { year: "2023", event: "50,000+ learners across 80 countries" },
  { year: "2024", event: "Student & Teacher portal launched" },
  { year: "2025", event: "200+ courses, $2M+ learner scholarships" },
];

export default function About() {
  const [, setLocation] = useLocation();
  const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 md:py-32 overflow-hidden mesh-bg">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6 border border-primary/10">
              <BookOpen size={14} /> Our Story
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              We believe <span className="gradient-text">everyone</span> deserves world-class education.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
              LearnFlow was built on one idea: the best education should not be locked behind geography, wealth, or connections. We are changing that — one learner at a time.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="rounded-full h-12 px-8 font-semibold" onClick={() => setLocation("/courses")}>Explore Courses</Button>
              <Button size="lg" variant="outline" className="rounded-full h-12 px-8 font-semibold" onClick={() => setLocation("/contact")}>Get in Touch</Button>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-border bg-muted/30 py-14">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[{ n: "50,000+", l: "Active Learners" }, { n: "200+", l: "Expert Courses" }, { n: "80+", l: "Countries" }, { n: "98%", l: "Satisfaction Rate" }].map((s, i) => (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}>
                  <div className="text-4xl font-bold gradient-text mb-1">{s.n}</div>
                  <div className="text-sm text-muted-foreground font-medium">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <p className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Our Mission</p>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Bridging the gap between ambition and achievement.</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">We partner with industry practitioners — not academics — to create courses that reflect real-world skills employers actually want. Every course on LearnFlow is designed with one question in mind: will this help a student get hired, get promoted, or build something great?</p>
                <p className="text-lg text-muted-foreground leading-relaxed">From ethical hacking to data analytics, freelancing to full-stack development — we pick the skills that matter most right now.</p>
              </motion.div>
              <div className="grid grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}
                    className="card-premium p-6">
                    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center mb-4">
                      <v.icon size={20} className="text-primary" />
                    </div>
                    <h4 className="font-bold mb-2">{v.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-14">
              <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Our Journey</p>
              <h2 className="text-4xl font-bold">From idea to impact.</h2>
            </div>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.08 }}
                    className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 z-10 shadow-md">
                      {m.year.slice(2)}
                    </div>
                    <div className="card-premium p-5 flex-1">
                      <div className="text-xs font-bold text-primary mb-1">{m.year}</div>
                      <div className="font-semibold text-foreground">{m.event}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-14">
              <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">The Team</p>
              <h2 className="text-4xl font-bold mb-4">Built by people who love learning.</h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">Our team comes from Google, Stanford, Udemy, and top EdTech startups — united by the belief that learning changes lives.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member, i) => (
                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.08 }}
                  className="card-premium p-6 text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-md`}>
                    {member.initials}
                  </div>
                  <h4 className="font-bold text-lg mb-1">{member.name}</h4>
                  <p className="text-sm font-medium text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.12),transparent_60%)]" />
          <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl relative z-10">
            <h2 className="text-4xl font-bold mb-4">Join the LearnFlow community.</h2>
            <p className="text-xl text-primary-foreground/80 mb-8">50,000+ learners are already growing their careers. You're next.</p>
            <Button size="lg" variant="secondary" className="rounded-full h-13 px-10 font-bold text-base shadow-xl" onClick={() => setLocation("/register")}>
              Create Free Account
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="LearnFlow" className="h-8" />
          </div>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} LearnFlow Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
