import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, AlertTriangle, UserX, Calendar, Zap, Shield, CheckCheck, ArrowRight, XCircle, CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function WhyUs() {
  const painPoints = [
    {
      title: "Too Many Profiles",
      description: "Endless resumes, yet few truly meet your standards, wasting weeks on shortlisting and interviews.",
      icon: <Users className="h-6 w-6 text-primary" />
    },
    {
      title: "Slow Hiring Loops",
      description: "Feedback cycles drag on between teams, and top candidates disappear before offers are made.",
      icon: <Clock className="h-6 w-6 text-primary" />
    },
    {
      title: "Counteroffers & Dropouts",
      description: "Developers switch mid-project or chase better offers, leaving you stuck in endless re-hiring cycles.",
      icon: <AlertTriangle className="h-6 w-6 text-primary" />
    },
    {
      title: "No Accountability",
      description: "Most agencies disappear after the hire, leaving you to manage performance, retention, and churn on your own.",
      icon: <UserX className="h-6 w-6 text-primary" />
    }
  ];

  const stats = [
    { label: "Average Developer Shortlist", value: "<7 Days", icon: <Calendar className="h-5 w-5 text-primary" /> },
    { label: "Experience with Top Clients", value: "4+ Years", icon: <Zap className="h-5 w-5 text-primary" /> },
    { label: "Talent Retention > 1.5 Years", value: "95%", icon: <Shield className="h-5 w-5 text-primary" /> },
    { label: "Reviewed by Psychologists", value: "150+ Vetted", icon: <CheckCheck className="h-5 w-5 text-primary" /> },
  ];

  return (
    <Layout>
      <div className="bg-primary/5 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6"
          >
            Why Hiring Developers Still Feels Broken
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We've spoken to over 100 founders, and the real challenge isn't finding candidates; it's finding developers who stay, perform, and grow with your team.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {painPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border border-border/60 hover:border-primary/40 shadow-sm p-2">
                  <CardContent className="p-6 flex gap-4 items-start">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      {point.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{point.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{point.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mb-20 overflow-x-auto">
            <h2 className="text-3xl font-heading font-bold text-center mb-12">The IITC Advantage</h2>
            <div className="min-w-[800px] bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
              <div className="grid grid-cols-4 p-6 bg-slate-50 border-b border-border font-bold text-lg">
                <div>Feature</div>
                <div className="text-center text-primary">IITC Services</div>
                <div className="text-center text-muted-foreground">Typical Agency</div>
                <div className="text-center text-muted-foreground">Freelance Market</div>
              </div>
              
              {[
                { feature: "Vetting Process", iitc: "Top 1% (4-Step)", agency: "Resume matching", market: "None / Self-reported" },
                { feature: "Replacement Guarantee", iitc: "Lifetime of contract", agency: "30-90 days", market: "None" },
                { feature: "Time to Hire", iitc: "48 Hours", agency: "2-4 Weeks", market: "Varies wildly" },
                { feature: "Retention Rate", iitc: "95%+", agency: "~70%", market: "<50%" },
                { feature: "Pricing Model", iitc: "Transparent / Fixed", agency: "Hidden markups", market: "Hourly / Unpredictable" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 p-6 border-b border-border last:border-0 hover:bg-slate-50 transition-colors items-center">
                  <div className="font-medium">{row.feature}</div>
                  <div className="text-center font-bold text-primary flex justify-center items-center gap-2">
                    <CheckCircle className="h-5 w-5" /> {row.iitc}
                  </div>
                  <div className="text-center text-muted-foreground">{row.agency}</div>
                  <div className="text-center text-muted-foreground">{row.market}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Retention Banner */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/20 border border-primary/20 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">Retention Isn't a Promise, It's a Payment Term</h3>
              <p className="text-muted-foreground text-lg">
                We charge only when your hire stays. If the talent doesn't make it through 6 months, you don't pay. Simple, transparent, and built for retention-first hiring.
              </p>
            </div>
            <Link href="/get-started">
              <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 shrink-0">
                Start Risk-Free Hiring <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Stats Section */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Your Trusted Development Hiring Partner</h2>
            <p className="text-muted-foreground text-lg">
              We help you retain top-tier contract developers vetted, skilled, and ready to scale your product without long-term overhead.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, i) => (
              <Card key={i} className="text-center border border-border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 pt-8">
                  <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="h-14 px-10 text-lg font-bold">
                Book a Consultation Call <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
