import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  Building2, ShieldCheck, Target, Eye, Heart, Award, 
  CheckCircle2, Users, Layers, ArrowRight, UserCheck, 
  Lock, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const coreValues = [
    {
      title: "Integrity",
      description: "We conduct all recruitment operations with honesty, uprightness, and adherence to legal and moral standards.",
      icon: <ShieldCheck className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Professionalism",
      description: "Delivering expert, polished, and timely consulting services to employers and candidates at every interaction.",
      icon: <Award className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Transparency",
      description: "Open communication regarding hiring timelines, candidate evaluations, contractual expectations, and service terms.",
      icon: <Eye className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Accountability",
      description: "Taking full responsibility for our recruitment commitments, shortlisting rigor, and service-level agreements.",
      icon: <Target className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Respect",
      description: "Valuing the dignity, time, and aspirations of every client organization, hiring manager, and job applicant.",
      icon: <Heart className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Confidentiality",
      description: "Safeguarding corporate hiring strategies, proprietary client plans, and sensitive candidate personal information.",
      icon: <Lock className="h-6 w-6 text-[#2563EB]" />
    },
    {
      title: "Service Excellence",
      description: "Continuously refining our candidate screening and relationship management to exceed industry benchmarks.",
      icon: <CheckCircle2 className="h-6 w-6 text-[#2563EB]" />
    }
  ];

  return (
    <Layout>
      
      {/* 1. Header Banner */}
      <section className="bg-hero-mesh py-16 md:py-20 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
            <Building2 className="h-3.5 w-3.5" /> Corporate Profile & Methodology
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1D30] tracking-tight">
            About International IT Consultant
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A trusted recruitment, staffing, and workforce solutions consultancy dedicated to connecting organizations with qualified professionals and skilled personnel.
          </p>
        </div>
      </section>

      {/* 2. Company Overview & What We Do */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded">
                Company Overview
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1D30] tracking-tight leading-tight">
                Empowering Business Growth Through Strategic Workforce Alignment
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  International IT Consultant was established to bridge the gap between rapidly expanding enterprises and the specialized human talent required to execute complex business goals. We provide customized recruitment, permanent direct hire, contract staffing, volume workforce deployment, and executive talent acquisition.
                </p>
                <p>
                  Our consultancy works across multiple industry verticals—including Information Technology, Manufacturing, Banking & Financial Services, Infrastructure, Healthcare, and Logistics. We represent both white-collar corporate professionals and certified blue-collar industrial trades with equal commitment to quality.
                </p>
                <p>
                  We operate strictly as a workforce solutions consultancy—not an educational coaching center, software agency, or unverified job portal. Our core mission is building sustainable, long-term employment partnerships between employers and vetted candidates.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link href="/for-employers">
                  <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold">
                    Request Workforce Consultation <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" className="border-slate-300 text-slate-700">
                    Explore Our Services
                  </Button>
                </Link>
              </div>
            </div>

            {/* Overview Highlights Box */}
            <div className="bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-2xl p-8 space-y-6 shadow-sm card-3d-tilt">
              <h3 className="font-bold text-lg text-[#0B1D30] border-b border-slate-200 pb-3">
                Key Operating Commitments
              </h3>
              
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0B1D30]">Multi-Sector Reach:</strong>
                    Direct sourcing capabilities across corporate management, technical engineering, and industrial operations.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0B1D30]">Screened & Verified Profiles:</strong>
                    Comprehensive vetting including credentials validation, reference corroboration, and functional evaluation.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0B1D30]">Ethical Recruitment Protocol:</strong>
                    Strict zero-fee policy for candidate applicants and complete transparency with corporate employers.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0B1D30]">Statutory & Data Compliance:</strong>
                    Full adherence to applicable labor regulations, contract staffing guidelines, and DPDP personal data protection standards.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="py-20 bg-transparent border-y border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-sm space-y-4 card-3d-tilt">
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center font-bold">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#0B1D30]">Our Mission</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To connect organizations with suitable talent through structured recruitment practices, transparent communication, and workforce solutions aligned with business requirements.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-sm space-y-4 card-3d-tilt">
              <div className="h-12 w-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center font-bold">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#0B1D30]">Our Vision</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To build a respected recruitment and workforce solutions organization known for reliability, professional service, and meaningful employment opportunities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0B1D30] bg-blue-50/80 border border-blue-100 px-3 py-1 rounded">
              Guiding Principles
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B1D30] tracking-tight">
              Our Core Values
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              The fundamental pillars that govern our candidate interactions, client advisory, and recruitment governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-xl border border-slate-200/90 bg-white/95 backdrop-blur-xs space-y-3 hover:border-[#2563EB] shadow-xs card-3d-tilt transition-all"
              >
                <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                  {val.icon}
                </div>
                <h3 className="text-base font-bold text-[#0B1D30]">{val.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Recruitment Philosophy & Quality Approach */}
      <section className="py-20 bg-[#0B1D30] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            
            <div className="text-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-white/10 px-3 py-1 rounded border border-white/10">
                Quality Doctrine
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                Our Recruitment Philosophy
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Precise qualification matching over keyword resume broadcasting.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <div className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-3">
                <h3 className="font-bold text-white text-base">Understand Context</h3>
                <p>We do not initiate sourcing until we thoroughly understand the reporting hierarchy, technical environment, and operational goals of the hiring division.</p>
              </div>

              <div className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-3">
                <h3 className="font-bold text-white text-base">Strict Pre-Screening</h3>
                <p>Every profile undergoes structured telephone and video evaluation to confirm functional skills, communication readiness, and salary expectation alignment.</p>
              </div>

              <div className="p-6 bg-slate-800/60 rounded-xl border border-slate-700/60 space-y-3">
                <h3 className="font-bold text-white text-base">Retention Focus</h3>
                <p>A placement is only successful if the candidate thrives and stays. We perform post-joining follow-ups with both client managers and placed professionals.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Corporate Governance & Verified Leadership Placeholder */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="p-8 border border-slate-200 rounded-2xl bg-slate-50 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-[#102A43] text-white flex items-center justify-center font-bold">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#102A43]">
                  Corporate Governance & Leadership Structure
                </h3>
                <span className="text-xs text-slate-500 font-medium">
                  Verified Executive Board Information
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              International IT Consultant operates under structured corporate management overseeing compliance, client relations, recruitment quality, and candidate safety.
            </p>

            <div className="p-4 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 space-y-1">
              <strong>Notice Regarding Executive Biographies:</strong>
              <p>
                Executive profiles, certified directorship credentials, and statutory filings are maintained under compliance protocol and published subject to ongoing regulatory updates and verified management approval.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200 text-center">
        <div className="container mx-auto px-4 md:px-6 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43]">
            Partner with International IT Consultant
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Contact our consulting team today to discuss your organization's workforce requirements or explore professional career opportunities.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/for-employers">
              <Button size="lg" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold">
                Submit Workforce Requirement
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-slate-300 text-slate-700">
                Contact Corporate Desk
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
