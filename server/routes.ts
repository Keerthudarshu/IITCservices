import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertEmployerInquirySchema, 
  insertCandidateApplicationSchema, 
  insertJobSchema 
} from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // ==========================================
  // JOBS PUBLIC & ADMIN ENDPOINTS
  // ==========================================
  
  // List jobs with multi-filter search
  app.get("/api/jobs", async (req: Request, res: Response) => {
    try {
      const { search, location, industry, category, workMode, employmentType, status } = req.query;
      const jobs = await storage.listJobs({
        search: search as string,
        location: location as string,
        industry: industry as string,
        category: category as string,
        workMode: workMode as string,
        employmentType: employmentType as string,
        status: (status as string) || "published",
      });
      res.json(jobs);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to fetch jobs", error: err.message });
    }
  });

  // Get single job by ID or Code
  app.get("/api/jobs/:id", async (req: Request, res: Response) => {
    try {
      const job = await storage.getJob(req.params.id) || await storage.getJobByCode(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Job vacancy not found" });
      }
      res.json(job);
    } catch (err: any) {
      res.status(500).json({ message: "Error fetching job", error: err.message });
    }
  });

  // Admin create job
  app.post("/api/jobs", async (req: Request, res: Response) => {
    try {
      const parsed = insertJobSchema.safeParse(req.body);
      if (!parsed.success) {
        const validationError = fromZodError(parsed.error);
        return res.status(400).json({ message: validationError.message });
      }
      const newJob = await storage.createJob(parsed.data);
      res.status(201).json(newJob);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to create job opening", error: err.message });
    }
  });

  // Admin update job
  app.patch("/api/jobs/:id", async (req: Request, res: Response) => {
    try {
      const updated = await storage.updateJob(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to update job", error: err.message });
    }
  });

  // Admin delete job
  app.delete("/api/jobs/:id", async (req: Request, res: Response) => {
    try {
      const success = await storage.deleteJob(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json({ success: true, message: "Job successfully removed" });
    } catch (err: any) {
      res.status(500).json({ message: "Failed to delete job", error: err.message });
    }
  });

  // ==========================================
  // EMPLOYER WORKFORCE INQUIRIES
  // ==========================================

  // Submit employer workforce inquiry
  app.post("/api/employer-inquiries", async (req: Request, res: Response) => {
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
        inquiry,
      });
    } catch (err: any) {
      res.status(500).json({ message: "Failed to submit workforce requirement", error: err.message });
    }
  });

  // Admin list inquiries
  app.get("/api/employer-inquiries", async (req: Request, res: Response) => {
    try {
      const { status, search } = req.query;
      const list = await storage.listEmployerInquiries(status as string, search as string);
      res.json(list);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to fetch employer inquiries", error: err.message });
    }
  });

  // Get single inquiry
  app.get("/api/employer-inquiries/:id", async (req: Request, res: Response) => {
    try {
      const inquiry = await storage.getEmployerInquiry(req.params.id) || await storage.getEmployerInquiryByRef(req.params.id);
      if (!inquiry) {
        return res.status(404).json({ message: "Inquiry not found" });
      }
      res.json(inquiry);
    } catch (err: any) {
      res.status(500).json({ message: "Error fetching inquiry", error: err.message });
    }
  });

  // Admin update inquiry (status, assignment, notes)
  app.patch("/api/employer-inquiries/:id", async (req: Request, res: Response) => {
    try {
      const updated = await storage.updateEmployerInquiry(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Inquiry not found" });
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to update inquiry", error: err.message });
    }
  });

  // ==========================================
  // CANDIDATE APPLICATIONS & REGISTRATIONS
  // ==========================================

  // Submit candidate profile / job application
  app.post("/api/candidates", async (req: Request, res: Response) => {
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
        application,
      });
    } catch (err: any) {
      res.status(500).json({ message: "Failed to submit candidate profile", error: err.message });
    }
  });

  // Admin list candidate applications
  app.get("/api/candidates", async (req: Request, res: Response) => {
    try {
      const { status, search, jobId } = req.query;
      const list = await storage.listCandidateApplications(status as string, search as string, jobId as string);
      res.json(list);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to fetch candidate applications", error: err.message });
    }
  });

  // Get single candidate application
  app.get("/api/candidates/:id", async (req: Request, res: Response) => {
    try {
      const candidate = await storage.getCandidateApplication(req.params.id) || await storage.getCandidateApplicationByNo(req.params.id);
      if (!candidate) {
        return res.status(404).json({ message: "Candidate application not found" });
      }
      res.json(candidate);
    } catch (err: any) {
      res.status(500).json({ message: "Error fetching candidate", error: err.message });
    }
  });

  // Admin update candidate status
  app.patch("/api/candidates/:id", async (req: Request, res: Response) => {
    try {
      const updated = await storage.updateCandidateApplication(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Candidate application not found" });
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to update candidate record", error: err.message });
    }
  });

  // ==========================================
  // ADMIN DASHBOARD METRICS & AUTH
  // ==========================================

  // Dashboard KPI metrics
  app.get("/api/admin/metrics", async (_req: Request, res: Response) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (err: any) {
      res.status(500).json({ message: "Failed to compute dashboard metrics", error: err.message });
    }
  });

  // Simple admin credentials check for portal
  app.post("/api/admin/login", async (req: Request, res: Response) => {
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
          role: user.role,
        }
      });
    } catch (err: any) {
      res.status(500).json({ message: "Login processing error", error: err.message });
    }
  });

  return httpServer;
}
