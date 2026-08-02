const express = require("express");
const webpush = require("web-push");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public"), {
  etag: false,
  lastModified: false,
  setHeaders(res) {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  },
}));

// Demo local: tạo VAPID key mới mỗi lần server khởi động.
// Trong hệ thống thật, lưu hai key này trong biến môi trường và không thay đổi.
const vapidKeys = webpush.generateVAPIDKeys();

webpush.setVapidDetails(
  "mailto:admin@a25hotel.com",
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

const subscriptions = new Map();

app.get("/api/vapid-public-key", (_req, res) => {
  res.json({ publicKey: vapidKeys.publicKey });
});

app.post("/api/subscribe", (req, res) => {
  const subscription = req.body;
  if (!subscription || !subscription.endpoint) {
    return res.status(400).json({ error: "Subscription không hợp lệ." });
  }

  subscriptions.set(subscription.endpoint, subscription);
  res.status(201).json({
    ok: true,
    message: "Thiết bị đã đăng ký nhận thông báo.",
    totalSubscriptions: subscriptions.size,
  });
});

app.post("/api/unsubscribe", (req, res) => {
  const endpoint = req.body?.endpoint;
  if (endpoint) subscriptions.delete(endpoint);
  res.json({ ok: true });
});

async function sendToAll(payload) {
  const results = [];

  for (const [endpoint, subscription] of subscriptions.entries()) {
    try {
      await webpush.sendNotification(subscription, JSON.stringify(payload), {
        TTL: 60,
        urgency: "high",
      });
      results.push({ endpoint, ok: true });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      results.push({ endpoint, ok: false, statusCode });

      if (statusCode === 404 || statusCode === 410) {
        subscriptions.delete(endpoint);
      }
    }
  }

  return results;
}

app.post("/api/schedule-notification", (req, res) => {
  const delaySeconds = Math.min(Math.max(Number(req.body?.delaySeconds) || 8, 2), 60);
  const branch = req.body?.branch || "A25 Hotel – 251 Hai Bà Trưng";
  const content =
    req.body?.content ||
    "Khách phản ánh điều hòa không mát và cần được hỗ trợ sớm.";

  if (subscriptions.size === 0) {
    return res.status(400).json({
      error: "Chưa có thiết bị đăng ký. Hãy bấm “Bật thông báo” trước.",
    });
  }

  const notificationId = `demo-${Date.now()}`;

  setTimeout(async () => {
    const payload = {
      title: "A25 Hub – Có phản ánh mới",
      body: `${branch}\n${content}`,
      icon: "/a25-icon-192.png",
      badge: "/a25-badge-96.png",
      tag: notificationId,
      requireInteraction: true,
      data: {
        url: `/?notification=${encodeURIComponent(notificationId)}`,
        notificationId,
        branch,
      },
      actions: [
        { action: "view", title: "Xem phản ánh" },
        { action: "dismiss", title: "Để sau" },
      ],
    };

    const results = await sendToAll(payload);
    console.log("Đã gửi push:", notificationId, results);
  }, delaySeconds * 1000);

  res.json({
    ok: true,
    delaySeconds,
    notificationId,
    message: `Thông báo sẽ được máy chủ gửi sau ${delaySeconds} giây.`,
  });
});

app.post("/api/send-now", async (req, res) => {
  if (subscriptions.size === 0) {
    return res.status(400).json({
      error: "Chưa có thiết bị đăng ký. Hãy bấm “Bật thông báo” trước.",
    });
  }

  const payload = {
    title: "A25 Hub – Có phản ánh mới",
    body: "A25 Hotel – 14 Hồ Huấn Nghiệp\nKhách đang lưu trú phản ánh phòng có tiếng ồn lớn.",
    icon: "/a25-icon-192.png",
    badge: "/a25-badge-96.png",
    tag: `instant-${Date.now()}`,
    requireInteraction: true,
    data: {
      url: "/?notification=instant",
    },
  };

  const results = await sendToAll(payload);
  res.json({ ok: true, results });
});

app.get("/api/status", (_req, res) => {
  res.json({
    ok: true,
    subscriptions: subscriptions.size,
    serverTime: new Date().toISOString(),
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("");
  console.log("==============================================");
  console.log(` A25 Hub Web Push Demo đang chạy`);
  console.log(` Mở: http://localhost:${PORT}`);
  console.log("==============================================");
  console.log("");
});
