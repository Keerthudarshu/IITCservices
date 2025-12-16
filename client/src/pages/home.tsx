import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Building2, Code2, Users, Star, TrendingUp, Zap, MessageSquare } from "lucide-react";
import heroBg from "@assets/generated_images/modern_corporate_office_hero_background.png";
import avatar1 from "@assets/generated_images/professional_headshot_of_a_male_executive.png";
import avatar2 from "@assets/generated_images/professional_headshot_of_a_female_executive.png";
import avatar3 from "@assets/generated_images/professional_headshot_of_a_male_developer.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const brands = ["DBS", "Jio", "Swiggy", "Lenskart", "Jupiter", "BlogVault"];

  const testimonials = [
    {
      name: "Michael Chen",
      role: "CTO, FinTech Global",
      image: avatar1,
      quote: "IITC Services cut our hiring time by 70%. The developers we received were productive from day one and perfectly matched our tech stack."
    },
    {
      name: "Sarah Johnson",
      role: "VP of Engineering, HealthPlus",
      image: avatar2,
      quote: "The quality of talent is unmatched. We tried other agencies, but IITC's vetting process is truly in a league of its own. Highly recommended."
    },
    {
      name: "David Miller",
      role: "Founder, ScaleUp Inc",
      image: avatar3,
      quote: "Scaling our team from 5 to 50 engineers was a nightmare until we partnered with IITC. They are now an integral part of our growth strategy."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 bg-slate-50">
           {/* Grid Pattern */}
           <div className="absolute inset-0 z-0 opacity-[0.4]" style={{
              backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '32px 32px'
            }}></div>
            
           {/* Moving Blobs */}
           <motion.div 
             animate={{ 
               x: [0, 100, 0], 
               y: [0, -50, 0],
               scale: [1, 1.2, 1]
             }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] opacity-50"
           />
           <motion.div 
             animate={{ 
               x: [0, -100, 0], 
               y: [0, 50, 0],
               scale: [1, 1.3, 1]
             }}
             transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
             className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] opacity-40"
           />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-sm font-bold text-primary mb-8 animate-in fade-in zoom-in duration-500 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                The Top 1% of Tech Talent
              </div>
              <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-foreground mb-8 leading-tight">
                Scale Your Team With <br className="hidden md:block" />
                <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">Elite Developers</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                We connect fast-growing companies with pre-vetted, senior engineering talent in 48 hours. No overhead, just results.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/get-started">
                  <Button size="lg" className="h-14 px-10 text-lg font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                    Start Hiring Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/why-us">
                  <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-2 bg-white/80 backdrop-blur-sm hover:bg-muted">
                    Why Choose Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Strip */}
      <section className="py-10 border-y border-border/50 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-bold text-muted-foreground uppercase tracking-widest mb-8">Trusted by Fast-Growing Brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {brands.map((brand, i) => (
              <span key={i} className="text-2xl font-heading font-bold text-foreground/80">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Engineering Excellence as a Service</h2>
            <p className="text-muted-foreground text-lg">
              We solve the biggest challenges in tech hiring: speed, quality, and retention.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Code2 className="h-8 w-8 text-primary" />,
                title: "Vetted Excellence",
                desc: "Every candidate passes rigorous technical assessments and behavioral interviews. Only the top 1% make the cut."
              },
              {
                icon: <Clock className="h-8 w-8 text-primary" />,
                title: "Speed to Hire",
                desc: "Get shortlisted candidates within 48 hours and start your project immediately. No more months of searching."
              },
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                title: "Seamless Integration",
                desc: "Developers who communicate effectively, understand product ownership, and integrate into your existing workflows."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 hover:shadow-lg transition-all"
              >
                <div className="h-14 w-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-sm font-bold mb-4">The Process</div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">How We Connect You With Talent</h2>
            <p className="text-muted-foreground text-lg">
              Simple, transparent, and efficient. We handle the heavy lifting so you can focus on building.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10 -z-10"></div>
            
            {[
              {
                step: "01",
                title: "Define Your Needs",
                desc: "Tell us about your tech stack, team culture, and project requirements via a quick consultation."
              },
              {
                step: "02",
                title: "Get Matched",
                desc: "We curate a list of pre-vetted candidates who match your exact needs within 48 hours."
              },
              {
                step: "03",
                title: "Start Building",
                desc: "Interview your favorites and onboard them. Risk-free trial included with every hire."
              }
            ].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-border relative">
                <div className="text-5xl font-bold text-slate-100 absolute top-4 right-4">{step.step}</div>
                <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-6 relative z-10">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3 relative z-10">{step.title}</h3>
                <p className="text-muted-foreground relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-16">What Founders & CTOs Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="border-none shadow-lg bg-slate-50">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4 text-secondary">
                    {[1,2,3,4,5].map(s => <Star key={s} fill="currentColor" className="h-4 w-4" />)}
                  </div>
                  <p className="text-foreground/80 italic mb-6 leading-relaxed">"{t.quote}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover border-2 border-primary/20" />
                    <div>
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to scale your engineering team?</h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Join 100+ companies that trust IITC Services to build their dream teams.
          </p>
          <Link href="/get-started">
            <Button size="lg" variant="secondary" className="h-16 px-12 text-xl font-bold shadow-2xl">
              Get Started Risk-Free
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

function Clock(props: any) {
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
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
