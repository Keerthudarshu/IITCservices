import { useState } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  Building2, Mail, Phone, MapPin, Clock, ShieldCheck, 
  Send, AlertTriangle, CheckCircle2, MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Corporate Inquiry",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Required Fields Missing",
        description: "Please complete your name, email, and message.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate inquiry log or post to inquiry
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Inquiry Received",
        description: "Thank you for reaching out. Our corporate consulting desk will respond shortly.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Corporate Inquiry",
        message: "",
      });
    }, 600);
  };

  return (
    <Layout>
      
      {/* Hero Header */}
      <section className="bg-hero-mesh py-16 md:py-20 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
            <Mail className="h-3.5 w-3.5" /> Corporate Communication Channels
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1D30] tracking-tight">
            Contact International IT Consultant
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Get in touch with our recruitment consultants regarding enterprise staffing partnerships, workforce inquiries, or candidate advisory.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* Left 1 Col: Verified Contact Information & Office Details */}
            <div className="space-y-6">
              
              <div className="bg-[#0B1D30] text-white p-6 sm:p-8 rounded-2xl space-y-6 shadow-sm card-3d-tilt">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Official Corporate Desk
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    Direct Contact Lines
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white mb-0.5">Registered Office Address:</strong>
                      <span className="text-slate-300 leading-relaxed">
                        [Official Corporate Registered Office — Subject to Management Filing Update]
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white mb-0.5">Corporate Email:</strong>
                      <span className="text-slate-300">contact@iitcservices.com</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white mb-0.5">Telephone Inquiries:</strong>
                      <span className="text-slate-300">+91 (80) 4920 1800</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white mb-0.5">Operating Hours:</strong>
                      <span className="text-slate-300">Mon - Fri: 9:00 AM - 6:30 PM (IST)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700/60 text-xs text-slate-400">
                  Are you an employer needing to submit workforce counts? <br />
                  <Link href="/for-employers" className="text-emerald-400 font-bold hover:underline">
                    Use our Workforce Request Portal →
                  </Link>
                </div>
              </div>

              {/* Anti-Fraud Box */}
              <div className="p-6 bg-amber-50/90 border border-amber-200 rounded-xl space-y-2 text-xs text-amber-900 card-3d-tilt">
                <div className="font-bold flex items-center gap-2 text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" /> Fraud Reporting Notice
                </div>
                <p>
                  To report any suspicious communication or unauthorized payment requests claiming to represent International IT Consultant, write directly to: <strong className="text-amber-950">compliance@iitcservices.com</strong>.
                </p>
              </div>

            </div>

            {/* Right 2 Cols: General Message Form */}
            <div className="lg:col-span-2">
              <Card className="border border-slate-200/90 shadow-sm bg-white/95 backdrop-blur-xs card-3d-tilt">
                <CardHeader className="p-6 border-b border-slate-200 bg-slate-50/80">
                  <CardTitle className="text-lg font-bold text-[#0B1D30]">
                    Send a General Corporate Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Your Full Name *</label>
                        <Input 
                          placeholder="e.g. Ramesh Kumar" 
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                        <Input 
                          type="email"
                          placeholder="ramesh@example.com" 
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Contact Number</label>
                        <Input 
                          placeholder="+91 98XXX XXXXX" 
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Subject</label>
                        <Input 
                          placeholder="General Inquiry / Partnership / Candidate Question" 
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Your Message *</label>
                      <Textarea 
                        rows={5}
                        placeholder="Please describe your inquiry or business question..." 
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>

                    <div className="pt-2">
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8"
                      >
                        {isSubmitting ? "Sending Message..." : "Send Message"}
                      </Button>
                    </div>

                  </form>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

    </Layout>
  );
}
