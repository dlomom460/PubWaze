import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Create Supabase client
const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-be0054d7/health", (c) => {
  return c.json({ status: "ok" });
});

// Sign up endpoint
app.post("/make-server-be0054d7/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, studentId, phone, address, course } = body;

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, studentId, phone, address, course },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.error("Sign up error:", error);
      return c.json({ error: error.message }, 400);
    }

    // Store student data in KV store
    await kv.set(`student:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      studentId,
      phone,
      address,
      course,
      stage: "accepted", // accepted, enrolled, graduated
      enrollmentDate: new Date().toISOString(),
      attendance: [],
      assignments: [],
      payments: [],
      linkedCards: [],
    });

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.error("Sign up error:", error);
    return c.json({ error: "Failed to sign up" }, 500);
  }
});

// Get student profile
app.get("/make-server-be0054d7/student/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const accessToken = c.req.header("Authorization")?.split(" ")[1];

    // Verify user
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const student = await kv.get(`student:${userId}`);
    if (!student) {
      return c.json({ error: "Student not found" }, 404);
    }

    return c.json({ student });
  } catch (error) {
    console.error("Get student error:", error);
    return c.json({ error: "Failed to get student" }, 500);
  }
});

// Update student profile
app.put("/make-server-be0054d7/student/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const body = await c.req.json();

    // Verify user
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const student = await kv.get(`student:${userId}`);
    if (!student) {
      return c.json({ error: "Student not found" }, 404);
    }

    const updatedStudent = { ...student, ...body };
    await kv.set(`student:${userId}`, updatedStudent);

    return c.json({ success: true, student: updatedStudent });
  } catch (error) {
    console.error("Update student error:", error);
    return c.json({ error: "Failed to update student" }, 500);
  }
});

// Mark attendance
app.post("/make-server-be0054d7/attendance", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const body = await c.req.json();

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const student = await kv.get(`student:${user.id}`);
    if (!student) {
      return c.json({ error: "Student not found" }, 404);
    }

    const attendanceRecord = {
      date: new Date().toISOString(),
      studentId: student.studentId,
      ...body,
    };

    student.attendance = student.attendance || [];
    student.attendance.push(attendanceRecord);
    await kv.set(`student:${user.id}`, student);

    return c.json({ success: true, attendance: attendanceRecord });
  } catch (error) {
    console.error("Attendance error:", error);
    return c.json({ error: "Failed to mark attendance" }, 500);
  }
});

// Fee management - create request
app.post("/make-server-be0054d7/fee-request", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const body = await c.req.json();

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const requestId = crypto.randomUUID();
    const feeRequest = {
      id: requestId,
      userId: user.id,
      type: body.type,
      reason: body.reason,
      amount: body.amount,
      status: "pending", // pending, approved, rejected
      createdAt: new Date().toISOString(),
    };

    await kv.set(`fee-request:${requestId}`, feeRequest);

    return c.json({ success: true, request: feeRequest });
  } catch (error) {
    console.error("Fee request error:", error);
    return c.json({ error: "Failed to create fee request" }, 500);
  }
});

// Get fee requests for user
app.get("/make-server-be0054d7/fee-requests/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const accessToken = c.req.header("Authorization")?.split(" ")[1];

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const requests = await kv.getByPrefix("fee-request:");
    const userRequests = requests.filter((req: any) => req.userId === userId);

    return c.json({ requests: userRequests });
  } catch (error) {
    console.error("Get fee requests error:", error);
    return c.json({ error: "Failed to get fee requests" }, 500);
  }
});

// Link payment card
app.post("/make-server-be0054d7/link-card", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const body = await c.req.json();

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const student = await kv.get(`student:${user.id}`);
    if (!student) {
      return c.json({ error: "Student not found" }, 404);
    }

    const card = {
      id: crypto.randomUUID(),
      last4: body.cardNumber.slice(-4),
      brand: body.brand,
      expiryMonth: body.expiryMonth,
      expiryYear: body.expiryYear,
      isDefault: body.isDefault || false,
      addedAt: new Date().toISOString(),
    };

    student.linkedCards = student.linkedCards || [];
    student.linkedCards.push(card);
    await kv.set(`student:${user.id}`, student);

    return c.json({ success: true, card });
  } catch (error) {
    console.error("Link card error:", error);
    return c.json({ error: "Failed to link card" }, 500);
  }
});

// Create notification
app.post("/make-server-be0054d7/notification", async (c) => {
  try {
    const body = await c.req.json();
    
    const notificationId = crypto.randomUUID();
    const notification = {
      id: notificationId,
      title: body.title,
      message: body.message,
      type: body.type, // assignment, sports, circular, general
      targetUsers: body.targetUsers || "all",
      createdAt: new Date().toISOString(),
      read: false,
    };

    await kv.set(`notification:${notificationId}`, notification);

    return c.json({ success: true, notification });
  } catch (error) {
    console.error("Create notification error:", error);
    return c.json({ error: "Failed to create notification" }, 500);
  }
});

// Get notifications
app.get("/make-server-be0054d7/notifications", async (c) => {
  try {
    const notifications = await kv.getByPrefix("notification:");
    return c.json({ notifications });
  } catch (error) {
    console.error("Get notifications error:", error);
    return c.json({ error: "Failed to get notifications" }, 500);
  }
});

// WebRTC signaling endpoints
app.post("/make-server-be0054d7/webrtc/offer", async (c) => {
  try {
    const body = await c.req.json();
    const { roomId, offer } = body;
    
    await kv.set(`webrtc:${roomId}:offer`, {
      offer,
      timestamp: new Date().toISOString(),
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("WebRTC offer error:", error);
    return c.json({ error: "Failed to save offer" }, 500);
  }
});

app.post("/make-server-be0054d7/webrtc/answer", async (c) => {
  try {
    const body = await c.req.json();
    const { roomId, answer } = body;
    
    await kv.set(`webrtc:${roomId}:answer`, {
      answer,
      timestamp: new Date().toISOString(),
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("WebRTC answer error:", error);
    return c.json({ error: "Failed to save answer" }, 500);
  }
});

app.post("/make-server-be0054d7/webrtc/ice-candidate", async (c) => {
  try {
    const body = await c.req.json();
    const { roomId, candidate } = body;
    
    const candidateId = crypto.randomUUID();
    await kv.set(`webrtc:${roomId}:ice:${candidateId}`, {
      candidate,
      timestamp: new Date().toISOString(),
    });

    return c.json({ success: true });
  } catch (error) {
    console.error("WebRTC ICE candidate error:", error);
    return c.json({ error: "Failed to save ICE candidate" }, 500);
  }
});

app.get("/make-server-be0054d7/webrtc/session/:roomId", async (c) => {
  try {
    const roomId = c.req.param("roomId");
    
    const offer = await kv.get(`webrtc:${roomId}:offer`);
    const answer = await kv.get(`webrtc:${roomId}:answer`);
    const iceCandidates = await kv.getByPrefix(`webrtc:${roomId}:ice:`);

    return c.json({ offer, answer, iceCandidates });
  } catch (error) {
    console.error("Get WebRTC session error:", error);
    return c.json({ error: "Failed to get session" }, 500);
  }
});

Deno.serve(app.fetch);