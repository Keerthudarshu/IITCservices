import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for contacting IITC Services. We will get back to you shortly.",
    });
  };

  return (
    <Layout>
       <div className="bg-primary text-primary-foreground py-16 md:py-24 relative overflow-hidden">
         <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
         <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
         
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
          >
            Get in Touch
          </motion.h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Ready to transform your workforce? We're here to help you find the perfect talent.
          </p>
        </div>
      </div>

      <section className="py-20 -mt-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              {[
                { icon: <Mail />, title: "Email", info: "contact@iitcservices.com", sub: "For general inquiries" },
                { icon: <Phone />, title: "Phone", info: "+1 (555) 123-4567", sub: "Mon-Fri 9am-6pm EST" },
                { icon: <MapPin />, title: "Office", info: "New York, NY", sub: "Global Headquarters" }
              ].map((item, i) => (
                <Card key={i} className="border-none shadow-md">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-foreground font-medium">{item.info}</p>
                      <p className="text-sm text-muted-foreground">{item.sub}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <Card className="lg:col-span-2 shadow-xl border-none">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-2xl">Send us a message</CardTitle>
                <CardDescription>Fill out the form below and our team will contact you within 24 hours.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-4">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                      <Input id="name" placeholder="John Doe" required className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Work Email</label>
                      <Input id="email" type="email" placeholder="john@company.com" required className="h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                    <Input id="subject" placeholder="Hiring Inquiry" required className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea id="message" placeholder="Tell us about your project needs..." className="min-h-[150px] resize-none" required />
                  </div>
                  <Button type="submit" size="lg" className="w-full text-lg h-12 font-bold">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
