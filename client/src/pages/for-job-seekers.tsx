import { useState } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  UserCheck, ShieldCheck, ArrowRight, Upload, AlertTriangle, 
  FileCheck, CheckCircle2, Lock, FileText, Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function ForJobSeekers() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successAppNo, setSuccessAppNo] = useState<string | null>(null);
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentLocation: "",
    preferredLocation: "",
    qualification: "Bachelor's Degree",
    experienceYears: "3-5 Years",
    currentDesignation: "",
    skills: "",
    preferredIndustry: "Information Technology",
    preferredCategory: "White-Collar",
    employmentPreference: "Permanent",
    resumeFileName: "",
    linkedInUrl: "",
    noticePeriod: "30 Days",
    expectedSalary: "",
    privacyConsent: true,
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please upload a resume under 5MB (PDF or DOCX format)",
        variant: "destructive",
      });
      return;
    }

    setResumeFileName(file.name);
    setFormData(prev => ({ ...prev, resumeFileName: file.name }));
    toast({
      title: "Resume Attached",
      description: `${file.name} attached successfully`,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.currentLocation || !formData.skills) {
      toast({
        title: "Required Information Missing",
        description: "Please fill in all mandatory fields marked with *",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/candidates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit candidate profile");
      }

      setSuccessAppNo(data.applicationNo);
      toast({
        title: "Registration Successful",
        description: `Your application number is ${data.applicationNo}. Our recruiters will review your profile.`,
      });

      // Reset
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        currentLocation: "",
        preferredLocation: "",
        qualification: "Bachelor's Degree",
        experienceYears: "3-5 Years",
        currentDesignation: "",
        skills: "",
        preferredIndustry: "Information Technology",
        preferredCategory: "White-Collar",
        employmentPreference: "Permanent",
        resumeFileName: "",
        linkedInUrl: "",
        noticePeriod: "30 Days",
        expectedSalary: "",
        privacyConsent: true,
      });
      setResumeFileName(null);

    } catch (err: any) {
      toast({
        title: "Registration Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      
      {/* Hero Header */}
      <section className="bg-hero-mesh py-16 md:py-20 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-teal-50 border border-teal-200 text-[#0D9488] text-xs font-semibold uppercase tracking-wider">
            <UserCheck className="h-3.5 w-3.5" /> Career Opportunities & Talent Registration
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1D30] tracking-tight">
            Discover Opportunities That Match Your Potential
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Register your professional profile with International IT Consultant. Connect directly with vetted corporate job openings across leading industries with zero candidate-facing fees.
          </p>
        </div>
      </section>

      {/* Main Candidate Intake Section */}
      <section className="py-16 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* Left 2 Cols: Candidate Registration Form */}
            <div className="lg:col-span-2">
              <Card className="border border-slate-200/90 shadow-sm bg-white/95 backdrop-blur-xs card-3d-tilt">
                <CardHeader className="bg-[#0B1D30] text-white rounded-t-lg p-6">
                  <CardTitle className="text-xl font-bold flex items-center justify-between">
                    <span>Candidate Profile Registration</span>
                    <span className="text-xs font-normal text-emerald-300">100% Free for Job Seekers</span>
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Section 1: Personal & Contact */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#102A43] border-b border-slate-200 pb-2">
                        1. Personal & Contact Details
                      </h3>
                      
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5 sm:col-span-1">
                          <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                          <Input 
                            placeholder="e.g. Vikram Sengupta" 
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                          <Input 
                            type="email"
                            placeholder="vikram@example.com" 
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Mobile Number *</label>
                          <Input 
                            placeholder="+91 98450 XXXXX" 
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Current Location (City / State) *</label>
                          <Input 
                            placeholder="e.g. Bengaluru, Karnataka" 
                            value={formData.currentLocation}
                            onChange={(e) => setFormData({ ...formData, currentLocation: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Preferred Job Location *</label>
                          <Input 
                            placeholder="e.g. Bengaluru / Pune / Remote" 
                            value={formData.preferredLocation}
                            onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Professional Qualifications & Experience */}
                    <div className="space-y-4 pt-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#102A43] border-b border-slate-200 pb-2">
                        2. Professional Experience & Role Preferences
                      </h3>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Highest Qualification *</label>
                          <Select 
                            value={formData.qualification} 
                            onValueChange={(val) => setFormData({ ...formData, qualification: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ITI / Technical Trade">ITI / Technical Trade</SelectItem>
                              <SelectItem value="Diploma in Engineering">Diploma in Engineering</SelectItem>
                              <SelectItem value="Bachelor's Degree">Bachelor's Degree (B.E / B.Tech / B.Sc / B.Com)</SelectItem>
                              <SelectItem value="Master's / Post Graduate">Master's / Post Graduate (M.Tech / MBA / MCA)</SelectItem>
                              <SelectItem value="Professional Certifications">Professional Certifications</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Total Experience *</label>
                          <Select 
                            value={formData.experienceYears} 
                            onValueChange={(val) => setFormData({ ...formData, experienceYears: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Fresher / < 1 Year">Fresher / &lt; 1 Year</SelectItem>
                              <SelectItem value="1-3 Years">1-3 Years</SelectItem>
                              <SelectItem value="3-5 Years">3-5 Years</SelectItem>
                              <SelectItem value="6-10 Years">6-10 Years</SelectItem>
                              <SelectItem value="10+ Years">10+ Years</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Current Designation *</label>
                          <Input 
                            placeholder="e.g. Lead DevOps Engineer / CNC Operator" 
                            value={formData.currentDesignation}
                            onChange={(e) => setFormData({ ...formData, currentDesignation: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Workforce Category *</label>
                          <Select 
                            value={formData.preferredCategory} 
                            onValueChange={(val) => setFormData({ ...formData, preferredCategory: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="White-Collar">White-Collar (Corporate & Engineering)</SelectItem>
                              <SelectItem value="Blue-Collar">Blue-Collar & Industrial (Trades & Plants)</SelectItem>
                              <SelectItem value="Service & Support">Service & Support (Frontline & Operations)</SelectItem>
                              <SelectItem value="Specialized Professional">Specialized Professional (Domain Experts)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Target Industry *</label>
                          <Select 
                            value={formData.preferredIndustry} 
                            onValueChange={(val) => setFormData({ ...formData, preferredIndustry: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Information Technology">Information Technology</SelectItem>
                              <SelectItem value="Banking, Finance & Insurance">Banking, Finance & Insurance</SelectItem>
                              <SelectItem value="Manufacturing">Manufacturing & Industrial</SelectItem>
                              <SelectItem value="Engineering">Engineering & Heavy Industry</SelectItem>
                              <SelectItem value="Construction">Construction & Infrastructure</SelectItem>
                              <SelectItem value="Healthcare">Healthcare & Pharma</SelectItem>
                              <SelectItem value="Logistics">Logistics & Supply Chain</SelectItem>
                              <SelectItem value="Retail">Retail & E-commerce</SelectItem>
                              <SelectItem value="Professional Services">Professional Services</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Employment Preference *</label>
                          <Select 
                            value={formData.employmentPreference} 
                            onValueChange={(val) => setFormData({ ...formData, employmentPreference: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Permanent">Permanent Roles</SelectItem>
                              <SelectItem value="Contract">Contract / Project Staffing</SelectItem>
                              <SelectItem value="Any">Open to Both</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700">Primary Skills & Technologies (Comma-separated) *</label>
                        <Input 
                          placeholder="e.g. AWS, Kubernetes, Terraform, Docker, Python (or CNC Turning, Milling, Fanuc)" 
                          value={formData.skills}
                          onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                          required
                        />
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Notice Period</label>
                          <Select 
                            value={formData.noticePeriod} 
                            onValueChange={(val) => setFormData({ ...formData, noticePeriod: val })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Immediate">Immediate / Serving Notice</SelectItem>
                              <SelectItem value="15 Days">15 Days</SelectItem>
                              <SelectItem value="30 Days">30 Days</SelectItem>
                              <SelectItem value="60+ Days">60+ Days</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">Expected Salary (CTC)</label>
                          <Input 
                            placeholder="e.g. ₹18 LPA / Negotiable" 
                            value={formData.expectedSalary}
                            onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700">LinkedIn Profile URL (Optional)</label>
                          <Input 
                            placeholder="https://linkedin.com/in/username" 
                            value={formData.linkedInUrl}
                            onChange={(e) => setFormData({ ...formData, linkedInUrl: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Resume Upload Box */}
                      <div className="space-y-2 pt-2">
                        <label className="text-xs font-semibold text-slate-700">Upload Professional Resume (PDF or DOCX, max 5MB)</label>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-5 text-center hover:border-blue-400 transition-colors bg-slate-50/50">
                          <input 
                            type="file" 
                            id="resume-upload" 
                            accept=".pdf,.docx,.doc" 
                            className="hidden" 
                            onChange={handleFileUpload}
                          />
                          <label htmlFor="resume-upload" className="cursor-pointer space-y-2 block">
                            <Upload className="h-6 w-6 text-[#2563EB] mx-auto" />
                            <div className="text-xs text-slate-600">
                              {resumeFileName ? (
                                <span className="font-bold text-emerald-600 flex items-center justify-center gap-1">
                                  <FileCheck className="h-4 w-4" /> {resumeFileName}
                                </span>
                              ) : (
                                <span><strong className="text-[#2563EB]">Click to upload</strong> or drag and drop your file</span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 block">Supported: PDF, DOC, DOCX up to 5MB</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Consent & Security */}
                    <div className="pt-4 border-t border-slate-200 space-y-4">
                      <div className="flex items-start gap-2.5 text-xs text-slate-600">
                        <input 
                          type="checkbox" 
                          id="privacy-consent" 
                          checked={formData.privacyConsent}
                          onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                          className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                          required
                        />
                        <label htmlFor="privacy-consent">
                          I consent to International IT Consultant storing and reviewing my submitted details and resume for recruitment and matching opportunities. I understand that my profile will be shared with prospective employers only after mutual discussion and that International IT Consultant never collects candidate recruitment fees.
                        </label>
                      </div>

                      <Button 
                        type="submit" 
                        size="lg" 
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-[#0F766E] hover:bg-[#0B5E57] text-white font-bold px-8 shadow-sm"
                      >
                        {isSubmitting ? "Submitting Profile..." : "Submit Candidate Profile"}
                      </Button>
                    </div>

                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right 1 Col: Candidate Protection & Direct Vacancies Link */}
            <div className="space-y-6">
              
              {/* Anti-Fraud Callout */}
              <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                  Candidate Safety Advisory
                </div>
                <p className="text-xs text-amber-900 leading-relaxed">
                  International IT Consultant strictly enforces a zero-fee recruitment policy. We do NOT charge candidates for job application, resume evaluation, interview scheduling, or placement offers.
                </p>
                <Link href="/fraud-awareness" className="text-xs font-bold text-amber-800 underline block pt-1">
                  Read our Anti-Fraud Guidelines →
                </Link>
              </div>

              {/* View Active Openings Callout */}
              <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-[#102A43] uppercase tracking-wider">
                  Prefer Applying to a Specific Job?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Browse our live vacancies to apply directly for curated positions with specific role parameters, salary ranges, and requirements.
                </p>
                <Link href="/jobs">
                  <Button className="w-full bg-[#102A43] hover:bg-[#1a3a5c] text-white text-xs font-semibold">
                    Browse Active Job Openings <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Candidate FAQ Preview */}
              <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                  What Happens Next?
                </h4>
                <div className="space-y-3 text-xs text-slate-600">
                  <div>
                    <strong className="block text-slate-800">1. Recruiter Review</strong>
                    Your skills and background are evaluated against active client requirements.
                  </div>
                  <div>
                    <strong className="block text-slate-800">2. Pre-Screening Call</strong>
                    If there is an alignment, our recruiter contacts you to discuss role context and salary benchmarks.
                  </div>
                  <div>
                    <strong className="block text-slate-800">3. Employer Introduction</strong>
                    With your consent, your profile is introduced to the hiring organization for interview rounds.
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Confirmation Dialog upon Registration */}
      <Dialog open={!!successAppNo} onOpenChange={() => setSuccessAppNo(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
              <FileCheck className="h-6 w-6 text-emerald-600" />
            </div>
            <DialogTitle className="text-center text-xl font-bold text-[#102A43]">
              Profile Successfully Registered
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-slate-600 pt-2">
              Your professional application has been stored in our confidential candidate database.
            </DialogDescription>
          </DialogHeader>

          <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-center space-y-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
              Candidate Reference Number
            </span>
            <div className="text-xl font-mono font-bold text-[#0F766E]">
              {successAppNo}
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              Please quote this reference number during any correspondence with our recruiters.
            </p>
          </div>

          <div className="space-y-2">
            <Button 
              className="w-full bg-[#102A43] text-white" 
              onClick={() => setSuccessAppNo(null)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </Layout>
  );
}
