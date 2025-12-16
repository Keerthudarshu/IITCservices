import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Code, Database, Globe, Smartphone, Server, Cpu, Cloud, Terminal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Services() {
  const techStack = [
    { name: "Java", icon: <Code /> },
    { name: "PHP", icon: <Terminal /> },
    { name: "Flutter", icon: <Smartphone /> },
    { name: "Android", icon: <Smartphone /> },
    { name: "Docker", icon: <Container /> },
    { name: "AWS", icon: <Cloud /> },
    { name: "MongoDB", icon: <Database /> },
    { name: "TypeScript", icon: <Code /> },
  ];

  const services = [
    {
      title: "Contract Staffing",
      description: "Flexible staffing solutions to meet your project demands and seasonal peaks without long-term commitments.",
      features: ["Immediate Availability", "Short-term & Long-term", "Skill-matched candidates"]
    },
    {
      title: "Direct Hire",
      description: "We handle the entire recruitment process to find permanent employees who fit your company culture and technical needs.",
      features: ["Culture Fit Assessment", "Technical Screening", "Retention Guarantee"]
    },
    {
      title: "IT Consulting",
      description: "Expert guidance on technology strategy, implementation, and optimization to drive your business forward.",
      features: ["Digital Transformation", "Cloud Migration", "Architecture Review"]
    },
    {
      title: "Remote Teams",
      description: "Build distributed teams of top-tier developers and IT professionals from our global talent pool.",
      features: ["Timezone Aligned", "Managed Teams", "Scalable Workforce"]
    },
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
            Comprehensive staffing and technology solutions tailored to scale your business.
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
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-secondary" />
                          <span className="font-medium">{feature}</span>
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
                className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-border hover:border-primary/30 transition-colors"
              >
                <div className="text-primary mb-3 p-3 bg-primary/5 rounded-full">
                  {tech.icon}
                </div>
                <span className="font-bold text-sm">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Need a specific skill set?</h2>
          <Button size="lg" variant="secondary" className="text-foreground font-bold text-lg h-14 px-8">
            Book a Consultation Call
          </Button>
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
