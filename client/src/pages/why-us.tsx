import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { 
  Users, Clock, AlertTriangle, UserX, Calendar, Zap, Shield, 
  CheckCheck, ArrowRight, XCircle, CheckCircle, Globe, Award, 
  CheckCircle2, Plane, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhyUs() {
  const painPoints = [
    {
      title: "Bogus Agencies & Fake Sponsorships",
      bad: "Unscrupulous consultants charging candidates exorbitant upfront fees with zero guaranteed employer sponsorship.",
      good: "100% employer-sponsored legitimate work permits (EP, Iqama, UAE Employment Visa, EU Blue Card) with zero candidate fees."
    },
    {
      title: "Domestic Resumes Filtered by Overseas ATS",
      bad: "Over 85% of standard Indian CVs get automatically rejected by GCC, Singapore, and European applicant tracking systems.",
      good: "Proprietary international ATS formatting and visa eligibility indicators that achieve an average 3.8x higher interview call rate."
    },
    {
      title: "Intimidating Immigration Bureaucracy",
      bad: "Engineers getting stuck in confusing degree attestation, medical examinations, apostille loops, and ministry rejections.",
      good: "Full hands-on legal and concierge team assisting with degree equivalency, embassy appointments, and police clearances."
    },
    {
      title: "Expat Isolation & Relocation Abandonment",
      bad: "Recruiters collect their fee and vanish the moment your flight takes off, leaving you stranded in an unfamiliar country.",
      good: "Dedicated physical offices in Dubai, Abu Dhabi, Riyadh, and Singapore providing 30-day corporate stay, banking, and settlement."
    }
  ];

  const stats = [
    { label: "Visa Approval Success Rate", value: "98.4%", desc: "Verified legal work permits" },
    { label: "Candidates Placed Abroad", value: "10,000+", desc: "Across 15+ top tech destinations" },
    { label: "Average Interview to Offer", value: "18 Days", desc: "Fast-tracked international rounds" },
    { label: "Active Global Partner Employers", value: "500+", desc: "Tier-1 enterprises and tech unicorns" }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-[#10032F] text-white relative overflow-hidden border-b border-purple-900/40">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#8c4799]/20 rounded-full blur-[130px]" />
          <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#563d82]/25 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-950 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            ✦ Cross-Border Precision
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-black text-white mb-6 leading-tight">
            Why IITC Abroad? <br />
            <span className="text-aiqu-gradient">Because Delivery Is the Difference.</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            Working abroad transforms your career, doubles or triples your savings, and expands your worldview. We built IITC to make cross-border tech recruitment transparent, fast, and 100% legally verified.
          </p>
        </div>
      </section>

      {/* Comparison Grid */}
      <section className="py-24 bg-[#0d0224] text-white relative">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-black text-white mb-3">
              The Reality of Going Abroad: Broken Agencies vs. IITC Standard
            </h2>
            <p className="text-sm text-slate-400">
              Why thousands of tech professionals and top multinational employers trust IITC over traditional recruiting channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {painPoints.map((point, i) => (
              <div 
                key={i}
                className="rounded-3xl bg-gradient-to-br from-[#17063a] to-[#0e0224] border border-purple-500/25 p-8 shadow-xl"
              >
                <h3 className="text-lg font-heading font-bold text-white mb-4">
                  {point.title}
                </h3>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 text-xs text-rose-300 flex items-start gap-3">
                    <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-rose-200 font-bold mb-0.5">Traditional Market Pitfall:</strong>
                      {point.bad}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-300 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-emerald-200 font-bold mb-0.5">The IITC Global Guarantee:</strong>
                      {point.good}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#120329] border-t border-purple-900/40 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((s, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-purple-950/40 border border-purple-500/20 text-center">
                <div className="text-4xl font-heading font-black text-white mb-2">{s.value}</div>
                <div className="text-sm font-bold text-purple-300 mb-1">{s.label}</div>
                <div className="text-xs text-slate-400">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <a href="/#apply-now">
              <Button size="lg" className="bg-aiqu-button text-white font-bold px-10 h-13 shadow-xl">
                Ready to Start Your International Journey? Apply Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
