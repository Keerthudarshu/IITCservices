import { useState } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Building2, Users, Briefcase, CheckCircle2, ArrowRight, ShieldCheck, 
  Search, FileText, Layers, Award, UserCheck, Clock, HelpCircle, 
  ChevronRight, Laptop, HardHat, Headphones, Sparkles, Filter, 
  Compass, Check, AlertCircle, ArrowUpRight, BarChart3, Lock,
  TrendingUp, Activity, Cpu, Globe2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import WorkforceCharts3D from "@/components/workforce-charts-3d";

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState(0);

  // 6 Core Services
  const coreServices = [
    {
      title: "Permanent Recruitment",
      id: "permanent",
      icon: <UserCheck className="h-6 w-6 text-[#2563EB]" />,
      description: "Direct-hire recruitment solutions providing vetted professionals for permanent roles with comprehensive evaluation and cultural alignment.",
      roles: "Leadership, Middle Management, Core Operational Roles",
      badge: "Direct Hire"
    },
    {
      title: "Contract Staffing",
      id: "contract",
      icon: <Clock className="h-6 w-6 text-[#2563EB]" />,
      description: "Agile workforce deployment for time-sensitive, seasonal, or project-based assignments without expanding permanent headcount overhead.",
      roles: "Project Teams, Interim Specialists, Fixed-Term Contracts",
      badge: "Flexible Terms"
    },
    {
      title: "IT & Technology Staffing",
      id: "tech-staffing",
      icon: <Laptop className="h-6 w-6 text-[#2563EB]" />,
      description: "Sourcing niche tech professionals across Software Engineering, Cloud, DevOps, Cybersecurity, Data Science, and Enterprise Systems.",
      roles: "Developers, Cloud Architects, Cybersecurity Specialists, QA",
      badge: "Tech Specialists"
    },
    {
      title: "Bulk & Volume Hiring",
      id: "bulk-hiring",
      icon: <Users className="h-6 w-6 text-[#2563EB]" />,
      description: "Structured, rapid multi-position recruitment drives for plant expansions, shared services centers, new facility launches, and sales forces.",
      roles: "Manufacturing Crews, Field Operations, Frontline Teams",
      badge: "Turnkey Hiring"
    },
    {
      title: "Workforce Outsourcing",
      id: "outsourcing",
      icon: <Layers className="h-6 w-6 text-[#2563EB]" />,
      description: "Managed staffing support and deployment coordination to streamline non-core business activities with full statutory compliance.",
      roles: "Operations, Facility Support, Administrative Units",
      badge: "Managed Staffing"
    },
    {
      title: "Executive & Specialized Search",
      id: "executive",
      icon: <Award className="h-6 w-6 text-[#2563EB]" />,
      description: "Confidential talent acquisition for senior management, C-suite executives, and specialized functional domain leaders.",
      roles: "Directors, VPs, Technical Principals, Functional Heads",
      badge: "Confidential Search"
    }
  ];

  // 4 Workforce Categories
  const workforceCategories = [
    {
      category: "White-Collar Workforce",
      tagline: "Corporate, Technical & Professional Excellence",
      icon: <Briefcase className="h-7 w-7 text-[#2563EB]" />,
      description: "Professional talent driving corporate strategy, digital development, finance, and enterprise operations.",
      roles: [
        "Software Engineers & Developers",
        "Chartered Accountants & Financial Analysts",
        "HR Business Partners & Talent Managers",
        "Business Operations & Strategy Consultants",
        "Administrative & Executive Assistants",
        "Product & Project Managers"
      ],
      badgeBg: "bg-blue-100 text-blue-900 border-blue-200"
    },
    {
      category: "Blue-Collar & Industrial Workforce",
      tagline: "Precision Trades, Plant Operations & Skilled Technicians",
      icon: <HardHat className="h-7 w-7 text-amber-600" />,
      description: "Certified industrial workforce powering manufacturing lines, fabrication shops, and infrastructure development.",
      roles: [
        "Industrial Electricians & Wiremen",
        "CNC Machinists & Tool Makers",
        "Plant Maintenance Technicians",
        "Warehouse Logistics & Inventory Handlers",
        "Certified Welders & Fabricators",
        "Commercial Fleet & Heavy Vehicle Drivers"
      ],
      badgeBg: "bg-amber-100 text-amber-900 border-amber-200"
    },
    {
      category: "Service & Support Workforce",
      tagline: "Customer Frontline, Hospitality & Operational Staff",
      icon: <Headphones className="h-7 w-7 text-[#0D9488]" />,
      description: "Customer-facing and support personnel ensuring exceptional brand experiences and seamless day-to-day operations.",
      roles: [
        "Customer Experience & Support Representatives",
        "Front-Desk & Reception Executives",
        "Retail Store Operations Personnel",
        "Hospitality & Guest Relations Staff",
        "Logistics Dispatch Coordinators",
        "Facility & Field Support Executives"
      ],
      badgeBg: "bg-teal-100 text-teal-900 border-teal-200"
    },
    {
      category: "Specialized Professionals",
      tagline: "Niche Domain Experts & High-Impact Leaders",
      icon: <Sparkles className="h-7 w-7 text-purple-600" />,
      description: "Senior subject-matter experts possessing rare technical skills and executive capabilities.",
      roles: [
        "Enterprise Cloud & DevOps Architects",
        "Information Security & Cyber SOC Leads",
        "Data Scientists & AI Practitioners",
        "Senior Engineering Program Directors",
        "Supply Chain & Procurement Directors",
        "Regulatory & Compliance Heads"
      ],
      badgeBg: "bg-purple-100 text-purple-900 border-purple-200"
    }
  ];

  // 11 Industries We Serve
  const industries = [
    {
      name: "Information Technology",
      summary: "Full-stack software engineers, cloud architects, cybersecurity analysts, and IT infrastructure specialists.",
      focus: "Product companies, enterprise IT services, SaaS scale-ups, and technology consulting firms."
    },
    {
      name: "Banking, Finance & Insurance",
      summary: "Risk analysts, compliance officers, investment managers, core banking specialists, and auditors.",
      focus: "Commercial banks, NBFCs, FinTech startups, insurance corporations, and wealth management firms."
    },
    {
      name: "Manufacturing & Industrial",
      summary: "Production engineers, maintenance technicians, quality control inspectors, and plant supervisors.",
      focus: "Automotive, precision engineering, heavy machinery, chemical, and electrical goods manufacturing."
    },
    {
      name: "Engineering & Heavy Industry",
      summary: "Mechanical, electrical, instrumentation, and process design engineers.",
      focus: "EPC contractors, industrial plants, energy installations, and equipment fabricators."
    },
    {
      name: "Construction & Infrastructure",
      summary: "Project civil engineers, safety officers, site supervisors, MEP coordinators, and surveyors.",
      focus: "Highway developers, metro rail projects, commercial builders, and real estate developers."
    },
    {
      name: "Healthcare & Life Sciences",
      summary: "Clinical research associates, bio-medical technicians, healthcare administrators, and pharma chemists.",
      focus: "Hospital networks, diagnostic labs, pharmaceutical manufacturers, and medical device providers."
    },
    {
      name: "Retail & E-commerce",
      summary: "Category managers, store managers, visual merchandisers, and e-commerce logistics coordinators.",
      focus: "Omnichannel retail brands, shopping chains, online marketplaces, and FMCG distributors."
    },
    {
      name: "Logistics & Supply Chain",
      summary: "Warehouse supervisors, fleet managers, procurement officers, and fulfillment coordinators.",
      focus: "3PL logistics, cold-chain operators, freight forwarders, and distribution networks."
    },
    {
      name: "Hospitality & Tourism",
      summary: "Operations managers, banquet supervisors, front office managers, and food service staff.",
      focus: "Hotel chains, luxury resorts, commercial catering companies, and event organizations."
    },
    {
      name: "Telecommunications",
      summary: "RF engineers, network operations specialists, fiber optic technicians, and NOC engineers.",
      focus: "Telecom carriers, internet service providers, tower infrastructure firms, and fiber contractors."
    },
    {
      name: "Professional & Corporate Services",
      summary: "HR generalists, corporate legal counsel, procurement specialists, and executive support personnel.",
      focus: "Legal firms, management consultancies, audit agencies, and shared service centers."
    }
  ];

  // 8 Value Props
  const valueProps = [
    {
      title: "Industry-Focused Recruitment",
      desc: "Our recruiters specialize in dedicated industry verticals, understanding the technical skill sets, certifications, and compliance nuances of your specific domain."
    },
    {
      title: "Structured Candidate Screening",
      desc: "Every profile undergoes multi-tier verification including background verification, qualification authentication, and preliminary technical alignment checks."
    },
    {
      title: "Flexible Workforce Solutions",
      desc: "Whether you require a single critical leadership hire, 50 contract specialists, or 200 plant operators, our engagement models adapt to your exact timelines."
    },
    {
      title: "Transparent Communication",
      desc: "Clear timelines, open feedback loops, and no hidden placement costs. We establish documented SLAs before commencing any recruitment assignment."
    },
    {
      title: "Employer-Focused Hiring Support",
      desc: "We manage the friction of hiring—handling interview coordination, feedback loops, candidate offer negotiations, and reference checking."
    },
    {
      title: "Confidential Candidate Handling",
      desc: "Discretion is paramount. Executive searches and sensitive organizational restructuring roles are managed with strict non-disclosure protections."
    },
    {
      title: "Coordinated Recruitment Processes",
      desc: "Standardized workflows reduce your internal hiring team's time-to-hire by over 40% while preserving candidate quality and documentation."
    },
    {
      title: "Commitment to Service Quality",
      desc: "We stand behind our placements with replacement assurances and structured post-joining check-ins to ensure long-term retention."
    }
  ];

  // 5-Step Process
  const recruitmentSteps = [
    {
      step: "01",
      title: "Understand Requirements",
      description: "We conduct an in-depth requirement briefing with your hiring managers to clarify roles, technical competencies, workforce volume, budget parameters, and joining timelines."
    },
    {
      step: "02",
      title: "Talent Sourcing",
      description: "Our specialist recruitment teams identify potential candidates through proprietary talent networks, verified industry databases, and targeted passive sourcing."
    },
    {
      step: "03",
      title: "Screening & Evaluation",
      description: "Candidates undergo rigorous initial screening—evaluating work history, verifiable certifications, communication ability, and cultural fit for your organization."
    },
    {
      step: "04",
      title: "Interview Coordination",
      description: "We present a shortlisted roster of pre-qualified candidates, manage interview scheduling, collect structured feedback, and resolve candidate queries."
    },
    {
      step: "05",
      title: "Selection & Onboarding Support",
      description: "Assisting with offer release, compensation alignment, background verification documentation, and joining follow-ups to ensure a smooth transition."
    }
  ];

  // FAQs
  const employerFaqs = [
    {
      q: "What types of workforce solutions does International IT Consultant provide?",
      a: "We provide comprehensive recruitment solutions including Permanent Direct Hire, Contract Staffing, IT & Technology Staffing, Bulk/Volume Hiring for plant or facility expansions, and Executive Search across white-collar, blue-collar, and operational roles."
    },
    {
      q: "How does International IT Consultant verify candidate qualifications?",
      a: "Our screening protocol includes document verification of degrees and certifications, past employer reference checks, previous designation validation, and preliminary functional evaluations before any resume is submitted to an employer."
    },
    {
      q: "What is your typical turnaround time for candidate shortlisting?",
      a: "For standard permanent and contract roles, initial qualified shortlists are typically presented within 3 to 5 business days. Bulk hiring drives and executive searches operate under customized timeline agreements established during intake."
    },
    {
      q: "How does International IT Consultant handle confidentiality during recruitment?",
      a: "We adhere to strict non-disclosure practices. For sensitive or replacement roles, employer identities can remain confidential until the mutual interview stage, and all candidate data is handled under strict privacy standards."
    }
  ];

  const candidateFaqs = [
    {
      q: "Does International IT Consultant charge any fees from job seekers?",
      a: "No. Absolutely not. International IT Consultant operates strictly under ethical recruitment guidelines and will never solicit registration fees, application charges, or placement commissions from candidates."
    },
    {
      q: "How can I submit my profile for upcoming vacancies?",
      a: "You can register directly through our For Job Seekers portal or apply for specific roles on our Job Openings page. Your profile will be reviewed by our recruiters and matched with suitable active openings."
    },
    {
      q: "How is my personal data and resume protected?",
      a: "We comply with applicable data protection frameworks including India's Digital Personal Data Protection (DPDP Act). Your resume and contact information are shared with prospective employers only after obtaining your consent."
    }
  ];

  return (
    <Layout>
      
      {/* SECTION 2: 3D INTERACTIVE HERO SECTION */}
      <section className="relative bg-hero-mesh border-b border-slate-200/80 py-16 lg:py-24 overflow-hidden">
        
        {/* Soft Ambient Depth Accents */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-teal-100/40 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left 7 Cols: Executive Typography & Value Proposition */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Tagline Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-[#2563EB] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                Your Trusted Partner in Workforce Solutions
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#0B1D30] tracking-tight leading-[1.12]">
                Connecting Exceptional Talent with <br className="hidden sm:inline" />
                <span className="text-[#2563EB] drop-shadow-xs">Global Business Opportunities</span>
              </h1>

              {/* Supporting Description */}
              <p className="text-sm sm:text-base md:text-lg text-[#334155] leading-relaxed max-w-2xl font-normal">
                International IT Consultant provides recruitment, staffing, and workforce solutions designed to help organizations find qualified professionals and skilled personnel. We connect employers with suitable candidates across IT, corporate, industrial, and service sectors.
              </p>

              {/* Dual Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link href="/for-employers">
                  <Button 
                    size="lg"
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-7 py-3.5 text-sm md:text-base shadow-lg shadow-blue-600/20 transition-all hover:translate-y-[-2px]"
                  >
                    Request Workforce <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-slate-300 bg-white text-[#0B1D30] hover:bg-slate-50 font-semibold px-7 py-3.5 text-sm md:text-base shadow-xs"
                  >
                    Explore Job Opportunities
                  </Button>
                </Link>
              </div>

              {/* Key Verification Badges */}
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-200/90 text-left">
                <div className="p-2.5 bg-white/80 rounded-lg border border-slate-200/80 shadow-2xs">
                  <div className="font-bold text-[#0B1D30] text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" /> Multi-Sector
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Corporate & Trades</span>
                </div>
                <div className="p-2.5 bg-white/80 rounded-lg border border-slate-200/80 shadow-2xs">
                  <div className="font-bold text-[#0B1D30] text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" /> Vetted Talent
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Multi-tier screening</span>
                </div>
                <div className="p-2.5 bg-white/80 rounded-lg border border-slate-200/80 shadow-2xs">
                  <div className="font-bold text-[#0B1D30] text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" /> SLA Assurance
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-0.5">14-Day Placement</span>
                </div>
                <div className="p-2.5 bg-white/80 rounded-lg border border-slate-200/80 shadow-2xs">
                  <div className="font-bold text-[#0B1D30] text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" /> Zero Fees
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-0.5">For Job Applicants</span>
                </div>
              </div>

            </div>

            {/* Right 5 Cols: 3D Isometric Command Center Visual */}
            <div className="lg:col-span-5 perspective-1500 preserve-3d">
              <div className="card-3d-command rounded-3xl p-3 bg-white border border-slate-200/90 relative group">
                
                {/* 3D Glass Image Container */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#0B1D30] shadow-inner">
                  <img 
                    src="/3d_workforce_network_isometric.jpg" 
                    alt="3D Workforce Intelligence & Global Recruitment Network"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle 3D reflective lighting sweep */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1D30]/60 via-transparent to-white/20 pointer-events-none" />

                  {/* 3D Holographic Status Chips Floating on the Visual */}
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-[#0B1D30]/90 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold flex items-center gap-2 shadow-lg">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Talent Network: Active</span>
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase border border-blue-400/30 shadow-lg">
                    ISO-Aligned Vetting
                  </div>

                  {/* 3D Glass Bottom Banner */}
                  <div className="absolute bottom-3 inset-x-3 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">SLA Benchmark</span>
                      <strong className="text-[#0B1D30] text-sm">14-Day Avg Time-to-Fill</strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Retention Rate</span>
                      <strong className="text-[#0D9488] text-sm">96.5% 1-Year Success</strong>
                    </div>
                  </div>
                </div>

                {/* Sub-caption below 3D card */}
                <div className="pt-3 px-2 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-[#2563EB]" /> Live Enterprise Matching
                  </span>
                  <span>Verified Corporate Infrastructure</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: WHO WE ARE */}
      <section className="py-20 bg-transparent relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 rounded bg-slate-100 text-[#0B1D30] text-xs font-bold uppercase tracking-wider">
                Who We Are
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight leading-tight">
                A Strategic Recruitment Partner Built for Modern Enterprise Demands
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                International IT Consultant is an enterprise workforce solutions consultancy. We partner with organizations across IT, banking, manufacturing, construction, logistics, and service sectors to identify, evaluate, and deploy the right personnel.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Unlike generic agencies that rely on keyword matching, our recruitment consultants combine domain knowledge, disciplined candidate assessment, and proactive sourcing. We provide a single point of accountability for your hiring needs—from high-volume frontline workers to senior technology architects.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button className="bg-[#0B1D30] hover:bg-[#1a3a5c] text-white font-semibold">
                    Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/for-employers">
                  <Button variant="outline" className="border-slate-300 text-slate-700">
                    Hire Talent Through Us
                  </Button>
                </Link>
              </div>
            </div>

            {/* Strategic Pillars Card with 3D Depth */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 space-y-6 shadow-sm card-3d-tilt">
              <h3 className="font-bold text-lg text-[#0B1D30] border-b border-slate-200 pb-3">
                Our Recruitment Foundations
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5 icon-3d-embossed">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1D30]">Enterprise-Aligned Delivery</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Hiring workflows mapped to corporate approval hierarchies and procurement standards.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-teal-100 text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5 icon-3d-embossed">
                    <UserCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1D30]">Multi-Tier Candidate Verification</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Strict assessment of candidate qualifications, experience authenticity, and job suitability.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 mt-0.5 icon-3d-embossed">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1D30]">Transparent Governance & Ethics</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Zero candidate exploitation, clear contractual SLAs, and strict confidentiality protections.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 text-xs text-slate-600 shadow-2xs">
                <strong>Management Commitment:</strong> All operational staffing claims, industry coverage, and recruitment methodologies are conducted strictly in compliance with applicable statutory employment standards.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: OUR CORE SERVICES */}
      <section className="py-20 bg-ice-gradient/60 border-y border-slate-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded">
              Comprehensive Workforce Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
              Tailored Staffing Models for Every Organizational Stage
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From individual niche specialists to large-scale volume deployments, we deliver structured recruitment support aligned with business timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((service) => (
              <Card key={service.id} className="border border-slate-200 bg-white card-3d-tilt flex flex-col justify-between">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 icon-3d-embossed">
                      {service.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {service.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0B1D30] mb-2">{service.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
                    <strong className="text-slate-700">Representative Roles:</strong> {service.roles}
                  </div>
                </CardContent>

                <div className="px-6 pb-5 pt-0">
                  <Link href={`/services#${service.id}`} className="text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] flex items-center gap-1 group">
                    Learn More About {service.title} <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" className="bg-[#0B1D30] hover:bg-[#1a3a5c] text-white font-semibold">
                View Full Services Breakdown <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 5: 3D WORKFORCE CATEGORIES */}
      <section className="py-20 bg-transparent relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] bg-teal-50 px-3 py-1 rounded">
              End-to-End Talent Supply
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
              Workforce Across All Operational Tiers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              We supply qualified personnel across corporate, technical, industrial, and frontline categories with standardized screening protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workforceCategories.map((cat, i) => (
              <div 
                key={i} 
                className="p-8 rounded-2xl border border-slate-200/90 bg-white card-3d-tilt space-y-5"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center icon-3d-embossed shrink-0">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1D30]">{cat.category}</h3>
                    <p className="text-xs text-slate-500 font-medium">{cat.tagline}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {cat.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-200/80">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Supported Skill Sets & Roles:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-800">
                    {cat.roles.map((r, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: INDUSTRIES WE SERVE */}
      <section className="py-20 bg-ice-slate/50 border-y border-slate-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded">
              Sector Specialization
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Recruitment is never one-size-fits-all. Our recruiters are organized by vertical to understand industry-specific regulatory standards, skill taxonomies, and workforce dynamics.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            
            {/* Industry Selector List */}
            <div className="lg:col-span-1 space-y-2 bg-white/95 p-3 rounded-xl border border-slate-200/90 shadow-xs max-h-[480px] overflow-y-auto">
              {industries.map((ind, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndustry(index)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-between ${
                    selectedIndustry === index
                      ? "bg-[#0B1D30] text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>{ind.name}</span>
                  <ChevronRight className={`h-4 w-4 ${selectedIndustry === index ? "text-white" : "text-slate-400"}`} />
                </button>
              ))}
            </div>

            {/* Selected Industry Detail Card */}
            <div className="lg:col-span-2 bg-white/95 p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-6 card-3d-tilt">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Industry Profile
                </span>
                <h3 className="text-2xl font-bold text-[#0B1D30]">
                  {industries[selectedIndustry].name}
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Workforce Roles Provided:
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                    {industries[selectedIndustry].summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Client & Enterprise Scope:
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                    {industries[selectedIndustry].focus}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <Link href="/for-employers">
                  <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold">
                    Request Talent for {industries[selectedIndustry].name}
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button variant="outline" className="border-slate-300 text-slate-700">
                    View Jobs in this Sector
                  </Button>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* NEW SECTION: 3D GRAPH CHARTS & WORKFORCE INTELLIGENCE */}
      <section className="py-20 bg-transparent relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded">
              Performance Metrics & SLAs
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
              Workforce Intelligence & Analytical Benchmarks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Real-time hiring turnaround metrics, sector distribution ratios, and retention analytics backing our recruitment delivery.
            </p>
          </div>

          {/* Embedded Interactive 3D Chart Component */}
          <WorkforceCharts3D />

        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE INTERNATIONAL IT CONSULTANT? */}
      <section className="py-20 bg-ice-gradient/60 border-t border-slate-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0B1D30] bg-slate-100 px-3 py-1 rounded">
              Our Value Propositions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
              Why Corporate Clients Choose International IT Consultant
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              We explain exactly how each benefit is delivered rather than simply making marketing claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((vp, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-xl border border-slate-200 bg-[#F8FAFC] card-3d-tilt space-y-3"
              >
                <div className="h-8 w-8 rounded-lg bg-[#0B1D30] text-white flex items-center justify-center font-bold text-xs icon-3d-embossed">
                  0{idx + 1}
                </div>
                <h3 className="font-bold text-base text-[#0B1D30]">
                  {vp.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {vp.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 8: OUR RECRUITMENT PROCESS (5-STEP WORKFLOW) */}
      <section className="py-20 bg-[#0B1D30] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-white/10 px-3 py-1 rounded border border-white/10">
              Structured Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Our 5-Step Recruitment Process
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              A transparent, coordinated workflow ensuring quality, confidentiality, and time-to-hire predictability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {recruitmentSteps.map((step, idx) => (
              <div key={idx} className="bg-slate-800/60 border border-slate-700/60 p-6 rounded-xl space-y-3 relative card-3d-tilt">
                <span className="text-2xl font-black text-emerald-400">
                  {step.step}
                </span>
                <h3 className="font-bold text-base text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/for-employers">
              <Button size="lg" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8 shadow-lg shadow-blue-600/30">
                Initiate a Recruitment Assignment <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 9 & 10: DUAL CALL-TO-ACTION */}
      <section className="py-20 bg-transparent border-b border-slate-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Section 9: Employer CTA */}
            <div className="p-8 sm:p-10 rounded-2xl bg-[#0B1D30] text-white space-y-6 flex flex-col justify-between shadow-xl card-3d-tilt relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="space-y-4 relative z-10">
                <div className="inline-block px-3 py-1 rounded bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
                  For Organizations & Employers
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Looking for the Right Workforce?
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Tell us about your hiring requirements. Our recruitment team will review your request, assess candidate availability, and contact you to discuss suitable staffing solutions.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>No obligation initial requirement assessment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Instant unique inquiry tracking reference</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Dedicated account recruiter assignment</span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10">
                <Link href="/for-employers">
                  <Button size="lg" className="w-full sm:w-auto bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold shadow-md">
                    Submit Workforce Requirement <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Section 10: Candidate CTA */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white/95 border border-slate-200/90 space-y-6 flex flex-col justify-between shadow-sm card-3d-tilt">
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-teal-100 text-[#0D9488] text-xs font-bold uppercase tracking-wider">
                  For Professionals & Job Seekers
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D30]">
                  Take the Next Step in Your Career
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Explore available opportunities, submit your professional profile, and connect with recruitment opportunities that match your qualifications and experience.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                    <span>Zero candidate registration or placement fees</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                    <span>Verified corporate positions with established employers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                    <span>Confidential profile handling & privacy protection</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/jobs">
                  <Button size="lg" className="w-full sm:w-auto bg-[#0B1D30] hover:bg-[#1a3a5c] text-white font-bold">
                    Explore Vacancies
                  </Button>
                </Link>
                <Link href="/for-job-seekers">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto border-slate-300 text-slate-700 bg-white">
                    Register Profile
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 11: CLIENT TRUST & CREDIBILITY */}
      <section className="py-20 bg-transparent relative">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="bg-white/95 border border-slate-200/90 rounded-2xl p-8 md:p-12 space-y-6 card-3d-tilt shadow-sm">
            
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-[#0B1D30] text-white flex items-center justify-center font-bold icon-3d-embossed">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0B1D30]">
                  Our Commitment to Trust, Transparency & Verified Quality
                </h3>
                <span className="text-xs text-slate-500 font-medium">
                  Verified Recruitment Operating Principles
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              At International IT Consultant, we maintain that credibility is earned through disciplined service delivery, ethical conduct, and verifiable processes. We do not display unauthorized client trademarks or fabricate unverified placement figures. Instead, our business relationships are anchored in clear contractual service-level agreements and rigorous candidate vetting.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-white rounded-lg border border-slate-200">
                <h4 className="text-xs font-bold text-[#0B1D30] mb-1">Authentic Screening</h4>
                <p className="text-xs text-slate-500">Rigorous candidate credential checks and employment history corroboration.</p>
              </div>
              <div className="p-4 bg-white rounded-lg border border-slate-200">
                <h4 className="text-xs font-bold text-[#0B1D30] mb-1">Statutory Compliance</h4>
                <p className="text-xs text-slate-500">Adherence to applicable labor laws, contract norms, and data privacy frameworks.</p>
              </div>
              <div className="p-4 bg-white rounded-lg border border-slate-200">
                <h4 className="text-xs font-bold text-[#0B1D30] mb-1">Long-Term Partnerships</h4>
                <p className="text-xs text-slate-500">Ongoing client support and placement replacement assurances.</p>
              </div>
            </div>

            <div className="text-xs text-slate-500 italic pt-2">
              * Official client logos, case studies, and regulatory licensing particulars are presented upon management approval and authorized legal execution.
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 12: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-transparent border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Common Inquiries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1D30]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Clarifications for prospective enterprise employers and job applicants.
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Employer FAQs */}
            <div className="bg-white/95 backdrop-blur-xs p-6 rounded-xl border border-slate-200/90 shadow-xs card-3d-tilt">
              <h3 className="font-bold text-base text-[#0B1D30] mb-4 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#2563EB]" /> For Employers & Corporate Clients
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {employerFaqs.map((faq, i) => (
                  <AccordionItem key={i} value={`emp-${i}`}>
                    <AccordionTrigger className="text-sm font-semibold text-[#0B1D30] hover:text-[#2563EB]">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Candidate FAQs */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs card-3d-tilt">
              <h3 className="font-bold text-base text-[#0B1D30] mb-4 flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#0D9488]" /> For Candidates & Job Seekers
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {candidateFaqs.map((faq, i) => (
                  <AccordionItem key={i} value={`cand-${i}`}>
                    <AccordionTrigger className="text-sm font-semibold text-[#0B1D30] hover:text-[#0D9488]">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

          </div>

          <div className="mt-10 text-center text-xs text-slate-500">
            Have a question not addressed here? Please contact our corporate desk at{" "}
            <a href="mailto:contact@iitcservices.com" className="text-[#2563EB] font-semibold underline">
              contact@iitcservices.com
            </a>
          </div>

        </div>
      </section>

    </Layout>
  );
}
