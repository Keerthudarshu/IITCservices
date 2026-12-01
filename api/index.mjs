// server/vercel-entry.ts
import express from "express";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  employerInquiries;
  jobs;
  candidateApplications;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.employerInquiries = /* @__PURE__ */ new Map();
    this.jobs = /* @__PURE__ */ new Map();
    this.candidateApplications = /* @__PURE__ */ new Map();
    this.seedInitialData();
  }
  seedInitialData() {
    const adminUser = {
      id: "admin-1",
      username: "admin",
      password: "adminpassword123",
      // For development authentication
      fullName: "Lead Recruiter Admin",
      role: "super_admin",
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(adminUser.id, adminUser);
    const initialJobs = [
      {
        id: "job-1",
        jobCode: "IITC-IT-101",
        title: "Senior Cloud Platform & DevOps Architect",
        clientName: "Confidential Enterprise IT Partner",
        department: "Cloud Engineering & Infrastructure",
        industry: "Information Technology",
        category: "Specialized Professional",
        location: "Bengaluru, Karnataka",
        workMode: "Hybrid",
        employmentType: "Full-Time Permanent",
        experienceLevel: "6-10 Years",
        salaryRange: "\u20B924,00,000 - \u20B934,00,000 PA",
        description: "Seeking an experienced Cloud Architect to manage enterprise multi-cloud migrations, Kubernetes container orchestration, and automated CI/CD infrastructures for high-throughput transactional environments.",
        responsibilities: "\u2022 Design resilient architectures across AWS and Azure environments.\n\u2022 Establish automated CI/CD delivery pipelines with Terraform and GitHub Actions.\n\u2022 Implement Zero-Trust infrastructure security, observability, and cost governance.\n\u2022 Collaborate directly with software engineering teams on microservices deployment.",
        requirements: "\u2022 Proven 6+ years in cloud infrastructure and DevOps engineering.\n\u2022 Hands-on mastery of Kubernetes, Docker, Terraform, and Linux administration.\n\u2022 Relevant cloud certifications (AWS Solutions Architect / Azure Expert) preferred.\n\u2022 Excellent communication and stakeholder alignment skills.",
        skills: "AWS, Azure, Kubernetes, Terraform, Docker, CI/CD, Linux, Python",
        status: "published",
        positionsCount: 4,
        applicationDeadline: "31-Dec-2026",
        createdAt: new Date(Date.now() - 3 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "job-2",
        jobCode: "IITC-MFG-202",
        title: "Industrial Electrical Maintenance Specialist",
        clientName: "Leading Precision Manufacturing Corporation",
        department: "Plant Operations & Reliability Engineering",
        industry: "Manufacturing",
        category: "Blue-Collar & Industrial",
        location: "Pune, Maharashtra",
        workMode: "On-site",
        employmentType: "Full-Time Permanent",
        experienceLevel: "3-6 Years",
        salaryRange: "\u20B94,80,000 - \u20B97,20,000 PA + Overtime & Production Incentives",
        description: "Responsible for routine preventive maintenance, rapid electrical troubleshooting, and upkeep of automated CNC machines, PLC controllers, and high-voltage factory power distribution systems.",
        responsibilities: "\u2022 Inspect, test, and repair electrical control panels, drives, and sensor networks.\n\u2022 Diagnose PLC faults (Siemens / Allen-Bradley) on automated assembly lines.\n\u2022 Maintain safety protocols and adherence to ISO & OHSAS industrial workplace standards.\n\u2022 Document machinery maintenance logs and manage replacement spare parts inventory.",
        requirements: "\u2022 Diploma or ITI in Electrical / Electronics Engineering.\n\u2022 3+ years hands-on experience in manufacturing plant electrical maintenance.\n\u2022 Strong understanding of electrical schematics, relay logic, and industrial safety compliance.\n\u2022 Willingness to support rotational plant shifts.",
        skills: "PLC Troubleshooting, Industrial Wiring, CNC Machinery, Electrical Safety, Preventive Maintenance",
        status: "published",
        positionsCount: 6,
        applicationDeadline: "15-Jan-2027",
        createdAt: new Date(Date.now() - 5 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "job-3",
        jobCode: "IITC-FIN-303",
        title: "Senior Risk & Regulatory Compliance Analyst",
        clientName: "Premier Banking & Financial Institution",
        department: "Governance, Risk & Compliance (GRC)",
        industry: "Banking, Finance & Insurance",
        category: "White-Collar",
        location: "Mumbai, Maharashtra",
        workMode: "Hybrid",
        employmentType: "Full-Time Permanent",
        experienceLevel: "4-7 Years",
        salaryRange: "\u20B916,00,000 - \u20B922,00,000 PA",
        description: "Lead comprehensive risk evaluation, audit reporting, and regulatory adherence monitoring for retail banking and asset management operations in accordance with RBI statutory guidelines.",
        responsibilities: "\u2022 Conduct periodic operational risk assessments and internal control evaluations.\n\u2022 Monitor compliance with statutory norms, AML (Anti-Money Laundering), and data regulations.\n\u2022 Prepare risk registers, governance metrics, and executive board audit summaries.\n\u2022 Liaise with internal audit, legal teams, and regulatory supervisors.",
        requirements: "\u2022 Master's in Finance / CA / MBA (Finance) or relevant professional credentials.\n\u2022 4+ years of relevant experience in BFSI risk management or compliance advisory.\n\u2022 Deep knowledge of Indian financial regulatory frameworks and operational risk modeling.\n\u2022 Strong analytical mindset and high attention to detail.",
        skills: "Risk Management, Regulatory Compliance, AML, Internal Audit, RBI Guidelines, Financial Modeling",
        status: "published",
        positionsCount: 2,
        applicationDeadline: "20-Jan-2027",
        createdAt: new Date(Date.now() - 2 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "job-4",
        jobCode: "IITC-OPS-404",
        title: "Client Experience & Enterprise Operations Lead",
        clientName: "Multinational Corporate Services Group",
        department: "Customer Success & Operations",
        industry: "Professional Services",
        category: "Service & Support",
        location: "Hyderabad, Telangana",
        workMode: "Hybrid",
        employmentType: "Full-Time Permanent",
        experienceLevel: "3-5 Years",
        salaryRange: "\u20B98,00,000 - \u20B912,00,000 PA",
        description: "Oversee operational workflow coordination, corporate client communication, and service quality delivery across multi-channel B2B service delivery operations.",
        responsibilities: "\u2022 Manage escalations and deliver timely resolution for corporate accounts.\n\u2022 Track operational service-level agreements (SLAs) and client satisfaction scores (CSAT).\n\u2022 Train and supervise junior support coordinators on standard operating procedures.\n\u2022 Prepare weekly operations review decks for leadership.",
        requirements: "\u2022 Bachelor\u2019s degree in Business, Communications, or related discipline.\n\u2022 3+ years experience in corporate customer success or operations management.\n\u2022 Exceptional verbal and written English communication skills.\n\u2022 Proficiency in CRM suites (Salesforce/HubSpot) and operational reporting.",
        skills: "Client Management, Operations Coordination, SLA Monitoring, CRM, Problem Resolution",
        status: "published",
        positionsCount: 3,
        applicationDeadline: "10-Jan-2027",
        createdAt: new Date(Date.now() - 4 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "job-5",
        jobCode: "IITC-LOG-505",
        title: "Warehouse Logistics & Inventory Supervisor",
        clientName: "National Supply Chain & 3PL Provider",
        department: "Supply Chain & Fulfillment",
        industry: "Logistics & Supply Chain",
        category: "Blue-Collar & Industrial",
        location: "Bhiwandi / Thane, Maharashtra",
        workMode: "On-site",
        employmentType: "Full-Time Permanent",
        experienceLevel: "3-6 Years",
        salaryRange: "\u20B94,20,000 - \u20B96,00,000 PA",
        description: "Supervise daily dispatch operations, inventory audits, inward-outward material movements, and lead a team of warehouse floor operators and material handlers.",
        responsibilities: "\u2022 Ensure timely receipt, bin allocation, and dispatch of fulfillment orders.\n\u2022 Monitor automated warehouse management system (WMS) updates and cycle counts.\n\u2022 Enforce strict workplace safety, forklift operation regulations, and dispatch accuracy.\n\u2022 Supervise shift workers and coordinate with fleet transport drivers.",
        requirements: "\u2022 Any Graduate / Logistics Certification / Diploma.\n\u2022 3+ years experience in modern distribution center or warehouse management.\n\u2022 Practical experience with barcode scanning systems, ERP, and WMS software.\n\u2022 Strong team coordination and physical inventory control capability.",
        skills: "Warehouse Management, Inventory Control, WMS, Logistics, Team Supervision, Material Handling",
        status: "published",
        positionsCount: 5,
        applicationDeadline: "25-Jan-2027",
        createdAt: new Date(Date.now() - 6 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "job-6",
        jobCode: "IITC-ENG-606",
        title: "Site Civil Project Engineer (Infrastructure)",
        clientName: "Infrastructure Development Consortium",
        department: "Project Construction & Quality",
        industry: "Construction & Infrastructure",
        category: "White-Collar",
        location: "Noida / Delhi NCR",
        workMode: "On-site",
        employmentType: "Contract Staffing",
        experienceLevel: "5-8 Years",
        salaryRange: "\u20B910,00,000 - \u20B915,00,000 PA",
        description: "Coordinate on-site structural execution, contractor supervision, material testing, and timeline adherence for commercial and industrial infrastructure projects.",
        responsibilities: "\u2022 Supervise daily site civil construction activities according to approved engineering drawings.\n\u2022 Coordinate with sub-contractors, structural consultants, and safety inspectors.\n\u2022 Verify quality of concrete, rebar, and materials against IS codes.\n\u2022 Track project milestones and report daily progress to project directors.",
        requirements: "\u2022 B.Tech / B.E. in Civil Engineering.\n\u2022 5+ years of active site execution experience on commercial or industrial projects.\n\u2022 Sound knowledge of AutoCAD, project scheduling, and site safety management.",
        skills: "Civil Site Supervision, Structural Engineering, AutoCAD, Vendor Management, Quality Assurance",
        status: "published",
        positionsCount: 2,
        applicationDeadline: "05-Feb-2027",
        createdAt: new Date(Date.now() - 1 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      }
    ];
    initialJobs.forEach((j) => this.jobs.set(j.id, j));
    const initialInquiries = [
      {
        id: "inq-1",
        referenceNo: "REQ-2026-89412",
        companyName: "Apex Manufacturing Solutions",
        contactPerson: "Rajesh Sharma",
        email: "r.sharma@apexindustrial.co.in",
        phone: "+91 98201 44820",
        website: "https://apexindustrial.co.in",
        industry: "Manufacturing",
        jobTitle: "Senior CNC Machinist & Tooling Specialist",
        employeeCount: 5,
        employmentType: "Permanent",
        experienceRequired: "4-7 Years",
        skillsRequired: "Fanuc / Siemens CNC programming, Precision Machining, Tool setting",
        jobLocation: "Pune, Maharashtra",
        workMode: "On-site",
        joiningTimeline: "Immediate (15 days)",
        jobDescription: "Urgent hiring requirement for 5 qualified CNC Machinists to expand second-shift automotive parts manufacturing.",
        additionalRequirements: "Candidates must possess valid ITI / Diploma certifications and pass precision tolerance test.",
        status: "in_review",
        assignedRecruiter: "Kavita Rao",
        internalNotes: "Reviewed requirements. Sourcing from our pre-screened industrial talent pool.",
        consentGiven: true,
        createdAt: new Date(Date.now() - 2 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "inq-2",
        referenceNo: "REQ-2026-78193",
        companyName: "FinTech Zenith Technologies",
        contactPerson: "Priya Nair",
        email: "priya.nair@zenithfintech.com",
        phone: "+91 97110 33921",
        website: "https://zenithfintech.com",
        industry: "Banking, Finance & Insurance",
        jobTitle: "Core Banking Integration Engineer",
        employeeCount: 3,
        employmentType: "Contract Staffing",
        experienceRequired: "5+ Years",
        skillsRequired: "Java, Spring Boot, Finacle / Temenos API, Microservices",
        jobLocation: "Mumbai / Bengaluru",
        workMode: "Hybrid",
        joiningTimeline: "30 Days",
        jobDescription: "Staff augmentation project for 6-month contract with option to convert to permanent hire.",
        additionalRequirements: "Prior experience with core banking API gateways required.",
        status: "new",
        assignedRecruiter: null,
        internalNotes: null,
        consentGiven: true,
        createdAt: new Date(Date.now() - 1 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      }
    ];
    initialInquiries.forEach((inq) => this.employerInquiries.set(inq.id, inq));
    const initialCandidates = [
      {
        id: "cand-1",
        applicationNo: "CAND-2026-10492",
        jobId: "job-1",
        jobTitleApplied: "Senior Cloud Platform & DevOps Architect",
        fullName: "Vikram Sengupta",
        email: "vikram.sengupta@example.com",
        phone: "+91 98450 12890",
        currentLocation: "Bengaluru",
        preferredLocation: "Bengaluru / Hyderabad",
        qualification: "B.Tech Computer Science",
        experienceYears: "7 Years",
        currentDesignation: "Lead DevOps Specialist",
        skills: "AWS, Kubernetes, Terraform, Docker, Python, Helm",
        preferredIndustry: "Information Technology",
        preferredCategory: "Specialized Professional",
        employmentPreference: "Permanent",
        resumeFileName: "Vikram_Sengupta_Senior_DevOps_CV.pdf",
        resumeUrl: "#",
        linkedInUrl: "https://linkedin.com/in/example-vikram",
        noticePeriod: "30 Days",
        expectedSalary: "\u20B928 LPA",
        status: "shortlisted",
        recruiterNotes: "Strong background in Kubernetes and infrastructure-as-code. Recommended for technical interview.",
        assignedRecruiter: "Arun Varma",
        privacyConsent: true,
        createdAt: new Date(Date.now() - 3 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: "cand-2",
        applicationNo: "CAND-2026-11840",
        jobId: "job-2",
        jobTitleApplied: "Industrial Electrical Maintenance Specialist",
        fullName: "Mahesh Patil",
        email: "mahesh.patil@example.com",
        phone: "+91 97630 44102",
        currentLocation: "Pune",
        preferredLocation: "Pune / Aurangabad",
        qualification: "Diploma in Electrical Engineering",
        experienceYears: "4.5 Years",
        currentDesignation: "Plant Maintenance Technician",
        skills: "PLC Troubleshooting, Siemens S7, Control Panels, HT/LT Motors",
        preferredIndustry: "Manufacturing",
        preferredCategory: "Blue-Collar & Industrial",
        employmentPreference: "Permanent",
        resumeFileName: "Mahesh_Patil_Electrical_Maintenance.pdf",
        resumeUrl: "#",
        linkedInUrl: null,
        noticePeriod: "Immediate",
        expectedSalary: "\u20B95.5 LPA",
        status: "interview",
        recruiterNotes: "Interview scheduled with Apex Industrial plant manager on Tuesday 11:00 AM.",
        assignedRecruiter: "Kavita Rao",
        privacyConsent: true,
        createdAt: new Date(Date.now() - 2 * 864e5),
        updatedAt: /* @__PURE__ */ new Date()
      }
    ];
    initialCandidates.forEach((cand) => this.candidateApplications.set(cand.id, cand));
  }
  // --- Users ---
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find((u) => u.username === username);
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = {
      ...insertUser,
      id,
      role: insertUser.role || "recruiter",
      fullName: insertUser.fullName || "User",
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(id, user);
    return user;
  }
  // --- Employer Inquiries ---
  async createEmployerInquiry(inquiry) {
    const id = randomUUID();
    const randomDigits = Math.floor(1e4 + Math.random() * 9e4);
    const referenceNo = `REQ-2026-${randomDigits}`;
    const record = {
      ...inquiry,
      id,
      referenceNo,
      status: "new",
      website: inquiry.website || null,
      additionalRequirements: inquiry.additionalRequirements || null,
      assignedRecruiter: null,
      internalNotes: null,
      employeeCount: inquiry.employeeCount || 1,
      consentGiven: inquiry.consentGiven ?? true,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.employerInquiries.set(id, record);
    return record;
  }
  async getEmployerInquiry(id) {
    return this.employerInquiries.get(id);
  }
  async getEmployerInquiryByRef(refNo) {
    return Array.from(this.employerInquiries.values()).find(
      (inq) => inq.referenceNo.toLowerCase() === refNo.toLowerCase().trim()
    );
  }
  async listEmployerInquiries(status, search) {
    let list = Array.from(this.employerInquiries.values());
    if (status && status !== "all") {
      list = list.filter((i) => i.status === status);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (i) => i.companyName.toLowerCase().includes(q) || i.contactPerson.toLowerCase().includes(q) || i.referenceNo.toLowerCase().includes(q) || i.jobTitle.toLowerCase().includes(q) || i.email.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }
  async updateEmployerInquiry(id, updates) {
    const existing = this.employerInquiries.get(id);
    if (!existing) return void 0;
    const updated = {
      ...existing,
      ...updates,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.employerInquiries.set(id, updated);
    return updated;
  }
  // --- Jobs ---
  async createJob(job) {
    const id = randomUUID();
    const randomCode = Math.floor(100 + Math.random() * 900);
    const jobCode = `IITC-JOB-${randomCode}`;
    const record = {
      ...job,
      id,
      jobCode,
      clientName: job.clientName || "Confidential Enterprise Client",
      salaryRange: job.salaryRange || "Competitive / Industry Standard",
      positionsCount: job.positionsCount || 1,
      applicationDeadline: job.applicationDeadline || null,
      status: job.status || "published",
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.jobs.set(id, record);
    return record;
  }
  async getJob(id) {
    return this.jobs.get(id);
  }
  async getJobByCode(code) {
    return Array.from(this.jobs.values()).find(
      (j) => j.jobCode.toLowerCase() === code.toLowerCase().trim()
    );
  }
  async listJobs(filters) {
    let list = Array.from(this.jobs.values());
    if (filters?.status && filters.status !== "all") {
      list = list.filter((j) => j.status === filters.status);
    }
    if (filters?.industry && filters.industry !== "all") {
      list = list.filter((j) => j.industry.toLowerCase() === filters.industry?.toLowerCase());
    }
    if (filters?.category && filters.category !== "all") {
      list = list.filter((j) => j.category.toLowerCase() === filters.category?.toLowerCase());
    }
    if (filters?.workMode && filters.workMode !== "all") {
      list = list.filter((j) => j.workMode.toLowerCase() === filters.workMode?.toLowerCase());
    }
    if (filters?.employmentType && filters.employmentType !== "all") {
      list = list.filter((j) => j.employmentType.toLowerCase() === filters.employmentType?.toLowerCase());
    }
    if (filters?.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (j) => j.title.toLowerCase().includes(q) || j.description.toLowerCase().includes(q) || j.skills.toLowerCase().includes(q) || j.location.toLowerCase().includes(q) || j.jobCode.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }
  async updateJob(id, updates) {
    const existing = this.jobs.get(id);
    if (!existing) return void 0;
    const updated = {
      ...existing,
      ...updates,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.jobs.set(id, updated);
    return updated;
  }
  async deleteJob(id) {
    return this.jobs.delete(id);
  }
  // --- Candidate Applications ---
  async createCandidateApplication(application) {
    const id = randomUUID();
    const randomDigits = Math.floor(1e4 + Math.random() * 9e4);
    const applicationNo = `CAND-2026-${randomDigits}`;
    const record = {
      ...application,
      id,
      applicationNo,
      status: "new",
      jobId: application.jobId || null,
      jobTitleApplied: application.jobTitleApplied || null,
      resumeFileName: application.resumeFileName || null,
      resumeUrl: application.resumeUrl || null,
      linkedInUrl: application.linkedInUrl || null,
      noticePeriod: application.noticePeriod || null,
      expectedSalary: application.expectedSalary || null,
      recruiterNotes: null,
      assignedRecruiter: null,
      privacyConsent: application.privacyConsent ?? true,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.candidateApplications.set(id, record);
    return record;
  }
  async getCandidateApplication(id) {
    return this.candidateApplications.get(id);
  }
  async getCandidateApplicationByNo(appNo) {
    return Array.from(this.candidateApplications.values()).find(
      (c) => c.applicationNo.toLowerCase() === appNo.toLowerCase().trim()
    );
  }
  async listCandidateApplications(status, search, jobId) {
    let list = Array.from(this.candidateApplications.values());
    if (status && status !== "all") {
      list = list.filter((c) => c.status === status);
    }
    if (jobId && jobId !== "all") {
      list = list.filter((c) => c.jobId === jobId);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (c) => c.fullName.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.applicationNo.toLowerCase().includes(q) || c.skills.toLowerCase().includes(q) || c.currentDesignation.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }
  async updateCandidateApplication(id, updates) {
    const existing = this.candidateApplications.get(id);
    if (!existing) return void 0;
    const updated = {
      ...existing,
      ...updates,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.candidateApplications.set(id, updated);
    return updated;
  }
  // --- Dashboard Metrics ---
  async getDashboardMetrics() {
    const inquiries = Array.from(this.employerInquiries.values());
    const candidates = Array.from(this.candidateApplications.values());
    const jobsList = Array.from(this.jobs.values());
    return {
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter((i) => i.status === "new").length,
      activeJobs: jobsList.filter((j) => j.status === "published").length,
      totalApplications: candidates.length,
      shortlistedCandidates: candidates.filter((c) => c.status === "shortlisted").length,
      interviewStage: candidates.filter((c) => c.status === "interview").length,
      fulfilledRequests: inquiries.filter((i) => i.status === "fulfilled").length
    };
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull().default("Administrator"),
  role: text("role").notNull().default("recruiter"),
  // 'super_admin' | 'admin' | 'recruiter' | 'content_manager'
  createdAt: timestamp("created_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true
});
var employerInquiries = pgTable("employer_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  referenceNo: text("reference_no").notNull().unique(),
  // e.g. REQ-2026-89421
  companyName: text("company_name").notNull(),
  contactPerson: text("contact_person").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  website: text("website"),
  industry: text("industry").notNull(),
  jobTitle: text("job_title").notNull(),
  employeeCount: integer("employee_count").notNull().default(1),
  employmentType: text("employment_type").notNull(),
  // 'Permanent' | 'Contract' | 'Bulk / Volume' | 'Executive Search' | 'Outsourcing'
  experienceRequired: text("experience_required").notNull(),
  skillsRequired: text("skills_required").notNull(),
  jobLocation: text("job_location").notNull(),
  workMode: text("work_mode").notNull(),
  // 'On-site' | 'Hybrid' | 'Remote'
  joiningTimeline: text("joining_timeline").notNull(),
  // 'Immediate (15 days)' | '30 Days' | '45-60 Days' | 'Flexible'
  jobDescription: text("job_description").notNull(),
  additionalRequirements: text("additional_requirements"),
  status: text("status").notNull().default("new"),
  // 'new' | 'in_review' | 'assigned' | 'fulfilled' | 'closed'
  assignedRecruiter: text("assigned_recruiter"),
  internalNotes: text("internal_notes"),
  consentGiven: boolean("consent_given").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var insertEmployerInquirySchema = createInsertSchema(employerInquiries, {
  email: z.string().email("Please provide a valid business email address"),
  companyName: z.string().min(2, "Company name is required"),
  contactPerson: z.string().min(2, "Contact person name is required"),
  phone: z.string().min(8, "Valid contact number is required"),
  jobTitle: z.string().min(2, "Job title is required"),
  employeeCount: z.coerce.number().min(1, "At least 1 position required"),
  jobDescription: z.string().min(20, "Please provide a detailed job description (min 20 characters)"),
  consentGiven: z.boolean().refine((val) => val === true, "Consent to process workforce data is required")
}).omit({
  id: true,
  referenceNo: true,
  status: true,
  assignedRecruiter: true,
  internalNotes: true,
  createdAt: true,
  updatedAt: true
});
var jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobCode: text("job_code").notNull().unique(),
  // e.g. IITC-JOB-1042
  title: text("title").notNull(),
  clientName: text("client_name").notNull().default("Confidential Enterprise Client"),
  department: text("department").notNull(),
  industry: text("industry").notNull(),
  category: text("category").notNull(),
  // 'White-Collar' | 'Blue-Collar & Industrial' | 'Service & Support' | 'Specialized Professional'
  location: text("location").notNull(),
  workMode: text("work_mode").notNull(),
  // 'On-site' | 'Hybrid' | 'Remote'
  employmentType: text("employment_type").notNull(),
  // 'Full-Time Permanent' | 'Contract Staffing' | 'Direct Hire'
  experienceLevel: text("experience_level").notNull(),
  // '1-3 Years' | '3-6 Years' | '6-10 Years' | '10+ Years'
  salaryRange: text("salary_range").default("Competitive / As per Industry Standards"),
  description: text("description").notNull(),
  responsibilities: text("responsibilities").notNull(),
  // JSON or newline-separated string
  requirements: text("requirements").notNull(),
  // JSON or newline-separated string
  skills: text("skills").notNull(),
  // comma-separated or JSON
  status: text("status").notNull().default("published"),
  // 'published' | 'draft' | 'closed'
  positionsCount: integer("positions_count").default(1),
  applicationDeadline: text("application_deadline"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var insertJobSchema = createInsertSchema(jobs, {
  title: z.string().min(2, "Job title is required"),
  department: z.string().min(2, "Department is required"),
  industry: z.string().min(2, "Industry is required"),
  category: z.string().min(2, "Workforce category is required"),
  location: z.string().min(2, "Location is required"),
  description: z.string().min(10, "Job description must be at least 10 characters"),
  requirements: z.string().min(5, "Job requirements are required"),
  skills: z.string().min(2, "Key skills are required")
}).omit({
  id: true,
  jobCode: true,
  createdAt: true,
  updatedAt: true
});
var candidateApplications = pgTable("candidate_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationNo: text("application_no").notNull().unique(),
  // e.g. CAND-2026-58201
  jobId: text("job_id"),
  // Optional: associated job posting
  jobTitleApplied: text("job_title_applied"),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  currentLocation: text("current_location").notNull(),
  preferredLocation: text("preferred_location").notNull(),
  qualification: text("qualification").notNull(),
  experienceYears: text("experience_years").notNull(),
  currentDesignation: text("current_designation").notNull(),
  skills: text("skills").notNull(),
  preferredIndustry: text("preferred_industry").notNull(),
  preferredCategory: text("preferred_category").notNull(),
  // 'White-Collar' | 'Blue-Collar & Industrial' | 'Service & Support' | 'Specialized Professional'
  employmentPreference: text("employment_preference").notNull(),
  // 'Permanent' | 'Contract' | 'Any'
  resumeFileName: text("resume_file_name"),
  resumeUrl: text("resume_url"),
  linkedInUrl: text("linkedin_url"),
  noticePeriod: text("notice_period"),
  // 'Immediate' | '15 Days' | '30 Days' | '60+ Days'
  expectedSalary: text("expected_salary"),
  status: text("status").notNull().default("new"),
  // 'new' | 'screening' | 'shortlisted' | 'interview' | 'selected' | 'archived'
  recruiterNotes: text("recruiter_notes"),
  assignedRecruiter: text("assigned_recruiter"),
  privacyConsent: boolean("privacy_consent").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var insertCandidateApplicationSchema = createInsertSchema(candidateApplications, {
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(8, "Valid phone number is required"),
  currentLocation: z.string().min(2, "Current location is required"),
  qualification: z.string().min(2, "Highest qualification is required"),
  experienceYears: z.string().min(1, "Experience level is required"),
  currentDesignation: z.string().min(2, "Current designation is required"),
  skills: z.string().min(2, "Key skills are required"),
  privacyConsent: z.boolean().refine((val) => val === true, "Privacy policy consent is required")
}).omit({
  id: true,
  applicationNo: true,
  status: true,
  recruiterNotes: true,
  assignedRecruiter: true,
  createdAt: true,
  updatedAt: true
});

// server/routes.ts
import { fromZodError } from "zod-validation-error";
async function registerRoutes(httpServer2, app2) {
  app2.get("/api/jobs", async (req, res) => {
    try {
      const { search, location, industry, category, workMode, employmentType, status } = req.query;
      const jobs2 = await storage.listJobs({
        search,
        location,
        industry,
        category,
        workMode,
        employmentType,
        status: status || "published"
      });
      res.json(jobs2);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch jobs", error: err.message });
    }
  });
  app2.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id) || await storage.getJobByCode(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Job vacancy not found" });
      }
      res.json(job);
    } catch (err) {
      res.status(500).json({ message: "Error fetching job", error: err.message });
    }
  });
  app2.post("/api/jobs", async (req, res) => {
    try {
      const parsed = insertJobSchema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromZodError(parsed.error);
        return res.status(400).json({ message: validationError.message });
      }
      const newJob = await storage.createJob(parsed.data);
      res.status(201).json(newJob);
    } catch (err) {
      res.status(500).json({ message: "Failed to create job opening", error: err.message });
    }
  });
  app2.patch("/api/jobs/:id", async (req, res) => {
    try {
      const updated = await storage.updateJob(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Failed to update job", error: err.message });
    }
  });
  app2.delete("/api/jobs/:id", async (req, res) => {
    try {
      const success = await storage.deleteJob(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json({ success: true, message: "Job successfully removed" });
    } catch (err) {
      res.status(500).json({ message: "Failed to delete job", error: err.message });
    }
  });
  app2.post("/api/employer-inquiries", async (req, res) => {
    try {
      const parsed = insertEmployerInquirySchema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromZodError(parsed.error);
        return res.status(400).json({ message: validationError.message });
      }
      const inquiry = await storage.createEmployerInquiry(parsed.data);
      res.status(201).json({
        success: true,
        referenceNo: inquiry.referenceNo,
        message: "Your workforce requirement has been received and logged. Our enterprise staffing team will contact you shortly.",
        inquiry
      });
    } catch (err) {
      res.status(500).json({ message: "Failed to submit workforce requirement", error: err.message });
    }
  });
  app2.get("/api/employer-inquiries", async (req, res) => {
    try {
      const { status, search } = req.query;
      const list = await storage.listEmployerInquiries(status, search);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch employer inquiries", error: err.message });
    }
  });
  app2.get("/api/employer-inquiries/:id", async (req, res) => {
    try {
      const inquiry = await storage.getEmployerInquiry(req.params.id) || await storage.getEmployerInquiryByRef(req.params.id);
      if (!inquiry) {
        return res.status(404).json({ message: "Inquiry not found" });
      }
      res.json(inquiry);
    } catch (err) {
      res.status(500).json({ message: "Error fetching inquiry", error: err.message });
    }
  });
  app2.patch("/api/employer-inquiries/:id", async (req, res) => {
    try {
      const updated = await storage.updateEmployerInquiry(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Inquiry not found" });
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Failed to update inquiry", error: err.message });
    }
  });
  app2.post("/api/candidates", async (req, res) => {
    try {
      const parsed = insertCandidateApplicationSchema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromZodError(parsed.error);
        return res.status(400).json({ message: validationError.message });
      }
      const application = await storage.createCandidateApplication(parsed.data);
      res.status(201).json({
        success: true,
        applicationNo: application.applicationNo,
        message: "Your professional profile has been submitted successfully. Our recruitment consultants will review your qualifications against active requirements.",
        application
      });
    } catch (err) {
      res.status(500).json({ message: "Failed to submit candidate profile", error: err.message });
    }
  });
  app2.get("/api/candidates", async (req, res) => {
    try {
      const { status, search, jobId } = req.query;
      const list = await storage.listCandidateApplications(status, search, jobId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch candidate applications", error: err.message });
    }
  });
  app2.get("/api/candidates/:id", async (req, res) => {
    try {
      const candidate = await storage.getCandidateApplication(req.params.id) || await storage.getCandidateApplicationByNo(req.params.id);
      if (!candidate) {
        return res.status(404).json({ message: "Candidate application not found" });
      }
      res.json(candidate);
    } catch (err) {
      res.status(500).json({ message: "Error fetching candidate", error: err.message });
    }
  });
  app2.patch("/api/candidates/:id", async (req, res) => {
    try {
      const updated = await storage.updateCandidateApplication(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Candidate application not found" });
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Failed to update candidate record", error: err.message });
    }
  });
  app2.get("/api/admin/metrics", async (_req, res) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (err) {
      res.status(500).json({ message: "Failed to compute dashboard metrics", error: err.message });
    }
  });
  app2.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid administrator credentials" });
      }
      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          fullName: user.fullName,
          role: user.role
        }
      });
    } catch (err) {
      res.status(500).json({ message: "Login processing error", error: err.message });
    }
  });
  return httpServer2;
}

// server/vercel-entry.ts
import { createServer } from "http";
var app = express();
var httpServer = createServer(app);
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: false, limit: "10mb" }));
app.use((req, _res, next) => {
  try {
    const rawUrl = req.url || "/";
    const urlObj = new URL(rawUrl, "http://localhost");
    const rawPathFromQuery = req.query?.path ?? urlObj.searchParams.get("path");
    const pathParam = Array.isArray(rawPathFromQuery) ? String(rawPathFromQuery[0]) : typeof rawPathFromQuery === "string" ? rawPathFromQuery : void 0;
    if (pathParam) {
      const cleanSubpath = pathParam.replace(/^\/+/, "");
      urlObj.searchParams.delete("path");
      const qs = urlObj.searchParams.toString();
      req.url = `/api/${cleanSubpath}${qs ? `?${qs}` : ""}`;
    } else if (!urlObj.pathname.startsWith("/api")) {
      const cleanPath = urlObj.pathname.replace(/^\/+/, "");
      const qs = urlObj.searchParams.toString();
      req.url = `/api${cleanPath ? `/${cleanPath}` : ""}${qs ? `?${qs}` : ""}`;
    }
  } catch (err) {
    console.error("URL Normalization Error:", err);
  }
  next();
});
app.get(["/api", "/api/"], (_req, res) => {
  res.json({
    status: "healthy",
    service: "International IT Consultant Enterprise API",
    version: "2.0.0",
    endpoints: [
      "/api/jobs",
      "/api/employer-inquiries",
      "/api/candidates",
      "/api/admin/metrics"
    ]
  });
});
registerRoutes(httpServer, app);
app.use((req, res) => {
  res.status(404).json({
    message: `API route not found: ${req.method} ${req.url}`,
    path: req.url
  });
});
app.use((err, _req, res, _next) => {
  console.error("Vercel Serverless Error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "production" ? void 0 : String(err)
  });
});
var vercel_entry_default = app;
export {
  vercel_entry_default as default
};
