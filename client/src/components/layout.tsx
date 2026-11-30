import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { 
  Menu, X, Briefcase, Phone, Mail, MapPin, 
  ArrowRight, ShieldCheck, Building2, CheckCircle2,
  Lock, AlertTriangle, ChevronRight, UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", shortName: "Home", href: "/" },
    { name: "About Us", shortName: "About", href: "/about" },
    { name: "Our Services", shortName: "Services", href: "/services" },
    { name: "For Employers", shortName: "Employers", href: "/for-employers" },
    { name: "For Job Seekers", shortName: "Job Seekers", href: "/for-job-seekers" },
    { name: "Job Openings", shortName: "Openings", href: "/jobs" },
    { name: "Contact Us", shortName: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-mesh-canvas text-slate-900 flex flex-col font-sans w-full max-w-full overflow-x-hidden">
      
      {/* 1. Official Candidate Protection & Anti-Fraud Notice Bar */}
      <aside aria-label="Official Compliance Advisory" className="bg-[#0B1D30] text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <ShieldCheck className="h-4 w-4 text-[#0D9488] shrink-0" />
            <span>
              <strong>Compliance Notice:</strong> International IT Consultant does not charge candidates registration or placement fees.
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium shrink-0">
            <Link href="/fraud-awareness" className="text-slate-300 hover:text-white underline decoration-slate-400">
              Anti-Fraud Advisory
            </Link>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Phone className="h-3 w-3 text-[#0D9488]" /> +91 (80) 4920 1800
            </span>
          </div>
        </div>
      </aside>

      {/* 2. Main Sticky Corporate Header */}
      <header 
        className={`sticky top-0 w-full z-50 transition-all duration-200 ${
          isScrolled 
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/90 py-2.5" 
            : "bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">
          
          {/* Corporate Brand Identity */}
          <Link href="/">
            <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0">
              <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-br from-[#0B1D30] to-[#1E3A5F] text-white flex items-center justify-center font-bold shadow-xs border border-slate-700/80 group-hover:border-[#2563EB] group-hover:shadow-md transition-all shrink-0">
                <Building2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-sm sm:text-base font-extrabold tracking-tight text-[#0B1D30] whitespace-nowrap">
                    INTERNATIONAL IT
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#2563EB] tracking-tight whitespace-nowrap">
                    CONSULTANT
                  </span>
                </div>
                <span className="text-[9.5px] sm:text-[10.5px] font-semibold text-slate-500 tracking-wider uppercase mt-1 leading-none whitespace-nowrap">
                  Recruitment & Workforce Solutions
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links - Mathematically Aligned & Guaranteed No-Wrap */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 2xl:gap-3 shrink-0">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`whitespace-nowrap inline-flex items-center justify-center h-9 px-2.5 xl:px-3 text-xs xl:text-sm font-semibold rounded-lg transition-all leading-none ${
                    isActive 
                      ? "text-[#2563EB] bg-blue-50/90 font-bold shadow-2xs" 
                      : "text-slate-700 hover:text-[#2563EB] hover:bg-slate-100/70"
                  }`}
                >
                  <span className="xl:hidden">{link.shortName}</span>
                  <span className="hidden xl:inline">{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Header Action Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link href="/for-employers">
              <Button 
                size="sm"
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold shadow-sm px-3.5 xl:px-4 h-9 text-xs xl:text-sm whitespace-nowrap inline-flex items-center leading-none"
              >
                <span>Request Workforce</span> <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 rounded-md shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-5 shadow-lg animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-left py-2 px-3 rounded-md text-sm font-semibold transition-colors ${
                    location === link.href
                      ? "bg-slate-100 text-[#2563EB]"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
                <Link href="/for-employers" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold">
                    Submit Workforce Requirement
                  </Button>
                </Link>
                <Link href="/jobs" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full border-slate-300 text-slate-700">
                    Explore Job Openings
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 3. Main Content Container */}
      <main className="flex-grow w-full max-w-full overflow-x-hidden">
        {children}
      </main>

      {/* 4. Enterprise Corporate Footer */}
      <footer className="bg-[#0B1D30] text-slate-300 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-700/60">
            
            {/* Col 1 & 2: Corporate Profile */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold text-lg border border-slate-700">
                  <Building2 className="h-5 w-5 text-emerald-400" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  INTERNATIONAL IT CONSULTANT
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                International IT Consultant is a professional recruitment, staffing, and workforce solutions partner. We connect high-performing corporate organizations and multinational enterprises with qualified professionals and skilled personnel across multiple industries.
              </p>
              <div className="text-xs text-slate-400 pt-2 space-y-1.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Permanent, Contract & Bulk Staffing Solutions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>Ethical, Transparent & Screened Recruitment Workflow</span>
                </div>
              </div>
            </div>

            {/* Col 3: Core Services */}
            <div>
              <h4 className="font-bold text-white mb-4 text-sm tracking-wide uppercase">
                Workforce Services
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><Link href="/services#permanent" className="hover:text-white transition-colors">Permanent Recruitment</Link></li>
                <li><Link href="/services#contract" className="hover:text-white transition-colors">Contract Staffing</Link></li>
                <li><Link href="/services#tech-staffing" className="hover:text-white transition-colors">IT & Technology Staffing</Link></li>
                <li><Link href="/services#bulk-hiring" className="hover:text-white transition-colors">Bulk & Volume Hiring</Link></li>
                <li><Link href="/services#outsourcing" className="hover:text-white transition-colors">Workforce Outsourcing</Link></li>
                <li><Link href="/services#executive" className="hover:text-white transition-colors">Executive & Specialized Search</Link></li>
                <li><Link href="/services#industrial" className="hover:text-white transition-colors">Industrial & Blue-Collar Staffing</Link></li>
              </ul>
            </div>

            {/* Col 4: Portals & Roles */}
            <div>
              <h4 className="font-bold text-white mb-4 text-sm tracking-wide uppercase">
                Portals & Openings
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><Link href="/for-employers" className="hover:text-white transition-colors">For Employers (Hire Talent)</Link></li>
                <li><Link href="/for-job-seekers" className="hover:text-white transition-colors">For Job Seekers (Register Profile)</Link></li>
                <li><Link href="/jobs" className="hover:text-white transition-colors">Current Vacancies</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About Our Consultancy</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Corporate Offices & Inquiries</Link></li>
                <li><Link href="/admin" className="hover:text-white transition-colors flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> Staff / Admin Login</Link></li>
              </ul>
            </div>

            {/* Col 5: Registered Office & Contact */}
            <div>
              <h4 className="font-bold text-white mb-4 text-sm tracking-wide uppercase">
                Corporate Inquiries
              </h4>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-emerald-400 mt-1 shrink-0" />
                  <span className="text-xs leading-relaxed">
                    Registered Headquarters: <br />
                    <span className="text-slate-300 font-medium">[Official Registered Office Address — Pending Corporate Filings Confirmation]</span>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-white">Official Correspondence</span>
                    <span className="text-xs text-slate-300">contact@iitcservices.com</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-white">Telephone Inquiries</span>
                    <span className="text-xs text-slate-300">+91 (80) 4920 1800</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Compliance & Recruitment Fraud Advisory Banner */}
          <div className="py-6 border-b border-slate-700/60 my-6 bg-slate-900/40 rounded-lg px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white block font-semibold mb-0.5">Recruitment Security & Integrity Notice:</strong>
                Candidates are strongly advised to communicate exclusively via verified corporate email domains (@iitcservices.com). International IT Consultant operates ethically and does not solicit monetary fees from job seekers for interview shortlisting or employment placement.
              </div>
            </div>
            <Link href="/fraud-awareness" className="shrink-0">
              <Button variant="outline" size="sm" className="border-slate-600 text-slate-200 hover:text-white hover:bg-slate-800 text-xs">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Bottom Copyright & Legal Links */}
          <div className="pt-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} International IT Consultant. All rights reserved. Enterprise Recruitment & Workforce Solutions Partner.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy (DPDP Aligned)</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/fraud-awareness" className="hover:text-white transition-colors">Recruitment Fraud Advisory</Link>
              <Link href="/admin" className="hover:text-white transition-colors text-slate-500">Recruiter Portal</Link>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
