import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Code2, Lock, TrendingUp, Clock, AlertCircle, Users, Target, Heart, Globe2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import teamImg from "@assets/generated_images/modern_tech_team_meeting.png";

export default function About() {
  const qualitySteps = [
    {
      title: "Senior-Led Screening",
      description: "Role-specific problem solving, architecture discussions, and hands-on assessments.",
      icon: <ShieldCheck className="h-6 w-6 text-primary" />
    },
    {
      title: "Strict PR Reviews",
      description: "Two-reviewer rule, coding standards, ESLint/Prettier, and typed contracts where applicable.",
      icon: <Code2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Test-First Delivery",
      description: "TDD where feasible; CI enforces unit, e2e, and regression suites before merge.",
      icon: <CheckCircle2 className="h-6 w-6 text-primary" />
    },
    {
      title: "Security by Default",
      description: "SCA/SAST scans, dependency policies, and OWASP checks with auto-fix guidance.",
      icon: <Lock className="h-6 w-6 text-primary" />
    },
    {
      title: "Performance Budgets",
      description: "Bundle limits, Lighthouse targets, and API latency thresholds in CI.",
      icon: <Clock className="h-6 w-6 text-primary" />
    },
    {
      title: "Measured Outcomes",
      description: "30/60/90-day KPIs: coverage, defect rate, cycle time, and MTTR tracked weekly.",
      icon: <TrendingUp className="h-6 w-6 text-primary" />
    }
  ];

  const processSteps = [
    { step: "1", title: "Standards", desc: "Styleguide, branching & Definition of Done." },
    { step: "2", title: "Build & Test", desc: "Lint, type, unit & e2e gates in CI." },
    { step: "3", title: "Review & Secure", desc: "Senior PR + security scans." },
    { step: "4", title: "Release & Monitor", desc: "Staged rollout, error & perf alerts." },
  ];

  const brands = ["DBS", "Jio", "Swiggy", "Lenskart", "Jupiter", "BlogVault"];

  const values = [
    { title: "Excellence", desc: "We don't settle for 'good enough'. We aim for 'world-class'.", icon: <Target /> },
    { title: "Integrity", desc: "Honesty in every interaction. If we can't do it, we say so.", icon: <ShieldCheck /> },
    { title: "People First", desc: "Technology is our business, but people are our core.", icon: <Heart /> },
    { title: "Innovation", desc: "Always learning, always adapting to the latest tech.", icon: <Globe2 /> },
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
            About Us
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We are more than just a staffing agency. We are your technical partners in growth.
          </p>
        </div>
      </div>

      {/* Our Story / Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-3xl font-heading font-bold mb-6">Our Mission</h2>
               <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                 <p>
                   Founded in 2018, IITC Services began with a simple observation: <strong>Hiring great developers is incredibly hard, but it shouldn't be.</strong>
                 </p>
                 <p>
                   We noticed that traditional staffing agencies didn't understand code. They matched keywords on resumes without understanding the context. We set out to change that.
                 </p>
                 <p>
                   Today, we are a team of engineers, recruiters, and problem solvers dedicated to connecting the world's best companies with the world's best tech talent. We believe that the right person in the right role can change the trajectory of a company.
                 </p>
               </div>
             </div>
             <div className="relative">
               <div className="absolute -inset-4 bg-primary/10 rounded-3xl transform rotate-3"></div>
               <img src={teamImg} alt="IITC Team" className="relative rounded-2xl shadow-xl w-full object-cover h-[400px]" />
             </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-900 text-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Our Core Values</h2>
            <p className="text-slate-400">The principles that guide every placement we make.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="h-12 w-12 mx-auto bg-primary/20 text-primary rounded-full flex items-center justify-center mb-4">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 border-b border-border bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-8 text-muted-foreground">Trusted by Fast-Growing Brands</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {brands.map((brand, i) => (
              <span key={i} className="text-2xl md:text-3xl font-heading font-bold text-foreground/80">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Code Quality Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">How We Ensure Code Quality</h2>
            <p className="text-muted-foreground text-lg">
              Clear standards, rigorous reviews, and continuous checks ensure that every shipped codebase is reliable, secure, and easy to maintain.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {qualitySteps.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border border-border/60 hover:border-primary/40 transition-colors shadow-sm">
                  <CardContent className="p-6 flex gap-4 items-start pt-6">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Process Timeline */}
          <div className="bg-muted/30 rounded-2xl p-8 border border-border border-dashed">
            <div className="grid md:grid-cols-4 gap-8">
              {processSteps.map((step, i) => (
                <div key={i} className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-8 rounded-full border-2 border-primary text-primary font-bold flex items-center justify-center text-sm">
                      {step.step}
                    </div>
                    {i < 3 && <div className="hidden md:block h-[2px] bg-border flex-grow ml-2"></div>}
                  </div>
                  <h4 className="font-bold mb-1">{step.title}</h4>
                  <p className="text-xs text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
