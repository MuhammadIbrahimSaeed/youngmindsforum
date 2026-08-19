import express from "express";
import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { randomUUID } from "crypto";
import path from "path";
import fs from "fs";
import multer from "multer";
import { storage } from "./storage";
import { insertProgramSchema, insertEventSchema, insertPartnerSchema, insertTeamMemberSchema, insertImpactStatSchema } from "@shared/schema";
import { z } from "zod";
import rateLimit from "express-rate-limit";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function serveWithOgTags(req: Request, res: Response, ogTitle: string, ogDescription: string): Promise<void> {
  const ogUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

  const isDev = process.env.NODE_ENV !== "production";
  const htmlPath = isDev
    ? path.resolve(process.cwd(), "client", "index.html")
    : path.resolve(__dirname, "public", "index.html");

  let html: string;
  try {
    html = await fs.promises.readFile(htmlPath, "utf-8");
  } catch {
    res.status(500).send("Could not read HTML template");
    return;
  }

  const t = escapeHtml(ogTitle);
  const d = escapeHtml(ogDescription);
  const u = escapeHtml(ogUrl);

  html = html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/<meta\s+property="og:title"[^>]*>/g, `<meta property="og:title" content="${t}" />`)
    .replace(/<meta\s+property="og:description"[^>]*>/g, `<meta property="og:description" content="${d}" />`)
    .replace(/<meta\s+property="og:type"[^>]*>/g, `<meta property="og:type" content="website" />`)
    .replace(/<meta\s+name="twitter:card"[^>]*>/g, `<meta name="twitter:card" content="summary" />`)
    .replace(/<meta\s+name="twitter:title"[^>]*>/g, `<meta name="twitter:title" content="${t}" />`)
    .replace(/<meta\s+name="twitter:description"[^>]*>/g, `<meta name="twitter:description" content="${d}" />`);

  const ogUrlTag = `<meta property="og:url" content="${u}" />`;
  if (!html.includes('property="og:url"')) {
    html = html.replace("</head>", `    ${ogUrlTag}\n  </head>`);
  } else {
    html = html.replace(/<meta\s+property="og:url"[^>]*>/g, ogUrlTag);
  }

  res.status(200).set({ "Content-Type": "text/html" }).end(html);
}

// Gallery files are always written to client/public/gallery so they are:
//   - served by Vite middleware in development (serves client/public/ as static root)
//   - served by the /gallery express.static route added below in production
const galleryBase = path.join(process.cwd(), "client", "public", "gallery");

const multerStorage = multer.diskStorage({
  destination: (req, _file, cb) => {
    // eventId is passed as ?eventId=<id> query param; use as subfolder
    const eventId = req.query.eventId ? String(req.query.eventId).replace(/[^a-z0-9_-]/gi, "") : "misc";
    const dest = path.join(galleryBase, eventId);
    fs.mkdirSync(dest, { recursive: true });
    cb(null, dest);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
    cb(null, `${randomUUID()}${ext}`);
  },
});
const upload = multer({
  storage: multerStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const mimeOk = /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype);
    const extOk = /\.(jpe?g|png|webp|gif)$/i.test(file.originalname);
    cb(null, mimeOk && extOk);
  },
});

const formSubmissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many submissions. Please try again in an hour." },
});

const activeSessions = new Map<string, number>();
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

function cleanupSessions() {
  const now = Date.now();
  for (const [token, expiry] of activeSessions) {
    if (now > expiry) activeSessions.delete(token);
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.headers["x-admin-token"] as string | undefined;
  if (!token || !activeSessions.has(token) || Date.now() > activeSessions.get(token)!) {
    if (token) activeSessions.delete(token);
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Public endpoints

  app.get("/api/programs", async (_req, res) => {
    const data = await storage.getPrograms();
    res.json(data);
  });

  app.get("/api/programs/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid id" });
    const data = await storage.getProgramById(id);
    if (!data) return res.status(404).json({ message: "Program not found" });
    res.json(data);
  });

  app.get("/api/events", async (_req, res) => {
    const data = await storage.getEvents();
    res.json(data);
  });

  app.get("/api/partners", async (_req, res) => {
    const data = await storage.getPartners();
    res.json(data);
  });

  app.get("/api/team", async (_req, res) => {
    const data = await storage.getTeamMembers();
    res.json(data);
  });

  app.get("/api/impact-stats", async (_req, res) => {
    const data = await storage.getImpactStats();
    res.json(data);
  });

  // Public: form submissions
  const submissionSchema = z.object({
    type: z.enum(["join_community", "program_application", "partner", "book_training", "event_registration"]),
    data: z.record(z.unknown()),
  });

  app.post("/api/submissions", formSubmissionLimiter, async (req, res) => {
    const parsed = submissionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const submission = await storage.createFormSubmission({
      type: parsed.data.type,
      data: parsed.data.data,
      submittedAt: new Date().toISOString(),
    });
    res.json(submission);
  });

  app.get("/api/submissions", requireAdmin, async (_req, res) => {
    const data = await storage.getFormSubmissions();
    res.json(data);
  });

  // Serve uploaded gallery photos from client/public/gallery in both dev and prod.
  // In production, serveStatic serves server/public; this route intercepts /gallery/* first.
  app.use("/gallery", express.static(galleryBase));

  // Admin: file upload for gallery photos
  // Pass ?eventId=<id> to organise into client/public/gallery/<eventId>/<uuid>.<ext>
  app.post("/api/admin/upload", requireAdmin, upload.single("file"), (req: Request & { file?: Express.Multer.File }, res: Response) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded or unsupported type (jpeg, png, webp, gif only)" });
    const eventId = req.query.eventId ? String(req.query.eventId).replace(/[^a-z0-9_-]/gi, "") : "misc";
    res.json({ url: `/gallery/${eventId}/${req.file.filename}` });
  });

  // Admin login — issues a short-lived session token, never returns the password
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword || password !== adminPassword) {
      return res.status(401).json({ message: "Invalid password" });
    }
    cleanupSessions();
    const token = randomUUID();
    activeSessions.set(token, Date.now() + SESSION_TTL_MS);
    res.json({ token });
  });

  const reorderSchema = z.object({ ids: z.array(z.number().int()) });

  // Admin: Programs CRUD
  app.post("/api/admin/programs", requireAdmin, async (req, res) => {
    const parsed = insertProgramSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.createProgram(parsed.data);
    res.json(data);
  });

  app.patch("/api/admin/programs/reorder", requireAdmin, async (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    await storage.reorderPrograms(parsed.data.ids);
    res.json({ success: true });
  });

  app.patch("/api/admin/programs/:id", requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id);
    const parsed = insertProgramSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.updateProgram(id, parsed.data);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.delete("/api/admin/programs/:id", requireAdmin, async (req, res) => {
    await storage.deleteProgram(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Admin: Events CRUD
  app.post("/api/admin/events", requireAdmin, async (req, res) => {
    const parsed = insertEventSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.createEvent(parsed.data);
    res.json(data);
  });

  app.patch("/api/admin/events/reorder", requireAdmin, async (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    await storage.reorderEvents(parsed.data.ids);
    res.json({ success: true });
  });

  app.patch("/api/admin/events/:id", requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id);
    const parsed = insertEventSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.updateEvent(id, parsed.data);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.delete("/api/admin/events/:id", requireAdmin, async (req, res) => {
    await storage.deleteEvent(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Admin: Partners CRUD
  app.post("/api/admin/partners", requireAdmin, async (req, res) => {
    const parsed = insertPartnerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.createPartner(parsed.data);
    res.json(data);
  });

  app.patch("/api/admin/partners/reorder", requireAdmin, async (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    await storage.reorderPartners(parsed.data.ids);
    res.json({ success: true });
  });

  app.patch("/api/admin/partners/:id", requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id);
    const parsed = insertPartnerSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.updatePartner(id, parsed.data);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.delete("/api/admin/partners/:id", requireAdmin, async (req, res) => {
    await storage.deletePartner(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Admin: Team CRUD
  app.post("/api/admin/team", requireAdmin, async (req, res) => {
    const parsed = insertTeamMemberSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.createTeamMember(parsed.data);
    res.json(data);
  });

  app.patch("/api/admin/team/reorder", requireAdmin, async (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    await storage.reorderTeamMembers(parsed.data.ids);
    res.json({ success: true });
  });

  app.patch("/api/admin/team/:id", requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id);
    const parsed = insertTeamMemberSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.updateTeamMember(id, parsed.data);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.delete("/api/admin/team/:id", requireAdmin, async (req, res) => {
    await storage.deleteTeamMember(parseInt(req.params.id));
    res.json({ success: true });
  });

  // Admin: Impact Stats CRUD
  app.post("/api/admin/impact-stats", requireAdmin, async (req, res) => {
    const parsed = insertImpactStatSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.createImpactStat(parsed.data);
    res.json(data);
  });

  app.patch("/api/admin/impact-stats/reorder", requireAdmin, async (req, res) => {
    const parsed = reorderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    await storage.reorderImpactStats(parsed.data.ids);
    res.json({ success: true });
  });

  app.patch("/api/admin/impact-stats/:id", requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id);
    const parsed = insertImpactStatSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const data = await storage.updateImpactStat(id, parsed.data);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  });

  app.delete("/api/admin/impact-stats/:id", requireAdmin, async (req, res) => {
    await storage.deleteImpactStat(parseInt(req.params.id));
    res.json({ success: true });
  });

  const CRAWLER_UA_RE = /LinkedInBot|WhatsApp|facebookexternalhit|Twitterbot|Slackbot|Discordbot|TelegramBot|Googlebot|bingbot|Applebot|Pinterestbot|redditbot|curl|python-requests/i;

  app.get("/programs/:id", async (req, res, next) => {
    const ua = req.headers["user-agent"] ?? "";
    const isCrawler = CRAWLER_UA_RE.test(ua);
    if (!isCrawler) return next();

    const id = parseInt(req.params.id);
    if (isNaN(id)) return next();
    try {
      const program = await storage.getProgramById(id);
      if (!program) return next();
      const ogTitle = `${program.name} — Young Minds Forum`;
      const ogDescription = program.description ?? "Explore this program from Young Minds Forum.";
      await serveWithOgTags(req, res, ogTitle, ogDescription);
    } catch {
      next();
    }
  });

  return httpServer;
}
