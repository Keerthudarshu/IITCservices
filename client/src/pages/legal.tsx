import Layout from "@/components/layout";
import { Link, useLocation } from "wouter";
import { ShieldCheck, AlertTriangle, FileText, Lock, Building2 } from "lucide-react";

export default function LegalPages() {
  const [location] = useLocation();

  const isFraud = location.includes("fraud");
  const isTerms = location.includes("terms");
  const isPrivacy = !isFraud && !isTerms; // Default or /privacy

  return (
    <Layout>
      <div className="bg-hero-mesh py-14 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-100 text-[#0B1D30] text-xs font-semibold uppercase tracking-wider">
            {isFraud ? <AlertTriangle className="h-3.5 w-3.5 text-amber-600" /> : <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />}
            {isFraud ? "Security & Fraud Advisory" : isTerms ? "Terms of Engagement" : "Data Protection & Privacy"}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D30] tracking-tight">
            {isFraud 
              ? "Recruitment Fraud Awareness Notice" 
              : isTerms 
              ? "Terms & Conditions" 
              : "Privacy Policy (DPDP Aligned)"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Last Updated: November 2026 • International IT Consultant
          </p>
        </div>
      </div>

      <div className="py-14 bg-transparent">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-slate-700 text-sm leading-relaxed space-y-8 bg-white/95 backdrop-blur-xs p-8 rounded-2xl border border-slate-200/90 shadow-sm card-3d-tilt">
          
          {/* Navigation between legal docs */}
          <div className="flex flex-wrap gap-3 pb-6 border-b border-slate-200 text-xs font-semibold">
            <Link 
              href="/privacy" 
              className={`px-3 py-1.5 rounded-md ${isPrivacy ? 'bg-[#0B1D30] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              Privacy Policy
            </Link>
            <Link 
              href="/terms" 
              className={`px-3 py-1.5 rounded-md ${isTerms ? 'bg-[#0B1D30] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              Terms & Conditions
            </Link>
            <Link 
              href="/fraud-awareness" 
              className={`px-3 py-1.5 rounded-md ${isFraud ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              Recruitment Fraud Advisory
            </Link>
          </div>

          {/* PRIVACY POLICY CONTENT */}
          {isPrivacy && (
            <div className="space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">1. Commitment to Data Privacy</h2>
                <p>
                  International IT Consultant ("we", "our", "us") values the confidentiality and trust of our clients, candidate applicants, and website visitors. This Privacy Policy details how we collect, store, process, and protect personal and corporate data in compliance with applicable laws, including the Digital Personal Data Protection (DPDP) Act of India.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">2. Information We Collect</h2>
                <p>We collect information voluntarily submitted through our portals:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>From Job Seekers:</strong> Name, contact details (phone, email), physical address, academic qualifications, employment history, resumes/CVs, skill certifications, current salary benchmarks, and job preferences.</li>
                  <li><strong>From Employers & Corporate Clients:</strong> Organization name, contact person name, official business email, phone numbers, corporate website, industry classification, job role requirements, and technical specifications.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">3. Purpose of Data Processing</h2>
                <p>Data collected is used strictly for legitimate recruitment and workforce consulting purposes:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Assessing candidate suitability for corporate vacancies</li>
                  <li>Matching candidate qualifications with verified employer requirements</li>
                  <li>Facilitating interview scheduling and recruitment communication</li>
                  <li>Executing contractual staffing agreements with employer organizations</li>
                  <li>Preventing fraud and verifying candidate authenticity</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">4. Non-Disclosure & Data Sharing</h2>
                <p>
                  We do not sell, rent, or trade candidate personal data to third-party marketing companies. Candidate profiles and resumes are shared with prospective employer organizations solely with the candidate's knowledge or consent for active employment consideration.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">5. Candidate Rights & Data Deletion Requests</h2>
                <p>
                  In accordance with privacy standards, candidates have the right to request access to, correction of, or permanent deletion of their personal profiles from our talent database. Requests can be submitted via email to <strong className="text-[#102A43]">privacy@iitcservices.com</strong>.
                </p>
              </section>
            </div>
          )}

          {/* TERMS AND CONDITIONS */}
          {isTerms && (
            <div className="space-y-6">
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">1. Terms of Use & Scope</h2>
                <p>
                  By accessing and utilizing the website and portals of International IT Consultant, you acknowledge agreement with these Terms & Conditions. If you do not agree with any part of these terms, please do not use our portals.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">2. Nature of Services</h2>
                <p>
                  International IT Consultant is an enterprise recruitment and workforce solutions partner. Submission of a candidate profile or job application does not guarantee employment or placement. Similarly, submission of an employer workforce inquiry constitutes a consultation request subject to mutual service-level agreement.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">3. Accuracy of Submissions</h2>
                <p>
                  Employers and candidates warrant that all information provided—including company details, work histories, educational credentials, and certifications—is truthful, accurate, and current. Submitting forged credentials will result in immediate profile disqualification.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">4. Intellectual Property</h2>
                <p>
                  All proprietary website copy, design layouts, branding trademarks, logos, and software architectures are the intellectual property of International IT Consultant and protected under copyright laws.
                </p>
              </section>
            </div>
          )}

          {/* RECRUITMENT FRAUD AWARENESS */}
          {isFraud && (
            <div className="space-y-6">
              <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-900 text-base">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  Official Warning Against Recruitment Scams
                </div>
                <p className="text-xs text-amber-900 leading-relaxed">
                  It has come to our attention that fraudulent individuals may impersonate legitimate recruitment agencies, soliciting money from job applicants under the pretext of registration charges, visa processing, interview appointment slots, or training fees.
                </p>
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">Our Strict Zero-Fee Policy</h2>
                <p>
                  International IT Consultant strictly adheres to ethical recruitment standards:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 font-medium text-slate-800">
                  <li>We <strong>NEVER</strong> demand registration fees or processing charges from job seekers.</li>
                  <li>We <strong>NEVER</strong> ask candidates to transfer money to personal bank accounts, UPI IDs, or cryptocurrency wallets.</li>
                  <li>We <strong>NEVER</strong> issue job offers without comprehensive interview rounds coordinated directly with our registered corporate team.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">How to Verify Official Communications</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Official email correspondence is sent exclusively from <strong>@iitcservices.com</strong> domains.</li>
                  <li>Be cautious of unsolicited messages originating from public domains such as @gmail.com, @yahoo.com, or automated WhatsApp bots demanding urgent fee payments.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-bold text-[#102A43]">Report Suspicious Contacts</h2>
                <p>
                  If you receive any suspicious offer or demand for money claiming association with International IT Consultant, do not make any payment. Immediately notify our compliance desk at:
                </p>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-[#0B1D30]">
                  compliance@iitcservices.com • Subject: Urgent Fraud Report
                </div>
              </section>
            </div>
          )}

        </div>
      </div>
    </Layout>
  );
}
