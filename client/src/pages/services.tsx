import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { CheckCircle2, Code, Database, Globe, Smartphone, Server, Cpu, Cloud, Terminal, Monitor, LayoutGrid, Layers, ShoppingCart, Briefcase, Stethoscope, Landmark } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const techStack = [
    { name: "Java", icon: <Code />, category: "Backend" },
    { name: "PHP", icon: <Terminal />, category: "Backend" },
    { name: "Python", icon: <Code />, category: "Backend" },
    { name: "Node.js", icon: <Server />, category: "Backend" },
    { name: "Flutter", icon: <Smartphone />, category: "Mobile" },
    { name: "React Native", icon: <Smartphone />, category: "Mobile" },
    { name: "Android", icon: <Smartphone />, category: "Mobile" },
    { name: "iOS", icon: <Smartphone />, category: "Mobile" },
    { name: "Docker", icon: <Container />, category: "DevOps" },
    { name: "Kubernetes", icon: <Container />, category: "DevOps" },
    { name: "AWS", icon: <Cloud />, category: "Cloud" },
    { name: "Azure", icon: <Cloud />, category: "Cloud" },
    { name: "MongoDB", icon: <Database />, category: "Database" },
    { name: "PostgreSQL", icon: <Database />, category: "Database" },
    { name: "React", icon: <Monitor />, category: "Frontend" },
    { name: "TypeScript", icon: <Code />, category: "Frontend" },
  ];

  const services = [
    {
      title: "Contract Staffing",
      description: "Flexible staffing solutions to meet your project demands and seasonal peaks without long-term commitments.",
      features: [
        "Immediate Availability (Starts in <48h)",
        "Short-term (3-6mo) & Long-term (12mo+)",
        "Pre-vetted, skill-matched candidates",
        "Zero payroll or benefits administration",
        "Seamless replacement guarantee"
      ]
    },
    {
      title: "Direct Hire",
      description: "We handle the entire recruitment process to find permanent employees who fit your company culture and technical needs.",
      features: [
        "Deep Culture Fit Assessment",
        "Rigorous Technical Screening & Testing",
        "Salary Negotiation & Offer Management",
        "90-Day Retention Guarantee",
        "Access to passive candidate network"
      ]
    },
    {
      title: "IT Consulting",
      description: "Expert guidance on technology strategy, implementation, and optimization to drive your business forward.",
      features: [
        "Digital Transformation Strategy",
        "Cloud Migration & Optimization",
        "Legacy System Modernization",
        "Software Architecture Review",
        "Security & Compliance Audits"
      ]
    },
    {
      title: "Remote Teams",
      description: "Build distributed teams of top-tier developers and IT professionals from our global talent pool.",
      features: [
        "Dedicated Team Management",
        "Timezone Aligned (US/EU/APAC)",
        "Fully equipped home-office setups",
        "Scalable Workforce (Scale up/down)",
        "Collaborative tools & workflows setup"
      ]
    },
  ];

  const industries = [
    { name: "Fintech", icon: <Landmark className="h-8 w-8 text-primary" />, desc: "Secure, compliant banking and payment solutions." },
    { name: "Healthcare", icon: <Stethoscope className="h-8 w-8 text-primary" />, desc: "HIPAA compliant telehealth and record systems." },
    { name: "E-Commerce", icon: <ShoppingCart className="h-8 w-8 text-primary" />, desc: "High-scale retail platforms and inventory management." },
    { name: "SaaS", icon: <Layers className="h-8 w-8 text-primary" />, desc: "Multi-tenant architectures and subscription billing." },
  ];

  return (
    <Layout>
      <div className="bg-primary/5 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive staffing and technology solutions tailored to scale your business. From individual hires to full teams.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-2 hover:border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-2xl text-primary">{service.title}</CardTitle>
                    <CardDescription className="text-base mt-2">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                          <span className="font-medium text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-slate-900 text-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Industries We Serve</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Our developers have deep domain expertise across major sectors, ensuring faster onboarding and better product decisions.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
             {industries.map((ind, i) => (
               <div key={i} className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-primary/50 transition-colors text-center group">
                 <div className="bg-slate-900 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                   {ind.icon}
                 </div>
                 <h3 className="text-xl font-bold mb-2">{ind.name}</h3>
                 <p className="text-slate-400 text-sm">{ind.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-slate-50 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Technologies Our Developers Excel In</h2>
            <p className="text-muted-foreground text-lg">
              From backend systems to mobile apps, we help you scale with developers who excel at the tools your product relies on.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {techStack.map((tech, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="text-primary mb-3 p-3 bg-primary/5 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                  {tech.icon}
                </div>
                <span className="font-bold text-sm text-center">{tech.name}</span>
                <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">{tech.category}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Need a specific skill set?</h2>
          <p className="mb-8 opacity-90 text-lg">We have access to over 10,000+ candidates in our database.</p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="text-foreground font-bold text-lg h-14 px-8">
              Book a Consultation Call
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

function Container(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 9h20" />
      <path d="M2 15h20" />
      <path d="M2 3h20" />
      <path d="M2 21h20" />
    </svg>
  )
}
