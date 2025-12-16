import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe, Briefcase, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Why Us", href: "/why-us" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-lg shadow-primary/20">
                I
              </div>
              <span className="text-2xl font-heading font-bold text-foreground">
                IITC <span className="text-primary">Services</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
                  {link.name}
                </a>
              </Link>
            ))}
            <Link href="/get-started">
              <Button className="bg-primary hover:bg-primary/90 shadow-md shadow-primary/20">Get Started</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-b border-border p-4 flex flex-col gap-4 shadow-lg absolute w-full animate-in slide-in-from-top-5">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a 
                  className={`text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-muted ${location === link.href ? 'bg-primary/10 text-primary' : 'text-foreground'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              </Link>
            ))}
            <Link href="/get-started">
              <Button className="w-full text-lg h-12 mt-2" onClick={() => setIsMenuOpen(false)}>Get Started</Button>
            </Link>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-200 py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
                  I
                </div>
                <span className="text-xl font-heading font-bold text-white">
                  IITC <span className="text-primary">Services</span>
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connecting top-tier tech talent with innovative companies. Your partner in IT staffing and workforce solutions.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Company</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
                <li><Link href="/services"><a className="hover:text-primary transition-colors">Services</a></Link></li>
                <li><Link href="/why-us"><a className="hover:text-primary transition-colors">Why Us</a></Link></li>
                <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact</a></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Services</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>Contract Staffing</li>
                <li>Direct Hire</li>
                <li>IT Consulting</li>
                <li>Remote Teams</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 text-lg">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  contact@iitcservices.com
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-primary" />
                  New York, NY
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} IITC Services. All rights reserved.
            </p>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center transition-all cursor-pointer">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="h-10 w-10 rounded-full bg-slate-800 hover:bg-primary hover:text-white flex items-center justify-center transition-all cursor-pointer">
                <Globe className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
