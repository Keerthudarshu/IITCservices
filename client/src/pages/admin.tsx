import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  Building2, Users, Briefcase, CheckCircle2, Search, 
  Filter, Lock, ShieldCheck, Clock, FileText, ChevronRight, 
  Plus, Edit, Trash2, UserCheck, AlertTriangle, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { EmployerInquiry, CandidateApplication, Job } from "@shared/schema";

const INITIAL_JOB_FORM = {
  title: "",
  department: "",
  industry: "Information Technology",
  category: "White-Collar",
  location: "",
  workMode: "Hybrid",
  employmentType: "Full-Time Permanent",
  experienceLevel: "3-5 Years",
  salaryRange: "Competitive",
  description: "",
  responsibilities: "",
  requirements: "",
  skills: "",
  status: "published",
};

const JOB_STATUS_STYLES: Record<string, string> = {
  published: "bg-emerald-100 text-emerald-800",
  draft: "bg-amber-100 text-amber-800",
  closed: "bg-slate-200 text-slate-700",
};

export default function AdminDashboard() {
  const { toast } = useToast();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Demo default
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("adminpassword123");

  // Dashboard Metrics
  const [metrics, setMetrics] = useState({
    totalInquiries: 0,
    newInquiries: 0,
    activeJobs: 0,
    totalApplications: 0,
    shortlistedCandidates: 0,
    interviewStage: 0,
    fulfilledRequests: 0,
  });

  // Tab Data
  const [inquiries, setInquiries] = useState<EmployerInquiry[]>([]);
  const [candidates, setCandidates] = useState<CandidateApplication[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);

  // Safe Array Wrappers to guarantee .map and .filter never fail even if API returns error objects
  const safeInquiries = Array.isArray(inquiries) ? inquiries : [];
  const safeCandidates = Array.isArray(candidates) ? candidates : [];
  const safeJobs = Array.isArray(jobs) ? jobs : [];

  // Filters
  const [inquirySearch, setInquirySearch] = useState("");
  const [inquiryStatus, setInquiryStatus] = useState("all");

  const [candidateSearch, setCandidateSearch] = useState("");
  const [candidateStatus, setCandidateStatus] = useState("all");

  // Selected Detail Modal
  const [selectedInquiry, setSelectedInquiry] = useState<EmployerInquiry | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateApplication | null>(null);

  // Create / Edit / Delete Job Modal State
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [deletingJob, setDeletingJob] = useState<Job | null>(null);
  const [isSavingJob, setIsSavingJob] = useState(false);
  const [isDeletingJob, setIsDeletingJob] = useState(false);
  const [jobFormData, setJobFormData] = useState(INITIAL_JOB_FORM);

  const loadAllData = async () => {
    setLoading(true);
    try {
      // 1. Metrics
      const mRes = await fetch("/api/admin/metrics");
      if (mRes.ok) {
        const mData = await mRes.json();
        if (mData && typeof mData === "object" && typeof mData.totalInquiries === "number") {
          setMetrics(mData);
        }
      }

      // 2. Inquiries
      const inqRes = await fetch(`/api/employer-inquiries?status=${inquiryStatus}&search=${encodeURIComponent(inquirySearch)}`);
      if (inqRes.ok) {
        const inqData = await inqRes.json();
        setInquiries(Array.isArray(inqData) ? inqData : []);
      } else {
        setInquiries([]);
      }

      // 3. Candidates
      const candRes = await fetch(`/api/candidates?status=${candidateStatus}&search=${encodeURIComponent(candidateSearch)}`);
      if (candRes.ok) {
        const candData = await candRes.json();
        setCandidates(Array.isArray(candData) ? candData : []);
      } else {
        setCandidates([]);
      }

      // 4. Jobs
      const jobsRes = await fetch("/api/jobs?status=all");
      if (jobsRes.ok) {
        const jobsData = await jobsRes.json();
        setJobs(Array.isArray(jobsData) ? jobsData : []);
      } else {
        setJobs([]);
      }

    } catch (err) {
      console.error("Failed to load dashboard data", err);
      setInquiries([]);
      setCandidates([]);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated, inquiryStatus, candidateStatus]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        setIsAuthenticated(true);
        toast({ title: "Authenticated", description: "Welcome to Enterprise Admin Portal" });
      } else {
        toast({ title: "Authentication Failed", description: "Invalid credentials", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error", description: "Login request failed", variant: "destructive" });
    }
  };

  const handleUpdateInquiryStatus = async (id: string, status: string, notes?: string, recruiter?: string) => {
    try {
      const res = await fetch(`/api/employer-inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, internalNotes: notes, assignedRecruiter: recruiter }),
      });
      if (res.ok) {
        toast({ title: "Inquiry Updated", description: `Status changed to ${status}` });
        loadAllData();
        if (selectedInquiry) setSelectedInquiry(await res.json());
      }
    } catch (err) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };

  const handleUpdateCandidateStatus = async (id: string, status: string, notes?: string) => {
    try {
      const res = await fetch(`/api/candidates/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, recruiterNotes: notes }),
      });
      if (res.ok) {
        toast({ title: "Candidate Status Updated", description: `Status updated to ${status}` });
        loadAllData();
        if (selectedCandidate) setSelectedCandidate(await res.json());
      }
    } catch (err) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };

  const openCreateJobModal = () => {
    setEditingJob(null);
    setJobFormData(INITIAL_JOB_FORM);
    setIsJobModalOpen(true);
  };

  const openEditJobModal = (job: Job) => {
    setEditingJob(job);
    setJobFormData({
      title: job.title,
      department: job.department,
      industry: job.industry,
      category: job.category,
      location: job.location,
      workMode: job.workMode,
      employmentType: job.employmentType,
      experienceLevel: job.experienceLevel,
      salaryRange: job.salaryRange || "Competitive",
      description: job.description,
      responsibilities: job.responsibilities,
      requirements: job.requirements,
      skills: job.skills,
      status: job.status || "published",
    });
    setIsJobModalOpen(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingJob(true);
    try {
      const isEdit = Boolean(editingJob);
      const endpoint = isEdit ? `/api/jobs/${editingJob!.id}` : "/api/jobs";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobFormData),
      });
      if (res.ok) {
        toast({
          title: isEdit ? "Job Opening Updated" : "Job Opening Published",
          description: isEdit
            ? `Changes saved for ${editingJob!.jobCode}`
            : "New vacancy is now live",
        });
        setIsJobModalOpen(false);
        setEditingJob(null);
        setJobFormData(INITIAL_JOB_FORM);
        loadAllData();
      } else {
        const text = await res.text();
        let message = `Request failed (${res.status})`;
        try {
          const parsed = JSON.parse(text);
          if (parsed?.message) message = parsed.message;
        } catch {
          if (text) message = text.slice(0, 140);
        }
        toast({ title: "Error", description: message, variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Submission Failed", description: "Unable to reach server API.", variant: "destructive" });
    } finally {
      setIsSavingJob(false);
    }
  };

  const handleDeleteJob = async () => {
    if (!deletingJob) return;
    setIsDeletingJob(true);
    try {
      const res = await fetch(`/api/jobs/${deletingJob.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast({
          title: "Job Vacancy Deleted",
          description: `${deletingJob.jobCode} (${deletingJob.title}) has been removed.`,
        });
        setDeletingJob(null);
        loadAllData();
      } else {
        toast({ title: "Delete Failed", description: "Could not delete job vacancy.", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Delete Failed", description: "Unable to reach server API.", variant: "destructive" });
    } finally {
      setIsDeletingJob(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 max-w-md">
            <Card className="border border-slate-200 shadow-sm">
              <CardHeader className="bg-[#102A43] text-white text-center p-6 rounded-t-lg">
                <Lock className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
                <CardTitle className="text-lg font-bold">Staff & Recruiter Portal</CardTitle>
                <p className="text-xs text-slate-300">Authorized personnel access only</p>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Username</label>
                    <Input value={username} onChange={(e) => setUsername(e.target.value)} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Password</label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  </div>
                  <Button type="submit" className="w-full bg-[#2563EB] text-white font-bold">
                    Log In to Console
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-transparent min-h-screen py-8 sm:py-10 w-full max-w-full overflow-x-clip">
        <div className="container mx-auto px-4 md:px-6 space-y-8 max-w-7xl w-full min-w-0">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/95 backdrop-blur-xs p-5 sm:p-6 rounded-xl border border-slate-200/90 shadow-xs w-full min-w-0">
            <div className="min-w-0">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Administrative Management
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0B1D30]">
                Recruitment Operations Dashboard
              </h1>
              <p className="text-xs text-slate-500">
                Logged in as Lead Recruiter / Super Admin • International IT Consultant
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button size="sm" variant="outline" onClick={loadAllData} className="text-xs h-9">
                <RefreshCw className="h-3.5 w-3.5 mr-1" /> Refresh
              </Button>
              <Button 
                size="sm" 
                onClick={openCreateJobModal}
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold h-9"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Post New Vacancy
              </Button>
            </div>
          </div>

          {/* Metric KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-3 w-full min-w-0">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">Total Inquiries</span>
              <span className="text-2xl font-black text-[#102A43]">{metrics.totalInquiries}</span>
            </div>
            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-blue-700 block uppercase">New Requests</span>
              <span className="text-2xl font-black text-[#2563EB]">{metrics.newInquiries}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">Active Jobs</span>
              <span className="text-2xl font-black text-[#102A43]">{metrics.activeJobs}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-slate-500 block uppercase">Candidate Profiles</span>
              <span className="text-2xl font-black text-[#102A43]">{metrics.totalApplications}</span>
            </div>
            <div className="p-4 rounded-xl border border-teal-200 bg-teal-50/40 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-[#0F766E] block uppercase">Shortlisted</span>
              <span className="text-2xl font-black text-[#0F766E]">{metrics.shortlistedCandidates}</span>
            </div>
            <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-purple-700 block uppercase">Interview Stage</span>
              <span className="text-2xl font-black text-purple-700">{metrics.interviewStage}</span>
            </div>
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 shadow-xs min-w-0">
              <span className="text-[11px] font-bold text-emerald-700 block uppercase">Fulfilled</span>
              <span className="text-2xl font-black text-emerald-700">{metrics.fulfilledRequests}</span>
            </div>
          </div>

          {/* Main Operational Tabs */}
          <Tabs defaultValue="inquiries" className="space-y-6 w-full min-w-0">
            <div className="overflow-x-auto pb-1 max-w-full">
              <TabsList className="bg-white p-1 rounded-xl border border-slate-200 inline-flex h-auto flex-wrap sm:flex-nowrap gap-1 max-w-full">
                <TabsTrigger value="inquiries" className="text-xs font-semibold px-4 py-2">
                  Employer Inquiries ({safeInquiries.length})
                </TabsTrigger>
                <TabsTrigger value="candidates" className="text-xs font-semibold px-4 py-2">
                  Candidate Profiles ({safeCandidates.length})
                </TabsTrigger>
                <TabsTrigger value="jobs" className="text-xs font-semibold px-4 py-2">
                  Job Postings ({safeJobs.length})
                </TabsTrigger>
              </TabsList>
            </div>

            {/* TAB 1: EMPLOYER INQUIRIES */}
            <TabsContent value="inquiries" className="space-y-4 w-full min-w-0">
              <Card className="border border-slate-200 overflow-hidden w-full min-w-0 shadow-xs">
                <CardHeader className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 space-y-0 w-full min-w-0">
                  <div className="relative w-full sm:w-72 min-w-0">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <Input 
                      placeholder="Search company, ref, role..." 
                      value={inquirySearch}
                      onChange={(e) => setInquirySearch(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && loadAllData()}
                      className="pl-9 h-8 text-xs bg-white w-full"
                    />
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                    <span className="text-xs text-slate-500">Status:</span>
                    <Select value={inquiryStatus} onValueChange={setInquiryStatus}>
                      <SelectTrigger className="h-8 text-xs w-36 bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="in_review">In Review</SelectItem>
                        <SelectItem value="assigned">Assigned</SelectItem>
                        <SelectItem value="fulfilled">Fulfilled</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                
                <CardContent className="p-0 overflow-x-auto w-full min-w-0">
                  <table className="w-full text-left text-xs min-w-[760px]">
                    <thead className="bg-slate-100/75 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Ref No</th>
                        <th className="p-3.5">Company</th>
                        <th className="p-3.5">Role Requested</th>
                        <th className="p-3.5">Positions</th>
                        <th className="p-3.5">Model</th>
                        <th className="p-3.5">Location</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {safeInquiries.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-8 text-center text-slate-400">
                            No employer inquiries found.
                          </td>
                        </tr>
                      ) : (
                        safeInquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-slate-50 transition-colors">
                            <td className="p-3.5 font-mono font-bold text-[#2563EB]">{inq.referenceNo}</td>
                            <td className="p-3.5 font-semibold text-slate-800">{inq.companyName}</td>
                            <td className="p-3.5">{inq.jobTitle}</td>
                            <td className="p-3.5">{inq.employeeCount}</td>
                            <td className="p-3.5">{inq.employmentType}</td>
                            <td className="p-3.5 text-slate-500">{inq.jobLocation}</td>
                            <td className="p-3.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                inq.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                inq.status === 'in_review' ? 'bg-amber-100 text-amber-800' :
                                inq.status === 'fulfilled' ? 'bg-emerald-100 text-emerald-800' :
                                'bg-slate-100 text-slate-700'
                              }`}>
                                {inq.status.replace("_", " ")}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="h-7 text-[11px]" 
                                onClick={() => setSelectedInquiry(inq)}
                              >
                                Review Details
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 2: CANDIDATE PROFILES */}
            <TabsContent value="candidates" className="space-y-4 w-full min-w-0">
              <Card className="border border-slate-200 overflow-hidden w-full min-w-0 shadow-xs">
                <CardHeader className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 space-y-0 w-full min-w-0">
                  <div className="relative w-full sm:w-72 min-w-0">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <Input 
                      placeholder="Search name, skill, designation..." 
                      value={candidateSearch}
                      onChange={(e) => setCandidateSearch(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && loadAllData()}
                      className="pl-9 h-8 text-xs bg-white w-full"
                    />
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                    <span className="text-xs text-slate-500">Status:</span>
                    <Select value={candidateStatus} onValueChange={setCandidateStatus}>
                      <SelectTrigger className="h-8 text-xs w-36 bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="screening">Screening</SelectItem>
                        <SelectItem value="shortlisted">Shortlisted</SelectItem>
                        <SelectItem value="interview">Interview</SelectItem>
                        <SelectItem value="selected">Selected</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>

                <CardContent className="p-0 overflow-x-auto w-full min-w-0">
                  <table className="w-full text-left text-xs min-w-[780px]">
                    <thead className="bg-slate-100/75 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Application No</th>
                        <th className="p-3.5">Full Name</th>
                        <th className="p-3.5">Designation</th>
                        <th className="p-3.5">Experience</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Location</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {safeCandidates.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-8 text-center text-slate-400">
                            No candidate applications found.
                          </td>
                        </tr>
                      ) : (
                        safeCandidates.map((cand) => (
                          <tr key={cand.id} className="hover:bg-slate-50 transition-colors">
                            <td className="p-3.5 font-mono font-bold text-[#0F766E]">{cand.applicationNo}</td>
                            <td className="p-3.5 font-semibold text-slate-800">{cand.fullName}</td>
                            <td className="p-3.5">{cand.currentDesignation}</td>
                            <td className="p-3.5">{cand.experienceYears}</td>
                            <td className="p-3.5">{cand.preferredCategory}</td>
                            <td className="p-3.5 text-slate-500">{cand.currentLocation}</td>
                            <td className="p-3.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                cand.status === 'new' ? 'bg-blue-100 text-blue-800' :
                                cand.status === 'shortlisted' ? 'bg-teal-100 text-[#0F766E]' :
                                cand.status === 'interview' ? 'bg-purple-100 text-purple-800' :
                                'bg-slate-100 text-slate-700'
                              }`}>
                                {cand.status}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="h-7 text-[11px]"
                                onClick={() => setSelectedCandidate(cand)}
                              >
                                View Profile
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 3: JOB OPENINGS CRUD */}
            <TabsContent value="jobs" className="space-y-4 w-full min-w-0">
              <Card className="border border-slate-200 overflow-hidden w-full min-w-0 shadow-xs">
                <CardHeader className="p-4 border-b border-slate-200 bg-slate-50 flex flex-row items-center justify-between gap-3 space-y-0 w-full min-w-0">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Published Vacancies Directory
                  </span>
                  <Button size="sm" onClick={openCreateJobModal} className="bg-[#2563EB] text-white text-xs h-8">
                    <Plus className="h-3.5 w-3.5 mr-1" /> Add New Job
                  </Button>
                </CardHeader>

                <CardContent className="p-0 overflow-x-auto w-full min-w-0">
                  <table className="w-full text-left text-xs min-w-[820px]">
                    <thead className="bg-slate-100/75 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="p-3.5">Job Code</th>
                        <th className="p-3.5">Title</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">Industry</th>
                        <th className="p-3.5">Location</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {safeJobs.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-slate-400">
                            No job vacancies found.
                          </td>
                        </tr>
                      ) : (
                        safeJobs.map((job) => (
                        <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-3.5 font-mono font-bold text-slate-600 whitespace-nowrap">{job.jobCode}</td>
                          <td className="p-3.5 font-semibold text-slate-800">{job.title}</td>
                          <td className="p-3.5">{job.category}</td>
                          <td className="p-3.5">{job.industry}</td>
                          <td className="p-3.5 text-slate-500">{job.location}</td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${JOB_STATUS_STYLES[job.status] || "bg-slate-100 text-slate-700"}`}>
                              {job.status}
                            </span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <Link href={`/jobs/${job.id}`}>
                                <Button size="sm" variant="outline" className="h-7 px-2.5 text-[11px]">
                                  Preview
                                </Button>
                              </Link>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 px-2.5 text-[11px] text-[#2563EB] border-blue-200 hover:bg-blue-50"
                                onClick={() => openEditJobModal(job)}
                              >
                                <Edit className="h-3 w-3 mr-1" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 px-2.5 text-[11px] text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                                onClick={() => setDeletingJob(job)}
                              >
                                <Trash2 className="h-3 w-3 mr-1" /> Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>

        </div>
      </div>

      {/* Selected Inquiry Modal */}
      {selectedInquiry && (
        <Dialog open={!!selectedInquiry} onOpenChange={() => setSelectedInquiry(null)}>
          <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-lg font-bold text-[#102A43]">
                Inquiry: {selectedInquiry.referenceNo}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                Company: {selectedInquiry.companyName} • Contact: {selectedInquiry.contactPerson}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div><strong>Email:</strong> {selectedInquiry.email}</div>
                <div><strong>Phone:</strong> {selectedInquiry.phone}</div>
                <div><strong>Role:</strong> {selectedInquiry.jobTitle}</div>
                <div><strong>Count:</strong> {selectedInquiry.employeeCount}</div>
                <div><strong>Type:</strong> {selectedInquiry.employmentType}</div>
                <div><strong>Timeline:</strong> {selectedInquiry.joiningTimeline}</div>
              </div>

              <div>
                <strong>Skills Required:</strong>
                <p className="mt-1 p-2 bg-slate-50 rounded border border-slate-200">{selectedInquiry.skillsRequired}</p>
              </div>

              <div>
                <strong>Job Description:</strong>
                <p className="mt-1 p-2 bg-slate-50 rounded border border-slate-200 leading-relaxed whitespace-pre-line">{selectedInquiry.jobDescription}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <label className="font-bold text-slate-700">Update Status:</label>
                <div className="flex flex-wrap gap-2">
                  {["new", "in_review", "assigned", "fulfilled", "closed"].map((st) => (
                    <Button 
                      key={st}
                      size="sm"
                      variant={selectedInquiry.status === st ? "default" : "outline"}
                      className="text-[11px] h-8 capitalize"
                      onClick={() => handleUpdateInquiryStatus(selectedInquiry.id, st)}
                    >
                      {st.replace("_", " ")}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Selected Candidate Modal */}
      {selectedCandidate && (
        <Dialog open={!!selectedCandidate} onOpenChange={() => setSelectedCandidate(null)}>
          <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-lg font-bold text-[#102A43]">
                Candidate Profile: {selectedCandidate.applicationNo}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                {selectedCandidate.fullName} • {selectedCandidate.currentDesignation}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div><strong>Email:</strong> {selectedCandidate.email}</div>
                <div><strong>Phone:</strong> {selectedCandidate.phone}</div>
                <div><strong>Location:</strong> {selectedCandidate.currentLocation}</div>
                <div><strong>Experience:</strong> {selectedCandidate.experienceYears}</div>
                <div><strong>Qualification:</strong> {selectedCandidate.qualification}</div>
                <div><strong>Notice Period:</strong> {selectedCandidate.noticePeriod}</div>
              </div>

              <div>
                <strong>Primary Skills:</strong>
                <p className="mt-1 p-2 bg-slate-50 rounded border border-slate-200">{selectedCandidate.skills}</p>
              </div>

              {selectedCandidate.resumeFileName && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded text-xs flex items-center justify-between">
                  <span>Attached Resume: <strong>{selectedCandidate.resumeFileName}</strong></span>
                  <span className="text-[10px] text-blue-600 font-bold uppercase">Verified Document</span>
                </div>
              )}

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <label className="font-bold text-slate-700">Recruiter Evaluation Status:</label>
                <div className="flex flex-wrap gap-2">
                  {["new", "screening", "shortlisted", "interview", "selected", "archived"].map((st) => (
                    <Button 
                      key={st}
                      size="sm"
                      variant={selectedCandidate.status === st ? "default" : "outline"}
                      className="text-[11px] h-8 capitalize"
                      onClick={() => handleUpdateCandidateStatus(selectedCandidate.id, st)}
                    >
                      {st}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Create / Edit Job Modal */}
      <Dialog
        open={isJobModalOpen}
        onOpenChange={(open) => {
          setIsJobModalOpen(open);
          if (!open) setEditingJob(null);
        }}
      >
        <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#102A43]">
              {editingJob ? `Edit Job Vacancy (${editingJob.jobCode})` : "Post New Verified Job Vacancy"}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              {editingJob
                ? "Update role specifications, hiring status, or eligibility requirements."
                : "Listing will be publicly visible to qualified candidates."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveJob} className="space-y-4 pt-2 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Job Title *</label>
              <Input 
                placeholder="e.g. Senior Cybersecurity SOC Analyst" 
                value={jobFormData.title}
                onChange={(e) => setJobFormData({ ...jobFormData, title: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Department *</label>
                <Input 
                  placeholder="e.g. Information Security" 
                  value={jobFormData.department}
                  onChange={(e) => setJobFormData({ ...jobFormData, department: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Industry *</label>
                <Input 
                  placeholder="e.g. Information Technology" 
                  value={jobFormData.industry}
                  onChange={(e) => setJobFormData({ ...jobFormData, industry: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Category *</label>
                <Select 
                  value={jobFormData.category} 
                  onValueChange={(val) => setJobFormData({ ...jobFormData, category: val })}
                >
                  <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="White-Collar">White-Collar</SelectItem>
                    <SelectItem value="Blue-Collar & Industrial">Blue-Collar & Industrial</SelectItem>
                    <SelectItem value="Service & Support">Service & Support</SelectItem>
                    <SelectItem value="Specialized Professional">Specialized Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Location *</label>
                <Input 
                  placeholder="e.g. Bengaluru" 
                  value={jobFormData.location}
                  onChange={(e) => setJobFormData({ ...jobFormData, location: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Work Mode *</label>
                <Select 
                  value={jobFormData.workMode} 
                  onValueChange={(val) => setJobFormData({ ...jobFormData, workMode: val })}
                >
                  <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="On-site">On-site</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Employment Type *</label>
                <Select 
                  value={jobFormData.employmentType} 
                  onValueChange={(val) => setJobFormData({ ...jobFormData, employmentType: val })}
                >
                  <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-Time Permanent">Full-Time Permanent</SelectItem>
                    <SelectItem value="Contract Staffing">Contract Staffing</SelectItem>
                    <SelectItem value="Direct Hire">Direct Hire</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Experience Level *</label>
                <Input 
                  placeholder="e.g. 3-5 Years" 
                  value={jobFormData.experienceLevel}
                  onChange={(e) => setJobFormData({ ...jobFormData, experienceLevel: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Listing Status *</label>
                <Select 
                  value={jobFormData.status} 
                  onValueChange={(val) => setJobFormData({ ...jobFormData, status: val })}
                >
                  <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Required Skills *</label>
              <Input 
                placeholder="e.g. SIEM, Splunk, Incident Response, Zero Trust" 
                value={jobFormData.skills}
                onChange={(e) => setJobFormData({ ...jobFormData, skills: e.target.value })}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Description *</label>
              <Textarea 
                rows={3}
                placeholder="Overview of the vacancy..." 
                value={jobFormData.description}
                onChange={(e) => setJobFormData({ ...jobFormData, description: e.target.value })}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Key Responsibilities *</label>
              <Textarea 
                rows={3}
                placeholder="Bullet points of daily duties..." 
                value={jobFormData.responsibilities}
                onChange={(e) => setJobFormData({ ...jobFormData, responsibilities: e.target.value })}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Qualifications & Requirements *</label>
              <Textarea 
                rows={3}
                placeholder="Qualifications, years of experience, certifications..." 
                value={jobFormData.requirements}
                onChange={(e) => setJobFormData({ ...jobFormData, requirements: e.target.value })}
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsJobModalOpen(false);
                  setEditingJob(null);
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSavingJob} className="bg-[#2563EB] text-white font-bold">
                {isSavingJob ? "Saving..." : editingJob ? "Save Changes" : "Publish Vacancy"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Job Confirmation Modal */}
      {deletingJob && (
        <Dialog open={!!deletingJob} onOpenChange={() => setDeletingJob(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-base font-bold text-red-700 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600 shrink-0" />
                Delete Job Vacancy
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-600 pt-1">
                Are you sure you want to permanently remove{" "}
                <strong className="text-slate-900">{deletingJob.jobCode} — {deletingJob.title}</strong>?
                This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setDeletingJob(null)}
                disabled={isDeletingJob}
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={isDeletingJob}
                onClick={handleDeleteJob}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold"
              >
                {isDeletingJob ? "Deleting..." : "Delete Vacancy"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

    </Layout>
  );
}
