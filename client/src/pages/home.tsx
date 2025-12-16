import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Users, 
  Briefcase, 
  Building2, 
  ArrowRight, 
  Menu, 
  X, 
  Globe, 
  ShieldCheck, 
  Zap 
} from "lucide-react";
import heroBg from "@assets/generated_images/modern_corporate_office_hero_background.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for contacting IITC Services. We will get back to you shortly.",
    });
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Why Us", id: "features" },
    { name: "Contact", id: "contact" },
  ];

  const services = [
    {
      title: "Contract Staffing",
      description: "Flexible staffing solutions to meet your project demands and seasonal peaks without long-term commitments.",
      icon: <Users className="h-10 w-10 text-primary mb-4" />,
    },
    {
      title: "Direct Hire",
      description: "We handle the entire recruitment process to find permanent employees who fit your company culture and technical needs.",
      icon: <Briefcase className="h-10 w-10 text-primary mb-4" />,
    },
    {
      title: "IT Consulting",
      description: "Expert guidance on technology strategy, implementation, and optimization to drive your business forward.",
      icon: <Globe className="h-10 w-10 text-primary mb-4" />,
    },
    {
      title: "Remote Teams",
      description: "Build distributed teams of top-tier developers and IT professionals from our global talent pool.",
      icon: <Building2 className="h-10 w-10 text-primary mb-4" />,
    },
  ];

  const features = [
    {
      title: "Rigorous Vetting",
      description: "Our multi-stage screening process ensures you only see the top 1% of candidates.",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    },
    {
      title: "Rapid Deployment",
      description: "Fill critical roles in days, not months, with our pre-vetted talent network.",
      icon: <Zap className="h-6 w-6 text-primary" />,
    },
    {
      title: "Industry Expertise",
      description: "Recruiters with deep technical knowledge who understand your specific stack and needs.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={() => scrollToSection('home')}>
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
              I
            </div>
            <span className="text-xl font-heading font-bold text-foreground cursor-pointer">
              IITC <span className="text-primary">Services</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <Button onClick={() => scrollToSection('contact')}>Get Started</Button>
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
          <div className="md:hidden bg-background border-b border-border p-4 flex flex-col gap-4 shadow-lg absolute w-full">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-sm font-medium text-foreground py-2 hover:text-primary"
              >
                {link.name}
              </button>
            ))}
            <Button className="w-full" onClick={() => scrollToSection('contact')}>Get Started</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-12 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Office Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                Top-Tier IT Staffing Solutions
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-foreground mb-6">
                Connecting Elite Talent with <br className="hidden md:block" />
                <span className="text-primary">World-Class Companies</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                IITC Services bridges the gap between ambitious businesses and exceptional IT professionals. We deliver staffing solutions that drive innovation and growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20" onClick={() => scrollToSection('contact')}>
                  Hire Talent
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm" onClick={() => scrollToSection('about')}>
                  Find Jobs
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Placements", value: "500+" },
              { label: "Active Clients", value: "50+" },
              { label: "IT Specialists", value: "1200+" },
              { label: "Countries", value: "12" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-2"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary font-heading">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                More Than Just a <span className="text-primary">Staffing Agency</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                At IITC Services, we understand that technology is driven by people. Our mission is to empower businesses by connecting them with the specialized talent they need to succeed in a rapidly evolving digital landscape.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a single developer for a short-term project or a full team for a digital transformation initiative, we have the network and expertise to deliver results.
              </p>
              <ul className="space-y-3 pt-4">
                {["Dedicated Account Managers", "24/7 Support", "Global Talent Network"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="mt-6" variant="secondary" onClick={() => scrollToSection('services')}>
                Explore Our Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-muted aspect-video md:aspect-square lg:aspect-video flex items-center justify-center"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
               <div className="relative z-10 text-center p-8">
                 <Building2 className="h-24 w-24 text-primary mx-auto mb-4 opacity-80" />
                 <h3 className="text-2xl font-bold mb-2">IITC Services</h3>
                 <p className="text-muted-foreground">Excellence in IT Staffing</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Our Expertise</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive workforce solutions tailored to your unique business requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="mb-2">{service.icon}</div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Why Us */}
      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold leading-tight">
                Why Industry Leaders Choose <span className="text-primary">IITC Services</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                We don't just fill positions; we build partnerships. Our commitment to quality and speed sets us apart in the staffing industry.
              </p>
              <Button size="lg" onClick={() => scrollToSection('contact')}>Partner With Us</Button>
            </div>
            
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
              {/* Add a 4th dummy feature to balance grid if needed, or leave as 3 */}
              <div className="flex gap-4 items-start">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg">Global Reach</h3>
                  <p className="text-muted-foreground leading-relaxed">Access to a worldwide network of professionals across all time zones.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-heading font-bold">Ready to Build Your Dream Team?</h2>
              <p className="text-primary-foreground/80 text-lg max-w-md">
                Get in touch with us today to discuss your staffing needs. We are ready to help you find the perfect match.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium opacity-70 text-sm">Email Us</p>
                    <p className="font-bold text-lg">contact@iitcservices.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium opacity-70 text-sm">Headquarters</p>
                    <p className="font-bold text-lg">New York, NY</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-background text-foreground border-none shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Send us a message</CardTitle>
                <CardDescription>Fill out the form below and our team will contact you.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">Name</label>
                      <Input id="name" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email</label>
                      <Input id="email" type="email" placeholder="john@company.com" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                    <Input id="subject" placeholder="Staffing Inquiry" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea id="message" placeholder="Tell us about your hiring needs..." className="min-h-[120px]" required />
                  </div>
                  <Button type="submit" className="w-full text-lg h-12">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
                  I
                </div>
                <span className="text-xl font-heading font-bold text-foreground">
                  IITC <span className="text-primary">Services</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Premier IT staffing solutions for the modern enterprise.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-primary">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-primary">Services</button></li>
                <li><button onClick={() => scrollToSection('features')} className="hover:text-primary">Why Us</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Contract Staffing</li>
                <li>Direct Hire</li>
                <li>IT Consulting</li>
                <li>Remote Teams</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} IITC Services. All rights reserved.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="h-8 w-8 rounded-full bg-muted-foreground/10 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors cursor-pointer">
                <span className="sr-only">LinkedIn</span>
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="h-8 w-8 rounded-full bg-muted-foreground/10 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors cursor-pointer">
                <span className="sr-only">Twitter</span>
                <Globe className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
