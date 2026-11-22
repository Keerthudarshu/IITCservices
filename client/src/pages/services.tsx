import { useState } from "react";
import Layout from "@/components/layout";
import { Link } from "wouter";
import { 
  Building2, Users, Briefcase, CheckCircle2, ArrowRight, 
  Clock, ShieldCheck, Laptop, HardHat, Award, Layers, 
  HelpCircle, ChevronRight, Globe2, FileText, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Services() {
  const [activeTab, setActiveTab] = useState("permanent");

  const serviceList = [
    {
      id: "permanent",
      title: "Permanent Recruitment",
      subtitle: "Strategic Direct-Hire Talent Acquisition",
      icon: <Users className="h-6 w-6 text-[#2563EB]" />,
      overview: "Our permanent recruitment service provides end-to-end talent sourcing, competency evaluation, interview coordination, and onboarding alignment for full-time employee positions across middle, senior, and corporate management tiers.",
      targetIndustries: "Information Technology, Banking & Financial Services, Manufacturing, Engineering, Healthcare, Logistics, and Corporate Services.",
      rolesSupported: [
        "Software Engineers, Tech Leads & Architects",
        "Financial Analysts, Chartered Accountants & Controllers",
        "HR Business Partners & Operations Managers",
        "Quality Assurance Engineers & Test Leads",
        "Civil, Mechanical & Electrical Design Engineers",
        "Supply Chain & Procurement Managers"
      ],
      process: [
        "In-depth job specification & cultural competency briefing",
        "Multi-channel sourcing via curated professional talent pools",
        "Technical & HR pre-screening with background verification",
        "Coordinated interview loops & candidate debriefs",
        "Offer negotiation, documentation support & replacement guarantee"
      ],
      employerBenefits: [
        "Significantly reduced internal hiring cycle times (average 15-21 days)",
        "Pre-verified candidates with authenticated credentials and references",
        "Replacement guarantee period for permanent placements",
        "Structured fee agreements with zero hidden costs"
      ],
      faq: {
        q: "What guarantee is offered on permanent direct placements?",
        a: "We provide contractually backed replacement assurances (typically 90 days) ensuring that if an employee departs within this tenure, an equivalent replacement candidate is screened and presented at no additional recruitment cost."
      }
    },
    {
      id: "contract",
      title: "Contract Staffing",
      subtitle: "Flexible Project-Based & Fixed-Term Workforce",
      icon: <Clock className="h-6 w-6 text-[#2563EB]" />,
      overview: "Enable organizational agility with our contract staffing solutions. We deploy skilled professionals for defined project durations, seasonal surges, or maternity/sabbatical backfills without expanding permanent statutory headcount.",
      targetIndustries: "IT & Software Scale-ups, Telecommunications, Infrastructure Projects, Banking Support, and Seasonal Manufacturing.",
      rolesSupported: [
        "Contract Software Developers (Java, Python, React, Cloud)",
        "IT Infrastructure & Desktop Support Technicians",
        "Project Coordinators & Agile Scrum Masters",
        "Short-term Regulatory Compliance Reviewers",
        "Seasonal Facility & Operations Coordinators"
      ],
      process: [
        "Project scope clarification & timeline definition",
        "Immediate shortlisting from active, available talent pools",
        "Rapid technical screening & availability confirmation",
        "Compliant contractor onboarding with standard agreements",
        "Timesheet coordination, payroll processing & SLA oversight"
      ],
      employerBenefits: [
        "Fast-track deployment within 3 to 7 business days",
        "Elimination of long-term severance and headcount liability",
        "Seamless conversion options to full-time permanent employment",
        "Complete adherence to statutory contract labor regulations"
      ],
      faq: {
        q: "Can contract personnel be transitioned into permanent roles later?",
        a: "Yes. We offer flexible Contract-to-Hire (C2H) arrangements that allow employers to evaluate on-the-job performance over 3 to 6 months before extending a permanent employment offer."
      }
    },
    {
      id: "tech-staffing",
      title: "IT & Technology Staffing",
      subtitle: "Specialized Engineering & Digital Talent",
      icon: <Laptop className="h-6 w-6 text-[#2563EB]" />,
      overview: "Deep specialization across the technology talent ecosystem. We source high-caliber software developers, cloud platform architects, cybersecurity specialists, and enterprise systems practitioners.",
      targetIndustries: "Product Companies, Enterprise SaaS, Global In-house Centers (GICs), FinTech, and IT Services Organizations.",
      rolesSupported: [
        "Full-Stack, Backend & Frontend Development (Java, Go, Node, React)",
        "Cloud & DevOps Architecture (AWS, Azure, GCP, Kubernetes, Terraform)",
        "Cybersecurity, SOC Analysts, Penetration Testers & GRC Specialists",
        "Data Engineering, AI/ML Specialists & Analytics Leads",
        "Enterprise ERP Consultants (SAP S/4HANA, Oracle Cloud, Salesforce)",
        "QA Automation Engineers & Performance Testers"
      ],
      process: [
        "Technical architecture alignment & stack requirement mapping",
        "Hands-on coding evaluation and system design assessment",
        "Verification of active technical certifications & past repositories",
        "Candidate alignment on remote, hybrid, or on-site models",
        "Dedicated tech recruiter oversight throughout the hiring process"
      ],
      employerBenefits: [
        "Access to niche technical skills not readily available on job boards",
        "Pre-evaluated technical competencies to minimize interviewer burnout",
        "Market salary benchmarking across GCC, Indian, and Global tech hubs",
        "Fast turnaround on high-priority development sprints"
      ],
      faq: {
        q: "How do your recruiters evaluate technical candidates?",
        a: "Our tech recruitment specialists hold technical backgrounds and evaluate candidates against verified skill frameworks, assessing architecture knowledge, GitHub repositories, and practical problem-solving capabilities."
      }
    },
    {
      id: "bulk-hiring",
      title: "Bulk & Volume Hiring",
      subtitle: "Turnkey Large-Scale Workforce Deployment",
      icon: <Users className="h-6 w-6 text-[#2563EB]" />,
      overview: "Engineered for organizations establishing new facilities, expanding operational shifts, or ramping up frontline sales and support teams requiring 20 to 500+ employees within defined operational milestones.",
      targetIndustries: "Manufacturing Plants, 3PL Warehousing & Logistics, Shared Services Centers, Retail Chains, and BPO/Customer Support.",
      rolesSupported: [
        "Assembly Line Operators & Plant Technicians",
        "Warehouse Logistics & Material Handlers",
        "Customer Service & Tele-Support Executives",
        "Field Sales & Direct Marketing Agents",
        "Data Entry & Transaction Processing Teams"
      ],
      process: [
        "Volume scheduling & regional recruitment drive planning",
        "Mass candidate sourcing via campus, regional drives & digital channels",
        "Standardized aptitude, skills, and medical/document screening",
        "Batch interview logistics coordination with hiring managers",
        "Mass documentation, offer issuance & joining day coordination"
      ],
      employerBenefits: [
        "Guaranteed fulfillment quotas aligned with facility launch dates",
        "Standardized batch onboarding reducing repetitive training overhead",
        "Economies of scale with competitive volume-based recruitment commercials",
        "Full logistical support for multi-city recruitment drives"
      ],
      faq: {
        q: "What is the typical lead time required for bulk hiring drives?",
        a: "For volumes between 25 and 100 personnel, we recommend a 2 to 4 week preparation window to run sourcing campaigns, initial batch screening, and coordinated interview rounds."
      }
    },
    {
      id: "outsourcing",
      title: "Workforce Outsourcing",
      subtitle: "Managed Staffing Support & Deployment",
      icon: <Layers className="h-6 w-6 text-[#2563EB]" />,
      overview: "End-to-end managed workforce services allowing enterprises to outsource specific non-core operational functions, facility operations, or administrative units while retaining complete service-level quality.",
      targetIndustries: "Corporate Campuses, Industrial Facilities, Real Estate Complexes, and Commercial Healthcare Centers.",
      rolesSupported: [
        "Corporate Administrative & Office Assistants",
        "Front-Desk, Mailroom & Document Handlers",
        "Facility Helpdesk & Maintenance Coordinators",
        "Data Processing & Archival Personnel",
        "Field Inventory Audit Crews"
      ],
      process: [
        "Operational scope definition & SLA KPI metrics agreement",
        "Workforce deployment, supervisory assignment & shift structuring",
        "Comprehensive statutory compliance & wage administration",
        "Ongoing attendance tracking, replacement coordination & reporting",
        "Quarterly service review meetings with corporate management"
      ],
      employerBenefits: [
        "Focus internal managerial bandwidth strictly on core business drivers",
        "100% compliance with local statutory employment legislation",
        "Built-in absenteeism coverage and rapid worker replacement",
        "Predictable monthly operational invoicing"
      ],
      faq: {
        q: "How does International IT Consultant ensure statutory labor compliance?",
        a: "We maintain rigorous compliance with all local labor regulations, provident fund (PF), ESIC, minimum wage laws, and workplace safety guidelines with transparent monthly audit documentation provided to the client."
      }
    },
    {
      id: "executive",
      title: "Executive & Specialized Search",
      subtitle: "Confidential Leadership & C-Suite Headhunting",
      icon: <Award className="h-6 w-6 text-[#2563EB]" />,
      overview: "Discreet, retained search methodology dedicated to identifying, attracting, and securing transformative leadership talent—including Board Directors, Chief Technology Officers, VPs, and specialized functional heads.",
      targetIndustries: "All Major Corporate Sectors, High-Growth Startups, and Multinational Enterprises.",
      rolesSupported: [
        "Chief Executive Officers (CEO) & Managing Directors",
        "Chief Technology Officers (CTO) & VP of Engineering",
        "Chief Financial Officers (CFO) & Heads of Finance",
        "Vice Presidents of Manufacturing & Supply Chain",
        "Heads of Corporate Strategy & Legal Counsel"
      ],
      process: [
        "Confidential stakeholder consultation & leadership profile calibration",
        "Exhaustive target company mapping & passive executive outreach",
        "Rigorous confidential leadership and track-record assessment",
        "Confidential introduction & off-site executive interview logistics",
        "Executive compensation structuring, referencing & transition advisory"
      ],
      employerBenefits: [
        "100% discretion and confidentiality throughout the search lifecycle",
        "Access to high-performing passive leaders not active on open job boards",
        "Comprehensive 360-degree referencing and career track-record verification",
        "Bespoke executive onboarding support and integration check-ins"
      ],
      faq: {
        q: "How is confidentiality preserved during executive search assignments?",
        a: "All executive searches are conducted under strict non-disclosure agreements. Employer names and organizational context are disclosed only to shortlisted candidates after mutual confidentiality clearance."
      }
    },
    {
      id: "industrial",
      title: "Blue-Collar & Industrial Staffing",
      subtitle: "Skilled Technical Trades & Plant Personnel",
      icon: <HardHat className="h-6 w-6 text-[#0F766E]" />,
      overview: "Certified technical trade supply for modern manufacturing plants, engineering workshops, and infrastructure worksites. We evaluate trade certifications, safety training, and hands-on skill competence.",
      targetIndustries: "Automotive, Heavy Machinery, Precision Fabrication, EPC Infrastructure, and Chemical Processing.",
      rolesSupported: [
        "Industrial Electricians & Panel Wirers",
        "Certified CNC / VMC Machinists & Programmers",
        "Tool & Die Makers & Maintenance Fitters",
        "Certified TIG / MIG Welders & Fabricators",
        "Heavy Equipment & Crane Operators"
      ],
      process: [
        "Job trade specifications & tooling standard review",
        "Trade certification verification (ITI / Diploma / NCVT)",
        "Practical skill demonstration and machinery tolerance verification",
        "Industrial workplace safety induction & background checks",
        "Plant deployment, shift assignment & joining documentation"
      ],
      employerBenefits: [
        "Pre-evaluated technical trades reducing costly machine downtime",
        "Zero disruption to plant production cycles during peak output phases",
        "Full adherence to factory safety codes and statutory minimum wages",
        "Rapid replacement support for industrial shift continuity"
      ],
      faq: {
        q: "Are industrial workers certified for workplace safety?",
        a: "Yes. All blue-collar candidates undergo verification of relevant technical diplomas (ITI / NCVT) and basic industrial occupational safety protocols prior to site deployment."
      }
    }
  ];

  const currentService = serviceList.find(s => s.id === activeTab) || serviceList[0];

  return (
    <Layout>
      
      {/* Hero Header */}
      <section className="bg-hero-mesh py-16 md:py-20 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="h-3.5 w-3.5" /> Enterprise Recruitment Offerings
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B1D30] tracking-tight">
            Our Recruitment & Staffing Services
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            International IT Consultant delivers tailored workforce solutions designed to address complex hiring requirements across industries, skill levels, and employment models.
          </p>
        </div>
      </section>

      {/* Interactive Services Breakdown */}
      <section className="py-16 bg-transparent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-4 gap-8 items-start">
            
            {/* Left Col: Service Navigation Sidebar */}
            <div className="lg:col-span-1 space-y-1.5 bg-white/95 backdrop-blur-xs p-3 rounded-2xl border border-slate-200/90 shadow-xs card-3d-tilt">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-3 py-2">
                Workforce Solutions
              </h3>
              {serviceList.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-between ${
                    activeTab === service.id
                      ? "bg-[#0B1D30] text-white shadow-xs"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="truncate pr-2">{service.title}</span>
                  <ChevronRight className={`h-4 w-4 shrink-0 ${activeTab === service.id ? "text-white" : "text-slate-400"}`} />
                </button>
              ))}
            </div>

            {/* Right 3 Cols: Active Service Detail View */}
            <div className="lg:col-span-3 bg-white/95 backdrop-blur-xs p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm space-y-8 card-3d-tilt">
              
              {/* Header */}
              <div className="border-b border-slate-200 pb-6 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                    {currentService.icon}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      {currentService.subtitle}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1D30]">
                      {currentService.title}
                    </h2>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
                  {currentService.overview}
                </p>
              </div>

              {/* Target Industries & Scope */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#0B1D30]">
                    Target Industries:
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {currentService.targetIndustries}
                  </p>
                </div>

                <div className="p-5 bg-blue-50/50 rounded-xl border border-blue-200 space-y-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#2563EB]">
                    Core Employer Benefits:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {currentService.employerBenefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-[#0D9488] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Roles Supported */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm uppercase tracking-wider text-[#0B1D30]">
                  Representative Roles Supported:
                </h3>
                <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-800">
                  {currentService.rolesSupported.map((role, rIdx) => (
                    <div key={rIdx} className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-100">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recruitment Process Steps */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm uppercase tracking-wider text-[#0B1D30]">
                  Service Delivery Workflow:
                </h3>
                <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {currentService.process.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <span className="font-mono font-bold text-[#2563EB] text-xs">
                        0{sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQ */}
              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#102A43] flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-[#2563EB]" /> Service FAQ
                </h4>
                <div className="text-xs sm:text-sm text-slate-800 font-semibold">
                  {currentService.faq.q}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {currentService.faq.a}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 border-t border-slate-200">
                <Link href="/for-employers">
                  <Button size="lg" className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold">
                    Request Consultation for {currentService.title} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button variant="outline" size="lg" className="border-slate-300 text-slate-700">
                    Explore Jobs in this Category
                  </Button>
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Cross-Border & International Recruitment Compliance Notice */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="p-8 bg-white border border-slate-200 rounded-2xl space-y-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-[#102A43] text-white flex items-center justify-center font-bold">
                <Globe2 className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#102A43]">
                  Cross-Border & International Recruitment Compliance
                </h3>
                <span className="text-xs text-slate-500 font-medium">
                  Regulatory & Licensing Notice
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              International IT Consultant conducts international recruitment assignments in strict accordance with the immigration, labor licensing, and bilateral employment frameworks of respective source and destination countries.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              We operate exclusively with accredited partner employers providing legitimate work authorization, approved visa quotas, and verified employment contracts. We do not provide immigration visa counseling independent of genuine corporate employment offers.
            </p>

            <div className="pt-2 text-xs text-slate-500 italic">
              * Official recruitment agency licensing numbers and ministry registrations are provided on contractual documentation in accordance with statutory guidelines.
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
