import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ==========================================
// 1. USERS & ROLES
// ==========================================
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull().default("Administrator"),
  role: text("role").notNull().default("recruiter"), // 'super_admin' | 'admin' | 'recruiter' | 'content_manager'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// ==========================================
// 2. EMPLOYER INQUIRIES & WORKFORCE REQUESTS
// ==========================================
export const employerInquiries = pgTable("employer_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  referenceNo: text("reference_no").notNull().unique(), // e.g. REQ-2026-89421
  companyName: text("company_name").notNull(),
  contactPerson: text("contact_person").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  website: text("website"),
  industry: text("industry").notNull(),
  jobTitle: text("job_title").notNull(),
  employeeCount: integer("employee_count").notNull().default(1),
  employmentType: text("employment_type").notNull(), // 'Permanent' | 'Contract' | 'Bulk / Volume' | 'Executive Search' | 'Outsourcing'
  experienceRequired: text("experience_required").notNull(),
  skillsRequired: text("skills_required").notNull(),
  jobLocation: text("job_location").notNull(),
  workMode: text("work_mode").notNull(), // 'On-site' | 'Hybrid' | 'Remote'
  joiningTimeline: text("joining_timeline").notNull(), // 'Immediate (15 days)' | '30 Days' | '45-60 Days' | 'Flexible'
  jobDescription: text("job_description").notNull(),
  additionalRequirements: text("additional_requirements"),
  status: text("status").notNull().default("new"), // 'new' | 'in_review' | 'assigned' | 'fulfilled' | 'closed'
  assignedRecruiter: text("assigned_recruiter"),
  internalNotes: text("internal_notes"),
  consentGiven: boolean("consent_given").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertEmployerInquirySchema = createInsertSchema(employerInquiries, {
  email: z.string().email("Please provide a valid business email address"),
  companyName: z.string().min(2, "Company name is required"),
  contactPerson: z.string().min(2, "Contact person name is required"),
  phone: z.string().min(8, "Valid contact number is required"),
  jobTitle: z.string().min(2, "Job title is required"),
  employeeCount: z.coerce.number().min(1, "At least 1 position required"),
  jobDescription: z.string().min(20, "Please provide a detailed job description (min 20 characters)"),
  consentGiven: z.boolean().refine(val => val === true, "Consent to process workforce data is required"),
}).omit({
  id: true,
  referenceNo: true,
  status: true,
  assignedRecruiter: true,
  internalNotes: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertEmployerInquiry = z.infer<typeof insertEmployerInquirySchema>;
export type EmployerInquiry = typeof employerInquiries.$inferSelect;

// ==========================================
// 3. JOB VACANCIES & OPENINGS
// ==========================================
export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobCode: text("job_code").notNull().unique(), // e.g. IITC-JOB-1042
  title: text("title").notNull(),
  clientName: text("client_name").notNull().default("Confidential Enterprise Client"),
  department: text("department").notNull(),
  industry: text("industry").notNull(),
  category: text("category").notNull(), // 'White-Collar' | 'Blue-Collar & Industrial' | 'Service & Support' | 'Specialized Professional'
  location: text("location").notNull(),
  workMode: text("work_mode").notNull(), // 'On-site' | 'Hybrid' | 'Remote'
  employmentType: text("employment_type").notNull(), // 'Full-Time Permanent' | 'Contract Staffing' | 'Direct Hire'
  experienceLevel: text("experience_level").notNull(), // '1-3 Years' | '3-6 Years' | '6-10 Years' | '10+ Years'
  salaryRange: text("salary_range").default("Competitive / As per Industry Standards"),
  description: text("description").notNull(),
  responsibilities: text("responsibilities").notNull(), // JSON or newline-separated string
  requirements: text("requirements").notNull(), // JSON or newline-separated string
  skills: text("skills").notNull(), // comma-separated or JSON
  status: text("status").notNull().default("published"), // 'published' | 'draft' | 'closed'
  positionsCount: integer("positions_count").default(1),
  applicationDeadline: text("application_deadline"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertJobSchema = createInsertSchema(jobs, {
  title: z.string().min(2, "Job title is required"),
  department: z.string().min(2, "Department is required"),
  industry: z.string().min(2, "Industry is required"),
  category: z.string().min(2, "Workforce category is required"),
  location: z.string().min(2, "Location is required"),
  description: z.string().min(10, "Job description must be at least 10 characters"),
  requirements: z.string().min(5, "Job requirements are required"),
  skills: z.string().min(2, "Key skills are required"),
}).omit({
  id: true,
  jobCode: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

// ==========================================
// 4. CANDIDATE PROFILES & APPLICATIONS
// ==========================================
export const candidateApplications = pgTable("candidate_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationNo: text("application_no").notNull().unique(), // e.g. CAND-2026-58201
  jobId: text("job_id"), // Optional: associated job posting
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
  preferredCategory: text("preferred_category").notNull(), // 'White-Collar' | 'Blue-Collar & Industrial' | 'Service & Support' | 'Specialized Professional'
  employmentPreference: text("employment_preference").notNull(), // 'Permanent' | 'Contract' | 'Any'
  resumeFileName: text("resume_file_name"),
  resumeUrl: text("resume_url"),
  linkedInUrl: text("linkedin_url"),
  noticePeriod: text("notice_period"), // 'Immediate' | '15 Days' | '30 Days' | '60+ Days'
  expectedSalary: text("expected_salary"),
  status: text("status").notNull().default("new"), // 'new' | 'screening' | 'shortlisted' | 'interview' | 'selected' | 'archived'
  recruiterNotes: text("recruiter_notes"),
  assignedRecruiter: text("assigned_recruiter"),
  privacyConsent: boolean("privacy_consent").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertCandidateApplicationSchema = createInsertSchema(candidateApplications, {
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(8, "Valid phone number is required"),
  currentLocation: z.string().min(2, "Current location is required"),
  qualification: z.string().min(2, "Highest qualification is required"),
  experienceYears: z.string().min(1, "Experience level is required"),
  currentDesignation: z.string().min(2, "Current designation is required"),
  skills: z.string().min(2, "Key skills are required"),
  privacyConsent: z.boolean().refine(val => val === true, "Privacy policy consent is required"),
}).omit({
  id: true,
  applicationNo: true,
  status: true,
  recruiterNotes: true,
  assignedRecruiter: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCandidateApplication = z.infer<typeof insertCandidateApplicationSchema>;
export type CandidateApplication = typeof candidateApplications.$inferSelect;
