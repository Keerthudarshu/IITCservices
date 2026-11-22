import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Link, useParams } from "wouter";
import { 
  Briefcase, MapPin, Clock, Calendar, CheckCircle2, 
  ArrowLeft, Upload, FileCheck, ShieldCheck, AlertTriangle, 
  Building2, Users, Layers, Share2, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import type { Job } from "@shared/schema";

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successAppNo, setSuccessAppNo] = useState<string | null>(null);
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);

  // Application Form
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
    resumeFileName: "",
    noticePeriod: "30 Days",
    expectedSalary: "",
    privacyConsent: true,
  });

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/jobs/${id}`);
        if (res.ok) {
          const data = await res.json();
          setJob(data);
          setFormData(prev => ({ 
            ...prev, 
            skills: data.skills || "",
            preferredLocation: data.location || ""
          }));
        }
      } catch (err) {
        console.error("Failed to load job", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchJob();
  }, [id]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please attach a resume under 5MB (PDF or DOCX)",
        variant: "destructive",
      });
      return;
    }

    setResumeFileName(file.name);
    setFormData(prev => ({ ...prev, resumeFileName: file.name }));
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;

    if (!formData.fullName || !formData.email || !formData.phone || !formData.currentLocation) {
      toast({
        title: "Missing Information",
        description: "Please complete all mandatory fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        jobId: job.id,
        jobTitleApplied: job.title,
        preferredIndustry: job.industry,
        preferredCategory: job.category,
        employmentPreference: job.employmentType.includes("Permanent") ? "Permanent" : "Contract",
      };

      const res = await fetch("/api/candidates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit application");
      }

      setIsApplyModalOpen(false);
      setSuccessAppNo(data.applicationNo);
      toast({
        title: "Application Received",
        description: `Your application number is ${data.applicationNo}`,
      });

    } catch (err: any) {
      toast({
        title: "Application Error",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="py-28 text-center text-slate-500">Loading job details...</div>
      </Layout>
    );
  }

  if (!job) {
    return (
      <Layout>
        <div className="py-28 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#0B1D30]">Job Vacancy Not Found</h2>
          <p className="text-xs text-slate-500">The requested job opening may have been closed or filled.</p>
          <Link href="/jobs">
            <Button className="bg-[#0B1D30] text-white">Back to Openings</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      
      {/* Top Breadcrumb & Title */}
      <section className="bg-hero-mesh py-10 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6">
          
          <Link href="/jobs" className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center gap-1 mb-4">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Job Openings
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full">
                  {job.category}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  {job.industry}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  Ref Code: {job.jobCode}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
                {job.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {job.clientName} • Department: {job.department}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button 
                size="lg" 
                onClick={() => setIsApplyModalOpen(true)}
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8 shadow-sm"
              >
                Apply for This Role
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* Main Job Body */}
      <section className="py-12 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* Left 2 Cols: Details */}
            <div className="lg:col-span-2 space-y-8 bg-white/95 backdrop-blur-xs p-8 rounded-2xl border border-slate-200/90 shadow-sm card-3d-tilt">
              
              {/* Role Overview */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#0B1D30] border-b border-slate-200 pb-2">
                  Role Overview
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {job.description}
                </p>
              </div>

              {/* Responsibilities */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#102A43] border-b border-slate-200 pb-2">
                  Key Responsibilities
                </h2>
                <div className="space-y-2 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {job.responsibilities}
                </div>
              </div>

              {/* Qualifications & Requirements */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#102A43] border-b border-slate-200 pb-2">
                  Qualifications & Requirements
                </h2>
                <div className="space-y-2 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {job.requirements}
                </div>
              </div>

              {/* Required Skills */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#102A43] border-b border-slate-200 pb-2">
                  Required Competencies & Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.split(",").map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-[#102A43] text-xs font-semibold"
                    >
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Apply CTA Box */}
              <div className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-sm text-[#102A43]">Ready to apply for this vacancy?</h3>
                  <p className="text-xs text-slate-500">Submission is free and your profile is protected under strict privacy terms.</p>
                </div>
                <Button 
                  onClick={() => setIsApplyModalOpen(true)}
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shrink-0"
                >
                  Submit Application Now
                </Button>
              </div>

            </div>

            {/* Right 1 Col: Job Summary Box */}
            <div className="space-y-6">
              
              <div className="bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-xl p-6 space-y-4 card-3d-tilt shadow-xs">
                <h3 className="font-bold text-sm text-[#0B1D30] uppercase tracking-wider border-b border-slate-200 pb-2">
                  Position Snapshot
                </h3>
                
                <div className="space-y-3 text-xs text-slate-600">
                  <div>
                    <span className="text-slate-400 block font-medium">Work Location:</span>
                    <strong className="text-slate-800 text-sm">{job.location}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Work Arrangement:</span>
                    <strong className="text-slate-800">{job.workMode}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Employment Model:</span>
                    <strong className="text-slate-800">{job.employmentType}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Experience Level:</span>
                    <strong className="text-slate-800">{job.experienceLevel}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Compensation Range:</span>
                    <strong className="text-[#0B1D30] text-sm">{job.salaryRange}</strong>
                  </div>
                  {job.positionsCount && (
                    <div>
                      <span className="text-slate-400 block font-medium">Open Positions:</span>
                      <strong className="text-slate-800">{job.positionsCount} Vacancies</strong>
                    </div>
                  )}
                  {job.applicationDeadline && (
                    <div>
                      <span className="text-slate-400 block font-medium">Application Deadline:</span>
                      <strong className="text-amber-700">{job.applicationDeadline}</strong>
                    </div>
                  )}
                </div>

                <Button 
                  onClick={() => setIsApplyModalOpen(true)}
                  className="w-full bg-[#102A43] hover:bg-[#1a3a5c] text-white text-xs font-semibold h-10 mt-2"
                >
                  Apply for This Position
                </Button>
              </div>

              {/* Anti-Fraud Box */}
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-1.5 text-amber-900">
                <div className="font-bold flex items-center gap-1.5 text-amber-800">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> Ethical Placement Guarantee
                </div>
                <p>
                  International IT Consultant does not collect any registration or placement fees from candidates.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Apply Modal */}
      <Dialog open={isApplyModalOpen} onOpenChange={setIsApplyModalOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#102A43]">
              Apply: {job.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Job Reference: <span className="font-mono text-[#2563EB] font-bold">{job.jobCode}</span>
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleApplySubmit} className="space-y-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Full Name *</label>
              <Input 
                placeholder="e.g. Vikram Sengupta" 
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                <Input 
                  type="email"
                  placeholder="vikram@example.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Contact Number *</label>
                <Input 
                  placeholder="+91 98450 XXXXX" 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Current Location *</label>
                <Input 
                  placeholder="e.g. Bengaluru" 
                  value={formData.currentLocation}
                  onChange={(e) => setFormData({ ...formData, currentLocation: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Current Designation</label>
                <Input 
                  placeholder="e.g. Lead DevOps Engineer" 
                  value={formData.currentDesignation}
                  onChange={(e) => setFormData({ ...formData, currentDesignation: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Key Skills Relevant to this Role *</label>
              <Input 
                placeholder="e.g. AWS, Kubernetes, Terraform" 
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Notice Period</label>
                <Input 
                  placeholder="e.g. 30 Days / Immediate" 
                  value={formData.noticePeriod}
                  onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Expected Salary (CTC)</label>
                <Input 
                  placeholder="e.g. ₹26 LPA" 
                  value={formData.expectedSalary}
                  onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                />
              </div>
            </div>

            {/* Resume Upload */}
            <div className="space-y-1 pt-1">
              <label className="text-xs font-semibold text-slate-700">Attach Resume (PDF / DOCX)</label>
              <div className="border border-dashed border-slate-300 rounded-md p-3 text-center bg-slate-50">
                <input 
                  type="file" 
                  id="modal-resume-upload" 
                  accept=".pdf,.docx,.doc" 
                  className="hidden" 
                  onChange={handleFileUpload}
                />
                <label htmlFor="modal-resume-upload" className="cursor-pointer text-xs text-slate-600 block">
                  {resumeFileName ? (
                    <span className="font-bold text-emerald-600 flex items-center justify-center gap-1">
                      <FileCheck className="h-4 w-4" /> {resumeFileName}
                    </span>
                  ) : (
                    <span><strong className="text-[#2563EB]">Choose resume file</strong> (max 5MB)</span>
                  )}
                </label>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 pt-1">
              By applying, you consent to International IT Consultant sharing your profile with this hiring organization for interview consideration.
            </div>

            <div className="flex gap-2 pt-2">
              <Button 
                type="button" 
                variant="outline" 
                className="w-1/3" 
                onClick={() => setIsApplyModalOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-2/3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold"
              >
                {isSubmitting ? "Submitting..." : "Confirm Application"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog upon Successful Application */}
      <Dialog open={!!successAppNo} onOpenChange={() => setSuccessAppNo(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
              <FileCheck className="h-6 w-6 text-emerald-600" />
            </div>
            <DialogTitle className="text-center text-xl font-bold text-[#102A43]">
              Application Submitted
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-slate-600 pt-2">
              You have successfully applied for <strong>{job.title}</strong>.
            </DialogDescription>
          </DialogHeader>

          <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-center space-y-1">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
              Your Application Tracking Code
            </span>
            <div className="text-xl font-mono font-bold text-[#0F766E]">
              {successAppNo}
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              Our recruiter will review your profile and reach out if your background matches the employer's requirements.
            </p>
          </div>

          <Button 
            className="w-full bg-[#102A43] text-white" 
            onClick={() => setSuccessAppNo(null)}
          >
            Done
          </Button>
        </DialogContent>
      </Dialog>

    </Layout>
  );
}
