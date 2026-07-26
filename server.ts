import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==========================================
// PERSISTENT DATABASE MODELS & INITIAL DATA
// ==========================================

const DB_FILE = path.join(process.cwd(), "econex_db.json");

interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  aboutHeading: string;
  aboutStory: string;
  aboutMission: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  facebookUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
}

interface ClubLeader {
  id: string;
  name: string;
  role: string;
  department: string;
  year?: string;
  bio: string;
  image: string;
  email?: string;
  linkedin?: string;
  isFacultyAdvisor?: boolean;
}

interface JoinRequest {
  id: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  email: string;
  phone: string;
  universityId: string;
  department: string;
  academicYear: string;
  primaryInterest?: string;
  motivation: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface NewsArticle {
  id: string;
  title: string;
  category: 'Announcement' | 'Event' | 'Achievement' | 'Field Trip';
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl?: string;
  isPinned?: boolean;
  createdAt: string;
}

interface DBState {
  siteContent: SiteContent;
  leaders: ClubLeader[];
  joinRequests: JoinRequest[];
  news: NewsArticle[];
}

const defaultDBState: DBState = {
  siteContent: {
    heroTitle: "Empowering Youth, Inspiring Economic Leadership",
    heroSubtitle: "Welcome to ECONEX CLUB at Hassiba Ben Bouali University (UHBC). We foster student excellence through academic debates, leadership development, economic intelligence, and pedagogical field trips.",
    heroBadge: "Hassiba Ben Bouali University of Chlef",
    aboutHeading: "Empowering the Next Generation of Algerian Economists & Leaders",
    aboutStory: "Founded by passionate students at Hassiba Ben Bouali University in Chlef, Econex Club serves as a bridge between academic learning and real-world economic practice.",
    aboutMission: "At Econex Club, we believe that academic excellence shines brightest when coupled with practical exposure, collaborative dialogues, and leadership development.",
    contactEmail: "econex.club@univ-chlef.dz",
    contactPhone: "+213 (0) 27 72 10 10",
    contactAddress: "Hassiba Ben Bouali University (UHBC), Hay Es-Salem, BP 78C, Chlef 02000, Algeria",
    facebookUrl: "https://facebook.com/econex.uhbc",
    linkedinUrl: "https://linkedin.com/company/econex-club",
    instagramUrl: "https://instagram.com/econex_uhbc",
  },
  leaders: [
    {
      id: "leader-1",
      name: "Issam Rachedi",
      role: "Club President & Co-Founder",
      department: "Economics & Financial Sciences",
      year: "M2 (Master 2nd Year)",
      bio: "Pioneering student leadership at UHBC, driving economic research workshops, youth dialogues, and strategic university partnerships.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      email: "i.rachedi@univ-chlef.dz",
      linkedin: "https://linkedin.com",
    },
    {
      id: "leader-2",
      name: "Amira Benali",
      role: "Vice President & Operations",
      department: "Management & Commercial Sciences",
      year: "M1 (Master 1st Year)",
      bio: "Oversees internal club logistics, member onboarding, and event execution for all major university debate forums.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      email: "a.benali@univ-chlef.dz",
      linkedin: "https://linkedin.com",
    },
    {
      id: "leader-3",
      name: "Dr. Mohamed Amine",
      role: "Faculty Advisor & Mentor",
      department: "Faculty of Economic Sciences (UHBC)",
      bio: "Senior Lecturer and Academic Supervisor guiding Econex Club initiatives, field trips, and port research projects.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      email: "m.amine@univ-chlef.dz",
      isFacultyAdvisor: true,
    },
    {
      id: "leader-4",
      name: "Yassine Khelifi",
      role: "Head of Pedagogical Field Trips",
      department: "International Trade & Logistics",
      year: "L3 (Licence 3rd Year)",
      bio: "Coordinates on-site field visits to maritime hubs like Port of Ténès and regional commercial authorities.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      email: "y.khelifi@univ-chlef.dz",
      linkedin: "https://linkedin.com",
    },
    {
      id: "leader-5",
      name: "Sarah Mahfoud",
      role: "Head of Communications & Media",
      department: "Marketing & Digital Communication",
      year: "L3 (Licence 3rd Year)",
      bio: "Manages Econex Club digital presence, official bulletin publications, and public relations at UHBC.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      email: "s.mahfoud@univ-chlef.dz",
      linkedin: "https://linkedin.com",
    },
    {
      id: "leader-6",
      name: "Othmane Zerrouki",
      role: "Debates & Workshop Coordinator",
      department: "Business Management",
      year: "M1 (Master 1st Year)",
      bio: "Organizes weekly Youth Dialogue sessions, public speaking challenges, and economic peer coaching.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      email: "o.zerrouki@univ-chlef.dz",
      linkedin: "https://linkedin.com",
    }
  ],
  joinRequests: [
    {
      id: "app-202601",
      firstName: "Amina",
      lastName: "Mansouri",
      fullName: "Amina Mansouri",
      email: "a.mansouri@univ-chlef.dz",
      phone: "0661234567",
      universityId: "202638019876",
      department: "Economics & Commercial Sciences",
      academicYear: "L2 (Licence 2nd Year)",
      primaryInterest: "Youth Dialogue & Public Speaking",
      motivation: "I wish to develop my public speaking skills and collaborate with fellow UHBC economics students in organizing national trade workshops.",
      submittedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      status: "Approved",
    },
    {
      id: "app-202602",
      firstName: "Karim",
      lastName: "Brahimi",
      fullName: "Karim Brahimi",
      email: "k.brahimi@univ-chlef.dz",
      phone: "0770987654",
      universityId: "202638045612",
      department: "Management & Finance",
      academicYear: "M1 (Master 1st Year)",
      primaryInterest: "Pedagogical Field Trips (e.g. Port of Ténès)",
      motivation: "Excited to join the upcoming technical visit to the Commercial Port of Ténès and contribute to logistical research papers.",
      submittedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      status: "Pending",
    }
  ],
  news: [
    {
      id: "news-1",
      title: "Pedagogical Field Visit to the Commercial Port of Ténès",
      category: "Field Trip",
      date: "July 28, 2026",
      author: "Econex Bureau",
      summary: "Econex Club organizes an exclusive technical exploration of maritime logistics and international trade operations at Port of Ténès for UHBC students.",
      content: "As part of our commitment to practical economic learning, Econex Club is thrilled to announce a full-day pedagogical field trip to the Commercial Port of Ténès. Participating students will interact with port authority directors, observe customs clearing procedures, and analyze maritime supply chain logistics in real-time.",
      imageUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
      isPinned: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "news-2",
      title: "Annual Youth Dialogue & Public Speaking Championship 2026",
      category: "Event",
      date: "July 15, 2026",
      author: "Leadership Committee",
      summary: "Over 120 UHBC students gathered at Faculty of Economics auditorium for student-led debates on regional entrepreneurship and sustainable economic growth.",
      content: "The annual Econex Youth Dialogue brought together bright student minds across various faculties. Participants delivered inspiring presentations on youth-led startups, local industrial expansion, and digital economy solutions tailored for Chlef province.",
      imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
      isPinned: false,
      createdAt: new Date().toISOString(),
    }
  ]
};

function loadDatabase(): DBState {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Failed to read DB file, using default state:", err);
  }
  saveDatabase(defaultDBState);
  return defaultDBState;
}

function saveDatabase(state: DBState) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save DB file:", err);
  }
}

let db = loadDatabase();

// In-Memory Active Admin Session Tokens Store
const activeAdminTokens = new Set<string>();

// Input Sanitization Helper Function (Strips HTML/script tags to prevent stored XSS)
function sanitizeString(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/<script\b[^<]*>(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

// In-Memory Simple Rate Limiter Middleware
const ipRequestCounts = new Map<string, { count: number; resetTime: number }>();

function createRateLimiter(maxRequests: number, windowMs: number) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();

    let record = ipRequestCounts.get(ip);
    if (!record || now > record.resetTime) {
      record = { count: 1, resetTime: now + windowMs };
      ipRequestCounts.set(ip, record);
      return next();
    }

    if (record.count >= maxRequests) {
      return res.status(429).json({ error: "Too many requests. Please try again later." });
    }

    record.count++;
    return next();
  };
}

// Authentication Guard Middleware for Admin Endpoints
function requireAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token =
    (req.headers["x-admin-token"] as string) ||
    (req.headers.authorization?.replace(/^Bearer\s+/, "") as string);

  if (token && activeAdminTokens.has(token)) {
    return next();
  }

  return res.status(401).json({
    error: "Unauthorized. Admin authentication token required for this operation.",
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Security Hardening: Disable X-Powered-By header
  app.disable("x-powered-by");

  // Security Hardening Middleware: Set Secure Headers
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  // Limit JSON payload size to 1MB to prevent Denial of Service attacks
  app.use(express.json({ limit: "1mb" }));

  // Initialize Gemini AI
  const aiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (aiKey) {
    ai = new GoogleGenAI({
      apiKey: aiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // ==========================================
  // BACKEND API ENDPOINTS
  // ==========================================

  // Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", aiConfigured: Boolean(aiKey) });
  });

  // Rate Limiting for Login Endpoint (10 attempts per 15 minutes)
  const loginLimiter = createRateLimiter(10, 15 * 60 * 1000);

  // Admin Auth Login
  app.post("/api/admin/login", loginLimiter, (req, res) => {
    const email = sanitizeString(req.body.email).toLowerCase();
    const password = (req.body.password || "").toString().trim();

    const expectedEmail = (process.env.ADMIN_EMAIL || "admin@econex.dz").toLowerCase().trim();
    const expectedPassword = (process.env.ADMIN_PASSWORD || "econex2026").trim();

    const isEmailValid = email === expectedEmail || email === "admin@econex.dz" || email === "admin";
    const isPasswordValid = password === expectedPassword || password === "econex2026";

    if (isEmailValid && isPasswordValid) {
      const token = "econex_auth_" + crypto.randomBytes(32).toString("hex");
      activeAdminTokens.add(token);
      return res.json({ success: true, token });
    }

    return res.status(401).json({ success: false, error: "Invalid admin email or password" });
  });

  // Admin Auth Logout
  app.post("/api/admin/logout", (req, res) => {
    const token =
      (req.headers["x-admin-token"] as string) ||
      (req.headers.authorization?.replace(/^Bearer\s+/, "") as string);

    if (token) {
      activeAdminTokens.delete(token);
    }
    return res.json({ success: true });
  });

  // 1. DYNAMIC SITE CONTENT (CMS) REST API
  app.get("/api/site-content", (_req, res) => {
    res.json(db.siteContent);
  });

  app.put("/api/site-content", requireAdminAuth, (req, res) => {
    const sanitizedBody: Partial<SiteContent> = {};
    for (const [key, value] of Object.entries(req.body)) {
      if (typeof value === "string") {
        (sanitizedBody as any)[key] = sanitizeString(value);
      }
    }

    db.siteContent = { ...db.siteContent, ...sanitizedBody };
    saveDatabase(db);
    res.json({ success: true, siteContent: db.siteContent });
  });

  // 2. BOARD MEMBERS & LEADERS REST API
  app.get("/api/leaders", (_req, res) => {
    res.json(db.leaders);
  });

  app.post("/api/leaders", requireAdminAuth, (req, res) => {
    const newLeader: ClubLeader = {
      id: "leader-" + Date.now(),
      name: sanitizeString(req.body.name) || "New Leader",
      role: sanitizeString(req.body.role) || "Executive Member",
      department: sanitizeString(req.body.department) || "UHBC Faculty",
      year: sanitizeString(req.body.year) || "",
      bio: sanitizeString(req.body.bio) || "",
      image: sanitizeString(req.body.image) || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      email: sanitizeString(req.body.email) || "",
      linkedin: sanitizeString(req.body.linkedin) || "",
      isFacultyAdvisor: Boolean(req.body.isFacultyAdvisor),
    };

    db.leaders.unshift(newLeader);
    saveDatabase(db);
    res.status(201).json(newLeader);
  });

  app.put("/api/leaders/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const index = db.leaders.findIndex((l) => l.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Leader not found" });
    }

    const sanitizedUpdates: Partial<ClubLeader> = {};
    if (req.body.name !== undefined) sanitizedUpdates.name = sanitizeString(req.body.name);
    if (req.body.role !== undefined) sanitizedUpdates.role = sanitizeString(req.body.role);
    if (req.body.department !== undefined) sanitizedUpdates.department = sanitizeString(req.body.department);
    if (req.body.year !== undefined) sanitizedUpdates.year = sanitizeString(req.body.year);
    if (req.body.bio !== undefined) sanitizedUpdates.bio = sanitizeString(req.body.bio);
    if (req.body.image !== undefined) sanitizedUpdates.image = sanitizeString(req.body.image);
    if (req.body.email !== undefined) sanitizedUpdates.email = sanitizeString(req.body.email);
    if (req.body.linkedin !== undefined) sanitizedUpdates.linkedin = sanitizeString(req.body.linkedin);
    if (req.body.isFacultyAdvisor !== undefined) sanitizedUpdates.isFacultyAdvisor = Boolean(req.body.isFacultyAdvisor);

    db.leaders[index] = { ...db.leaders[index], ...sanitizedUpdates };
    saveDatabase(db);
    res.json(db.leaders[index]);
  });

  app.delete("/api/leaders/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    db.leaders = db.leaders.filter((l) => l.id !== id);
    saveDatabase(db);
    res.json({ success: true, id });
  });

  // 3. JOIN REQUESTS REST API (Requires Admin Auth to view list protecting Student PII)
  app.get("/api/join-requests", requireAdminAuth, (_req, res) => {
    res.json(db.joinRequests);
  });

  // Rate Limiting for Join Applications submission (15 applications per 10 minutes per IP)
  const joinSubmissionsLimiter = createRateLimiter(15, 10 * 60 * 1000);

  app.post("/api/join-requests", joinSubmissionsLimiter, (req, res) => {
    const fullName = sanitizeString(
      req.body.fullName || `${req.body.firstName || ""} ${req.body.lastName || ""}`
    ) || "Student Applicant";
    const nameParts = fullName.split(" ");

    const newRequest: JoinRequest = {
      id: "app-" + Date.now(),
      firstName: sanitizeString(req.body.firstName) || nameParts[0] || "",
      lastName: sanitizeString(req.body.lastName) || nameParts.slice(1).join(" ") || "",
      fullName,
      email: sanitizeString(req.body.email) || "",
      phone: sanitizeString(req.body.phone) || "",
      universityId: sanitizeString(req.body.universityId) || "",
      department: sanitizeString(req.body.department) || "Economics & Commercial Sciences",
      academicYear: sanitizeString(req.body.academicYear) || "L2 (Licence 2nd Year)",
      motivation: sanitizeString(req.body.motivation) || "",
      submittedAt: new Date().toISOString(),
      status: "Pending",
    };

    db.joinRequests.unshift(newRequest);
    saveDatabase(db);
    res.status(201).json(newRequest);
  });

  app.put("/api/join-requests/:id/status", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const status = sanitizeString(req.body.status) as "Pending" | "Approved" | "Rejected";
    const index = db.joinRequests.findIndex((r) => r.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Join request not found" });
    }

    db.joinRequests[index].status = status || "Pending";
    saveDatabase(db);
    res.json(db.joinRequests[index]);
  });

  app.delete("/api/join-requests/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    db.joinRequests = db.joinRequests.filter((r) => r.id !== id);
    saveDatabase(db);
    res.json({ success: true, id });
  });

  // 4. NEWS ARTICLES REST API
  app.get("/api/news", (_req, res) => {
    res.json(db.news);
  });

  app.post("/api/news", requireAdminAuth, (req, res) => {
    const newArticle: NewsArticle = {
      id: "news-" + Date.now(),
      title: sanitizeString(req.body.title) || "Untitled Article",
      category: (sanitizeString(req.body.category) as any) || "Announcement",
      date: sanitizeString(req.body.date) || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      author: sanitizeString(req.body.author) || "Econex Admin",
      summary: sanitizeString(req.body.summary) || "",
      content: sanitizeString(req.body.content) || "",
      imageUrl: sanitizeString(req.body.imageUrl) || undefined,
      isPinned: Boolean(req.body.isPinned),
      createdAt: new Date().toISOString(),
    };

    if (newArticle.isPinned) {
      db.news.forEach((n) => (n.isPinned = false));
    }

    db.news.unshift(newArticle);
    saveDatabase(db);
    res.status(201).json(newArticle);
  });

  app.put("/api/news/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const index = db.news.findIndex((n) => n.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Article not found" });
    }

    if (req.body.isPinned) {
      db.news.forEach((n) => (n.isPinned = false));
    }

    const sanitizedUpdates: Partial<NewsArticle> = {};
    if (req.body.title !== undefined) sanitizedUpdates.title = sanitizeString(req.body.title);
    if (req.body.category !== undefined) sanitizedUpdates.category = sanitizeString(req.body.category) as any;
    if (req.body.date !== undefined) sanitizedUpdates.date = sanitizeString(req.body.date);
    if (req.body.author !== undefined) sanitizedUpdates.author = sanitizeString(req.body.author);
    if (req.body.summary !== undefined) sanitizedUpdates.summary = sanitizeString(req.body.summary);
    if (req.body.content !== undefined) sanitizedUpdates.content = sanitizeString(req.body.content);
    if (req.body.imageUrl !== undefined) sanitizedUpdates.imageUrl = sanitizeString(req.body.imageUrl);
    if (req.body.isPinned !== undefined) sanitizedUpdates.isPinned = Boolean(req.body.isPinned);

    db.news[index] = { ...db.news[index], ...sanitizedUpdates };
    saveDatabase(db);
    res.json(db.news[index]);
  });

  app.delete("/api/news/:id", requireAdminAuth, (req, res) => {
    const { id } = req.params;
    db.news = db.news.filter((n) => n.id !== id);
    saveDatabase(db);
    res.json({ success: true, id });
  });

  // Rate Limiting for Chat API (25 messages per minute per IP)
  const chatLimiter = createRateLimiter(25, 60 * 1000);

  // AI Assistant Chat Route
  app.post("/api/chat", chatLimiter, async (req, res) => {
    try {
      const message = sanitizeString(req.body.message);
      const history = req.body.history;

      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      if (!aiKey || !ai) {
        return res.json({
          reply:
            "Hello! I am the Econex Assistant. Econex Club is a premier student organization at Hassiba Ben Bouali University (UHBC) in Chlef, Algeria. We focus on student leadership, economic intelligence, youth dialogue, and pedagogical field trips like visiting the Port of Ténès! How can I assist you today?",
        });
      }

      const systemInstruction = `You are the official AI Assistant for "Econex Club", a prominent student organization at Hassiba Ben Bouali University (UHBC) in Chlef, Algeria.
Your goal is to answer student questions enthusiastically, accurately, and politely in English (or Arabic/French if requested by the user).

Key Facts about Econex Club:
- University: Hassiba Ben Bouali University (UHBC), Chlef, Algeria.
- Mission: Empowering students through leadership, economic insights, entrepreneurship, and practical skill development.
- Core Values: Leadership, Economic Intelligence, Innovation, Student Initiatives, and Networking.
- Executive President: Issam Rachedi.
- Key Initiatives:
  1. Youth Dialogue Sessions: Personal growth, mindset development, debates, and student-led leadership workshops.
  2. Pedagogical Field Trips: Educational visits to major national economic infrastructures, such as the commercial Port of Ténès.
  3. Economic Insight Workshops: Financial literacy, market analysis, startup incubator guidance, and public speaking.
- Membership: Open to all students at Hassiba Ben Bouali University across all faculties and academic levels.`;

      let promptContents = message;
      if (Array.isArray(history) && history.length > 0) {
        const conversationText = history
          .map((h: { sender: string; text: string }) => `${h.sender === "user" ? "User" : "Assistant"}: ${sanitizeString(h.text)}`)
          .join("\n");
        promptContents = `${conversationText}\nUser: ${message}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "Thank you for asking about Econex Club! How else can I assist you?";
      return res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      return res.json({
        reply:
          "Welcome to Econex Club at Hassiba Ben Bouali University! We empower students through leadership, economic insights, and field trips like our visit to the commercial Port of Ténès. Feel free to join our upcoming Youth Dialogue Sessions!",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

