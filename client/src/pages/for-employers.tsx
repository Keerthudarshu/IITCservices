import { useState } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  Building2, CheckCircle2, ShieldCheck, ArrowRight, Clock, 
  HelpCircle, AlertCircle, Phone, Mail, FileCheck, Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function ForEmployers() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successReference, setSuccessReference] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    industry: "Information Technology",
    jobTitle: "",
    employeeCount: 1,
    employmentType: "Permanent",
    experienceRequired: "3-5 Years",
    skillsRequired: "",
    jobLocation: "",
    workMode: "Hybrid",
    joiningTimeline: "30 Days",
    jobDescription: "",
    additionalRequirements: "",
    consentGiven: true,
  });

  // Reference Tracking State
  const [trackRef, setTrackRef] = useState("");
  const [trackedInquiry, setTrackedInquiry] = useState<any>(null);
  const [isTracking, setIsTracking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.companyName || !formData.contactPerson || !formData.email || !formData.phone || !formData.jobTitle) {
      toast({
        title: "Required Fields Missing",
        description: "Please complete all mandatory corporate fields marked with *",
        variant: "destructive",
      });
      return;
    }

    if (formData.jobDescription.length < 20) {
      toast({
        title: "Detailed Description Required",
        description: "Please provide at least 20 characters describing the role requirements.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/employer-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit requirement");
      }

      setSuccessReference(data.referenceNo);
      toast({
        title: "Requirement Submitted Successfully",
        description: `Your inquiry reference is ${data.referenceNo}. An enterprise recruiter will contact you shortly.`,
      });

      // Reset form
      setFormData({
        companyName: "",
        contactPerson: "",
        email: "",
        phone: "",
        website: "",
        industry: "Information Technology",
        jobTitle: "",
        employeeCount: 1,
        employmentType: "Permanent",
        experienceRequired: "3-5 Years",
        skillsRequired: "",
        jobLocation: "",
        workMode: "Hybrid",
        joiningTimeline: "30 Days",
        jobDescription: "",
        additionalRequirements: "",
        consentGiven: true,
      });

    } catch (err: any) {
      toast({
        title: "Submission Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTrackInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackRef.trim()) return;

    setIsTracking(true);
    setTrackedInquiry(null);

    try {
      const res = await fetch(`/api/employer-inquiries/${encodeURIComponent(trackRef.trim())}`);
      if (!res.ok) {
        throw new Error("No inquiry found matching this reference code.");
      }
      const data = await res.json();
      setTrackedInquiry(data);
    } catch (err: any) {
      toast({
        title: "Tracking Notice",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsTracking(false);
    }
  };

  return (
    <Layout>
      
      {/* Hero Header */}
      <section className="bg-hero-mesh py-16 md:py-20 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
            <Building2 className="h-3.5 w-3.5" /> Enterprise Recruitment Solutions
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1D30] tracking-tight">
            Build Your Workforce with Confidence
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Submit your hiring requirements below. Our dedicated recruitment consultants will review your staffing profile, align pre-screened talent pools, and initiate contact within 24 business hours.
          </p>
        </div>
      </section>

      {/* Main Form & Benefits Grid */}
      <section className="py-16 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* Left 2 Cols: Comprehensive Employer Workforce Request Form */}
            <div className="lg:col-span-2">
              <Card className="border border-slate-200/90 shadow-sm bg-white/95 backdrop-blur-xs card-3d-tilt">
                <CardHeader className="bg-[#0B1D30] text-white rounded-t-lg p-6">
                  <CardTitle className="text-xl font-bold flex items-center justify-between">
                    <span>Workforce Requirement Submission</span>
                    <span className="text-xs font-normal text-slate-300">No account creation required</span>
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Section 1: Company Profile */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1D30] border-b border-slate-200 pb-2">
                        1. Company & Contact Information
                      </h3>
                      
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Company Name *</label>
                          <Input 
                            placeholder="e.g. Apex Industrial Systems Ltd." 
                            value={formData.companyName}
                            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Contact Person Name *</label>
                          <Input 
                            placeholder="e.g. Rajesh Sharma (Head of Talent)" 
                            value={formData.contactPerson}
                            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Official Business Email *</label>
                          <Input 
                            type="email"
                            placeholder="r.sharma@company.com" 
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Contact Phone Number *</label>
                          <Input 
                            placeholder="+91 98201 XXXXX" 
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Company Website</label>
                          <Input 
                            placeholder="https://company.com" 
                            value={formData.website}
                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Position & Workforce Specifications */}
                    <div className="space-y-4 pt-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#102A43] border-b border-slate-200 pb-2">
                        2. Role & Staffing Specifications
                      </h3>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Industry Sector *</label>
                          <Select 
                            value={formData.industry} 
                            onValueChange={(val) => setFormData({ ...formData, industry: val })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select industry" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Information Technology">Information Technology</SelectItem>
                              <SelectItem value="Banking, Finance & Insurance">Banking, Finance & Insurance</SelectItem>
                              <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                              <SelectItem value="Engineering & Heavy Industry">Engineering & Heavy Industry</SelectItem>
                              <SelectItem value="Construction & Infrastructure">Construction & Infrastructure</SelectItem>
                              <SelectItem value="Healthcare & Life Sciences">Healthcare & Life Sciences</SelectItem>
                              <SelectItem value="Retail & E-commerce">Retail & E-commerce</SelectItem>
                              <SelectItem value="Logistics & Supply Chain">Logistics & Supply Chain</SelectItem>
                              <SelectItem value="Hospitality & Tourism">Hospitality & Tourism</SelectItem>
                              <SelectItem value="Telecommunications">Telecommunications</SelectItem>
                              <SelectItem value="Professional Services">Professional Services</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                          <label className="text-xs font-semibold text-slate-700">Job Title / Designation *</label>
                          <Input 
                            placeholder="e.g. Senior CNC Machinist / Cloud Platform Architect" 
                            value={formData.jobTitle}
                            onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Positions Required *</label>
                          <Input 
                            type="number"
                            min="1"
                            value={formData.employeeCount}
                            onChange={(e) => setFormData({ ...formData, employeeCount: parseInt(e.target.value) || 1 })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Employment Model *</label>
                          <Select 
                            value={formData.employmentType} 
                            onValueChange={(val) => setFormData({ ...formData, employmentType: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Permanent">Full-Time Permanent</SelectItem>
                              <SelectItem value="Contract">Contract Staffing</SelectItem>
                              <SelectItem value="Bulk / Volume">Bulk / Volume Hiring</SelectItem>
                              <SelectItem value="Executive Search">Executive Search</SelectItem>
                              <SelectItem value="Outsourcing">Workforce Outsourcing</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Required Experience *</label>
                          <Select 
                            value={formData.experienceRequired} 
                            onValueChange={(val) => setFormData({ ...formData, experienceRequired: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-3 Years">Junior (1-3 Years)</SelectItem>
                              <SelectItem value="3-5 Years">Mid-Level (3-5 Years)</SelectItem>
                              <SelectItem value="6-10 Years">Senior (6-10 Years)</SelectItem>
                              <SelectItem value="10+ Years">Lead / Executive (10+ Years)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Job Location (City / State) *</label>
                          <Input 
                            placeholder="e.g. Pune, Maharashtra" 
                            value={formData.jobLocation}
                            onChange={(e) => setFormData({ ...formData, jobLocation: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Work Mode *</label>
                          <Select 
                            value={formData.workMode} 
                            onValueChange={(val) => setFormData({ ...formData, workMode: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="On-site">On-site</SelectItem>
                              <SelectItem value="Hybrid">Hybrid</SelectItem>
                              <SelectItem value="Remote">Remote</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Expected Joining Timeline *</label>
                          <Select 
                            value={formData.joiningTimeline} 
                            onValueChange={(val) => setFormData({ ...formData, joiningTimeline: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Immediate (15 days)">Immediate (15 days)</SelectItem>
                              <SelectItem value="30 Days">30 Days</SelectItem>
                              <SelectItem value="45-60 Days">45-60 Days</SelectItem>
                              <SelectItem value="Flexible">Flexible / Pipeline</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Mandatory Skills & Tools *</label>
                        <Input 
                          placeholder="e.g. Siemens PLC, High-voltage panel maintenance, Industrial wiring" 
                          value={formData.skillsRequired}
                          onChange={(e) => setFormData({ ...formData, skillsRequired: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Job Description & Responsibilities *</label>
                        <Textarea 
                          rows={4}
                          placeholder="Provide key daily duties, team context, qualification prerequisites, or specific shift patterns..." 
                          value={formData.jobDescription}
                          onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Additional Preferences / Budgetary Notes (Optional)</label>
                        <Input 
                          placeholder="e.g. Target budget range, preference for local candidates, shift requirements" 
                          value={formData.additionalRequirements}
                          onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Section 3: Consent & Submission */}
                    <div className="pt-4 border-t border-slate-200 space-y-4">
                      <div className="flex items-start gap-2.5 text-xs text-slate-600">
                        <input 
                          type="checkbox" 
                          id="consent" 
                          checked={formData.consentGiven}
                          onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                          className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                          required
                        />
                        <label htmlFor="consent">
                          I confirm that this workforce request is made on behalf of an authorized business entity. I consent to International IT Consultant storing and processing this corporate data strictly for recruitment evaluation and communication purposes.
                        </label>
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8 shadow-sm"
                      >
                        {isSubmitting ? "Submitting Requirement..." : "Submit Workforce Requirement"}
                      </Button>
                    </div>

                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right 1 Col: Employer Benefits & Tracking Box */}
            <div className="space-y-6">
              
              {/* Inquiry Status Tracker Box */}
              <Card className="border border-slate-200 shadow-xs">
                <CardHeader className="bg-slate-50 border-b border-slate-200 p-4">
                  <CardTitle className="text-sm font-bold text-[#102A43] flex items-center gap-2">
                    <Search className="h-4 w-4 text-[#2563EB]" /> Track Submitted Inquiry
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  <p className="text-xs text-slate-500">
                    Enter your unique reference number (e.g. REQ-2026-XXXXX) to check your requirement status:
                  </p>
                  <form onSubmit={handleTrackInquiry} className="flex gap-2">
                    <Input 
                      placeholder="REQ-2026-XXXXX" 
                      value={trackRef}
                      onChange={(e) => setTrackRef(e.target.value)}
                      className="text-xs h-9"
                    />
                    <Button type="submit" size="sm" disabled={isTracking} className="bg-[#102A43] text-white h-9 shrink-0">
                      {isTracking ? "..." : "Check"}
                    </Button>
                  </form>

                  {trackedInquiry && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs space-y-1 mt-2">
                      <div className="font-bold text-[#102A43]">{trackedInquiry.companyName}</div>
                      <div className="text-slate-600">Role: {trackedInquiry.jobTitle}</div>
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="font-semibold text-slate-700">Status:</span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-200 text-blue-800 text-[10px] font-bold uppercase">
                          {trackedInquiry.status.replace("_", " ")}
                        </span>
                      </div>
                      {trackedInquiry.assignedRecruiter && (
                        <div className="text-slate-500 text-[11px]">
                          Assigned Specialist: {trackedInquiry.assignedRecruiter}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Employer Guarantees */}
              <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-[#102A43] uppercase tracking-wider">
                  Employer Service Standards
                </h3>
                
                <ul className="space-y-3 text-xs text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span><strong>Pre-Screened Profiles:</strong> Resumes submitted only after verified credentials and preliminary functional evaluation.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span><strong>Transparent Commercials:</strong> Clear service terms and fee arrangements agreed upfront with zero hidden charges.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span><strong>Replacement Guarantee:</strong> Contractually backed replacement period for permanent placements.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <span><strong>Corporate Confidentiality:</strong> Complete non-disclosure of sensitive restructuring or leadership vacancies.</span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-slate-200 text-xs text-slate-500">
                  Need immediate phone consultation? <br />
                  Call our corporate staffing desk: <br />
                  <strong className="text-[#102A43] text-sm">+91 (80) 4920 1800</strong>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Confirmation Dialog upon Successful Submission */}
      <Dialog open={!!successReference} onOpenChange={() => setSuccessReference(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
              <FileCheck className="h-6 w-6 text-emerald-600" />
            </div>
            <DialogTitle className="text-center text-xl font-bold text-[#102A43]">
              Workforce Requirement Received
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-slate-600 pt-2">
              Your inquiry has been successfully recorded in our enterprise recruitment pipeline.
            </DialogDescription>
          </DialogHeader>

          <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-center space-y-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
              Unique Reference Number
            </span>
            <div className="text-xl font-mono font-bold text-[#2563EB]">
              {successReference}
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              Please save this reference code for future communications with our recruiters.
            </p>
          </div>

          <div className="space-y-2">
            <Button 
              className="w-full bg-[#102A43] text-white" 
              onClick={() => setSuccessReference(null)}
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </Layout>
  );
}
