import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, Mail, Lock, Eye, EyeOff, User, AlertCircle, CheckCircle, GraduationCap, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, UserRole } from "@/context/AuthContext";

export default function Register() {
  const [, setLocation] = useLocation();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ["", "bg-red-500", "bg-amber-500", "bg-emerald-500"];
  const strengthLabels = ["", "Weak", "Fair", "Strong"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setError(""); setLoading(true);
    const ok = await register(name, email, password, role);
    setLoading(false);
    if (ok) setLocation(role === "teacher" ? "/teacher-portal" : "/student-portal");
    else setError("An account with this email already exists. Try logging in.");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 to-violet-700 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
        <Link href="/" className="flex items-center gap-2 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><BookOpen size={22} className="text-white" strokeWidth={2.5} /></div>
          <span className="font-bold text-2xl text-white">LearnFlow</span>
        </Link>
        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight">Join 50,000+ learners & educators.</h2>
          <p className="text-white/70 text-lg">Select your role and unlock your full portal — track progress, manage courses, and grow.</p>
          <div className="space-y-3">
            {["Access 200+ expert-led courses", "Student & Teacher dedicated portals", "Track attendance, quizzes & homework", "Earn verified certificates", "Download course PDFs anytime"].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center shrink-0"><CheckCircle size={12} className="text-white" /></div>
                <span className="text-white/90 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-white/40 text-sm relative z-10">&copy; {new Date().getFullYear()} LearnFlow Inc.</p>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-md py-8">
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground"><BookOpen size={18} strokeWidth={2.5} /></div>
              <span className="font-bold text-lg">LearnFlow</span>
            </Link>
          </div>

          <h1 className="text-3xl font-bold mb-1">Create your account</h1>
          <p className="text-muted-foreground mb-7">Free forever. No credit card required.</p>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {([["student", GraduationCap, "I'm a Student", "Access courses & track progress"], ["teacher", Briefcase, "I'm a Teacher", "Manage classes & students"]] as const).map(([r, Icon, label, desc]) => (
              <button key={r} type="button" onClick={() => setRole(r as UserRole)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${role === r ? "border-primary bg-accent" : "border-border hover:border-primary/40"}`}
                data-testid={`role-${r}`}>
                <Icon size={22} className={role === r ? "text-primary mb-2" : "text-muted-foreground mb-2"} />
                <div className="font-semibold text-sm">{label}</div>
                <div className="text-xs text-muted-foreground">{desc}</div>
              </button>
            ))}
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl mb-5 text-destructive text-sm">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />{error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {([
              { label: "Full name", type: "text", value: name, set: setName, placeholder: "Your full name", icon: User, testid: "input-name" },
              { label: "Email address", type: "email", value: email, set: setEmail, placeholder: "you@example.com", icon: Mail, testid: "input-email" },
            ] as any[]).map(f => (
              <div key={f.label}>
                <label className="block text-sm font-medium mb-1.5">{f.label}</label>
                <div className="relative">
                  <f.icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input type={f.type} required value={f.value} onChange={(e: any) => f.set(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm"
                    placeholder={f.placeholder} data-testid={f.testid} />
                </div>
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition text-sm"
                  placeholder="Min. 6 characters" data-testid="input-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {password.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">{[1,2,3].map(l => <div key={l} className={`h-1.5 flex-1 rounded-full transition-colors ${strength >= l ? strengthColors[strength] : "bg-muted"}`} />)}</div>
                  <p className={`text-xs font-medium ${strength === 1 ? "text-red-500" : strength === 2 ? "text-amber-500" : "text-emerald-500"}`}>{strengthLabels[strength]} password</p>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold" disabled={loading} data-testid="btn-register">
              {loading ? "Creating account..." : `Create ${role === "teacher" ? "Teacher" : "Student"} Account`}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-4">
            By registering you agree to our <a href="#" className="text-primary hover:underline">Terms</a> & <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
          </p>
          <p className="text-center text-sm text-muted-foreground mt-5">
            Already have an account? <Link href="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
