import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Building2, Code2, Users } from "lucide-react";
import heroBg from "@assets/generated_images/modern_corporate_office_hero_background.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  const brands = ["DBS", "Jio", "Swiggy", "Lenskart", "Jupiter", "BlogVault"];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Office Background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary mb-8 animate-in fade-in zoom-in duration-500">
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
                  <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-2 bg-background/50 backdrop-blur-sm hover:bg-muted">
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
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Code2 className="h-8 w-8 text-primary" />,
                title: "Vetted Excellence",
                desc: "Every candidate passes rigorous technical assessments and behavioral interviews."
              },
              {
                icon: <Clock className="h-8 w-8 text-primary" />,
                title: "Speed to Hire",
                desc: "Get shortlisted candidates within 48 hours and start your project immediately."
              },
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                title: "Seamless Integration",
                desc: "Developers who communicate effectively and integrate into your existing workflows."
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
