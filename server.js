import express from "express";
import crypto from "crypto";
import cors from "cors";

const app = express();
const PORT = 3000;
const BOT_TOKEN = "your_bot_token_here"; // Replace with your bot token

app.use(cors());
app.use(express.json());

app.post("/auth/telegram", (req, res) => {
  const data = req.body;
  if (checkTelegramAuth(data, BOT_TOKEN)) {
    res.json({ success: true, user: data });
  } else {
    res.status(401).json({ success: false, message: "Invalid Telegram authentication" });
  }
});
function checkTelegramAuth(data, botToken) {
  const secret = crypto
    .createHash("sha256")
    .update(botToken)
    .digest();

  const checkString = Object.keys(data)
    .filter((key) => key !== "hash")
    .sort()
    .map((key) => `${key}=${data[key]}`)
    .join("\n");

  const hmac = crypto
    .createHmac("sha256", secret)
    .update(checkString)
    .digest("hex");

  return hmac === data.hash;
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});