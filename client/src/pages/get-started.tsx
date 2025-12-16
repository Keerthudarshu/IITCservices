import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function GetStarted() {
  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground font-bold text-sm mb-6 border border-secondary/30">
                  Risk-Free Hiring
                </div>
                <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-foreground leading-tight">
                  Hire Vetted Developers in <span className="text-primary">48 Hours</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  Stop wasting time on screening. Get matched with pre-vetted senior developers who are ready to join your team immediately.
                </p>
                
                <div className="space-y-4">
                  {[
                    "No recruitment fees upfront",
                    "2-week risk-free trial period",
                    "Replacement guarantee",
                    "Timezone overlap with your team"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                      <span className="text-lg font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="shadow-2xl border-none">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Start Your Hiring Request</h2>
                    <p className="text-muted-foreground">Tell us who you're looking for</p>
                  </div>

                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                        <label className="text-sm font-medium">First Name</label>
                        <Input placeholder="Jane" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Last Name</label>
                        <Input placeholder="Doe" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Work Email</label>
                      <Input type="email" placeholder="jane@company.com" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Role Needed</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="frontend">Frontend Developer</SelectItem>
                          <SelectItem value="backend">Backend Developer</SelectItem>
                          <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                          <SelectItem value="mobile">Mobile Developer</SelectItem>
                          <SelectItem value="devops">DevOps Engineer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Experience Level</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="junior">Junior (1-2 years)</SelectItem>
                          <SelectItem value="mid">Mid-Level (3-5 years)</SelectItem>
                          <SelectItem value="senior">Senior (5+ years)</SelectItem>
                          <SelectItem value="lead">Tech Lead (8+ years)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full h-12 text-lg font-bold mt-4 bg-primary hover:bg-primary/90">
                      Get Matched Now <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mt-4">
                      No credit card required. Free consultation included.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
