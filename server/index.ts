import "dotenv/config";
import express from "express";
import cors from "cors";
import { createServer as createHttpServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import { connectDatabase } from "./config/database";
import { handleDemo } from "./routes/demo";
import { getUniversities, getUniversityById, getUniversityPrograms, createUniversity, updateUniversity, deleteUniversity } from "./routes/universities";
import { getMentors, getMentorById, getQAQuestions, createQuestion, getStudySessions, getSuccessStories } from "./routes/peer-support";
import { getMarketplaceItems, getMarketplaceItemById, getSellerProfile, searchMarketplace, createMarketplaceItem } from "./routes/marketplace";
import { getHostels, getHostelById, compareHostels, createHostel, updateHostel, deleteHostel } from "./routes/hostels";
import studyResourcesRouter from "./routes/study-resources";
import authRouterPersistent, { setSocketIO as setSocketIOPersistent } from "./routes/auth";
import authRouterTemp, { setSocketIO as setSocketIOTemp } from "./routes/auth-temp";
import usersRouter from "./routes/users";
import careerPathsRouter from "./routes/career-paths";
import skillsRouter from "./routes/skills";
import coursesRouter from "./routes/courses";
import jobsRouter from "./routes/jobs";
import adminRouterPersistent, { setAdminSocketIO as setAdminSocketIOPersistent } from "./routes/admin";
import adminRouterTemp, { setAdminSocketIO as setAdminSocketIOTemp } from "./routes/admin-temp";
import convertAdminRouter from "./routes/convert-admin";
import setupAdminRouter from "./routes/setup-admin";
import agreementsRouter from "./routes/agreements";
import { seedAgreements } from "./utils/shared-agreement-storage";
import { authenticate as authenticatePersistent } from "./middleware/auth";
import { authenticate as authenticateTemp } from "./middleware/auth-temp";
import complaintsRouterPersistent, { setComplaintsSocketIO } from './routes/complaints';
import tutorApplicationsRouterPersistent, { setTutorApplicationsSocketIO } from './routes/tutor-applications';
import adminComplaintsRouterPersistent from './routes/admin-complaints';
import adminTutorApplicationsRouterPersistent from './routes/admin-tutor-applications';
import complaintsRouterTemp, { setComplaintsSocketIOTemp } from './routes/complaints-temp';
import tutorApplicationsRouterTemp, { setTutorApplicationsSocketIOTemp } from './routes/tutor-applications-temp';
import adminComplaintsRouterTemp from './routes/admin-complaints-temp';
import adminTutorApplicationsRouterTemp from './routes/admin-tutor-applications-temp';
import paymentsRouterTemp from './routes/payments-temp';
import marketplaceOrdersRouter from './routes/marketplace-orders';

export function createServer() {
  const app = express();
  const httpServer = createHttpServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  // Connect to MongoDB
  connectDatabase().catch(console.error);

  // Seed sample agreements for development
  seedAgreements();

  // Decide mode (temporary vs persistent)
  const useTempMode = process.env.USE_TEMP_MODE === 'true';
  if (useTempMode) {
    setSocketIOTemp(io);
    setAdminSocketIOTemp(io);
    setComplaintsSocketIOTemp(io);
    setTutorApplicationsSocketIOTemp(io);
  } else {
    setSocketIOPersistent(io);
    setAdminSocketIOPersistent(io);
    setComplaintsSocketIO(io);
    setTutorApplicationsSocketIO(io);
  }

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // University routes
  app.get("/api/universities", getUniversities);
  app.get("/api/universities/:id", getUniversityById);
  app.get("/api/universities/:id/programs", getUniversityPrograms);
  // Admin CRUD for universities
  const baseAuthenticate = useTempMode ? authenticateTemp : authenticatePersistent;
  const adminAuth = async (req: any, res: any, next: any) => {
    try {
      await baseAuthenticate(req as any, res as any, () => {
        if (!req.user || req.user.role !== 'admin') {
          return res.status(403).json({ success: false, message: 'Admin access required' });
        }
        next();
      });
    } catch (e) {
      // baseAuthenticate handles response
    }
  };
  app.post("/api/universities", adminAuth, createUniversity);
  app.put("/api/universities/:id", adminAuth, updateUniversity);
  app.delete("/api/universities/:id", adminAuth, deleteUniversity);

  // Peer Support routes
  app.get("/api/mentors", getMentors);
  app.get("/api/mentors/:id", getMentorById);
  app.get("/api/qa-questions", getQAQuestions);
  app.post("/api/qa-questions", createQuestion);
  app.get("/api/study-sessions", getStudySessions);
  app.get("/api/success-stories", getSuccessStories);

  // Marketplace routes
  app.get("/api/marketplace", getMarketplaceItems);
  app.get("/api/marketplace/search", searchMarketplace);
  app.get("/api/marketplace/items/:id", getMarketplaceItemById);
  app.get("/api/marketplace/sellers/:sellerId", getSellerProfile);
  app.post("/api/marketplace/items", createMarketplaceItem);
  app.use('/api/marketplace', marketplaceOrdersRouter);

  // Hostel routes
  app.get("/api/hostels", getHostels);
  app.get("/api/hostels/:id", getHostelById);
  app.get("/api/hostels/compare", compareHostels);
  app.post("/api/hostels", adminAuth, createHostel);
  app.put("/api/hostels/:id", adminAuth, updateHostel);
  app.delete("/api/hostels/:id", adminAuth, deleteHostel);

  // Complaints routes
  if (useTempMode) {
    app.use('/api/complaints', complaintsRouterTemp);
    app.use('/api/admin/complaints', adminComplaintsRouterTemp);
  } else {
    app.use('/api/complaints', complaintsRouterPersistent);
    app.use('/api/admin/complaints', adminComplaintsRouterPersistent);
  }

  // Tutor Applications routes
  if (useTempMode) {
    app.use('/api/tutor-applications', tutorApplicationsRouterTemp);
    app.use('/api/admin/tutor-applications', adminTutorApplicationsRouterTemp);
  } else {
    app.use('/api/tutor-applications', tutorApplicationsRouterPersistent);
    app.use('/api/admin/tutor-applications', adminTutorApplicationsRouterPersistent);
  }

  // Study Resources routes (kept for now)
  app.use("/api/study-resources", studyResourcesRouter);

  // Authentication routes
  app.use("/api/auth", useTempMode ? authRouterTemp : authRouterPersistent);

  // User management routes
  app.use("/api/users", usersRouter);

  // Career paths routes
  app.use("/api/career-paths", careerPathsRouter);

  // Skills routes
  app.use("/api/skills", skillsRouter);

  // Courses routes
  app.use("/api/courses", coursesRouter);

  // Jobs routes
  app.use("/api/jobs", jobsRouter);

  // Payments routes (temporary demo)
  app.use('/api/payments', paymentsRouterTemp);

  // Admin routes
  app.use("/api/admin", useTempMode ? adminRouterTemp : adminRouterPersistent);

  // Agreements routes
  app.use("/api/agreements", agreementsRouter);

  // Convert admin route (special)
  app.use("/api/convert", convertAdminRouter);

  // Setup admin route (quick setup)
  app.use("/api/setup", setupAdminRouter);

  // Socket.IO for real-time chat
  interface ServerChatMessage {
    id: string;
    senderId: string;
    senderName: string;
    receiverId: string;
    content: string;
    timestamp: Date;
    type: 'text' | 'image' | 'file';
  }

  interface ServerChatRoom {
    id: string;
    participants: string[];
    messages: ServerChatMessage[];
    lastActivity: Date;
  }

  // In-memory storage for chat (in production, use a database)
  const chatRooms = new Map<string, ServerChatRoom>();
  const userSockets = new Map<string, string>(); // userId -> socketId

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // User joins with their ID
    socket.on('join', (userId: string) => {
      userSockets.set(userId, socket.id);
      socket.userId = userId;
      console.log(`User ${userId} joined with socket ${socket.id}`);
    });

    // Create or join a chat room
    socket.on('join-chat', (data: { userId: string, mentorId: string }) => {
      const roomId = [data.userId, data.mentorId].sort().join('-');
      socket.join(roomId);

      // Create room if it doesn't exist
      if (!chatRooms.has(roomId)) {
        chatRooms.set(roomId, {
          id: roomId,
          participants: [data.userId, data.mentorId],
          messages: [],
          lastActivity: new Date()
        });
      }

      // Send chat history
      const room = chatRooms.get(roomId);
      socket.emit('chat-history', room?.messages || []);
    });

    // Handle sending messages
    socket.on('send-message', (data: {
      roomId: string;
      senderId: string;
      senderName: string;
      receiverId: string;
      content: string;
      type: 'text' | 'image' | 'file';
    }) => {
      const message: ServerChatMessage = {
        id: Date.now().toString(),
        senderId: data.senderId,
        senderName: data.senderName,
        receiverId: data.receiverId,
        content: data.content,
        timestamp: new Date(),
        type: data.type
      };

      // Store message
      const room = chatRooms.get(data.roomId);
      if (room) {
        room.messages.push(message);
        room.lastActivity = new Date();
      }

      // Send to room participants
      io.to(data.roomId).emit('new-message', message);
    });

    // Handle typing indicators
    socket.on('typing', (data: { roomId: string, userId: string, isTyping: boolean }) => {
      socket.to(data.roomId).emit('user-typing', {
        userId: data.userId,
        isTyping: data.isTyping
      });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      // Remove from userSockets map
      for (const [userId, socketId] of userSockets.entries()) {
        if (socketId === socket.id) {
          userSockets.delete(userId);
          break;
        }
      }
    });
  });

  return { app, httpServer, io };
}
