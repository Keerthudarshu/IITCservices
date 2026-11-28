import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  Briefcase, Search, MapPin, Building2, Filter, Clock, 
  Calendar, ArrowRight, ChevronRight, CheckCircle2, UserCheck, 
  Sparkles, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Job } from "@shared/schema";

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("all");
  const [category, setCategory] = useState("all");
  const [workMode, setWorkMode] = useState("all");
  const [employmentType, setEmploymentType] = useState("all");

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (industry !== "all") params.append("industry", industry);
      if (category !== "all") params.append("category", category);
      if (workMode !== "all") params.append("workMode", workMode);
      if (employmentType !== "all") params.append("employmentType", employmentType);

      const res = await fetch(`/api/jobs?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setJobs(Array.isArray(data) ? data : []);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error("Error loading jobs", err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const safeJobs = Array.isArray(jobs) ? jobs : [];

  useEffect(() => {
    fetchJobs();
  }, [industry, category, workMode, employmentType]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <Layout>
      
      {/* Hero Header */}
      <section className="bg-hero-mesh py-14 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="h-3.5 w-3.5" /> Verified Corporate Vacancies
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1D30] tracking-tight">
            Current Job Openings
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore authentic career opportunities across technology, manufacturing, financial services, engineering, and enterprise operations. All listed roles are verified by our recruitment consultants.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="py-8 bg-transparent border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6">
          <form onSubmit={handleSearchSubmit} className="space-y-4 bg-white/95 backdrop-blur-xs p-6 rounded-2xl border border-slate-200/90 shadow-xs card-3d-tilt">
            
            {/* Top row: Keyword Search Input */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Search by job title, skill (e.g. AWS, CNC, PLC, DevOps, Finance)..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 h-10 bg-white"
                />
              </div>
              <Button type="submit" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 h-10 font-semibold shrink-0">
                Search Jobs
              </Button>
            </div>

            {/* Bottom row: Multi-Filters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              
              {/* Category */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Workforce Tier</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="h-9 bg-white text-xs">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="White-Collar">White-Collar</SelectItem>
                    <SelectItem value="Blue-Collar & Industrial">Blue-Collar & Industrial</SelectItem>
                    <SelectItem value="Service & Support">Service & Support</SelectItem>
                    <SelectItem value="Specialized Professional">Specialized Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Industry */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Industry</label>
                <Select value={industry} onValueChange={setIndustry}>
                  <SelectTrigger className="h-9 bg-white text-xs">
                    <SelectValue placeholder="All Industries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="Banking, Finance & Insurance">Banking & Finance</SelectItem>
                    <SelectItem value="Logistics & Supply Chain">Logistics & Supply Chain</SelectItem>
                    <SelectItem value="Construction & Infrastructure">Construction</SelectItem>
                    <SelectItem value="Professional Services">Professional Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Work Mode */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Work Mode</label>
                <Select value={workMode} onValueChange={setWorkMode}>
                  <SelectTrigger className="h-9 bg-white text-xs">
                    <SelectValue placeholder="All Work Modes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Work Modes</SelectItem>
                    <SelectItem value="On-site">On-site</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Employment Type */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Employment Type</label>
                <Select value={employmentType} onValueChange={setEmploymentType}>
                  <SelectTrigger className="h-9 bg-white text-xs">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Employment Types</SelectItem>
                    <SelectItem value="Full-Time Permanent">Permanent</SelectItem>
                    <SelectItem value="Contract Staffing">Contract Staffing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>

          </form>
        </div>
      </section>

      {/* Jobs Listing Feed */}
      <section className="py-12 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-semibold text-slate-600">
              Showing <strong className="text-[#0B1D30]">{safeJobs.length}</strong> verified vacancies
            </span>
            <Link href="/for-job-seekers" className="text-xs text-[#2563EB] font-bold hover:underline">
              Don't see your specific role? Register for future openings →
            </Link>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-400">Loading verified openings...</div>
          ) : safeJobs.length === 0 ? (
            <div className="p-12 text-center bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-xl space-y-3 card-3d-tilt shadow-xs">
              <AlertCircle className="h-8 w-8 text-slate-400 mx-auto" />
              <h3 className="font-bold text-lg text-[#0B1D30]">No vacancies match your active filters</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try broadening your filter criteria or search keyword, or register your general profile to be considered as new positions open.
              </p>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => { setSearch(""); setIndustry("all"); setCategory("all"); setWorkMode("all"); setEmploymentType("all"); }}
              >
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {safeJobs.map((job) => (
                <Card 
                  key={job.id} 
                  className="border border-slate-200/90 hover:border-[#2563EB] shadow-xs hover:shadow-md transition-all bg-white/95 backdrop-blur-xs card-3d-tilt"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      
                      {/* Left: Job Info */}
                      <div className="space-y-3 max-w-2xl">
                        
                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full">
                            {job.category}
                          </span>
                          <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                            {job.industry}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500">
                            Code: {job.jobCode}
                          </span>
                        </div>

                        {/* Title */}
                        <div>
                          <Link href={`/jobs/${job.id}`}>
                            <h2 className="text-xl font-bold text-[#102A43] hover:text-[#2563EB] cursor-pointer transition-colors">
                              {job.title}
                            </h2>
                          </Link>
                          <span className="text-xs text-slate-500 font-medium block mt-0.5">
                            {job.clientName} • {job.department}
                          </span>
                        </div>

                        {/* Quick Specs */}
                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-slate-400" /> {job.location} ({job.workMode})
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-slate-400" /> {job.experienceLevel}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-3.5 w-3.5 text-slate-400" /> {job.employmentType}
                          </span>
                        </div>

                        {/* Excerpt */}
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {job.description}
                        </p>

                        {/* Skills pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {job.skills.split(",").slice(0, 5).map((skill, sIdx) => (
                            <span key={sIdx} className="text-[10px] font-medium text-slate-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>

                      </div>

                      {/* Right: Salary & Actions */}
                      <div className="lg:text-right space-y-3 shrink-0 lg:border-l lg:border-slate-100 lg:pl-6 flex flex-col justify-between">
                        <div>
                          <span className="text-xs text-slate-500 block">Compensation Package</span>
                          <span className="text-sm font-bold text-[#102A43] block">
                            {job.salaryRange}
                          </span>
                          {job.applicationDeadline && (
                            <span className="text-[11px] text-slate-400 block mt-1">
                              Apply by: {job.applicationDeadline}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center lg:justify-end gap-2">
                          <Link href={`/jobs/${job.id}`}>
                            <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold px-4">
                              View Details & Apply <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                          </Link>
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

        </div>
      </section>

    </Layout>
  );
}
