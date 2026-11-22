import { 
  type User, type InsertUser,
  type EmployerInquiry, type InsertEmployerInquiry,
  type Job, type InsertJob,
  type CandidateApplication, type InsertCandidateApplication
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users / Auth
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Employer Inquiries
  createEmployerInquiry(inquiry: InsertEmployerInquiry): Promise<EmployerInquiry>;
  getEmployerInquiry(id: string): Promise<EmployerInquiry | undefined>;
  getEmployerInquiryByRef(refNo: string): Promise<EmployerInquiry | undefined>;
  listEmployerInquiries(status?: string, search?: string): Promise<EmployerInquiry[]>;
  updateEmployerInquiry(id: string, updates: Partial<EmployerInquiry>): Promise<EmployerInquiry | undefined>;

  // Jobs
  createJob(job: InsertJob): Promise<Job>;
  getJob(id: string): Promise<Job | undefined>;
  getJobByCode(code: string): Promise<Job | undefined>;
  listJobs(filters?: {
    search?: string;
    location?: string;
    industry?: string;
    category?: string;
    workMode?: string;
    employmentType?: string;
    status?: string;
  }): Promise<Job[]>;
  updateJob(id: string, updates: Partial<Job>): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;

  // Candidate Applications
  createCandidateApplication(application: InsertCandidateApplication): Promise<CandidateApplication>;
  getCandidateApplication(id: string): Promise<CandidateApplication | undefined>;
  getCandidateApplicationByNo(appNo: string): Promise<CandidateApplication | undefined>;
  listCandidateApplications(status?: string, search?: string, jobId?: string): Promise<CandidateApplication[]>;
  updateCandidateApplication(id: string, updates: Partial<CandidateApplication>): Promise<CandidateApplication | undefined>;

  // Dashboard Metrics
  getDashboardMetrics(): Promise<{
    totalInquiries: number;
    newInquiries: number;
    activeJobs: number;
    totalApplications: number;
    shortlistedCandidates: number;
    interviewStage: number;
    fulfilledRequests: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private employerInquiries: Map<string, EmployerInquiry>;
  private jobs: Map<string, Job>;
  private candidateApplications: Map<string, CandidateApplication>;

  constructor() {
    this.users = new Map();
    this.employerInquiries = new Map();
    this.jobs = new Map();
    this.candidateApplications = new Map();

    this.seedInitialData();
  }

  private seedInitialData() {
    // 1. Seed Admin User
    const adminUser: User = {
      id: "admin-1",
      username: "admin",
      password: "adminpassword123", // For development authentication
      fullName: "Lead Recruiter Admin",
      role: "super_admin",
      createdAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    // 2. Seed Realistic Verified Job Openings
    const initialJobs: Job[] = [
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
        salaryRange: "₹24,00,000 - ₹34,00,000 PA",
        description: "Seeking an experienced Cloud Architect to manage enterprise multi-cloud migrations, Kubernetes container orchestration, and automated CI/CD infrastructures for high-throughput transactional environments.",
        responsibilities: "• Design resilient architectures across AWS and Azure environments.\n• Establish automated CI/CD delivery pipelines with Terraform and GitHub Actions.\n• Implement Zero-Trust infrastructure security, observability, and cost governance.\n• Collaborate directly with software engineering teams on microservices deployment.",
        requirements: "• Proven 6+ years in cloud infrastructure and DevOps engineering.\n• Hands-on mastery of Kubernetes, Docker, Terraform, and Linux administration.\n• Relevant cloud certifications (AWS Solutions Architect / Azure Expert) preferred.\n• Excellent communication and stakeholder alignment skills.",
        skills: "AWS, Azure, Kubernetes, Terraform, Docker, CI/CD, Linux, Python",
        status: "published",
        positionsCount: 4,
        applicationDeadline: "31-Dec-2026",
        createdAt: new Date(Date.now() - 3 * 86400000),
        updatedAt: new Date(),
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
        salaryRange: "₹4,80,000 - ₹7,20,000 PA + Overtime & Production Incentives",
        description: "Responsible for routine preventive maintenance, rapid electrical troubleshooting, and upkeep of automated CNC machines, PLC controllers, and high-voltage factory power distribution systems.",
        responsibilities: "• Inspect, test, and repair electrical control panels, drives, and sensor networks.\n• Diagnose PLC faults (Siemens / Allen-Bradley) on automated assembly lines.\n• Maintain safety protocols and adherence to ISO & OHSAS industrial workplace standards.\n• Document machinery maintenance logs and manage replacement spare parts inventory.",
        requirements: "• Diploma or ITI in Electrical / Electronics Engineering.\n• 3+ years hands-on experience in manufacturing plant electrical maintenance.\n• Strong understanding of electrical schematics, relay logic, and industrial safety compliance.\n• Willingness to support rotational plant shifts.",
        skills: "PLC Troubleshooting, Industrial Wiring, CNC Machinery, Electrical Safety, Preventive Maintenance",
        status: "published",
        positionsCount: 6,
        applicationDeadline: "15-Jan-2027",
        createdAt: new Date(Date.now() - 5 * 86400000),
        updatedAt: new Date(),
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
        salaryRange: "₹16,00,000 - ₹22,00,000 PA",
        description: "Lead comprehensive risk evaluation, audit reporting, and regulatory adherence monitoring for retail banking and asset management operations in accordance with RBI statutory guidelines.",
        responsibilities: "• Conduct periodic operational risk assessments and internal control evaluations.\n• Monitor compliance with statutory norms, AML (Anti-Money Laundering), and data regulations.\n• Prepare risk registers, governance metrics, and executive board audit summaries.\n• Liaise with internal audit, legal teams, and regulatory supervisors.",
        requirements: "• Master's in Finance / CA / MBA (Finance) or relevant professional credentials.\n• 4+ years of relevant experience in BFSI risk management or compliance advisory.\n• Deep knowledge of Indian financial regulatory frameworks and operational risk modeling.\n• Strong analytical mindset and high attention to detail.",
        skills: "Risk Management, Regulatory Compliance, AML, Internal Audit, RBI Guidelines, Financial Modeling",
        status: "published",
        positionsCount: 2,
        applicationDeadline: "20-Jan-2027",
        createdAt: new Date(Date.now() - 2 * 86400000),
        updatedAt: new Date(),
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
        salaryRange: "₹8,00,000 - ₹12,00,000 PA",
        description: "Oversee operational workflow coordination, corporate client communication, and service quality delivery across multi-channel B2B service delivery operations.",
        responsibilities: "• Manage escalations and deliver timely resolution for corporate accounts.\n• Track operational service-level agreements (SLAs) and client satisfaction scores (CSAT).\n• Train and supervise junior support coordinators on standard operating procedures.\n• Prepare weekly operations review decks for leadership.",
        requirements: "• Bachelor’s degree in Business, Communications, or related discipline.\n• 3+ years experience in corporate customer success or operations management.\n• Exceptional verbal and written English communication skills.\n• Proficiency in CRM suites (Salesforce/HubSpot) and operational reporting.",
        skills: "Client Management, Operations Coordination, SLA Monitoring, CRM, Problem Resolution",
        status: "published",
        positionsCount: 3,
        applicationDeadline: "10-Jan-2027",
        createdAt: new Date(Date.now() - 4 * 86400000),
        updatedAt: new Date(),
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
        salaryRange: "₹4,20,000 - ₹6,00,000 PA",
        description: "Supervise daily dispatch operations, inventory audits, inward-outward material movements, and lead a team of warehouse floor operators and material handlers.",
        responsibilities: "• Ensure timely receipt, bin allocation, and dispatch of fulfillment orders.\n• Monitor automated warehouse management system (WMS) updates and cycle counts.\n• Enforce strict workplace safety, forklift operation regulations, and dispatch accuracy.\n• Supervise shift workers and coordinate with fleet transport drivers.",
        requirements: "• Any Graduate / Logistics Certification / Diploma.\n• 3+ years experience in modern distribution center or warehouse management.\n• Practical experience with barcode scanning systems, ERP, and WMS software.\n• Strong team coordination and physical inventory control capability.",
        skills: "Warehouse Management, Inventory Control, WMS, Logistics, Team Supervision, Material Handling",
        status: "published",
        positionsCount: 5,
        applicationDeadline: "25-Jan-2027",
        createdAt: new Date(Date.now() - 6 * 86400000),
        updatedAt: new Date(),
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
        salaryRange: "₹10,00,000 - ₹15,00,000 PA",
        description: "Coordinate on-site structural execution, contractor supervision, material testing, and timeline adherence for commercial and industrial infrastructure projects.",
        responsibilities: "• Supervise daily site civil construction activities according to approved engineering drawings.\n• Coordinate with sub-contractors, structural consultants, and safety inspectors.\n• Verify quality of concrete, rebar, and materials against IS codes.\n• Track project milestones and report daily progress to project directors.",
        requirements: "• B.Tech / B.E. in Civil Engineering.\n• 5+ years of active site execution experience on commercial or industrial projects.\n• Sound knowledge of AutoCAD, project scheduling, and site safety management.",
        skills: "Civil Site Supervision, Structural Engineering, AutoCAD, Vendor Management, Quality Assurance",
        status: "published",
        positionsCount: 2,
        applicationDeadline: "05-Feb-2027",
        createdAt: new Date(Date.now() - 1 * 86400000),
        updatedAt: new Date(),
      }
    ];

    initialJobs.forEach(j => this.jobs.set(j.id, j));

    // 3. Seed Sample Employer Inquiries (for Admin realism)
    const initialInquiries: EmployerInquiry[] = [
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
        createdAt: new Date(Date.now() - 2 * 86400000),
        updatedAt: new Date(),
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
        createdAt: new Date(Date.now() - 1 * 86400000),
        updatedAt: new Date(),
      }
    ];

    initialInquiries.forEach(inq => this.employerInquiries.set(inq.id, inq));

    // 4. Seed Sample Candidate Applications
    const initialCandidates: CandidateApplication[] = [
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
        expectedSalary: "₹28 LPA",
        status: "shortlisted",
        recruiterNotes: "Strong background in Kubernetes and infrastructure-as-code. Recommended for technical interview.",
        assignedRecruiter: "Arun Varma",
        privacyConsent: true,
        createdAt: new Date(Date.now() - 3 * 86400000),
        updatedAt: new Date(),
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
        expectedSalary: "₹5.5 LPA",
        status: "interview",
        recruiterNotes: "Interview scheduled with Apex Industrial plant manager on Tuesday 11:00 AM.",
        assignedRecruiter: "Kavita Rao",
        privacyConsent: true,
        createdAt: new Date(Date.now() - 2 * 86400000),
        updatedAt: new Date(),
      }
    ];

    initialCandidates.forEach(cand => this.candidateApplications.set(cand.id, cand));
  }

  // --- Users ---
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role || "recruiter",
      fullName: insertUser.fullName || "User",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // --- Employer Inquiries ---
  async createEmployerInquiry(inquiry: InsertEmployerInquiry): Promise<EmployerInquiry> {
    const id = randomUUID();
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const referenceNo = `REQ-2026-${randomDigits}`;
    
    const record: EmployerInquiry = {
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
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.employerInquiries.set(id, record);
    return record;
  }

  async getEmployerInquiry(id: string): Promise<EmployerInquiry | undefined> {
    return this.employerInquiries.get(id);
  }

  async getEmployerInquiryByRef(refNo: string): Promise<EmployerInquiry | undefined> {
    return Array.from(this.employerInquiries.values()).find(
      inq => inq.referenceNo.toLowerCase() === refNo.toLowerCase().trim()
    );
  }

  async listEmployerInquiries(status?: string, search?: string): Promise<EmployerInquiry[]> {
    let list = Array.from(this.employerInquiries.values());
    if (status && status !== "all") {
      list = list.filter(i => i.status === status);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(i => 
        i.companyName.toLowerCase().includes(q) ||
        i.contactPerson.toLowerCase().includes(q) ||
        i.referenceNo.toLowerCase().includes(q) ||
        i.jobTitle.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async updateEmployerInquiry(id: string, updates: Partial<EmployerInquiry>): Promise<EmployerInquiry | undefined> {
    const existing = this.employerInquiries.get(id);
    if (!existing) return undefined;
    const updated: EmployerInquiry = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.employerInquiries.set(id, updated);
    return updated;
  }

  // --- Jobs ---
  async createJob(job: InsertJob): Promise<Job> {
    const id = randomUUID();
    const randomCode = Math.floor(100 + Math.random() * 900);
    const jobCode = `IITC-JOB-${randomCode}`;

    const record: Job = {
      ...job,
      id,
      jobCode,
      clientName: job.clientName || "Confidential Enterprise Client",
      salaryRange: job.salaryRange || "Competitive / Industry Standard",
      positionsCount: job.positionsCount || 1,
      applicationDeadline: job.applicationDeadline || null,
      status: job.status || "published",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.jobs.set(id, record);
    return record;
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async getJobByCode(code: string): Promise<Job | undefined> {
    return Array.from(this.jobs.values()).find(
      j => j.jobCode.toLowerCase() === code.toLowerCase().trim()
    );
  }

  async listJobs(filters?: {
    search?: string;
    location?: string;
    industry?: string;
    category?: string;
    workMode?: string;
    employmentType?: string;
    status?: string;
  }): Promise<Job[]> {
    let list = Array.from(this.jobs.values());

    if (filters?.status && filters.status !== "all") {
      list = list.filter(j => j.status === filters.status);
    }
    if (filters?.industry && filters.industry !== "all") {
      list = list.filter(j => j.industry.toLowerCase() === filters.industry?.toLowerCase());
    }
    if (filters?.category && filters.category !== "all") {
      list = list.filter(j => j.category.toLowerCase() === filters.category?.toLowerCase());
    }
    if (filters?.workMode && filters.workMode !== "all") {
      list = list.filter(j => j.workMode.toLowerCase() === filters.workMode?.toLowerCase());
    }
    if (filters?.employmentType && filters.employmentType !== "all") {
      list = list.filter(j => j.employmentType.toLowerCase() === filters.employmentType?.toLowerCase());
    }
    if (filters?.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(j => 
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.skills.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.jobCode.toLowerCase().includes(q)
      );
    }

    return list.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async updateJob(id: string, updates: Partial<Job>): Promise<Job | undefined> {
    const existing = this.jobs.get(id);
    if (!existing) return undefined;
    const updated: Job = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.jobs.set(id, updated);
    return updated;
  }

  async deleteJob(id: string): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // --- Candidate Applications ---
  async createCandidateApplication(application: InsertCandidateApplication): Promise<CandidateApplication> {
    const id = randomUUID();
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const applicationNo = `CAND-2026-${randomDigits}`;

    const record: CandidateApplication = {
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
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.candidateApplications.set(id, record);
    return record;
  }

  async getCandidateApplication(id: string): Promise<CandidateApplication | undefined> {
    return this.candidateApplications.get(id);
  }

  async getCandidateApplicationByNo(appNo: string): Promise<CandidateApplication | undefined> {
    return Array.from(this.candidateApplications.values()).find(
      c => c.applicationNo.toLowerCase() === appNo.toLowerCase().trim()
    );
  }

  async listCandidateApplications(status?: string, search?: string, jobId?: string): Promise<CandidateApplication[]> {
    let list = Array.from(this.candidateApplications.values());

    if (status && status !== "all") {
      list = list.filter(c => c.status === status);
    }
    if (jobId && jobId !== "all") {
      list = list.filter(c => c.jobId === jobId);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(c => 
        c.fullName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.applicationNo.toLowerCase().includes(q) ||
        c.skills.toLowerCase().includes(q) ||
        c.currentDesignation.toLowerCase().includes(q)
      );
    }

    return list.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async updateCandidateApplication(id: string, updates: Partial<CandidateApplication>): Promise<CandidateApplication | undefined> {
    const existing = this.candidateApplications.get(id);
    if (!existing) return undefined;
    const updated: CandidateApplication = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.candidateApplications.set(id, updated);
    return updated;
  }

  // --- Dashboard Metrics ---
  async getDashboardMetrics(): Promise<{
    totalInquiries: number;
    newInquiries: number;
    activeJobs: number;
    totalApplications: number;
    shortlistedCandidates: number;
    interviewStage: number;
    fulfilledRequests: number;
  }> {
    const inquiries = Array.from(this.employerInquiries.values());
    const candidates = Array.from(this.candidateApplications.values());
    const jobsList = Array.from(this.jobs.values());

    return {
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter(i => i.status === "new").length,
      activeJobs: jobsList.filter(j => j.status === "published").length,
      totalApplications: candidates.length,
      shortlistedCandidates: candidates.filter(c => c.status === "shortlisted").length,
      interviewStage: candidates.filter(c => c.status === "interview").length,
      fulfilledRequests: inquiries.filter(i => i.status === "fulfilled").length,
    };
  }
}

export const storage = new MemStorage();
