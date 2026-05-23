import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Menu, X, ShoppingCart, LogOut, GraduationCap, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const publicLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Quiz", href: "/quiz" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  useEffect(() => {
    const h = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => { setMobileMenuOpen(false); }, [location]);

  const portalHref = user?.role === "teacher" ? "/teacher-portal" : "/student-portal";
  const PortalIcon = user?.role === "teacher" ? Briefcase : GraduationCap;
  const portalLabel = user?.role === "teacher" ? "Teacher Portal" : "Student Portal";

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? "bg-background/88 backdrop-blur-md border-border/60 shadow-sm" : "bg-transparent border-transparent"}`}>
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" data-testid="link-logo">
            <img src="/logo.svg" alt="LearnFlow" className="h-9" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {publicLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link key={link.href} href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                  data-testid={`link-nav-${link.label.toLowerCase()}`}>{link.label}</Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/cart" className="relative p-2 rounded-lg hover:bg-muted transition-colors" data-testid="link-cart">
              <ShoppingCart size={20} className="text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">{totalItems}</span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link href={portalHref}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/70 transition-colors text-sm font-semibold"
                  data-testid="link-portal">
                  <PortalIcon size={15} />
                  <span className="hidden lg:block">{portalLabel}</span>
                </Link>
                <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                  {user.avatar}
                </div>
                <span className="text-sm font-medium hidden lg:block">{user.name.split(" ")[0]}</span>
                <button onClick={() => { logout(); setLocation("/"); }}
                  className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                  data-testid="btn-logout" title="Log out">
                  <LogOut size={17} />
                </button>
              </div>
            ) : (
              <>
                <Button variant="ghost" className="font-medium text-sm" onClick={() => setLocation("/login")} data-testid="btn-login">Log in</Button>
                <Button className="font-semibold rounded-full px-5 shadow-sm text-sm" onClick={() => setLocation("/register")} data-testid="btn-get-started">Get started</Button>
              </>
            )}
          </div>

          {/* Mobile row */}
          <div className="flex md:hidden items-center gap-2">
            <Link href="/cart" className="relative p-2" data-testid="link-cart-mobile">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
              )}
            </Link>
            <button className="p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="btn-mobile-menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-sm pt-24 px-6 md:hidden overflow-y-auto">
          <nav className="flex flex-col gap-2">
            {publicLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`px-4 py-3 rounded-xl text-lg font-medium transition-colors ${location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>
                {link.label}
              </Link>
            ))}
            {user && (
              <Link href={portalHref} className="px-4 py-3 rounded-xl text-lg font-medium bg-accent text-accent-foreground flex items-center gap-2">
                <PortalIcon size={18} />{portalLabel}
              </Link>
            )}
            <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-border">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">{user.avatar}</div>
                    <div><p className="font-semibold">{user.name}</p><p className="text-sm text-muted-foreground capitalize">{user.role}</p></div>
                  </div>
                  <button onClick={() => { logout(); setMobileMenuOpen(false); setLocation("/"); }} className="p-2 text-muted-foreground"><LogOut size={20} /></button>
                </div>
              ) : (
                <>
                  <Button variant="outline" className="w-full rounded-xl font-semibold" onClick={() => setLocation("/login")}>Log in</Button>
                  <Button className="w-full rounded-full font-semibold" onClick={() => setLocation("/register")}>Get started free</Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
